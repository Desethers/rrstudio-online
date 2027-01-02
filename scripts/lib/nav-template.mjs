// The site header: one list of links, a bar with small cards behind the burger on desktop, a full-screen menu below 900px.
import { products } from "../../content/software/catalogue.mjs";
import { planRoutes, taskRoutes } from "../../content/software/plans.mjs";
import { guideRoutes } from "../../content/guides/routes.mjs";
import { aiRoutes } from "../../content/pages/ai-galleries.mjs";
import galleryArticles from "../../content/articles/guides.fr.mjs";
import { productLink } from "./software-template.mjs";

const e = (text) => text.replace(/&/g, "&amp;");
const article = { en: "/chatgpt-art-galleries/", fr: "/fr/chatgpt-galerie-art/" };

// The three previews fanned out beside each link on desktop: a capture (public/mockups/nav/<lang>/) or a full path.
const room = (n) => `/mockups/studio/room-0${n}.webp`;
const website = (name) => `/mockups/website/${name}.webp`;
const fans = {
  studio: [[room(3), room(7), room(2)], ["crm2", "appr1", "inv2"]],
  support: [["scene1", "scene2", "scene4"], ["site4", "scene3", "member"], ["chat3", "/mockups/nav/visitor.webp", "scene2"]],
  tools: { assistant: ["scene4", "scene1", "day2"], crm: [room(5), room(1), "crm2"], "good-artworks": ["scene2", room(7), "wa1"], inventory: [room(1), "scene3", "inv2"], more: ["day2", "wa1", "inv2"] },
  services: [["task2", "task1", "task3"], [website("hilma-af-klint"), website("galerie"), website("caillebotte")]],
  journal: { 0: ["chat3", "chat2", "chat4"], 1: ["site1", "prix1", "site4"], 2: ["crm1", "chat3", "inv1"], more: ["prix1", "/mockups/nav/visitor.webp", "chat2"] },
};

// Each group: label, links [href, title, short description], an optional last link, and the folders it stands for.
function groups(lang) {
  const fr = lang === "fr";
  const home = fr ? "/fr/" : "/";
  const websites = fr ? "/fr/creation-site-galerie-art/" : "/art-gallery-websites/";
  return [
    { id: "studio", label: fr ? "Le studio" : "Studio", links: [
      [home + "#studio", fr ? "Présentation" : "About", fr ? "Un studio ancré dans le monde de l’art." : "A studio with roots in the art world."],
      [home + "approach/", fr ? "Notre approche" : "Our approach", fr ? "Partir du travail en galerie." : "Start with the work in the gallery."],
    ], own: [home + "approach/"] },
    { id: "support", label: fr ? "Accompagnement" : "Work with us", links: [
      [home + "#workshop", "Workshop", fr ? "Une demi-journée pour mettre l’IA au travail sur un cas concret." : "Half a day to put AI to work on a real case."],
      [home + "#membership", "Membership", fr ? "Deux journées par mois consacrées à votre galerie." : "Two days every month dedicated to your gallery."],
      [aiRoutes[lang], fr ? "L’IA et les galeries" : "AI and galleries", fr ? "Usages, limites et place de l’humain." : "Uses, limits and the human part."],
    ], own: [aiRoutes[lang]] },
    { id: "tools", label: fr ? "Nos outils" : "Our tools",
      links: products.map(product => [productLink(product, lang, "nav"), product.name, product[lang]]),
      more: [home + "#products", fr ? "Tous les outils" : "All our tools"], own: [planRoutes[lang]] },
    { id: "services", label: "Services", links: [
      [taskRoutes[lang], fr ? "Prestations à la carte" : "One-off services", fr ? "Une tâche ponctuelle, sans abonnement." : "A single task, no subscription required."],
      [websites, fr ? "Création de sites web" : "Website design", fr ? "Un nouveau site ou une refonte, sur devis." : "A new website or a redesign, quoted per project."],
    ], own: [taskRoutes[lang], websites] },
    { id: "journal", label: "Journal", links: [
      [article[lang], fr ? "ChatGPT et les galeries" : "ChatGPT and galleries", fr ? "Ce que l’IA peut faire au quotidien." : "What AI can do in everyday work."],
      [guideRoutes.website[lang], fr ? "Le prix d’un site de galerie" : "What a gallery website costs", fr ? "Mise à jour, migration ou refonte." : "Updates, migration or redesign."],
      [guideRoutes.inventory[lang], fr ? "Les alternatives à Artlogic" : "Artlogic alternatives", fr ? "Cinq tests pour choisir votre logiciel." : "Five tests to choose your software."],
    ], more: [guideRoutes.index[lang], fr ? "Tous les articles et guides" : "All articles and guides"],
      own: [guideRoutes.index[lang], article[lang], ...(fr ? galleryArticles.map(({ path }) => path) : [])] },
  ];
}

export function renderHeader({ lang, route, other }) {
  const fr = lang === "fr";
  const home = fr ? "/fr/" : "/";
  const contact = home + "contact/";
  const here = (href) => href === route || href.startsWith(`href="${route}"`) ? ' aria-current="page"' : "";
  const anchor = (href, body, className = "") =>
    `<a${className} ${href.startsWith("href=") ? href : `href="${href}"`}${here(href)}>${body}</a>`;
  const items = groups(lang).map(({ id, label, links, more, own }) => {
    const current = own.some(folder => route.startsWith(folder)) ? " is-current" : "";
    const fan = (key) => ` data-fan="${fans[id][key].map(name => name.startsWith("/") ? name : `/mockups/nav/${lang}/${name}.webp`).join(" ")}"`;
    const list = links.map(([href, title, text], index) =>
      `<li${fan(id === "tools" ? products[index].id : index)}>${anchor(href, `<strong>${e(title)}</strong><span>${e(text)}</span>`)}</li>`);
    if (more) list.push(`<li class="nav-more"${fan("more")}>${anchor(more[0], e(more[1]))}</li>`);
    return `<li class="nav-item${current}">
              <button type="button" aria-expanded="false" aria-controls="nav-${id}">${label}</button>
              <div class="nav-panel" id="nav-${id}"><ul>
                ${list.join("\n                ")}
              </ul></div>
            </li>`;
  });
  return `<header class="header">
      <div class="header__inner">
        <a class="brand" href="${route === home ? "#top" : home}"${route === home ? "" : ` aria-label="${fr ? "Accueil R.R Studio" : "R.R Studio home"}"`}><img src="/logos/rr-studio.png" alt="R.R Studio" width="120" height="28" /></a>
        <nav class="nav" id="site-nav" aria-label="${fr ? "Navigation principale" : "Main navigation"}">
          <ul class="nav-list">
            ${items.join("\n            ")}
            <li class="nav-cta">${anchor(contact, `${fr ? "Parlons-nous" : "Let’s talk"} <i aria-hidden="true">↗</i>`)}</li>
          </ul>
          <div class="nav-foot">
            <p><span class="lang-current">${fr ? "FR" : "EN"}</span><i aria-hidden="true">·</i><a href="${other}" hreflang="${fr ? "en" : "fr"}" aria-label="${fr ? "View the site in English" : "Voir le site en français"}">${fr ? "EN" : "FR"}</a></p>
            <a href="mailto:studio@rrstudio.online">studio@rrstudio.online</a>
          </div>
        </nav>
        <button class="burger" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Menu"><span></span><span></span></button>
      </div>
    </header>`;
}
