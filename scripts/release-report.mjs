// Read-only fallback when Renovate is not installed. Never promote a pin automatically.
import {execFileSync} from 'node:child_process';
import {readFileSync,appendFileSync} from 'node:fs';
const json=(cmd,...args)=>JSON.parse(execFileSync(cmd,args,{timeout:30000,maxBuffer:8_000_000}));
const mature=date=>Date.now()-Date.parse(date)>=7*86400000;
const newer=(candidate,pin)=>candidate.localeCompare(pin,'en',{numeric:true})>0;
const lines=['## Weekly release review','','Only stable releases past the seven-day gate are shown. Review security advisories separately.','','|Dependency|Pinned|Eligible|Action|','|---|---|---|---|'];
function add(name,pin,value){
  const update=value&&newer(value,pin);
  lines.push(`| ${name} | ${pin} | ${value??'—'} | ${update?'Review upgrade':'Keep'} |`);
}
const pin=readFileSync('.node-version','utf8').trim();
const release=json('curl','-fsS','https://nodejs.org/dist/index.json').find(v=>v.version.startsWith(`v${pin.split('.')[0]}.`) && v.lts && mature(v.date+'T23:59:59.999Z') && !newer('v26.15.1',v.version));
add('Node.js',`v${pin}`,release?.version);
const workflow=readFileSync('.github/workflows/ci.yml','utf8');
for(const [,repo,tag] of workflow.matchAll(/uses: (actions\/[\w-]+)@[a-f0-9]{40} # (v[\d.]+)/g)){
  const versions=json('gh','api',`repos/${repo}/releases?per_page=40`)
    .filter(r=>!r.draft && !r.prerelease && /^v\d+\.\d+\.\d+$/.test(r.tag_name) && mature(r.published_at))
    .map(r=>r.tag_name).sort((a,b)=>b.localeCompare(a,'en',{numeric:true}));
  add(repo,tag,versions[0]);
}
const report=lines.join('\n')+'\n';
console.log(report);
if(process.env.GITHUB_STEP_SUMMARY)appendFileSync(process.env.GITHUB_STEP_SUMMARY,report);
