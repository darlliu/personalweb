import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
const root = path.resolve('dist');
const files = [];
async function walk(dir) { for (const item of await readdir(dir,{withFileTypes:true})) { const file=path.join(dir,item.name); if(item.isDirectory()) await walk(file); else files.push(file); } }
await walk(root);
const htmlFiles = files.filter(f=>f.endsWith('.html'));
const errors = [];
for (const file of htmlFiles) {
  const html = await readFile(file,'utf8');
  assert.ok(!/\b(?:go\/[-\w]+|cl\/\d{7,}|b\/\d{7,})/i.test(html),`Internal evidence reference in ${file}`);
  if (!file.includes(`${path.sep}bayes_app${path.sep}`) && !/http-equiv="refresh"/i.test(html)) {
    if ((html.match(/<h1(?:\s|>)/g)||[]).length!==1) errors.push(`${file}: expected one main heading`);
    if (!html.includes('rel="canonical"')) errors.push(`${file}: missing canonical URL`);
    for (const match of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) { try { JSON.parse(match[1]); } catch { errors.push(`${file}: invalid structured data`); } }
  }
  for (const match of html.matchAll(/(?:href|src)="([^"#]+)"/g)) {
    const href = match[1].split(/[?#]/)[0];
    if (!href || /^(https?:|data:|mailto:|tel:|\/\/)/.test(href)) continue;
    const resolved = path.resolve(href.startsWith('/') ? root : path.dirname(file), `.${href.startsWith('/')?href:'/'+href}`);
    if (!resolved.startsWith(root+path.sep) && resolved!==root) { errors.push(`${file}: escaping asset path ${href}`); continue; }
    try { const info=await stat(resolved); if(info.isDirectory()) await stat(path.join(resolved,'index.html')); } catch { errors.push(`${path.relative(root,file)}: missing ${href}`); }
  }
}
const pdfFiles=files.filter(f=>f.includes(`${path.sep}pdf${path.sep}`)&&f.endsWith('.pdf'));
assert.equal(pdfFiles.length,16,'Expected 15 research PDFs plus public resume');
for(const file of pdfFiles){const buf=await readFile(file);assert.equal(buf.subarray(0,5).toString(),'%PDF-',`Invalid PDF ${file}`);assert.ok(buf.length<=25*1024*1024,`File exceeds Cloudflare Pages limit: ${file}`);}
const wasm=await readFile(path.join(root,'bayes_app/engine.wasm'));
assert.ok(WebAssembly.validate(wasm),'Invalid preserved WebAssembly module');
const redirects=await readFile(path.join(root,'_redirects'),'utf8');
assert.ok(redirects.includes('/papers /research/ 301'));
assert.ok(redirects.includes('/notes/* /writing/ 301'));
const rss=await readFile(path.join(root,'rss.xml'),'utf8');
const sitemap=await readFile(path.join(root,'sitemap.xml'),'utf8');
assert.ok(rss.includes('/blog/vibe-coding-wasm/'));
assert.ok(sitemap.includes('https://yuliublog.com/research/'));
assert.ok(!sitemap.includes('https://yuliublog.com/notes/'));
assert.ok(!files.some(f => /private-notes|transcription|20261121_151\d{3}\.jpg|20261201_195\d{3}\.jpg/i.test(f)), 'Private notes or source photos must never be deployed');
assert.equal(errors.length,0,errors.join('\n'));
console.log(`Verified ${htmlFiles.length} HTML pages, internal links/assets, ${pdfFiles.length} PDFs, WebAssembly, redirects, RSS, sitemap, and structured data.`);
