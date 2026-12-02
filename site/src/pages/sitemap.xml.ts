import { getCollection } from 'astro:content';
export async function GET(){
  const posts=await getCollection('blog',p=>!p.data.draft);
  const paths=['/','/about/','/writing/','/research/','/library/','/bayes/',...posts.map(p=>`/blog/${p.data.slug}/`)];
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map(path=>`<url><loc>https://yuliublog.com${path}</loc></url>`).join('')}</urlset>`,{headers:{'Content-Type':'application/xml; charset=utf-8'}});
}
