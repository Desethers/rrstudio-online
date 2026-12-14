import { readFileSync } from "node:fs";
import { Contact, Sunrise, GalleryVerticalEnd, MessagesSquare } from "lucide";
import { liquidArtwork, products, productUrl } from "../../content/software/catalogue.mjs";
import { offers, planRoutes, money, priceLabel, selection } from "../../content/software/plans.mjs";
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
              <button type="button" aria-controls="good-artworks-whatsapp" aria-pressed="true"><img src="/logos/whatsapp.svg" width="16" height="16" alt="">WhatsApp</button>
              <button type="button" aria-controls="good-artworks-gmail" aria-pressed="false"><img src="/logos/gmail.png" width="16" height="16" alt="">Gmail</button>
            </div>
          </div>`;
}

function planLink(product, lang, placement) {
  const label = lang === "fr" ? "Composer mon abonnement" : "Build my plan";
  return `<a class="plan-link" href="${planRoutes[lang]}?plan=${product.id}" data-product="${product.id}" data-placement="${placement}">${label}</a>`;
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
            <p>${fr && product === liquidArtwork
              ? e(product.fr).replace(/réponses .+$/, '<span class="portfolio-line">$&</span>')
              : e(product[lang])}</p>
            <a class="plan-more" ${productLink(product, lang, "portfolio")} target="_blank" rel="noopener"><span>${fr ? "Découvrir" : "Explore"} ${e(product.name)}</span><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19 19 5M6 5h13v13"/></svg></a>
            <div class="portfolio-pricing">
              <div class="portfolio-purchase">
                <div aria-live="polite" aria-atomic="true">
                  <span data-plan-price="monthly"><strong>${money(selection([product.id]).total,lang)}</strong> / ${fr ? "mois" : "month"}</span>
                  <span data-plan-price="annual" hidden><strong>${money(selection([product.id],"annual").total,lang)}</strong> / ${fr ? "an" : "year"}</span>
                </div>
                <div class="portfolio-cycle" role="group" aria-label="${fr ? "Période de facturation" : "Billing period"}" hidden>
                  <button type="button" value="monthly" aria-pressed="true">${fr ? "Mensuel" : "Monthly"}</button>
                  <button type="button" value="annual" aria-pressed="false">${fr ? "Annuel" : "Annual"}</button>
                </div>
              </div>
              ${planLink(product, lang, "portfolio_plan")}
            </div>
          </div>
          ${product === liquidArtwork ? liquidArtworkExample(lang) : `<div class="software-example" data-scene="${product.id}">${scene(product, lang)}</div>`}
        </article>`);
  return `<section class="portfolio" id="products" aria-labelledby="software-promo-title">
        <p class="eyebrow">${fr ? "Logiciels" : "Software"}</p>
        <h2 id="software-promo-title">${fr ? "Des logiciels à la carte pour les galeries d’art." : "Choose the software your gallery needs."}</h2>
        <div class="portfolio-tabs" role="tablist" aria-labelledby="software-promo-title" hidden>
          ${tabs.join("\n          ")}
        </div>
        ${panels.join("\n        ")}
      </section>`;
}

export function renderSoftware({product, lang, header, footer}) {
  const fr = lang === "fr";
  const data = copy(product, lang);
  const name = e(product.name);
  const title = e(product.name + " — " + data.title + " · R.R Studio");
  const url = origin + productUrl(product, lang);
  const index = planRoutes[lang];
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
      <span class="plan-rate">${priceLabel(product.id, lang)} · ${fr ? "tarif indicatif" : "estimate"}</span>
      <div class="software-actions">${planLink(product, lang, "product_plan")}${cta("demo", demo)}</div>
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
    <div><p>${priceLabel(product.id, lang)} · ${fr ? "tarif indicatif" : "estimate"}</p><p>${e(data.price)}</p>${cta("price", pricing)}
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

export function renderPlans({ lang, header, footer }) {
  const fr = lang === "fr";
  const title = fr ? "Composez votre abonnement" : "Build your plan";
  const lead = fr ? "Choisissez un ou plusieurs logiciels pour votre galerie." : "Choose one or more applications for your gallery.";
  const rows = offers.map(product => {
    const { id, name, logo, monthly } = product;
    return `<section class="plan-item" data-offer="${id}">
        <label class="plan-choice">
          <input type="checkbox" name="software" value="${id}" aria-label="${e(name)}">
          <img src="${logo}" alt="${e(name)}">
          <span><span data-amount>${money(monthly,lang)}</span><small data-unit>${fr ? "/mois" : "/mo"}</small></span>
        </label>
        <p>${e(product[lang])}</p>
        <div class="plan-links">
          <button type="button" aria-expanded="false" aria-controls="preview-${id}" hidden>${fr ? "Aperçu" : "Preview"}</button>
          <a ${productLink(product, lang, "plans")}>${fr ? "Découvrir" : "Explore"} ${e(name)}</a>
        </div>
        <div id="preview-${id}" hidden>${product === liquidArtwork ? liquidArtworkExample(lang) : `<div class="software-example" data-scene="${id}">${scene(product, lang)}</div>`}</div>
      </section>`;
  });
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${fr ? "Logiciels pour galeries et tarifs" : "Gallery software and pricing"} — R.R Studio</title>
  <meta name="description" content="${lead}">
  <link rel="canonical" href="${origin + planRoutes[lang]}">
  <link rel="alternate" hreflang="fr" href="${origin + planRoutes.fr}">
  <link rel="alternate" hreflang="en" href="${origin + planRoutes.en}">
  <link rel="icon" href="/favicon.png">
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500&amp;display=swap" rel="stylesheet">
  <script type="module" src="/src/plans.js"></script>
</head>
<body>
${header}
<main class="plans">
  <header>
    <p class="eyebrow">${fr ? "Logiciels et tarifs" : "Software and pricing"}</p>
    <h1>${title}</h1>
    <p>${lead}</p>
    <noscript><style>.plans .plan-period,.plans input,.plans .plan-summary > :not(noscript){display:none}</style></noscript>
    <div class="plan-period" role="group" aria-label="${fr ? "Période" : "Period"}">
      <button type="button" value="monthly" aria-pressed="true">${fr ? "Mensuel" : "Monthly"}</button>
      <button type="button" value="annual" aria-pressed="false">${fr ? "Annuel" : "Yearly"}</button>
    </div>
  </header>
  <div class="plan-layout">
    <div class="plan-list">
      ${rows.join("\n")}
      <a class="plan-jump" href="#summary" hidden>${fr ? "Voir ma sélection" : "View selection"}<span></span></a>
    </div>
    <aside class="plan-summary" id="summary" tabindex="-1">
      <div class="service-estimate">
        <div class="invoice-top">
          <div><h2 class="invoice-brand">R.R Studio</h2><span>${fr ? "Logiciels pour galeries" : "Gallery software"}</span></div>
          <div class="invoice-id"><strong>${fr ? "Estimation" : "Estimate"}</strong><span data-date></span></div>
        </div>
        <div class="invoice-meta">
          <div><span>${fr ? "Abonnement" : "Subscription"}</span><strong data-period></strong></div>
          <div><span>${fr ? "Durée" : "Term"}</span><strong data-term></strong></div>
        </div>
        <div class="invoice-table">
          <div class="invoice-row invoice-row--head">
            <span>Description</span><span>${fr ? "Tarif mensuel" : "Monthly rate"}</span><span>${fr ? "Montant" : "Amount"}</span>
          </div>
          <ul class="invoice-items"></ul>
          <p class="invoice-empty" data-empty>${fr ? "Sélectionnez un logiciel pour commencer." : "Select a product to get started."}</p>
        </div>
        <div class="invoice-totals">
          <div class="invoice-total plan-total" aria-live="polite" aria-atomic="true"><span>${fr ? "Total indicatif" : "Estimated total"}</span><strong></strong></div>
        </div>
        <div class="invoice-footer"><span>${fr ? "Sans engagement" : "No commitment"}</span><strong>${fr ? "Abonnement logiciel" : "Software subscription"}</strong></div>
      </div>
      <a class="plan-link" aria-disabled="true">${fr ? "Demander un devis" : "Request a quote"}</a>
      <p>${fr ? "Le studio confirme le tarif et les éventuels frais de mise en place par e-mail." : "The studio will confirm pricing and any setup fees by email."}</p>
      <noscript><a href="${home(lang)}contact/?interest=tools">${fr ? "Contacter le studio" : "Contact the studio"}</a></noscript>
    </aside>
  </div>
</main>
${footer}
</body>
</html>`;
}
