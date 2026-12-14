import guides from '../content/articles/guides.fr.mjs';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import french from '../content/articles/chatgpt-galerie-art.fr.mjs';
import english from '../content/articles/chatgpt-art-galleries.en.mjs';
import {renderArticle} from './lib/article-template.mjs';
const root=fileURLToPath(new URL('../',import.meta.url)), articles=[{...french,related:[...french.related,...guides.map(g=>[g.title+' '+g.subtitle,g.path])]},english,...guides];
for(const a of articles) {
  const fr=a.language==='fr';
  const home=await readFile(path.join(root,fr?'fr/index.html':'index.html'),'utf8');
  const switchLanguage=html=>html.replace(/href="[^"]*" hreflang="(fr|en)"/g,(_,lang)=>`href="${a.translations[lang]||'/'}" hreflang="${lang}"`);
  const header=switchLanguage(home.slice(home.indexOf('    <header class="header">'),home.indexOf('    <main')).replace('href="#top"',`href="${fr?'/fr/':'/'}"`));
  const start=home.indexOf('    <footer class="big-footer');
  const footer=switchLanguage(home.slice(start,home.indexOf('    </footer>',start)+13));
  if(!header.includes('mobile-menu')||!footer.includes('big-footer--statement'))throw new Error('Site chrome missing');
  const dir=path.join(root,a.path);await mkdir(dir,{recursive:true});
  await writeFile(path.join(dir,'index.html'),renderArticle(a,{header,footer}));
}
const sitemapPath=path.join(root,'public/sitemap.xml');
let sitemap=await readFile(sitemapPath,'utf8');
sitemap=sitemap.replace(/\s*<!-- (?:Insights|ChatGPT article):start -->[\s\S]*?<!-- (?:Insights|ChatGPT article):end -->/g,'');
const entries=articles.map(a=>`  <url><loc>https://www.rrstudio.online${a.path}</loc><lastmod>${a.updated}</lastmod></url>`);
sitemap=sitemap.replace('</urlset>',`  <!-- ChatGPT article:start -->\n${entries.join('\n')}\n  <!-- ChatGPT article:end -->\n</urlset>`);
await writeFile(sitemapPath,sitemap);
const configPath=path.join(root,'vercel.json'),config=JSON.parse(await readFile(configPath,'utf8'));
config.rewrites=(config.rewrites||[]).filter(r=>!r.source.startsWith('/insights'));
for(const a of articles) {
 const source=a.path.slice(0,-1);
 if(!config.rewrites.some(r=>r.source===source))config.rewrites.push({source,destination:a.path+'index.html'});
}
const legacy=['/insights','/insights/','/insights/chatgpt-galerie-art','/insights/chatgpt-galerie-art/'];
config.redirects=(config.redirects||[]).filter(r=>!legacy.includes(r.source));
for(const source of legacy)config.redirects.push({source,destination:french.path,permanent:true});
await writeFile(configPath,JSON.stringify(config,null,2)+'\n');
// Local Vite serves these redirects too. No index or listing remains.
const redirect=`<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="robots" content="noindex"><link rel="canonical" href="https://www.rrstudio.online${french.path}"><meta http-equiv="refresh" content="0;url=${french.path}"><title>ChatGPT et les galeries d’art.</title><script>location.replace(${JSON.stringify(french.path)}+location.search+location.hash)</script></head><body><a href="${french.path}">ChatGPT et les galeries d’art.</a></body></html>`;
for(const p of ['insights/index.html','insights/chatgpt-galerie-art/index.html'])await writeFile(path.join(root,p),redirect);
console.log('Generated articles and gallery guides.');
