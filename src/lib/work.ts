import {getCollection, type CollectionEntry} from 'astro:content';
import sections from '../config/sections.json';
import {categories} from '../config/schema.mjs';
export {sections};
export type Section = keyof typeof sections;
export type Work = CollectionEntry<'work'>;
export type Data = Work['data'];
export const link=(path='')=>import.meta.env.BASE_URL.replace(/\/$/,'')+'/'+path.replace(/^\//,'');
export const section=(d:Data)=>categories[d.category as keyof typeof categories] as Section;
export const route=(d:Data)=>link(section(d)+'/'+d.slug+'/');
export const asset=(slug:string,name:string)=>link('media/'+slug+'/'+name);
export const prettyDate=(date:string)=>new Date(date+'T00:00:00Z').toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric',timeZone:'UTC'});
export async function all(){
  return (await getCollection('work',({data})=>data.approved===true && data.draft===false))
    .sort((a,b)=>b.data.date.localeCompare(a.data.date));
}
export function related(item:Work,items:Work[]){
  const d=item.data;
  return items.filter(x=>x.id!==item.id).map(x=>{
    const i=d.related.indexOf(x.data.slug);
    const score=i>=0 ? 1000-i : Number(section(x.data)===section(d))+
      (d.subject && d.subject===x.data.subject?4:0)+(d.player && d.player===x.data.player?4:0)+
      d.tags.filter((tag:string)=>x.data.tags.includes(tag)).length*2;
    return {x,score};
  }).filter(r=>r.score>0).sort((a,b)=>b.score-a.score).slice(0,3).map(r=>r.x);
}
