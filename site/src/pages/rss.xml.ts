import { getCollection } from 'astro:content';
const escape = (s:string) => s.replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&apos;'}[c]!));
export async function GET(){
  const posts=(await getCollection('blog',p=>!p.data.draft)).sort((a,b)=>b.data.date.valueOf()-a.data.date.valueOf());
  const body=`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>Yu Liu — Writing</title><link>https://yuliublog.com/writing/</link><description>Personal notes on machine learning, engineering, and building things.</description><language>en-us</language><atom:link href="https://yuliublog.com/rss.xml" rel="self" type="application/rss+xml"/>${posts.map(p=>`<item><title>${escape(p.data.title)}</title><link>https://yuliublog.com/blog/${p.data.slug}/</link><guid>https://yuliublog.com/blog/${p.data.slug}/</guid><pubDate>${p.data.date.toUTCString()}</pubDate><description>${escape(p.data.description)}</description></item>`).join('')}</channel></rss>`;
  return new Response(body,{headers:{'Content-Type':'application/rss+xml; charset=utf-8'}});
}
