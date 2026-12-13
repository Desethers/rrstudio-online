import { readFileSync } from "node:fs";
import { Contact, Sunrise, GalleryVerticalEnd, MessagesSquare } from "lucide";
import { liquidArtwork, products, productUrl } from "../../content/software/catalogue.mjs";
import english from "../../content/software/en.mjs";
import french from "../../content/software/fr.mjs";
import { escapeHtml as e } from "./article-template.mjs";

const origin = "https://www.rrstudio.online";
const icons = { contact: Contact, sunrise: Sunrise, "gallery-vertical-end": GalleryVerticalEnd, "messages-square": MessagesSquare };
const home = lang => lang === "fr" ? "/fr/" : "/";
function icon(product) {
  const shapes = icons[product.icon].map(([tag, attrs]) => {
    const attributes = Object.entries(attrs).map(([k, v]) => `${k}="${e(v)}"`);
    return `<${tag} ${attributes.join(" ")}/>`;
  });
  return `<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${shapes.join("")}</svg>`;
}

const copy = (product, lang) => (lang === "fr" ? french : english)[product.id];

function readScene(id, lang) {
  const file = new URL(`../../content/software/scenes/${id}.${lang}.html`, import.meta.url);
  return readFileSync(file, "utf8").trim();
}

function scene(product, lang) {
  const fr = lang === "fr";
  if (product.id !== "crm") return readScene(product.id, lang);
  const data = copy(product, lang);
  const records = data.choices.map((label, index) => `<div class="history-entry">
    <img alt="" src="/mockups/gmail/painting-${["05", "01", "08"][index]}.jpg">
    <div><small>${fr ? ["16 mai", "7 juin", "11 juin"][index] : ["16 May", "7 June", "11 June"][index]} · ${e(label)}</small><p>${e(data.results[index])}</p></div>
  </div>`);
  return `<div class="product-scene" role="img" aria-label="${fr ? "Historique de trois échanges avec Marie" : "Three exchanges with Marie"}">
    <div class="ps-stage" aria-hidden="true"><div class="history-profile">
      <div class="history-name"><span>MB</span><div>Marie Beaumont<small>Paris · France</small></div></div>
      ${records.join("")}
    </div></div></div>`;
}

export function productLink(product, lang, placement) {
  return `href="${e(productUrl(product, lang, placement))}" data-product="${product.id}" data-placement="${placement}"`;
}

export function softwareFooter(lang) {
  return products.map(product => `<a ${productLink(product, lang, "footer")}>${e(product.name)}</a>`).join("\n            ");
}

function liquidArtworkExample(lang) {
  const label = (lang === "fr" ? "Choisir un exemple " : "Choose an example from ") + liquidArtwork.name;
  return `<div class="software-example software-example--channels" data-scene="good-artworks">
            <div class="software-channel" id="good-artworks-whatsapp">${readScene("good-artworks", lang)}</div>
            <div class="software-channel" id="good-artworks-gmail">${readScene("good-artworks-gmail", lang)}</div>
            <div class="channel-picker" role="group" aria-label="${e(label)}" hidden>
              <button type="button" aria-controls="good-artworks-whatsapp" aria-pressed="true">WhatsApp</button>
              <button type="button" aria-controls="good-artworks-gmail" aria-pressed="false">Gmail</button>
            </div>
          </div>`;
}

export function portfolio(lang) {
  const fr = lang === "fr";
  const initial = liquidArtwork;
  const tabs = products.map(product => `<button type="button" role="tab" id="tab-${product.id}"
            aria-controls="panel-${product.id}" aria-selected="${product === initial}" tabindex="${product === initial ? 0 : -1}"
            data-product="${product.id}">${icon(product)}${e(product.tab)}</button>`);
  const panels = products.map(product => `<article id="panel-${product.id}" class="portfolio-panel">
          <div class="portfolio-copy">
            <h3>${product.logo ? `<img class="portfolio-logo" src="${e(product.logo)}" alt="${e(product.name)}">` : e(product.name)}</h3>
            <p>${e(product[lang])}</p>
            <a ${productLink(product, lang, "portfolio")}>${fr ? "Découvrir" : "Explore"} ${e(product.name)}</a>
          </div>
          ${product === liquidArtwork ? liquidArtworkExample(lang) : `<div class="software-example" data-scene="${product.id}">${scene(product, lang)}</div>`}
        </article>`);
  return `<section class="portfolio" id="products" aria-labelledby="software-promo-title">
        <p class="eyebrow">${fr ? "Logiciels" : "Software"}</p>
        <h2 id="software-promo-title">${fr ? "Des logiciels indépendants pour les galeries d’art." : "Independent software for art galleries."}</h2>
        <div class="portfolio-tabs" role="tablist" aria-labelledby="software-promo-title" hidden>
          ${tabs.join("\n          ")}
        </div>
        ${panels.join("\n        ")}
        <a class="portfolio-talk" data-discuss-products href="${home(lang)}contact/?interest=tools">${fr ? "Parler de vos besoins avec le studio" : "Discuss your needs with the studio"}</a>
      </section>`;
}

export function renderSoftware({product, lang, header, footer}) {
  const fr = lang === "fr";
  const data = copy(product, lang);
  const name = e(product.name);
  const title = e(product.name + " — " + data.title + " · R.R Studio");
  const url = origin + productUrl(product, lang);
  const index = home(lang) + "#products";
  const contact = home(lang) + "contact/?product=" + product.id;
  const demo = fr ? "Demander une démo" : "Request a demo";
  const pricing = fr ? "Recevoir le tarif" : "Request pricing";
  const cta = (intent, label) => `<a class="button" href="${contact}&amp;intent=${intent}" data-inquiry="${intent}">${label}</a>`;
  const demoByEmail = "mailto:studio@rrstudio.online?subject=" + encodeURIComponent(product.name + " — " + demo);
  const schema = {
    "@context": "https://schema.org", "@type": "SoftwareApplication",
    name: product.name, url, logo: origin + product.logo, description: data.intro, applicationCategory: "BusinessApplication",
    publisher: { "@id": origin + "/#organization", "@type": "Organization", name: "R.R Studio" },
  };
  const labels = (data.choices || []).map((choice, i) => `<button type="button" aria-pressed="${i === 0}">${e(choice)}</button>`);
  const selection = e(JSON.stringify(data.results || []));
  return `<!doctype html>
<!-- Generated from content/software by scripts/generate-article.mjs -->
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${e(data.intro)}">
  <link rel="canonical" href="${url}">
  <link rel="alternate" hreflang="en" href="${origin}${productUrl(product, "en")}">
  <link rel="alternate" hreflang="fr" href="${origin}${productUrl(product, "fr")}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="R.R Studio">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${e(data.intro)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${origin}/images/og-image${fr ? "-fr" : ""}.png">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="/favicon.png">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500&amp;display=swap" rel="stylesheet">
  <script type="application/ld+json">${JSON.stringify(schema).replaceAll("<", "\\u003c")}</script>
  <noscript><style>.software-page [data-inquiry] { display: none; }</style></noscript>
  <script type="module" src="/src/software.js"></script>
</head>
<body>
${header}
<main class="software-page" data-software="${product.id}">
  <div class="software-intro">
    <header>
      <p class="software-name"><img src="${e(product.logo)}" alt="${name}"> <span>${fr ? "par" : "by"} <a href="${home(lang)}">R.R Studio</a></span></p>
      <h1>${e(data.headline)}</h1>
      <p class="software-lead">${e(data.intro)}</p>
      <noscript><a class="svc-pill" href="${demoByEmail}">${demo}</a></noscript>
      <div class="software-actions">${cta("demo", demo)}<a class="svc-pill" href="#pricing">${fr ? "Tarif" : "Pricing"}</a></div>
    </header>
    <div class="software-demo">
      <div class="software-example" data-scene="${product.id}">${scene(product, lang)}</div>
      <div class="demo-picker" data-results="${selection}" hidden>
        <p id="controls">${e(data.controls)}</p>
        <div role="group" aria-labelledby="controls">${labels.join("")}</div>
        <p role="status">${e(data.results[0])}</p>
      </div>
    </div>
  </div>
  <section class="software-details">
    <h2>${e(data.example)}</h2>
    <p>${e(data.story)}</p>
    <h2>${fr ? "Mise en place" : "Getting started"}</h2>
    <p>${e(data.setup)}</p>
    <h2>${e(data.question)}</h2>
    <p>${e(data.answer)}</p>
    <h2 id="pricing">${fr ? "Tarif ·" : "Pricing for"} ${name}</h2>
    <div><p>${e(data.price)}</p>${cta("price", pricing)}
      <noscript><a class="svc-pill" href="mailto:studio@rrstudio.online?subject=${encodeURIComponent(product.name + " — " + pricing)}">studio@rrstudio.online</a></noscript>
    </div>
  </section>
  <div class="software-more"><a href="${index}">${fr ? "Tous les logiciels" : "All software"}</a><a href="${data.related[0]}">${e(data.related[1])}</a></div>
</main>
${footer}
</body>
</html>
`;
}
