import {visual} from './article-visuals.mjs';
import {typography} from './article-typography.mjs';
export const escapeHtml = value => String(value).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const e=escapeHtml, origin='https://www.rrstudio.online';
// Running text accepts [label](/path/) links; everything else is escaped.
const inline = text => e(text).replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g,'<a href="$2">$1</a>');
export const articlePath = article => article.path;
const date=(value,lang)=>new Intl.DateTimeFormat(lang==='fr'?'fr-FR':'en-GB',{day:'numeric',month:'long',year:'numeric',timeZone:'Europe/Paris'}).format(new Date(`${value}T12:00:00+01:00`));
export function readingTime(a) {
  const words=[...a.intro,...a.sections.flatMap(s=>[s.title,...s.paragraphs,...(s.list||[]),s.quote||'',...(s.after||[]),s.note||''])].join(' ').split(/\s+/).length;
  return Math.max(1,Math.ceil(words/200));
}
export const PullQuote=text=>`<blockquote class="ie-pullquote"><p>${e(text)}</p></blockquote>`;
export function RichText(s,a) {
  return `<div class="ie-copy">${s.paragraphs.map(p=>`<p>${inline(p)}</p>`).join('')}${s.list?`<ul>${s.list.map(t=>`<li>${e(t)}</li>`).join('')}</ul>`:''}${s.quote?PullQuote(s.quote):''}${(s.after||[]).map(p=>`<p>${inline(p)}</p>`).join('')}${s.note?`<p class="ie-note">${e(s.note)}</p>`:''}${s.source?`<p class="ie-source"><a href="${a.sources[s.source[0]]}">${e(s.source[1])} — OpenAI <span aria-hidden="true">↗</span></a></p>`:''}</div>`;
}
export function ModularSection(s,a) {
  return `<section class="svc-group ie-service-section" aria-labelledby="${s.id}"><div class="svc-row"><div><p class="ie-service-label">${e(s.label||'')}</p><h2 id="${s.id}">${e(s.title)}</h2></div>${RichText(s,a)}</div>${a.guide?'':visual(s.visual,a.language)}</section>`;
}
export function ArticleCTA(s,a) {
  return `<section class="svc-group svc-cta" aria-labelledby="${s.id}"><h2 class="svc-title" id="${s.id}">${e(s.title)}</h2>${RichText(s,a)}<div class="svc-cta__actions"><a class="button" href="${s.cta.href}">${e(s.cta.text)} <span aria-hidden="true">↗</span></a></div></section>`;
}
export function renderArticle(a,{header,footer}) {
  const fr=a.language==='fr', path=articlePath(a), canonical=origin+path, minutes=readingTime(a);
  const copy=fr?{points:'En bref',breadcrumb:'Fil d’Ariane',home:'/fr/',time:'min de lecture',published:'Publié le',updated:'Mis à jour le',inArticle:'Dans cet article',explore:'Explorer les usages',related:'Pour aller plus loin',sources:'Fonctionnalités vérifiées dans les sources OpenAI le',availability:'Leur disponibilité peut évoluer selon le compte et les applications.',languages:'Langue de l’article',imageAlt:'De la conversation à l’action : Gmail, inventaire et Google Drive reliés à ChatGPT, puis une sélection en PDF'}:{points:'In short',breadcrumb:'Breadcrumb',home:'/',time:'min read',published:'Published',updated:'Updated',inArticle:'In this article',explore:'Explore the uses',related:'Further reading',sources:'Features checked against official OpenAI sources on',availability:'Availability may vary by account and application.',languages:'Article language',imageAlt:'From conversation to action: Gmail, inventory and Google Drive connected to ChatGPT, then a PDF selection'};
  const chapterLabels=fr?['Connecter','Rechercher','Automatiser','Déléguer','Organiser','Protéger']:['Connect','Search','Automate','Delegate','Organise','Protect'];
  const langs=Object.entries(a.translations).map(([lang,url])=>lang===a.language?`<span aria-current="page">${lang.toUpperCase()}</span>`:`<a href="${url}" hreflang="${lang}" lang="${lang}">${lang.toUpperCase()}</a>`).join(' · ');
  const body=`<article class="ie-article"><header class="svc-head"><nav class="svc-crumb" aria-label="${copy.breadcrumb}"><a href="${copy.home}">Studio</a><span aria-hidden="true">/</span>${a.guide?'<a href="/fr/guides/">Guides</a><span aria-hidden="true">/</span>':''}<span aria-current="page">${e(a.category)}</span></nav><h1>${e(a.title)} <span class="ie-title-note">${e(a.subtitle)}</span></h1>${a.intro.map(p=>`<p class="svc-lead">${e(p)}</p>`).join('')}<div class="ie-points"><p>${copy.points}</p><ul>${a.points.map(([label,text])=>`<li><strong>${e(label)}</strong><span>${e(text)}</span></li>`).join('')}</ul></div><div class="ie-byline"><p class="svc-note ie-article-meta"><a href="${a.author.url}" rel="author">${e(a.author.name)}</a> · ${minutes} ${copy.time}</p><p class="svc-note ie-article-dates">${copy.published} <time datetime="${a.published}">${date(a.published,a.language)}</time> · ${copy.updated} <time datetime="${a.updated}">${date(a.updated,a.language)}</time></p>${a.guide?'':`<nav class="svc-note article-languages" aria-label="${copy.languages}">${langs}</nav>`}</div></header>${a.guide?'':`<div class="svc-stage ie-cover-stage">${visual('hero',a.language)}</div>`}<nav class="ie-chapters" aria-label="${copy.inArticle}"><span>${copy.explore}</span><div>${a.sections.slice(0,-1).map((s,i)=>`<a href="#${s.id}">${e(s.label && a.guide ? s.label : chapterLabels[i])} <span aria-hidden="true">↗</span></a>`).join('')}</div></nav>${a.sections.map(s=>s.type==='ArticleCTA'?ArticleCTA(s,a):ModularSection(s,a)).join('\n')}<aside class="svc-group svc-related ie-article-sources" aria-labelledby="related-title"><h2 class="svc-title" id="related-title">${copy.related}</h2><ul>${a.related.map(([text,url])=>`<li><a href="${url}">${e(text)} <span aria-hidden="true">↗</span></a></li>`).join('')}</ul>${a.guide?'':`<p>${copy.sources} ${date(a.checked,a.language)}. ${copy.availability}</p>`}</aside></article>`;
  const image=a.guide?origin+a.cover:origin+`/images/og-chatgpt${fr?'-fr':''}.png`;
  const articleSchema={'@context':'https://schema.org','@type':'Article','@id':canonical+'#article',headline:a.seoTitle,description:a.description,inLanguage:a.language,datePublished:a.published+'T12:00:00+01:00',dateModified:a.updated+'T12:00:00+01:00',author:{'@type':a.author.type,'@id':origin+'/#organization',name:a.author.name,url:origin+a.author.url},publisher:{'@type':'Organization','@id':origin+'/#organization',name:'R.R Studio',url:origin},mainEntityOfPage:canonical,image,isAccessibleForFree:true,timeRequired:`PT${minutes}M`,citation:Object.values(a.sources)};
  const breadcrumb={'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[['R.R Studio',copy.home],...(a.guide?[['Guides','/fr/guides/']]:[]),[a.title,path]].map(([name,url],i)=>({'@type':'ListItem',position:i+1,name,item:origin+url}))};
  return `<!doctype html>
<!-- Generated by scripts/generate-article.mjs from content/articles. -->
<html lang="${a.language}"><head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${e(a.seoTitle)}</title><meta name="description" content="${e(a.description)}" /><link rel="canonical" href="${canonical}" />
${Object.entries(a.translations).map(([lang,url])=>`<link rel="alternate" hreflang="${lang}" href="${origin}${url}" />`).join('\n')}
<meta property="og:type" content="article" /><meta property="og:site_name" content="R.R Studio" /><meta property="og:locale" content="${fr?'fr_FR':'en_US'}" />${a.guide?'':`<meta property="og:locale:alternate" content="${fr?'en_US':'fr_FR'}" />`}
<meta property="og:title" content="${e(a.seoTitle)}" /><meta property="og:description" content="${e(a.description)}" /><meta property="og:url" content="${canonical}" /><meta property="og:image" content="${image}" /><meta property="og:image:alt" content="${e(a.guide?a.seoTitle:copy.imageAlt)}" />
<meta property="article:published_time" content="${a.published}T12:00:00+01:00" /><meta property="article:modified_time" content="${a.updated}T12:00:00+01:00" /><meta property="article:author" content="${origin}${a.author.url}" />
<meta name="twitter:card" content="summary_large_image" /><meta name="twitter:title" content="${e(a.seoTitle)}" /><meta name="twitter:description" content="${e(a.description)}" /><meta name="twitter:image" content="${image}" />
<link rel="icon" type="image/png" href="/favicon.png" /><link rel="preconnect" href="https://fonts.googleapis.com" /><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin /><link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500&display=swap" rel="stylesheet" />
<script type="module" src="/src/article.js"></script>
${[articleSchema,breadcrumb].map(s=>`<script type="application/ld+json">${JSON.stringify(s).replace(/</g,'\\u003c')}</script>`).join('\n')}
</head><body class="cat-page svc-page article-page">${header}<main id="article-main" class="svc">${typography(body,a.language)}</main>${footer}</body></html>\n`;
}
