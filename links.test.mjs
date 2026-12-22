import test from 'node:test';
import assert from 'node:assert/strict';
import {indexPages,rewrite} from './links.mjs';
const base='https://learn.microsoft.com/en-us/azure/one/';
const file='collections/a/articles/deep/doc.md';
const index=indexPages([{prefix:'collections/a',pages:{
  [base+'doc']:{path:'articles/deep/doc.md'},[base+'project']:{path:'articles/deep/project.md'},
  [base+'old']:{aliasOf:base+'project'},[base+'guide?view=v1']:{path:'articles/guide.md'}
}},{prefix:'collections/b',pages:{[base+'../two/']:{path:'articles/index.md'}}}]);
function check(raw,want=raw){const out=rewrite(raw,file,index);assert.equal(out,want);assert.equal(rewrite(out,file,index),want);}
test('local documents, aliases, headings, versioned and cross-collection links',()=>{
  check('[P](project#start) [P](old) [T](/azure/two/) [here](#ok)', '[P](project.md#start) [P](project.md) [T](../../../b/articles/index.md) [here](#ok)');
  check('[v](guide?view=v1#top) [other](guide?view=v2)',`[v](../guide.md#top) [other](${base}guide?view=v2)`);
  check('[id]: project "Title"','[id]: project.md "Title"');
  check('[x](../unknown) [web](https://example.org) [mail](mailto:a@example.org)','[x](https://learn.microsoft.com/en-us/azure/unknown) [web](https://example.org) [mail](mailto:a@example.org)');
});
test('image, lightbox, HTML and list continuation',()=>{
  const item='- step\n    - nested\n\n    [![Shot](@media/img.png)](@media/img.png#lightbox)\n    <a href="@project"><img src="@media/a.png"></a>';
  check(item.replaceAll('@',''),item.replaceAll('@media',base+'media').replace('@project','project.md'));
});
test('front matter, fenced, inline, indented and HTML code stay literal',()=>{
  const sample='[literal](project)';
  for(const raw of [`---\nx: ${sample}\n---\n`, '```md\n'+sample+'\n```','> ~~~\n> '+sample+'\n> ~~~','    '+sample,'`'+sample+'`','`` a ` '+sample+' ``','<pre>\n'+sample+'\n</pre>', '<code>'+sample+'</code>', '<!-- '+sample+' -->'])check(raw);
  check('`[a](project)` [b](project)\r\n','`[a](project)` [b](project.md)\r\n');
});
test('image filenames containing spaces and selector-only links',()=>{
  check('![image](./media/my file.png)',`![image](${base}media/my%20file.png)`);
  check('[selector](?view=v2#id)',`[selector](${base}doc?view=v2#id)`);
});
