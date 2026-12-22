import test from 'node:test';
import assert from 'node:assert/strict';
import {classify} from './classify.mjs';
const diff=(before,after)=>classify({before,after,status:'M'});

test('support deadlines and breaking changes outrank other signals',()=>{
  const e=diff('Support ends in May 2027.','A new capability is available.\nSupport ends in June 2027.');
  assert.equal(e.label,'Retirement date');assert.equal(e.impact,'Critical');assert.match(e.before,/May/);assert.match(e.after,/June/);
  assert.equal(diff('','You must migrate by 2027-09-02.').impact,'Critical');
  assert.equal(diff('','This API no longer supports XML.').label,'Breaking change');
  for(const s of ['There are no breaking changes.','This service is not deprecated.','If you need to create a sample, run this command.'])assert.equal(diff('',s).impact,'Low');
});
test('explicit default flips, regional changes, quotas and recommendations',()=>{
  assert.equal(diff('Public access is enabled by default.','Public access is disabled by default.').impact,'Critical');
  assert.equal(diff('','Available in New Zealand North.').label,'Regional availability');
  const e=diff('The maximum is 500 requests.','The maximum is 200 requests.');
  assert.equal(e.label,'Lower limit');assert.match(e.before,/500/);assert.match(e.after,/200/);
  assert.equal(diff('','We recommend using a private endpoint.').label,'Recommended practice');
  assert.equal(diff('','You can now export the results.').label,'New capability');
});
test('a deleted preview warning is not a GA announcement',()=>{
  const e=diff('Note\nHome network support is currently in preview. This is boilerplate.','');
  assert.equal(e.label,'Preview notice removed');assert.equal(e.before,'Home network support is currently in preview.');assert.ok(!e.after);
  assert.equal(diff('## Custom evaluators (preview)','## Custom evaluators').label,'Preview label removed');
  assert.equal(diff('In preview.','This feature is now generally available.').label,'General availability');
  assert.equal(diff('Other options are in preview.','Only one option is in preview.').label,'Preview scope changed');
});
test('article status, code and tables do not imply product retirement',()=>{
  const old='Service will retire in 2027.';
  assert.equal(classify({before:old,after:'',status:'D'}).label,'Article removed');
  assert.equal(classify({before:old,after:'',status:'D',redirect:'https://learn.microsoft.com/en-us/new'}).label,'Article redirected');
  assert.equal(classify({before:'',after:old,status:'A'}).label,'New article');
  assert.equal(diff('','```js\n// '+old+'\n```').label,'Code sample');
  assert.equal(diff('| 123 | High | example |','| 123 | example |').label,'Reference table');
  assert.equal(diff('**Use** [this](./one).','Use [this](two.md)').suppressed,true);
  assert.equal(diff('Access is allowed.','Access is not allowed.').suppressed,undefined);
});
