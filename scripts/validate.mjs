import assert from 'node:assert/strict';
import fs from 'node:fs';
import {groupsFor,normalize} from '../links.mjs';
const groups=groupsFor();
const pages=groups[0].pages,files=new Set();
for(const [url,e] of Object.entries(pages)) {
  assert(url.startsWith('https://learn.microsoft.com/en-us/entra/'),url);
  if(e.untracked)continue;
  if(e.aliasOf){assert(pages[e.aliasOf]?.path,`Missing alias owner: ${url}`);continue;}
  assert(e.path?.startsWith('docs/') && e.path.endsWith('.md') && !e.path.split('/').includes('..'),url);
  assert(!files.has(e.path),e.path);files.add(e.path);
  assert(/^---\r?\n[\s\S]+?\r?\n---\r?\n\s*\S/.test(fs.readFileSync(e.path,'utf8')),e.path);
}
assert(files.size>0);
for(const e of fs.readdirSync('docs',{recursive:true,withFileTypes:true})) {
  assert(!e.isSymbolicLink());
  if(e.isFile())assert(files.has(`${e.parentPath}/${e.name}`),e.name);
}
normalize(groups,null,true);
console.log(`Verified ${files.size} Entra documents`);
