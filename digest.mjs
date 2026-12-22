import {classify,rank} from './classify.mjs';
import {execFileSync} from 'node:child_process';
import {rewrite,indexPages,groupsFor} from './links.mjs';
import {readFileSync} from 'node:fs';
const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:64*1024*1024});
const domain=JSON.parse(readFileSync('mirror.json'));
const baseline=git('rev-parse','v3-baseline^{commit}').trim();
const requested=process.env.MIRROR_FROM;
if(requested && !/^[a-f0-9]{40}$/.test(requested))throw Error('Invalid snapshot SHA');
const prior=requested || git('rev-list','--first-parent','-1','--before=7 days ago','HEAD').trim();
const from=prior && git('rev-list','--first-parent',`${baseline}..HEAD`).split('\n').includes(prior) ? prior : baseline;
// The one-off migration is a formatting commit, never a new digest baseline.
// Only read blobs which also changed outside it. This keeps real edits on either
// side of the migration, even if they affected the very same document.
const scope=domain.flat?'docs/':'collections/*/articles/*';
const migration=git('log','--first-parent','--format=%H','--grep=^Mirror-Change-Type: normalization$',`${from}..HEAD`).trim();
const relevant=migration?new Set([`${from}..${migration}^`,`${migration}..HEAD`].flatMap(range=>
  git('diff','--name-only','--no-renames','-z',range,'--',scope).split('\0'))):null;
const changes=git('diff','--no-renames','--name-status','-z',from,'HEAD','--',scope).split('\0');
const links=migration?indexPages(groupsFor()):null;
// A removed path can still have a live destination in Learn's alias map.
const states=new Map();
function destination(file,id){
  if(!states.has(id)){
    const path=(domain.flat?'':`collections/${id}/`)+'.learn-mirror/state.json';
    const previous=JSON.parse(git('show',`${from}:${path}`)).pages;
    const pages=JSON.parse(readFileSync(path)).pages;
    const links=new Map();
    for(const [url,page] of Object.entries(previous)){
      const item=pages[url],target=item?.redirectedTo||item?.aliasOf;
      if(page.path && target?.startsWith('https://learn.microsoft.com/'))links.set(page.path,target);
    }
    states.set(id,links);
  }
  return states.get(id).get(domain.flat?file:file.split('/').slice(2).join('/'));
}
function body(ref,file) {
  let raw=git('show',`${ref}:${file}`);
  if(links && ref===from)raw=rewrite(raw,file,links);
  return raw.replaceAll('\r\n','\n').replace(/^---\n[\s\S]*?\n---\n/,'').trim();
}
const escape=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])).replace(/([\\`*_\[\]|])/g,'\\$1');
if(requested && requested!==from)throw Error('Previous snapshot not in first-parent history');
const head=git('rev-parse','HEAD').trim();
const entries=[];let skipped=0,editorial=0;
for(let i=0;i+1<changes.length;i+=2){
  const status=changes[i],file=changes[i+1],id=domain.flat?domain.collections[0]:file.split('/')[1];
  if(relevant && !relevant.has(file))continue;
  const before=status==='A'?'':body(from,file),after=status==='D'?'':body('HEAD',file);
  if(before===after){skipped++;continue;}
  const title=(after||before).match(/^# (.+)$/m)?.[1]||file;
  const topics=(domain.topics[id]||[]).map(([label,re])=>[label,new RegExp(re,'i')]);
  const redirect=status==='D'?destination(file,id):undefined;
  const detail=classify({before,after,status,redirect,topics});
  if(detail.suppressed){editorial++;continue;}
  entries.push({id,status,title,file,sha:status==='D'?from:head,...detail});
}
entries.sort((a,b)=>rank(a)-rank(b));
if(process.argv.includes('--json'))console.log(JSON.stringify({from,head,skipped,editorial,entries}));
else {
  const lines=[`# ${domain.title.replace('Azure Ai','Azure AI')} · weekly review`,'',
    `${entries.length} ${entries.length===1?'document change':'document changes'} since ${from.slice(0,9)}.`];
  if(skipped||editorial)lines.push(`Omitted ${skipped} metadata edits and ${editorial} formatting edits.`);
  let group;
  for(const e of entries){
    if(group!==e.impact){group=e.impact;lines.push('',`## ${group} impact`);}
    const link=process.env.GITHUB_REPOSITORY?`https://github.com/${process.env.GITHUB_REPOSITORY}/blob/${e.sha}/${e.file.split('/').map(encodeURIComponent).join('/')}`:e.file;
    lines.push('',`### [${escape(e.title)}](${link})`,'',`${escape(e.label)} · ${e.confidence.toLowerCase()} confidence · ${e.id}`,'');
    if(e.redirect)lines.push(`[Open the replacement article](${encodeURI(e.redirect).replaceAll(')','%29')})`);
    for(const [key,label] of [['before','Before'],['after','After']]){
      if(e[key])lines.push(`- ${e.before&&e.after?label:key==='before'?'Removed':'Added'}: ${escape(e[key])}`);
    }
  }
  console.log(lines.join('\n'));
}
