import {link} from '../lib/work';
export function GET(){
 return new Response('User-agent: *\nAllow: /\nSitemap: '+new URL(link('sitemap.xml'),import.meta.env.SITE)+'\n');
}
