// Rewrite destinations only. Never serialize front matter, prose or code.
import fs from 'node:fs';
import path from 'node:path/posix';
import {pathToFileURL} from 'node:url';
const learn = 'https://learn.microsoft.com';
const read = file => JSON.parse(fs.readFileSync(file,'utf8'));
const header = /^---\r?\n[\s\S]*?\r?\n---\r?\n/;
const media = /\.(?:png|jpe?g|gif|svg|webp|avif|ico|bmp|mp4|pdf|zip)$/i;
const encodePath = name => name.split('/').map(s=>encodeURIComponent(s).replaceAll('(','%28').replaceAll(')','%29')).join('/');
const safe = value => value.replaceAll('(','%28').replaceAll(')','%29');

export function indexPages(groups) {
  const urls=new Map(), paths=new Map(), ambiguous=new Set();
  function add(url,file) {
    if (!url?.startsWith(learn+'/')) return;
    const key=new URL(url).href.split('#')[0];
    if(urls.has(key) && urls.get(key)!==file) ambiguous.add(key);
    else urls.set(key,file);
  }
  for (const {prefix,pages} of groups) {
    for(const [url,e] of Object.entries(pages)) {
      const owner=e.aliasOf?pages[e.aliasOf]:e;
      if(!owner?.path) continue;
      const file=path.join(prefix,owner.path);
      add(url,file);add(e.redirectedTo,file);
      if(e.path) paths.set(file,e.redirectedTo||url);
    }
  }
  for(const key of ambiguous) urls.delete(key);
  return {urls,paths};
}

export function rewrite(text,file,index,stats={}) {
  const front=text.match(header)?.[0]||'';
  const canonical=front.match(/^canonicalUrl:\s*['"]?(https:\/\/learn\.microsoft\.com\/[^\s'"]+)/m)?.[1];
  const base=canonical||index.paths.get(file);
  if (!base?.startsWith(learn+'/')) return text;
  const count=k=>stats[k]=(stats[k]||0)+1;
  function resolve(raw,image=false) {
    if(!raw || raw.startsWith('#') || raw.startsWith('//') || raw.includes('\\') || /^(?!https?:)[a-z][\w+.-]*:/i.test(raw)) return raw;
    let u;
    try { u=new URL(raw.replaceAll('&amp;','&'),base); } catch {return raw;}
    if(u.origin!==learn || u.username || u.password) return raw;
    const absolute=/^https?:/i.test(raw);
    const remote=absolute?raw:safe(u.href);
    if(image || media.test(u.pathname)) {if(!absolute)count('media');return remote;}
    const hash=u.hash;u.hash='';
    if(!absolute && !raw.startsWith('/') && !u.search && /\.md$/i.test(u.pathname)) {
      try {
        const local=path.join(path.dirname(file),decodeURIComponent(raw.split('#')[0]));
        if(index.paths.has(local)) return raw;
      } catch {return raw;}
    }
    // Learn root-relative links often omit the locale. Preserve version selectors.
    if(!/^\/[a-z]{2}-[a-z]{2}\//i.test(u.pathname)) u.pathname='/en-us'+u.pathname;
    let dest=index.urls.get(u.href);
    const view=new URL(base).searchParams.get('view');
    if(!dest && !u.search && view) dest=index.urls.get(u.href+'?view='+encodeURIComponent(view));
    if(!dest && !u.search && u.pathname.endsWith('.md')) dest=index.urls.get(u.href.slice(0,-3));
    if(!dest && !u.search && !u.pathname.endsWith('/')) dest=index.urls.get(u.href+'/');
    if(!dest) {if(!absolute)count('fallback');return remote;}
    const link=encodePath(path.relative(path.dirname(file),dest))+safe(hash);
    if(link!==raw)count('local');
    return link;
  }
  return front+destinations(text.slice(front.length),resolve);
}

// Tokenise the subset used in published Learn Markdown. Preserve CRLF and
// indentation, including nested list images and linked images with #lightbox.
function destinations(body,resolve) {
  let fence='', block='', ticks='';
  const indents=[0];
  const token=/\\.|`+|<!--|<\/?(?:pre|code|script|style)\b[^>]*>|<(?:a|img)\s+(?:[^>"']|"[^"]*"|'[^']*')*>|\]\([ \t]*|^[ \t]{0,3}\[[^\]\n]+\]:[ \t]*/gi;
  return body.replace(/[^\n]+/g,line=>{
    const content=line.replace(/^(?:[ \t]*>[ \t]?)+/,'');
    const leader=content.match(/^\s*(`{3,}|~{3,})/);
    if(fence) {
      if(leader && leader[1][0]===fence[0] && leader[1].length>=fence.length && !content.slice(leader[0].length).trim())fence='';
      return line;
    }
    if(!block && leader) {fence=leader[1];ticks='';return line;}
    if(!content.trim()){ticks='';return line;}
    const indent=content.match(/^[ \t]*/)[0].replaceAll('\t','    ').length;
    while(indents.at(-1)>indent)indents.pop();
    if(!block && indent>=indents.at(-1)+4 && !(indents.length>1 && /^\s*\[?!\[/.test(content))) return line;
    const list=content.match(/^\s*(?:[-+*]|\d+[.)])[ \t]+/);
    if(list)indents.push(list[0].length);
    let result='',start=0;
    token.lastIndex=0;
    while(token.lastIndex<line.length) {
      if(block) {
        const end=line.toLowerCase().indexOf(block,token.lastIndex);
        if(end<0)break;
        token.lastIndex=end+block.length;block='';continue;
      }
      const m=token.exec(line);if(!m)break;
      const t=m[0];
      if(t[0]==='`') {if(!ticks)ticks=t;else if(t===ticks)ticks='';continue;}
      if(ticks || t[0]==='\\')continue;
      if(t==='<!--'){block='-->';continue;}
      const tag=t.match(/^<(pre|code|script|style)\b/i);
      if(tag){block=`</${tag[1].toLowerCase()}>`;continue;}
      if(t.startsWith('<')) {
        const html=t.replace(/(\s(?:href|src)\s*=\s*)(["'])(.*?)\2/gi,(_,key,q,url)=>key+q+resolve(url,/src/i.test(key))+q);
        result+=line.slice(start,m.index)+html;start=token.lastIndex;continue;
      }
      if(t.startsWith(']') && !line.slice(0,m.index).includes('[') && !/^\]\(\.{1,2}\/[^)]+\.md\)/.test(line.slice(m.index)))continue;
      let a=token.lastIndex,b=a;
      if(line[a]==='<'){a++;b=line.indexOf('>',a);if(b<0)continue;}
      else {
        let depth=0;
        while(b<line.length && !/\s/.test(line[b])) {
          if(line[b]==='(')depth++;
          if(line[b]===')' && --depth<0)break;
          b++;
        }
      }
      // Some Learn image destinations contain unescaped spaces.
      if(line[b]===' ' && /^\.?\.?\/?(?:[.\/]+)?media\//i.test(line.slice(a))) {
        const spaced=line.slice(a).match(/^[^()"<>]+?\.(?:png|jpe?g|gif|svg|webp)(?:#lightbox)?(?=\))/i);
        if(spaced)b=a+spaced[0].length;
      }
      if(b<=a || (t.startsWith(']') && !/^>?[ \t]*(?:(?:"[^"]*"|'[^']*'|\([^)]*\))[ \t]*)?\)/.test(line.slice(b))))continue;
      const image=t.startsWith(']') && /!\[[^\]]*$/.test(line.slice(0,m.index));
      result+=line.slice(start,a)+resolve(line.slice(a,b),image);start=b;token.lastIndex=b;
    }
    return result+line.slice(start);
  });
}

export function groupsFor(root='.',override={}) {
  const manifest=read(path.join(root,'mirror.json'));
  return manifest.collections.map(id=>{
    const prefix=manifest.flat?'':`collections/${id}`;
    const dir=override[id]||path.join(root,prefix);
    return {id,dir,prefix,pages:read(path.join(dir,'.learn-mirror/state.json')).pages};
  });
}
export function normalize(groups,only,verify=false) {
  const index=indexPages(groups), stats={changed:0};
  for(const {id,dir,prefix,pages} of groups) {
    if(only && id!==only)continue;
    for(const e of Object.values(pages)) {
      if(!e.path)continue;
      const logical=path.join(prefix,e.path),file=path.join(dir,e.path);
      const before=fs.readFileSync(file,'utf8'),after=rewrite(before,logical,index,stats);
      if(before===after)continue;
      if(verify)throw Error(`Unresolved links: ${logical}`);
      if(rewrite(after,logical,index)!==after)throw Error(`Unstable rewrite: ${logical}`);
      fs.writeFileSync(file,after);stats.changed++;
    }
  }
  return stats;
}
if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
  console.log(normalize(groupsFor(),null,process.argv.includes('--check')));
}
