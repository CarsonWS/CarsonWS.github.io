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
    <rect width="1200" height="630" fill="#091c30"/>
    <g transform="rotate(-23 940 270)" stroke="#398687" stroke-width="4" fill="none">
    <rect x="720" y="10" width="620" height="400"/><circle cx="1030" cy="210" r="60"/>
    <path d="M1030 10v400 M720 90h100v240H720 M770 225l128-124 110 200z" fill="#164652"/>
    <g fill="#69e6cc" stroke="none"><circle cx="770" cy="225" r="14"/><circle cx="898" cy="101" r="14"/><circle cx="1008" cy="301" r="14"/></g></g>
    <g font-family="sans-serif" font-weight="bold"><text x="84" y="120" fill="#69e6cc" font-size="44">${escape(profile.brand)}</text>
    <text x="84" y="336" fill="white" font-size="78">Soccer scouting</text>
    <text x="84" y="432" fill="white" font-size="78">&amp; analysis.</text></g></svg>`;
  await sharp(Buffer.from(svg)).png().toFile(output+'/share.png');
}
console.log((ids.size-2)+' approved entries and '+paths.size+' approved files.');
