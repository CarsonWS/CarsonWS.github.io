import fs from 'node:fs';
import {createInterface} from 'node:readline/promises';
import {slug} from '../src/config/schema.mjs';
import {readEntry, published, checkPublic, folder, media} from './content.mjs';

const id=slug.parse(process.argv[2]);
const source=readEntry('local/drafts/'+id+'.md');
const {data}=source;
if(data.slug!==id || published().some(x=>x.data.slug===id) || ['profile','resume'].includes(id))
  throw Error('Filename and slug must match and be unused.');
const target='src/content/'+data.category+'/'+id+'.md';
const raw=source.raw.replace(/^draft: true\r?$/m,'draft: false').replace(/^approved: false\r?$/m,'approved: true');
checkPublic({...source,data:{...data,draft:false,approved:true}});
if(!/^draft: false$/m.test(raw)||!/^approved: true$/m.test(raw)) throw Error('Use the original template flags.');
const files=media(data).map(name=>[ 'local/media/'+id+'/'+folder(name)+'/'+name, 'assets/'+id+'/'+name ]);
for(const [from,to] of files){
  if(!fs.lstatSync(from).isFile() || fs.existsSync(to)) throw Error('Missing, unsafe or duplicate file '+from);
}
console.log('Proposed public files (including metadata)\n'+[target,...files.map(f=>f[1])].join('\n'));
const rl=createInterface({input:process.stdin,output:process.stdout});
const answer=await rl.question('Reviewed content, rights and privacy? Type APPROVE to copy locally. ');
rl.close();
if(answer!=='APPROVE') process.exit(1);
fs.mkdirSync('src/content/'+data.category,{recursive:true});
if(files.length) fs.mkdirSync('assets/'+id,{recursive:true});
for(const [from,to] of files) fs.copyFileSync(from,to,fs.constants.COPYFILE_EXCL);
fs.writeFileSync(target,raw,{flag:'wx'});
console.log('Copied. Review locally, then stage these files only with\ngit add -f -- '+[target,...files.map(f=>f[1])].join(' '));
