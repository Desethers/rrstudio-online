// Editorial page on AI in galleries. Its illustrations are the Workshop scenes of the home page, its offers the home cards.
import { aiRoutes, published, updated } from "../../content/pages/ai-galleries.mjs";
import { offers } from "./software-template.mjs";
import { typography } from "./article-typography.mjs";

const origin = "https://www.rrstudio.online";
const e = (text) => String(text).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const link = /\[([^\]]+)\]\(([^)\s]+)\)/g;
const rich = (text) => e(text).replace(link, (_, label, href) =>
  `<a href="${href}"${href.startsWith("http") ? ' target="_blank" rel="noopener noreferrer"' : ""}>${label}</a>`);
const plain = (text) => text.replace(link, "$1");
const paragraphs = (list) => list.map((text) => `<p>${rich(text)}</p>`).join("");

function words({ lead, brief, points, change, uses, limits, support, faq }) {
  return JSON.stringify([lead, brief, points, change, uses, limits, support, faq]).split(/\s+/).length;
}

function scenes(home) {
  const list = [...home.matchAll(/<div class="wl-scene" aria-hidden="true">([\s\S]*?)<\/div>\s*<small>/g)].map(([, scene]) => scene);
  if (list.length !== 4) throw new Error("Workshop scenes missing on the home page");
  return list;
}

function schema(lang, page) {
  const url = origin + aiRoutes[lang];
  const organization = { "@id": origin + "/#organization" };
  const offer = (name, price, unitCode) => ({
    "@type": "Offer", name, url: url + "#" + name.toLowerCase(),
    priceSpecification: { "@type": "UnitPriceSpecification", price, priceCurrency: "EUR", valueAddedTaxIncluded: true, ...(unitCode && { unitCode }) },
  });
  return { "@context": "https://schema.org", "@graph": [
    { "@type": "Article", "@id": url + "#article", headline: page.h1.join(" "), description: page.description, inLanguage: lang, mainEntityOfPage: url,
      image: origin + "/mockups/photos/visitor-silhouette.webp", datePublished: published, dateModified: updated,
      author: { "@type": "Organization", ...organization, name: "R.R Studio", url: origin }, publisher: { "@type": "Organization", ...organization, name: "R.R Studio", url: origin },
      about: page.about.map((name) => ({ "@type": "Thing", name })) },
    { "@type": "Service", "@id": url + "#service", name: page.service, url, provider: { "@type": "Organization", ...organization, name: "R.R Studio", url: origin },
      areaServed: "Worldwide", offers: [offer("Workshop", 350), offer("Membership", 700, "MON")] },
    { "@type": "FAQPage", "@id": url + "#faq", inLanguage: lang, mainEntity: page.faq.map(([name, text]) =>
      ({ "@type": "Question", name, acceptedAnswer: { "@type": "Answer", text: plain(text) } })) },
    { "@type": "BreadcrumbList", itemListElement: [["R.R Studio", lang === "fr" ? "/fr/" : "/"], [page.crumb, aiRoutes[lang]]].map(([name, path], i) =>
      ({ "@type": "ListItem", position: i + 1, name, item: origin + path })) },
  ] };
}

export function renderAiPage({ lang, page, home, header, footer }) {
  const fr = lang === "fr";
  const url = origin + aiRoutes[lang];
  const image = origin + (fr ? "/images/og-image-fr.png" : "/images/og-image.png");
  const scene = scenes(home);
  const day = (value) => new Intl.DateTimeFormat(fr ? "fr-FR" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Europe/Paris" }).format(new Date(value + "T12:00:00+01:00"));
  const minutes = Math.ceil(words(page) / 200);
  const languages = Object.entries(aiRoutes).reverse().map(([code, path]) => code === lang
    ? `<span aria-current="page">${code.toUpperCase()}</span>`
    : `<a href="${path}" hreflang="${code}" lang="${code}">${code.toUpperCase()}</a>`).join(" · ");
  const chapters = ["change", "uses", "limits", "offers", "faq"];
  // The same two columns as the Journal articles: label and title on the left, text on the right.
  const row = (id, { label, title }, text) =>
    `<div class="svc-row"><div><p class="ie-service-label">${e(label)}</p><h2 id="${id}">${e(title)}</h2></div><div class="ie-copy">${text}</div></div>`;
  const named = (list) => list.map(([title, texts]) => `<h3>${e(title)}</h3>${paragraphs([texts].flat())}`).join("");
  const support = offers(lang).replace(/<h2[\s\S]*?<\/h2>/, () => row("offers-title", page.support, paragraphs(page.support.paragraphs)));
  const body = `<main class="svc ai-page"><article class="ie-article">
<header class="svc-head">
<nav class="svc-crumb" aria-label="${fr ? "Fil d’Ariane" : "Breadcrumb"}"><a href="${fr ? "/fr/" : "/"}">Studio</a><span aria-hidden="true">/</span><span aria-current="page">${e(page.crumb)}</span></nav>
<h1>${e(page.h1[0])} <span class="ie-title-note">${e(page.h1[1])}</span></h1>
<p class="svc-lead">${e(page.lead)}</p>
<p class="svc-lead">${e(page.brief.text)}</p>
<a class="button ai-cta" href="#offers">${e(page.cta)} <span aria-hidden="true">↗</span></a>
<div class="ie-points"><p>${fr ? "En bref" : "In brief"}</p><ul>${page.points.map(([title, text]) => `<li><strong>${e(title)}</strong><span>${e(text)}</span></li>`).join("")}</ul></div>
<div class="ie-byline"><p class="svc-note ie-article-meta"><a href="${fr ? "/fr/" : "/"}#studio" rel="author">R.R Studio</a> · ${minutes} ${fr ? "min de lecture" : "min read"}</p><p class="svc-note ie-article-dates">${fr ? "Publié le" : "Published"} <time datetime="${published}">${day(published)}</time>${updated === published ? "" : ` · ${fr ? "Mis à jour le" : "Updated"} <time datetime="${updated}">${day(updated)}</time>`}</p><nav class="svc-note article-languages" aria-label="${fr ? "Langue de l’article" : "Article language"}">${languages}</nav></div>
</header>
<figure class="ai-photo">
<img src="/mockups/photos/visitor-silhouette.webp" srcset="/mockups/photos/visitor-silhouette-900.webp 900w, /mockups/photos/visitor-silhouette.webp 1800w" sizes="(max-width: 1304px) calc(100vw - 24px), 1280px" width="1800" height="2700" alt="${e(page.alt)}" />
<figcaption>Photo${fr ? " :" : ":"} <a href="https://unsplash.com/photos/B6_FTBoxkvs" target="_blank" rel="noopener noreferrer">Feodor Chistyakov, Unsplash</a></figcaption>
</figure>
<nav class="ie-chapters" aria-label="${fr ? "Dans cet article" : "In this article"}"><span>${fr ? "Dans cet article" : "In this article"}</span><div>${page.chapters.map((label, i) => `<a href="#${chapters[i]}">${e(label)} <span aria-hidden="true">↗</span></a>`).join("")}</div></nav>
<section class="svc-group ie-service-section" id="change" aria-labelledby="change-title">
${row("change-title", page.change, paragraphs(page.change.paragraphs) + named(page.change.rows))}
</section>
<section class="svc-group ie-service-section" id="uses" aria-labelledby="uses-title">
${row("uses-title", page.uses, paragraphs([page.uses.intro, page.uses.more]) + `<p class="ie-note">${e(page.uses.note)}</p>`)}
<div class="workshop-list ai-uses">
${page.uses.items.map((item) => `<article>
<div class="svc-row"><h3>${e(item.title)}</h3><div><p>${rich(item.text)}</p><p><b>${e(page.uses.yours)}${fr ? " :" : ":"}</b> ${e(item.yours[0].toLowerCase() + item.yours.slice(1))}</p><p class="ai-link"><a href="${item.link[1]}">${e(item.link[0])}</a></p></div></div>
<div class="wl-scene" aria-hidden="true" data-nosnippet>${scene[item.scene]}</div>
</article>`).join("\n")}
</div>
</section>
<section class="svc-group ie-service-section" id="limits" aria-labelledby="limits-title">
${row("limits-title", page.limits, named(page.limits.rows) + `<p class="ie-note">${e(page.limits.sources)}</p>`)}
</section>
<div class="svc-group ai-offers">${support}</div>
<section class="svc-group svc-faq cat-faq" id="faq" aria-labelledby="faq-title"><h2 class="svc-title" id="faq-title">${e(page.faqTitle)}</h2>${page.faq.map(([question, answer]) => `<details><summary>${e(question)}</summary><p>${rich(answer)}</p></details>`).join("\n")}</section>
<aside class="svc-group svc-related" aria-labelledby="related-title"><h2 class="svc-title" id="related-title">${e(page.relatedTitle)}</h2><ul>${page.related.map(([label, href]) => `<li><a href="${href}">${e(label)} <span aria-hidden="true">↗</span></a></li>`).join("")}</ul></aside>
</article></main>`;
  return `<!doctype html>
<!-- Generated by scripts/generate-article.mjs from content/pages/ai-galleries.mjs. -->
<html lang="${lang}">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${e(page.title)}</title>
<meta name="description" content="${e(page.description)}" />
<link rel="canonical" href="${url}" />
<link rel="alternate" hreflang="en" href="${origin}${aiRoutes.en}" />
<link rel="alternate" hreflang="fr" href="${origin}${aiRoutes.fr}" />
<meta property="og:type" content="article" />
<meta property="og:site_name" content="R.R Studio" />
<meta property="og:locale" content="${fr ? "fr_FR" : "en_US"}" />
<meta property="og:locale:alternate" content="${fr ? "en_US" : "fr_FR"}" />
<meta property="og:title" content="${e(page.title)}" />
<meta property="og:description" content="${e(page.description)}" />
<meta property="og:url" content="${url}" />
<meta property="og:image" content="${image}" />
<meta property="article:published_time" content="${published}" />
<meta property="article:modified_time" content="${updated}" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${e(page.title)}" />
<meta name="twitter:description" content="${e(page.description)}" />
<meta name="twitter:image" content="${image}" />
<link rel="icon" type="image/png" href="/favicon.png" />
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500&amp;display=swap" rel="stylesheet" />
<script type="module" src="/src/ai-page.js"></script>
<script type="application/ld+json">${JSON.stringify(schema(lang, page)).replace(/</g, "\\u003c")}</script>
</head>
<body class="cat-page svc-page article-page">
${header}${typography(body, lang)}
${footer}
</body>
</html>
`;
}
