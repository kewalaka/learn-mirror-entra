// Rank the strongest evidence in each article. Never infer a launch from a deletion.
export const priorities = ['Critical', 'High', 'Medium', 'Low'];
export const rank = entry => priorities.indexOf(entry.impact);

function rows(body) {
  let fence='';
  const result=[];
  for (const source of body.split('\n')) {
    const line=source.trim();
    const marker=line.match(/^(?:>\s*)?(`{3,}|~{3,})/);
    if (marker) {
      if (!fence) fence=marker[1];
      else if (marker[1].startsWith(fence)) fence='';
      continue;
    }
    if(!line)continue;
    if(fence){result.push({text:line,code:true,key:'code:'+source});continue;}
    if(/^(?:note|important|tip|warning|caution|\[!(?:NOTE|TIP|WARNING|IMPORTANT)\])$/i.test(line))continue;
    const text=line.replace(/^#{1,6}\s+|^[-*>]\s+/,'').replace(/!?\[([^\]]*)\]\([^)]*\)/g,'$1')
      .replace(/\*\*|`/g,'').replace(/\s+/g,' ').trim();
    if(!text || /^[| :\-]+$/.test(text))continue;
    result.push({text,key:text.replace(/\s*\|\s*/g,'|').replace(/\|+$/,'').replace(/[.!]$/,'')});
  }
  return result;
}

// Cancel unchanged lines one occurrence at a time, including moved boilerplate.
function difference(a,b){
  const left=new Map();
  for(const r of b)left.set(r.key,(left.get(r.key)||0)+1);
  return a.filter(r=>{
    if(!left.get(r.key))return true;
    left.set(r.key,left.get(r.key)-1);return false;
  });
}
function words(s){return new Set(s.toLowerCase().match(/[\p{L}\d_]+/gu)||[]);}
function partner(row,options){
  if(!row)return;
  const a=words(row.text);
  let best,score=0.48;
  for(const o of options){
    if(!!row.code!==!!o.code)continue;
    const b=words(o.text);
    const shared=[...b].filter(word=>a.has(word)).length;
    const value=2*shared/(a.size+b.size);
    if(shared>=2 && value>score){best=o;score=value;}
  }
  return best;
}
function clip(text,pattern){
  if(!text)return;
  if(pattern && !text.startsWith('|')){
    const sentence=text.split(/(?<=[.!?])\s+(?=[A-Z])/).find(s=>pattern.test(s));
    if(sentence)text=sentence;
  }
  if(text.length<=260)return text;
  const at=pattern?text.search(pattern):0;
  const start=Math.max(0,Math.min(text.length-255,at-90));
  return (start?'…':'')+text.slice(start,start+255)+(start+255<text.length?'…':'');
}
const preview=/\bpreview\b/i;
const lifecycle=/\b(?:retir(?:e[ds]?|ing|ement)|deprecat(?:ed|ion|ing)|end of (?:life|support)|support (?:ends|will end))\b/i;
const limit=/\b(?:limits?|quotas?|maximum|minimum|up to|at most|requests per|capacity)\b/i;
const region=/\b(?:australia(?: east| southeast| central)|new zealand north|australiaeast|australiasoutheast|newzealandnorth|regions?|availability zones?)\b/i;
const security=/\b(?:access|authentication|authorization|permissions?|tls|encryption|identity|mfa|rbac|firewall|passwords?|security)\b/i;
const availability=/\b(?:available|availability|support(?:ed|s)?|enabled|disabled|unavailable|removed)\b/i;
const action=/\b(?:you must|customers must|action required|must (?:upgrade|migrate|update|replace|switch|enable|disable|move|rotate))\b/i;
const date=/\b(?:20\d\d|(?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)\w*\s+\d{1,2})\b/i;
const breaking=/\b(?:breaking change|no longer (?:supports?|supported|accepts?|available|allowed|works?|works? with)|will (?:stop working|no longer be supported|be blocked)|incompatible with)\b/i;
const negated=/\b(?:no breaking changes?|not (?:a breaking change|deprecated|retiring|retired|being retired|scheduled for retirement)|will not (?:retire|be retired|stop working)|no action (?:is )?required|no plans to retire)\b/i;
const ga=/\b(?:now generally available|is generally available|reached general availability|moved (?:from preview )?to (?:general availability|GA))\b/i;
const guidance=/\b(?:we recommend|Microsoft recommends|best practice|recommended (?:approach|architecture|configuration)|you should|prefer .+ over|avoid using|instead of)\b/i;

export function classify({before,after,status,redirect,topics=[]}){
  const a=rows(before),b=rows(after);
  function sentences(items){
    return items.flatMap(r=>r.code||r.text.startsWith('|')?[r]:r.text.split(/(?<=[.!?])\s+(?=[A-Z])/).map(text=>({text,key:text.replace(/[.!]$/,'')})));
  }
  const minus=sentences(difference(a,b)),plus=sentences(difference(b,a));
  const removed=difference(minus,plus),added=difference(plus,minus);
  const old=removed.filter(r=>!r.code),current=added.filter(r=>!r.code);
  const first=rs=>rs.find(r=>r.text.length>35)||rs[0];
  function result(label,impact,confidence,prev,next,pattern){
    return {label,impact,confidence,before:clip(prev?.text,pattern),after:clip(next?.text,pattern)};
  }
  if(status==='D'){
    if(redirect)return {...result('Article redirected','Low','High'),redirect};
    return result('Article removed','Low','High',old[0]);
  }
  if(status==='A')return result('New article','Low','High',null,first(current));
  if(!added.length && !removed.length){
    if(a.map(r=>r.key).join('\n')!==b.map(r=>r.key).join('\n'))return result('Content reordered','Low','High');
    return {suppressed:true};
  }
  function find(pattern,extra=()=>true){return current.find(r=>pattern.test(r.text)&&extra(r.text));}
  function addition(row,label,impact,confidence,pattern){return result(label,impact,confidence,partner(row,old),row,pattern);}
  const positive=t=>!negated.test(t);
  let r=find(breaking,positive);
  if(r)return addition(r,'Breaking change','Critical','High',breaking);
  r=find(lifecycle,t=>positive(t)&&date.test(t));
  if(r)return addition(r,'Retirement date','Critical','High',lifecycle);
  r=find(action,t=>positive(t)&&date.test(t));
  if(r)return addition(r,'Required action with deadline','Critical','High',action);
  r=find(/\bdefault\b/i,t=>security.test(t)&&/enabled|disabled|allowed|denied|blocked|required|optional|default is|by default/i.test(t));
  if(r){
    const prev=partner(r,old);
    const polarity=t=>t.match(/\b(enabled|disabled|allowed|denied|blocked|required|optional)\b/i)?.[0].toLowerCase();
    const flip=prev && polarity(prev.text) && polarity(r.text) && polarity(prev.text)!==polarity(r.text);
    return result('Security default',flip?'Critical':'High',flip?'High':'Medium',prev,r,/default/i);
  }
  r=find(lifecycle,positive);
  if(r)return addition(r,'Lifecycle notice','High','Medium',lifecycle);
  r=find(action,positive);
  if(r)return addition(r,'Required action','High','Medium',action);
  r=find(limit,t=>/\d/.test(t));
  if(r){
    const prev=partner(r,old);
    const numbers=t=>t.match(/\d[\d,.]*/g)?.join(' ');
    if(!prev||numbers(prev.text)!==numbers(r.text)){
      const magnitude=t=>Number(t.match(/\d[\d,]*(?:\.\d+)?/)?.[0].replaceAll(',',''));
      const shape=t=>t.replace(/\d[\d,]*(?:\.\d+)?/g,'#');
      if(prev && shape(prev.text)===shape(r.text) && shape(r.text).split('#').length===2 && !/minimum/i.test(r.text)){
        if(magnitude(r.text)<magnitude(prev.text))return result('Lower limit','High','High',prev,r,limit);
        if(magnitude(r.text)>magnitude(prev.text))return result('Higher limit','Medium','High',prev,r,limit);
      }
      return result('Service limit','High',prev?'High':'Medium',prev,r,limit);
    }
  }
  r=find(region,t=>availability.test(t)||t.startsWith('|'));
  if(r)return addition(r,'Regional availability','High','Medium',region);
  r=find(ga);
  if(r)return addition(r,'General availability','Medium','High',ga);
  // A removed warning is evidence of an edit, not evidence of a new support status.
  const retired=old.find(row=>lifecycle.test(row.text));
  if(retired)return result('Lifecycle wording removed','Medium','Medium',retired,partner(retired,current),lifecycle);
  const regional=old.find(row=>region.test(row.text)&&(availability.test(row.text)||row.text.startsWith('|')));
  if(regional)return result('Regional wording removed','Medium','Medium',regional,partner(regional,current),region);
  const prior=old.find(row=>/\(preview\)/i.test(row.text)) ||
    old.find(row=>preview.test(row.text)&&!/^(Items marked preview|This preview is provided)/i.test(row.text)) ||
    old.find(row=>preview.test(row.text));
  if(prior){
    const next=partner(prior,current)||find(preview);
    const label=next&&preview.test(next.text)?'Preview scope changed':prior.text.includes('(preview)')?'Preview label removed':'Preview notice removed';
    return result(label,'Medium','High',prior,next,preview);
  }
  r=find(preview);
  if(r)return addition(r,'Preview wording added','Medium','High',preview);
  r=find(guidance);
  if(r)return addition(r,'Recommended practice','Medium','Medium',guidance);
  r=find(/\b(?:now supports?|now provides?|can now|new capability|introducing)\b/i);
  if(r)return addition(r,'New capability','Medium','Medium');
  const table=old.find(row=>/^\|\s*\d+\s*\|/.test(row.text));
  if(table){
    const key=table.text.split('|')[1].trim();
    const pair=current.find(x=>x.text.split('|')[1]?.trim()===key);
    return result('Reference table','Low','High',table,pair);
  }
  if(!old.length&&!current.length){
    const sample=added[0];
    return result('Code sample','Low','High',partner(sample,removed)||removed[0],sample);
  }
  r=find(/\b(?:use|set|enable|disable)\b/i,t=>/\b(?:isolation|identity|authentication|credential|access control)\b/i.test(t)||/user_isolation/i.test(t));
  if(r)return addition(r,'Identity guidance','Medium','Medium');
  const topic=topics.find(([,regex])=>[...current,...old].some(row=>regex.test(row.text)));
  const pick=rs=>rs.find(row=>topic?.[1].test(row.text))||first(rs);
  const next=pick(current);
  return result(topic?.[0]||'Documentation edit','Low','Low',next?partner(next,old):pick(old),next,topic?.[1]);
}
