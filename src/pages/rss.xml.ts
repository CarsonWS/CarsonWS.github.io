import {all,route,link} from '../lib/work';
import {escape,xml} from '../lib/xml';
import p from '../config/profile.json';
export async function GET(){
  const home=new URL(link('writing/'),import.meta.env.SITE);
  const items=(await all()).filter(x=>x.data.category==='writing' || x.data.alsoWriting).map(({data:d})=>{
    const url=new URL(route(d),home);
    return `<item><title>${escape(d.title)}</title><link>${url}</link><guid>${url}</guid><description>${escape(d.description)}</description><pubDate>${new Date(d.date).toUTCString()}</pubDate></item>`;
  });
  return xml(`<rss version="2.0"><channel><title>${escape(p.displayName)} · Writing</title><link>${home}</link><description>Soccer writing and research</description>${items.join('')}</channel></rss>`);
}
