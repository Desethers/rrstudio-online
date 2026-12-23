import { readFileSync } from "node:fs";
import { Contact, Sunrise, GalleryVerticalEnd, MessagesSquare, Wrench } from "lucide";
import { liquidArtwork, products, productUrl } from "../../content/software/catalogue.mjs";
import { planRoutes, money, priceLabel, selection } from "../../content/software/plans.mjs";
import english from "../../content/software/en.mjs";
import french from "../../content/software/fr.mjs";
import { escapeHtml as e } from "./article-template.mjs";

const origin = "https://www.rrstudio.online";
const icons = { wrench: Wrench, contact: Contact, sunrise: Sunrise, "gallery-vertical-end": GalleryVerticalEnd, "messages-square": MessagesSquare };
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
  return `<a href="${planRoutes[lang]}">${lang === "fr" ? "Tous les tarifs" : "All prices"}</a>\n            ` + products.map(product => `<a ${productLink(product, lang, "footer")}>${e(product.name)}</a>`).join("\n            ");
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

function trialLink(product, lang, placement) {
  const label = lang === "fr" ? "Essayer gratuitement" : "Try for free";
  return `<a class="plan-link" href="${home(lang)}contact/?plan=${product.id}&amp;intent=trial" data-inquiry="trial" data-product="${product.id}" data-placement="${placement}">${label}</a>`;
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
            <p>${fr && product.id === liquidArtwork.id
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
              ${trialLink(product, lang, "portfolio_trial")}
              <small>${fr ? "14 jours sans carte bancaire" : "14 days, no card required"}</small>
            </div>
          </div>
          ${product.id === liquidArtwork.id ? liquidArtworkExample(lang) : `<div class="software-example" data-scene="${product.id}">${scene(product, lang)}</div>`}
        </article>`);
  return `<section class="portfolio" id="products" aria-labelledby="software-promo-title">
        <p class="eyebrow">${fr ? "Logiciels" : "Software"}</p>
        <h2 id="software-promo-title">${fr ? "Un logiciel pour un besoin précis" : "One tool for the task at hand"}</h2>
        <p class="launch-note">${fr ? "Chaque logiciel est disponible séparément. Deux mois offerts en paiement annuel." : "Each product is available separately. Get two months free with annual billing."}</p>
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
      <span class="plan-rate">${priceLabel(product.id, lang)} · ${fr ? "par galerie · 14 jours d’essai sans carte" : "per gallery · 14 days free, no card required"}</span>
      <div class="software-actions">${trialLink(product, lang, "product_trial")}${cta("demo", demo)}</div>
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
    <div><p>${priceLabel(product.id, lang)} · ${fr ? "par galerie · 14 jours d’essai sans carte" : "per gallery · 14 days free, no card required"}</p><p>${e(data.price)}</p>${cta("price", pricing)}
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
  const title = fr ? "Logiciels et tarifs" : "Software and pricing";
  const lead = fr ? "14 jours d’essai sans carte bancaire. Tarifs par galerie garantis 12 mois, avec deux mois offerts en paiement annuel." : "Try for 14 days without a card. Prices per gallery are locked for 12 months, with two months free on annual plans.";
  const rows = products.map(product => `<article class="rate-row">
      <div>
        <a ${productLink(product, lang, "plans")}><img src="${product.logo}" alt="${e(product.name)}"></a>
        <p>${e(product[lang])}${product.id === liquidArtwork.id ? (fr ? " Intégration seule, hors inventaire." : " Integration only, excluding inventory.") : ""}</p>
      </div>
      <div>
        <strong>${priceLabel(product.id,lang)}</strong>
        <span>${money(selection([product.id],"annual").total,lang)}${fr ? "/an" : "/year"}</span>
      </div>
      ${trialLink(product, lang, "directory_trial")}
    </article>`);
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title} — R.R Studio</title>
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
<main class="software-page price-directory">
  <h1>${title}</h1>
  <p class="launch-note">${lead}</p>
  ${rows.join("\n  ")}
  <p class="launch-note">${fr ? "Installation accompagnée pour les 10 premières galeries." : "Guided setup for the first 10 galleries."}</p>
  <a class="membership-invite" href="${home(lang)}#membership">
    <strong>Studio Membership →</strong>
    <span>${fr ? "Besoin de relier votre inventaire, votre site et vos outils d’IA ? Découvrez le suivi technique avec Raphaël." : "Need to connect your inventory, website and AI tools? Explore ongoing support with Raphaël."}</span>
  </a>
</main>
${footer}
</body>
</html>\n`;
}

export function membership(lang) {
  const fr = lang === "fr";
  const services = [
    ["ai", fr ? "Claude et ChatGPT" : "Claude and ChatGPT",
      fr ? "Configuration et connexion aux données que vous autorisez." : "Setup and connection to the data you approve."],
    ["tools", fr ? "Connexions et automatisations" : "Integrations and automation",
      fr ? "Inventaire, site internet, Gmail, WhatsApp et Google Drive." : "Inventory, website, Gmail, WhatsApp and Google Drive."],
    ["support", fr ? "Assistance technique" : "Technical support",
      fr ? "Maintenance, corrections et mises à jour." : "Maintenance, fixes and updates."],
    ["advice", fr ? "Conseil et accompagnement" : "Advice and guidance",
      fr ? "Un rendez-vous mensuel avec Raphaël." : "A monthly meeting with Raphaël."],
  ];
  const marks = {
    ai: '<img src="/logos/claude.svg" alt=""><img src="/logos/chatgpt.svg" alt="">',
    tools: '<img src="/logos/gmail.png" alt=""><img src="/logos/whatsapp.svg" alt="">',
    support: icon({ icon: "wrench" }),
    advice: '<img class="support-photo" src="/images/raphael.jpg" alt="">',
  };
  return `<section class="membership" id="membership" aria-labelledby="membership-title">
        <div class="membership-card" id="ways">
          <div>
            <p class="eyebrow">Studio Membership</p>
            <h2 id="membership-title">${fr ? "On s’occupe de la tech de votre galerie." : "We look after your gallery’s technology."}</h2>
            <p class="membership-lead">${fr ? "Vous travaillez déjà avec plusieurs outils ? Nous les connectons et les faisons évoluer avec votre équipe." : "Already using several tools? We connect them and keep them working as your team’s needs change."}</p>
            <p class="membership-rate">${fr ? "Mise en place et suivi mensuel sur devis" : "Setup and monthly support quoted separately"}</p>
            <a class="plan-link" href="${home(lang)}contact/?interest=membership">${fr ? "Rencontrer le studio" : "Meet the studio"}</a>
          </div>
          <ul>${services.map(([key, title, description]) => `
            <li><span class="service-mark" aria-hidden="true">${marks[key]}</span>
              <div><strong>${title}</strong><p>${description}</p></div>
            </li>`).join("")}
          </ul>
        </div>
      </section>`;
}
