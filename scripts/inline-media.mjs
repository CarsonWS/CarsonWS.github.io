import {base} from './location.mjs';
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const ordinary=/^\[\[figure:([a-z0-9-]+):([a-zA-Z0-9_-]+\.png)\]\]$/;
const premium=/^\[\[premium:([a-z0-9-]+)\]\]$/;
export const premiumParts=['premium-header.png','premium-bundesliga.png','premium-laliga.png','premium-ligue1.png','premium-epl.png','premium-seriea.png','premium-note.png'];
export function mediaMarker(value) {
 const f=ordinary.exec(value);if(f)return {slug:f[1],files:[f[2]],kind:'figure'};
 const p=premium.exec(value);if(p)return {slug:p[1],files:premiumParts,kind:'premium'};
 return null;
}
export function inlineMediaHTML(marker,graphics,resolve=(slug,file)=>base.replace(/\/$/,'')+'/media/'+slug+'/'+file) {
 const map=new Map(graphics.map(g=>[g.file,g]));
 function img(name,link=true) {
  const g=map.get(name);
  if(!g)throw Error('Unregistered inline graphic: '+name);
  const src=esc(resolve(marker.slug,name));
  const picture='<img src="'+src+'" alt="'+esc(g.alt)+'" loading="lazy" decoding="async">';
  return link?'<a class="inline-enlarge" href="'+src+'" target="_blank" rel="noopener" aria-label="Enlarge '+esc(g.alt)+'">'+picture+'</a>':picture;
 }
 if(marker.kind==='figure') return '<figure class="article-inline-figure">'+img(marker.files[0])+'</figure>';
 const [heading,...rest]=marker.files, note=rest.pop();
 return '<figure class="article-inline-figure premium-grid">'+img(heading,false)+'<div class="premium-row premium-row-two">'+rest.slice(0,2).map(x=>img(x)).join('')+'</div><div class="premium-row premium-row-three">'+rest.slice(2).map(x=>img(x)).join('')+'</div>'+img(note,false)+'</figure>';
}

export function renderInlineArticle(body,slug,graphics,resolve) {
 return body.trim().split(/\n\s*\n/).map(block=>{
   const marker=mediaMarker(block);
   if(marker){if(marker.slug!==slug)throw Error('Inline media slug mismatch');return inlineMediaHTML(marker,graphics,resolve);}
   const h=/^(#{2,3}) (.*)$/.exec(block);
   if(h)return '<h'+h[1].length+'>'+esc(h[2])+'</h'+h[1].length+'>';
   const link=/^\[(.+)\]\((https:\/\/[^)]+)\)$/.exec(block);
   if(link)return '<p><a href="'+esc(link[2])+'">'+esc(link[1])+'</a></p>';
   return '<p'+(/^Figure \d+[a-z]?\./.test(block)?' class="article-inline-caption"':'')+'>'+esc(block)+'</p>';
 }).join('');
}
