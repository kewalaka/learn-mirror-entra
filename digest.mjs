import {execFileSync} from 'node:child_process';
import {rewrite,indexPages,groupsFor} from './links.mjs';
import {readFileSync} from 'node:fs';
const git=(...args)=>execFileSync('git',args,{encoding:'utf8',maxBuffer:64*1024*1024});
const domain=JSON.parse(readFileSync('mirror.json'));
const baseline=git('rev-parse','v3-baseline^{commit}').trim();
const prior=git('rev-list','--first-parent','-1','--before=7 days ago','HEAD').trim();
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
function body(ref,file) {
  let raw=git('show',`${ref}:${file}`);
  if(links && ref===from)raw=rewrite(raw,file,links);
  return raw.replaceAll('\r\n','\n').replace(/^---\n[\s\S]*?\n---\n/,'').trim();
}
const escape=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])).replace(/([\\`*_\[\]|])/g,'\\$1');
const lines=[];let skipped=0;
for(let i=0;i+1<changes.length;i+=2){
  const status=changes[i],file=changes[i+1],id=domain.flat?domain.collections[0]:file.split('/')[1];
  if(relevant && !relevant.has(file))continue;
  const before=status==='A'?'':body(from,file),after=status==='D'?'':body('HEAD',file);
  if(before===after){skipped++;continue;}
  const title=(after||before).match(/^# (.+)$/m)?.[1]||file;
  const old=new Set(before.split('\n')),current=new Set(after.split('\n'));
  const examples=[...[...current].filter(l=>!old.has(l)).map(l=>'+ '+l),...[...old].filter(l=>!current.has(l)).map(l=>'− '+l)];
  const rules=domain.topics[id].map(([label,re])=>[label,new RegExp(re,'i')]);
  const [label,re]=rules.find(([,pattern])=>examples.some(l=>pattern.test(l)))||['Other',/./];
  const example=examples.find(l=>re.test(l))||'Line order or repetition changed.';
  const link=process.env.GITHUB_REPOSITORY?`https://github.com/${process.env.GITHUB_REPOSITORY}/blob/${status==='D'?from:'main'}/${file.split('/').map(encodeURIComponent).join('/')}`:file;
  lines.push(`- **${id} · ${{A:'Added',D:'Removed',M:'Updated'}[status]} · ${label}** [${escape(title)}](${link})\n  > ${escape(example.slice(0,230))}`);
}
console.log(`# ${domain.title} · weekly changes\n\n${lines.length} document changes · ${skipped} metadata-only edits omitted. Compared with ${from.slice(0,9)}. Keyword labels, not verified product changes.\n\n${lines.join('\n\n')}`);
