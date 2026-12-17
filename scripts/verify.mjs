import fs from 'node:fs';
import assert from 'node:assert/strict';
import {root} from './location.mjs';
import {published} from './content.mjs';
import {parse} from 'yaml';

const workflow=parse(fs.readFileSync('.github/workflows/pages.yml','utf8'));
assert.deepEqual(workflow.on.push.branches,['main']);
assert.equal(workflow.jobs.deploy.needs,'build');
assert.equal(workflow.jobs.deploy.permissions['id-token'],'write');
const files=fs.globSync('dist/**/*').filter(f=>fs.statSync(f).isFile());
const html=files.filter(f=>f.endsWith('.html'));
assert.equal(html.length,10+published().length,'Unexpected page count');
const sitemap=fs.readFileSync('dist/sitemap.xml','utf8');
for(const path of ['robots.txt','rss.xml','sitemap.xml','share.png','favicon.svg','404.html'])
  assert.ok(fs.existsSync('dist/'+path),path);
for(const file of files){
  assert.doesNotMatch(file,/(?:^|[\\/])(?:local|intake|drafts|\.git|\.env)(?:$|[\\/])|\.(md|docx?|pem|key|map)$/i);
  if(!/\.(html|css|js|txt|xml)$/.test(file)) continue;
  const text=fs.readFileSync(file,'utf8');
  assert.doesNotMatch(text,/PRIVATE_TEST_MARKER|-----BEGIN [A-Z ]*PRIVATE KEY|gh[pousr]_[a-z0-9]{30}|github_pat_[a-z0-9_]{50}/i);
  if(!file.endsWith('.html'))continue;
  assert.ok(text.includes('<title>') && text.includes('name="description"') && text.includes('property="og:image"'),file);
  if(!file.endsWith('404.html')){
    const canonical=root+file.replaceAll('\\','/').slice(5,-10);
    assert.ok(text.includes('href="'+canonical+'"'),canonical);
    assert.ok(sitemap.includes('<loc>'+canonical+'</loc>'),canonical);
  }
  for(const [,target] of text.matchAll(/\s(?:href|src|data)="([^"]+)"/g)){
    if(target.startsWith('#')){
      assert.ok(text.includes('id="'+target.slice(1)+'"'),target);
      continue;
    }
    const url=new URL(target,root);
    if(url.origin!==new URL(root).origin) continue;
    assert.ok(url.href.startsWith(root),target+' is outside the base');
    const path='dist/'+url.pathname.slice(new URL(root).pathname.length);
    assert.ok(fs.existsSync(path.endsWith('/')?path+'index.html':path),file+' links to '+target);
  }
}
console.log(html.length+' pages checked for local links, metadata, source leaks and base '+root);
