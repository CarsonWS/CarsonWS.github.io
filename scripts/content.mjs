import fs from 'node:fs';
import {parse} from 'yaml';
import {mediaMarker} from './inline-media.mjs';
import {entry, picture} from '../src/config/schema.mjs';

export function readEntry(path) {
  const raw = fs.readFileSync(path,'utf8').replace(/^\uFEFF/,'').replaceAll('\r\n','\n');
  const match = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(raw);
  if(!match) throw Error('Missing Markdown front matter in '+path);
  const result = entry.safeParse(parse(match[1]));
  if(!result.success) throw Error(path+'\n'+result.error.message);
  return {data:result.data,body:match[2],raw};
}
export function media(data){
  const files = [data.pdf, data.cover?.file, ...data.graphics.map(g=>g.file),
    ...(data.comparison??[]).map(g=>g.file),...data.videos.flatMap(v=>[v.kind==='local' && v.src,v.captions])];
  return [...new Set(files.filter(Boolean))];
}
export function folder(file) {
  return picture.safeParse(file).success ? 'images' : file.endsWith('.pdf') ? 'pdfs' : 'videos';
}
export function checkPublic({data:d,body}) {
  if(d.inlineMedia) {
    const markers=body.split('\n').map(mediaMarker).filter(Boolean);
    const used=markers.flatMap(m=>{if(m.slug!==d.slug)throw Error('Inline media slug mismatch');return m.files;});
    if(new Set(used).size!==used.length || used.length!==d.graphics.length || used.some(f=>!d.graphics.some(g=>g.file===f)))
      throw Error('Inline media markers must match reviewed graphic files exactly.');
  }
  if(!d.approved || d.draft) throw Error('Move unapproved work to local/drafts before building.');
  if(d.description.startsWith('Replace this sentence') || !body.replace(/<!--[^]*?-->|^#.*$/gm,'').trim())
    throw Error('Finish the template and summary before approval.');
  if(/!\[|<\/?[a-z][^>]*>|\]\(\s*(?!https:\/\/|#)/i.test(body.replace(/<!--[^]*?-->/g,'')))
    throw Error('Use the media fields for images and HTTPS or #section links in Markdown. Raw HTML is disabled.');
}
export const published = () => fs.globSync('src/content/*/*.md').map(path=>({path,...readEntry(path)}));
