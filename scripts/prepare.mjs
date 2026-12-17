import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import {z} from 'zod';
import {picture,file} from '../src/config/schema.mjs';
import {published, readEntry, checkPublic, media} from './content.mjs';
import profile from '../src/config/profile.json' with {type:'json'};
import './location.mjs';

const validate = process.argv.includes('--validate');
const paths = new Set();
const ids = new Set(['resume','profile']);
for (const item of published()){
  checkPublic(item);
  const d=item.data;
  if(ids.has(d.slug) || item.path.replaceAll('\\','/')!=='src/content/'+d.category+'/'+d.slug+'.md')
    throw Error('Duplicate or misplaced entry '+d.slug);
  ids.add(d.slug);
  for(const f of media(d)) paths.add(d.slug+'/'+f);
}
if(validate) for(const path of fs.globSync('local/drafts/*.md')) readEntry(path);
for(const link of [profile.linkedin,profile.github,profile.contact].filter(Boolean))
  z.url({protocol:/^(https|mailto)$/}).parse(link);
if(profile.resume.updated) z.iso.date().parse(profile.resume.updated);
if(profile.photo) paths.add('profile/'+picture.parse(profile.photo));
if(profile.resume.file) paths.add('resume/'+file.regex(/\.pdf$/).parse(profile.resume.file));

const output='.generated';
if(!validate){
  if(fs.existsSync(output) && (!fs.lstatSync(output).isDirectory() || !fs.existsSync(output+'/favicon.svg')))
    throw Error('Unexpected output directory. Check .generated.');
  fs.rmSync(output,{recursive:true,force:true});
  fs.mkdirSync(output);
  fs.copyFileSync('src/config/mark.svg',output+'/favicon.svg');
}
for(const relative of paths){
  const src='assets/'+relative, dest=output+'/media/'+relative;
  if(!fs.existsSync(src) || !fs.lstatSync(src).isFile() || fs.realpathSync(src)!==path.resolve('assets',relative))
    throw Error('Missing or unsafe approved asset '+src);
  if(fs.statSync(src).size>95000000) throw Error('Use an authorized source link for large media.');
  if(validate) continue;
  fs.mkdirSync(dest.slice(0,dest.lastIndexOf('/')),{recursive:true});
  fs.copyFileSync(src,dest);
  if(picture.safeParse(relative.split('/')[1]).success) {
    for(const width of [640,1440]) await sharp(src).rotate().resize({width,withoutEnlargement:true})
      .webp({quality:88}).toFile(dest+'.'+width+'.webp');
  }
}
if(!validate){
  const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const svg=`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
    <rect width="1200" height="630" fill="#F7F6F2"/>
    <g font-family="Georgia, Times New Roman, DejaVu Serif, serif">
      <text x="96" y="300" fill="#292B27" font-size="106">${escape(profile.displayName)}</text>
      <text x="98" y="390" fill="#56634E" font-size="48" font-style="italic">${escape(profile.headline)}</text>
    </g>
  </svg>`;
  await sharp(Buffer.from(svg)).png().toFile(output+'/share.png');
}
console.log((ids.size-2)+' approved entries and '+paths.size+' approved files.');
