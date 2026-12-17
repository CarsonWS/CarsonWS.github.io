import {all,route,link,sections} from '../lib/work';
import {xml} from '../lib/xml';
export async function GET(){
  const paths=[...['','work/','about/','resume/',...Object.keys(sections).map(k=>k+'/')].map(link),...(await all()).map(w=>route(w.data))];
  return xml('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+paths.map(path=>'<url><loc>'+new URL(path,import.meta.env.SITE)+'</loc></url>').join('')+'</urlset>');
}
