import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
import {createHash} from 'node:crypto';
import galleryArticles from '../content/articles/guides.fr.mjs';
import french from '../content/articles/chatgpt-galerie-art.fr.mjs';
import english from '../content/articles/chatgpt-art-galleries.en.mjs';
import {renderArticle} from './lib/article-template.mjs';
import {guideRoutes} from '../content/guides/routes.mjs';
import frGuides from '../content/guides/fr.mjs';
import enGuides from '../content/guides/en.mjs';
import {renderGuide, comparisonCsv, updated} from './lib/guide-template.mjs';
import {products, hosted, liquidArtwork, legacyMailRoutes, productUrl} from '../content/software/catalogue.mjs';
import {legacyPersonalRoutes, planRoutes} from "../content/software/plans.mjs";
import {renderPlans, offers, portfolio, taskFan, softwareFooter, renderSoftware} from './lib/software-template.mjs';
import aiPage, {aiRoutes, updated as aiUpdated} from '../content/pages/ai-galleries.mjs';
import {renderAiPage} from './lib/ai-template.mjs';
import {renderHeader} from './lib/nav-template.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const pages = [french, english, ...galleryArticles];
const sitemapPath = path.join(root, 'public/sitemap.xml');
let sitemap = await readFile(sitemapPath, 'utf8');
sitemap = sitemap.replace(/\s*<!-- (?:Insights|ChatGPT article|Guides|Generated):start -->[\s\S]*?<!-- (?:Insights|ChatGPT article|Guides|Generated):end -->/g,'');

// Keep the handwritten pages and generated pages on the same product catalogue.
function fill(html, name, content, indent) {
  const marker = new RegExp(`<!-- ${name} -->[\\s\\S]*?<!-- /${name} -->`);
  if (!marker.test(html)) throw new Error('Missing template marker: ' + name);
  return html.replace(marker, () => `<!-- ${name} -->\n${indent}${content}\n${indent}<!-- /${name} -->`);
}

function studioFooter(lang) {
  const fr = lang === 'fr';
  const home = fr ? '/fr/' : '/';
  const article = fr ? french : english;
  const links = [
    [home + 'approach/', fr ? 'Notre approche' : 'Our approach'],
    [home + 'what-we-do/', fr ? 'Tous les services' : 'All services'],
    [home + 'use-cases/', fr ? 'Cas d’usage' : 'Use cases'],
    [aiRoutes[lang], fr ? 'L’IA pour les galeries d’art' : 'AI for art galleries'],
    [guideRoutes.index[lang], fr ? 'Tous les guides' : 'All guides'],
    [guideRoutes.website[lang], fr ? 'Prix d’un site de galerie' : 'Gallery website costs'],
    [guideRoutes.inventory[lang], fr ? 'Alternatives à Artlogic' : 'Artlogic alternatives'],
    [article.path, fr ? 'ChatGPT et les galeries d’art' : 'ChatGPT and art galleries'],
  ];
  return `<div>
          <p class="big-footer__group">${fr ? 'Studio et guides' : 'Studio and guides'}</p>
          ${links.map(([href, label]) => `<a href="${href}">${label}</a>`).join('\n          ')}
        </div>`;
}

for (const [, url] of sitemap.matchAll(/<loc>(.*?)<\/loc>/g)) {
  const route = new URL(url).pathname;
  const lang = route.startsWith('/fr/') ? 'fr' : 'en';
  const file = path.join(root, route, 'index.html');
  const before = await readFile(file, 'utf8');
  let html = fill(before, 'software-links', softwareFooter(lang), '            ');
  html = fill(html, 'studio-links', studioFooter(lang), '        ');
  const other = html.match(/href="([^"]*)" hreflang="(?:fr|en)" aria-label/)[1];
  html = html.replace(/<header class="header">[\s\S]*?<\/header>/, () => renderHeader({lang, route, other}));
  if (route === '/' || route === '/fr/') {
    html = fill(html, 'portfolio', portfolio(lang), '      ');
    html = fill(html, 'offers', offers(lang), '      ');
    html = fill(html, 'tasks', taskFan(lang), '      ');
    const options = products.map(({name}) =>
      `<label class="access-tool"><input type="checkbox" name="tools" value="${name}" /><span>${name}</span></label>`);
    html = fill(html, 'software-options', options.join('\n          '), '          ');
  }
  if (before !== html) await writeFile(file, html);
}

async function writePage(route, html) {
  const dir = path.join(root, route);
  await mkdir(dir, {recursive: true});
  await writeFile(path.join(dir, 'index.html'), html);
}

for (const article of [french, english]) {
  const lang = article.language;
  const fr = lang === 'fr';
  const guides = fr ? frGuides : enGuides;
  const home = await readFile(path.join(root, fr ? 'fr/index.html' : 'index.html'), 'utf8');
  const start = home.indexOf('    <footer class="big-footer');
  const footer = home.slice(start, home.indexOf('    </footer>', start) + 13);
  if (!footer.includes('big-footer--statement')) throw new Error('Site chrome missing');

  function chrome(translations) {
    const localize = html => html.replace(/href="[^"]*" hreflang="(fr|en)"/g,
      (_, locale) => `href="${translations[locale]}" hreflang="${locale}"`);
    const other = translations[fr ? 'en' : 'fr'];
    return {header: '    ' + renderHeader({lang, route: translations[lang], other}) + '\n', footer: localize(footer)};
  }

  const related = fr ? [...article.related, ...galleryArticles.map(g => [g.title + ' ' + g.subtitle, g.path])] : article.related;
  await writePage(article.path, renderArticle({...article, related}, chrome(article.translations)));
  if (fr) {
    for (const guide of galleryArticles) {
      await writePage(guide.path, renderArticle(guide, chrome({...guide.translations, en: guideRoutes.index.en})));
    }
  }
  await writePage(aiRoutes[lang], renderAiPage({lang, page: aiPage[lang], home, ...chrome(aiRoutes)}));
  pages.push({path: aiRoutes[lang], updated: aiUpdated});
  await writePage(planRoutes[lang], renderPlans({lang, ...chrome(planRoutes)}));
  const destination = (fr ? '/fr/' : '/') + '#membership';
  await writePage(legacyPersonalRoutes[lang], `<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="robots" content="noindex">
<meta http-equiv="refresh" content="0;url=${destination}"><title>Studio Membership</title></head>
<body><a href="${destination}">Studio Membership</a></body></html>\n`);
  pages.push({path: planRoutes[lang], updated: '2026-12-23'});
  for (const product of hosted) {
    const translations = {en: productUrl(product, 'en'), fr: productUrl(product, 'fr')};
    await writePage(translations[lang], renderSoftware({product, lang, ...chrome(translations)}));
    pages.push({path: translations[lang], updated: '2026-12-13'});
  }
  for (const [key, routes] of Object.entries(guideRoutes)) {
    await writePage(routes[lang], renderGuide({lang, key, guides, chatgpt: article, articles: fr ? galleryArticles : [], ...chrome(routes)}));
    pages.push({path: routes[lang], updated});
  }
  await writeFile(path.join(root, `public/samples/gallery-software-${lang}.csv`), comparisonCsv(guides.inventory, lang));
}

const entries=pages.map(a=>`  <url><loc>https://www.rrstudio.online${a.path}</loc><lastmod>${a.updated}</lastmod></url>`);
sitemap=sitemap.replace('</urlset>',`  <!-- Generated:start -->\n${entries.join('\n')}\n  <!-- Generated:end -->\n</urlset>`);

// Date each page by its own text, so a new menu or footer does not count as an update.
const datesPath=path.join(root,'content/page-dates.json');
const dates=JSON.parse(await readFile(datesPath,'utf8'));
const today=new Date().toISOString().slice(0,10);
for (const [, url] of sitemap.matchAll(/<loc>(.*?)<\/loc>/g)) {
  const route=new URL(url).pathname;
  const html=await readFile(path.join(root,route,'index.html'),'utf8');
  const text=(html.match(/<main[\s\S]*<\/main>/)||[html])[0]
    .replace(/<(header|footer|script|style|svg)\b[\s\S]*?<\/\1>/g,'').replace(/<[^>]+>/g,'').replace(/\s+/g,'');
  const hash=createHash('sha1').update(text).digest('hex').slice(0,12);
  if (dates[route]?.hash!==hash) dates[route]={hash,date:dates[route]?.hash===''?dates[route].date:today};
  sitemap=sitemap.replace(new RegExp(`(<loc>${url}</loc>)(?:\\s*<lastmod>[^<]*</lastmod>)?`),`$1<lastmod>${dates[route].date}</lastmod>`);
}
await writeFile(datesPath,JSON.stringify(dates,null,2)+'\n');
await writeFile(sitemapPath,sitemap);
const configPath=path.join(root,'vercel.json'),config=JSON.parse(await readFile(configPath,'utf8'));
const mailRedirects = Object.entries(legacyMailRoutes).flatMap(([lang, route]) =>
  [route.slice(0, -1), route, route + 'index.html'].map(source => ({
    source, destination: productUrl(liquidArtwork, lang), permanent: true,
  })));
const mailSources = new Set(mailRedirects.map(({source}) => source));
config.rewrites=(config.rewrites||[]).filter(r=>!r.source.startsWith('/insights') && !mailSources.has(r.source));
for(const a of pages) {
 const source=a.path.slice(0,-1);
 if(!config.rewrites.some(r=>r.source===source))config.rewrites.push({source,destination:a.path+'index.html'});
}
const legacy=['/insights','/insights/','/insights/chatgpt-galerie-art','/insights/chatgpt-galerie-art/'];
config.redirects=(config.redirects||[]).filter(r=>!legacy.includes(r.source) && !mailSources.has(r.source));
for(const source of legacy)config.redirects.push({source,destination:french.path,permanent:true});
config.redirects.push(...mailRedirects);
await writeFile(configPath,JSON.stringify(config,null,2)+'\n');
// Local Vite serves these redirects too.
const redirect=`<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="robots" content="noindex"><link rel="canonical" href="https://www.rrstudio.online${french.path}"><meta http-equiv="refresh" content="0;url=${french.path}"><title>ChatGPT et les galeries d’art.</title><script>location.replace(${JSON.stringify(french.path)}+location.search+location.hash)</script></head><body><a href="${french.path}">ChatGPT et les galeries d’art.</a></body></html>`;
for(const p of ['insights/index.html','insights/chatgpt-galerie-art/index.html'])await writeFile(path.join(root,p),redirect);
for (const [lang, route] of Object.entries(legacyMailRoutes)) {
  const destination = productUrl(liquidArtwork, lang);
  const label = (lang === 'fr' ? 'Découvrir ' : 'Explore ') + liquidArtwork.name;
  await writePage(route, `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <meta http-equiv="refresh" content="0;url=${destination}">
  <link rel="canonical" href="${destination}">
  <title>${liquidArtwork.name}</title>
</head>
<body><a href="${destination}">${label}</a></body>
</html>
`);
}
console.log('Generated bilingual software pages, articles, guides and comparison sheets.');
