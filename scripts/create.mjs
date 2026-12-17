import fs from 'node:fs';
import {createInterface} from 'node:readline/promises';
import {categories} from '../src/config/schema.mjs';
import {published} from './content.mjs';
const rl = createInterface({input:process.stdin,output:process.stdout});
try {
  const keys=Object.keys(categories);
  console.log('Choose a template\n'+keys.map((k,i)=> (i+1)+'. '+k).join('\n'));
  const choice=(process.argv[2] || await rl.question('Number or category? ')).trim();
  const category=keys[Number(choice)-1] || choice;
  if(!keys.includes(category)) throw Error('Unknown category.');
  const title=(process.argv[3] || await rl.question('Title? ')).trim();
  if(!title) throw Error('Title required.');
  const stem=title.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
    .replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,75).replace(/-$/,'') || 'entry';
  fs.mkdirSync('local/drafts',{recursive:true});
  const taken=new Set([...published().map(x=>x.data.slug),'profile','resume','con','prn','nul','aux']);
  let slug=stem, n=2;
  while(taken.has(slug) || fs.existsSync('local/drafts/'+slug+'.md') || fs.existsSync('local/media/'+slug)) slug=stem+'-'+n++;
  const file='local/drafts/'+slug+'.md';
  const template=fs.readFileSync('templates/'+category+'.md','utf8').replace('SLUG',slug)
    .replace('DATE',new Date().toISOString().slice(0,10)).replace('TITLE',()=>JSON.stringify(title));
  fs.writeFileSync(file,template,{flag:'wx'});
  for(const dir of ['images','pdfs','videos']) fs.mkdirSync('local/media/'+slug+'/'+dir,{recursive:true});
  console.log('Draft created in '+file+'\nPlace cleared files in local/media/'+slug+'/{images,pdfs,videos}. See docs/content.md.');
} finally {rl.close()}
