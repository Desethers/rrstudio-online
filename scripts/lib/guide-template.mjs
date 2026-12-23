import { catalogue, cost, estimate } from "../../src/catalogue.js";
import { guideRoutes } from "../../content/guides/routes.mjs";
import { escapeHtml as escape } from "./article-template.mjs";

const origin = "https://www.rrstudio.online";
const vendorLinks = {
  Artlogic: "https://artlogic.net/products/gallery",
  "Artwork Archive": "https://www.artworkarchive.com/galleries",
  "Art Galleria": "https://www.artgalleria.com/for-galleries",
};
const covers = {
  website: "boating-manet",
  inventory: "still-life-apples-primroses-cezanne",
  automation: "wheat-field-with-cypresses-van-gogh",
  chatgpt: "composition-vii-kandinsky",
};
export const updated = "2026-12-13";

function paragraph(text) {
  const links = escape(text).replace(/\[([^\]]+)\]\(((?:https:\/\/|\/)[^\s)]+)\)/g, '<a href="$2">$1</a>');
  return `<p>${links}</p>`;
}

function calculator(lang) {
  const fr = lang === "fr";
  const services = ["publish-exhibition", "artist-page", "update-artworks", "opening-website", "fix-website-issue"];
  const initial = services.slice(0, 2);
  const items = catalogue(lang);
  const total = estimate(initial, lang).total;
  const rows = services.map(id => {
    const task = items.find(item => item.id === id);
    return `<label><input type="checkbox" name="add" value="${id}"${initial.includes(id) ? " checked" : ""}>
      <span>${escape(task.title)}</span><span>${cost(task, lang)}</span></label>`;
  });
  return `<form action="${fr ? "/fr/taches/" : "/tasks/"}#tasks" method="get">
  <fieldset class="guide-estimate" disabled>
    <legend class="visually-hidden">${fr ? "Prestations web" : "Website services"}</legend>
    ${rows.join("\n")}
    <div>${fr ? "Total estimé" : "Estimated total"}<output>${cost({ price: total }, lang)}</output></div>
    <button class="svc-pill" type="submit" hidden>${fr ? "Ajouter à mon estimation" : "Add to my estimate"}</button>
  </fieldset>
  </form>`;
}

export function comparisonCsv(guide, lang) {
  const header = lang === "fr" ? ["Critère", "Opération"] : ["Criterion", "Task"];
  const vendors = guide.vendors.map(([name]) => name);
  const rows = [[...header, ...vendors], ...guide.checks.map(row => [...row, ...vendors.map(() => "")])];
  const delimiter = lang === "fr" ? ";" : ",";
  return "\ufeff" + rows.map(row => row.map(cell => '"' + cell.replaceAll('"', '""') + '"').join(delimiter)).join("\n") + "\n";
}

function feature(name, guide, lang) {
  const fr = lang === "fr";
  if (name === "estimate") return calculator(lang);
  if (name === "prompt") {
    return `<div class="guide-prompt">
      <p>${escape(guide.prompt)}</p>
      <button type="button" class="svc-pill" hidden>${fr ? "Copier la consigne" : "Copy prompt"}</button>
      <span role="status"></span>
    </div>`;
  }
  if (name === "vendors" || name === "checks") {
    const rows = guide[name].map(([label, text]) => {
      const term = name === "vendors" ? `<a href="${vendorLinks[label]}">${escape(label)}</a>` : escape(label);
      return `<div><dt>${term}</dt><dd>${escape(text)}</dd></div>`;
    });
    const download = name === "checks"
      ? `<a class="svc-pill" href="/samples/gallery-software-${lang}.csv" download>${fr ? "Télécharger la grille de comparaison (CSV)" : "Download the comparison sheet (CSV)"}</a>`
      : "";
    return `<dl class="guide-rows">${rows.join("\n")}</dl>${download}`;
  }
  return "";
}

function articleBody(guide, lang) {
  const sections = guide.sections.map(section => {
    const body = [
      `<h2>${escape(section.title)}</h2>`,
      ...(section.paragraphs || []).map(paragraph),
      section.list && `<ul>${section.list.map(item => `<li>${escape(item)}</li>`).join("")}</ul>`,
      feature(section.feature, guide, lang),
    ].filter(Boolean).join("\n    ");
    return `<section class="guide-section">\n    ${body}\n  </section>`;
  });
  const actions = [guide.link, guide.secondary].map(([href, text]) =>
    `<a class="svc-pill" href="${href}">${escape(text)}</a>`);
  return sections.join("\n") + `<div class="guide-actions">${actions.join("")}</div>`;
}

function library(cards) {
  return `<div class="guide-library">${cards.map(card => `
    <a href="${card.path}">
      <img src="${card.cover || `/mockups/paintings/${covers[card.id]}.jpg`}" width="600" height="320" alt="">
      <span>${escape(card.category)}</span>
      <h2>${escape(card.title)}</h2>
      <p>${escape(card.description)}</p>
    </a>`).join("\n")}</div>`;
}

export function renderGuide({ lang, key, guides, chatgpt, articles = [], header, footer }) {
  const fr = lang === "fr";
  const guide = guides[key];
  const index = key === "index";
  const home = fr ? "/fr/" : "/";
  const path = guideRoutes[key][lang];
  const canonical = origin + path;
  const cards = Object.keys(guides).filter(id => id !== "index").map(id => ({
    ...guides[id], id, path: guideRoutes[id][lang],
  }));
  cards.push({
    id: "chatgpt", path: chatgpt.path, category: fr ? "Intelligence artificielle" : "Artificial intelligence",
    title: chatgpt.seoTitle, description: chatgpt.description,
  });
  for (const article of articles) {
    cards.push({
      path: article.path, category: article.category, cover: article.cover,
      title: article.title + " " + article.subtitle, description: article.description,
    });
  }
  const image = index ? origin + (fr ? "/images/og-image-fr.png" : "/images/og-image.png")
    : origin + "/mockups/paintings/" + covers[key] + ".jpg";
  const page = {
    "@context": "https://schema.org",
    "@type": index ? "CollectionPage" : "Article",
    name: guide.title, inLanguage: lang, url: canonical, description: guide.description, image,
    publisher: { "@type": "Organization", "@id": origin + "/#organization", name: "R.R Studio" },
  };
  if (index) {
    page.mainEntity = {
      "@type": "ItemList",
      itemListElement: cards.map((card, i) => ({
        "@type": "ListItem", position: i + 1, name: card.title, url: origin + card.path,
      })),
    };
  } else {
    page.author = page.publisher;
    page.datePublished = updated;
    page.dateModified = updated;
    page.headline = guide.title;
    if (guide.vendors) page.citation = Object.values(vendorLinks);
  }
  const crumbs = [["R.R Studio", home], ["Guides", guideRoutes.index[lang]]];
  if (!index) crumbs.push([guide.title, path]);
  const breadcrumb = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: crumbs.map(([name, url], i) => ({
      "@type": "ListItem", position: i + 1, name, item: origin + url,
    })),
  };
  const schema = [page, breadcrumb].map(item =>
    `<script type="application/ld+json">${JSON.stringify(item).replaceAll("<", "\\u003c")}</script>`);
  const title = escape(guide.title);
  const description = escape(guide.description);
  const date = new Intl.DateTimeFormat(fr ? "fr-FR" : "en-GB", { dateStyle: "long", timeZone: "UTC" }).format(new Date(updated));
  const tag = index ? "div" : "article";
  return `<!doctype html>
<!-- Generated from content/guides by scripts/generate-article.mjs -->
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title} — R.R Studio</title>
  <meta name="description" content="${description}">
  <link rel="canonical" href="${canonical}">
  <link rel="alternate" hreflang="en" href="${origin}${guideRoutes[key].en}">
  <link rel="alternate" hreflang="fr" href="${origin}${guideRoutes[key].fr}">
  <meta property="og:type" content="${index ? "website" : "article"}">
  <meta property="og:site_name" content="R.R Studio">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:image" content="${image}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="/favicon.png">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500&amp;display=swap" rel="stylesheet">
  ${schema.join("\n  ")}
  <script type="module" src="/src/guides.js"></script>
</head>
<body>
${header}
<main class="guide${index ? " guide-index" : ""}">
  <${tag}>
    <nav class="svc-crumb" aria-label="${fr ? "Fil d’Ariane" : "Breadcrumb"}">
      <a href="${home}">Studio</a><span aria-hidden="true">/</span>
      ${index ? '<span aria-current="page">Guides</span>' : `<a href="${guideRoutes.index[lang]}">Guides</a><span aria-hidden="true">/</span><span aria-current="page">${guide.category}</span>`}
    </nav>
    <h1>${title}</h1>
    <p class="guide-intro">${escape(guide.intro)}</p>
    ${index ? library(cards) : `<p class="guide-author"><a href="${home}#studio">R.R Studio</a> · <time datetime="${updated}">${date}</time></p>
    ${articleBody(guide, lang)}`}
  </${tag}>
</main>
${footer}
</body>
</html>\n`;
}
