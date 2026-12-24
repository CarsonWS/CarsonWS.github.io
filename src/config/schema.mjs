import { z } from 'zod';

export const categories = {
  scouting:'scouting', recruitment:'scouting', tactics:'tactics', video:'tactics',
  data:'data', writing:'writing', projects:'projects'
};
export const statuses = ['Completed','In active development','Prototype','Planned','Archived'];
const string = z.string().trim().min(1);
const optional = string.optional();
const list = z.array(string).default([]);
const https = z.url({protocol:/^https$/});
export const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const date = z.preprocess(v=>v instanceof Date ? v.toISOString().slice(0,10) : v, z.iso.date());
export const file = z.string().regex(/^[a-zA-Z0-9][a-zA-Z0-9_-]*\.[a-z0-9]+$/);
export const picture = file.regex(/\.(jpg|jpeg|png|webp|avif)$/);
const graphic = z.strictObject({
  file:picture, alt:string, title:optional, caption:optional, credit:optional,
  download:z.boolean().default(false)
});
const video = z.strictObject({
  kind:z.enum(['link','youtube','vimeo','local']), src:string, caption:string, credit:optional,
  start:z.number().int().nonnegative().default(0), captions:file.regex(/\.vtt$/).optional(),
  explanation:optional
}).superRefine((v,c)=>{
  const valid = v.kind==='local' ? file.regex(/\.(mp4|webm)$/).safeParse(v.src).success :
    v.kind==='youtube' ? /^[a-zA-Z0-9_-]{11}$/.test(v.src) :
    v.kind==='vimeo' ? /^\d+$/.test(v.src) : https.safeParse(v.src).success;
  if(!valid) c.addIssue({code:'custom', message:'Use a local filename, approved embed ID or HTTPS source link.'});
});
export const entry = z.strictObject({
  title:string, slug, description:string, subtitle:optional,
  category:z.enum(Object.keys(categories)), type:optional,
  date, updated:date.optional(), period:optional,
  draft:z.boolean().default(true), approved:z.boolean().default(false), featured:z.boolean().default(false),
  featuredOrder:z.number().int().positive().optional(),
  tags:list, skills:list, topics:list, subject:optional, player:optional, club:optional,
  competition:optional, position:optional, status:z.enum(statuses).optional(),
  repository:https.optional(), demo:https.optional(), technologies:list,
  cover:graphic.optional(), graphics:z.array(graphic).default([]), comparison:z.tuple([graphic,graphic]).optional(),
  videos:z.array(video).default([]), pdf:file.regex(/\.pdf$/).optional(),
  chart:z.strictObject({title:string, description:string, unit:z.string().default(''),
    values:z.array(z.strictObject({label:string,value:z.number().nonnegative()})).min(1)}).optional(),
  methodology:optional, interpretation:optional, findings:list, strengths:list, development:list,
  tacticalFit:optional, recruitmentImplications:optional, toc:z.boolean().default(false),
  sources:z.array(z.strictObject({label:string, url:https.optional()})).default([]),
  inlineMedia:z.boolean().default(false), exactByline:optional, alsoWriting:z.boolean().default(false),
  related:z.array(slug).default([])
}).superRefine((v,c)=>{
  const issue = message=>c.addIssue({code:'custom',message});
  if(v.category==='projects' && !v.status) issue('Project status required');
  if(v.category!=='projects' && (v.status || v.repository || v.demo || v.technologies.length)) issue('Project fields belong to projects only');
  if(v.updated && v.updated<v.date) issue('Update precedes publication');
  if(v.draft && v.approved) issue('A draft cannot be approved');
});
