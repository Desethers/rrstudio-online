// The same service IDs and prices drive static HTML, structured data and checkout.
// Editorial copy (including any scope lists) stays in the corresponding HTML files.
import { readFileSync, writeFileSync } from "node:fs";
import { catalogue, cost } from "../src/catalogue.js";

const origin = "https://www.rrstudio.online";
const organization = origin + "/#organization";
const escape = text => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll('"', "&quot;");
const paths = {
  en: ["/tasks/website/", "/tasks/inventory/", "/tasks/sales-material/"],
  fr: ["/fr/taches/site-web/", "/fr/taches/inventaire/", "/fr/taches/supports-de-vente/"],
};

function schema(html, type, items, page) {
  let found = false;
  const result = html.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g, (tag, body) => {
    const data = JSON.parse(body);
    if (data["@type"] !== type) return tag;
    found = true;
    const home = type === "ProfessionalService";
    if (home) {
      data["@id"] = organization;
      delete data.priceRange; // Custom projects have no upper price bound.
    } else data.provider["@id"] = organization;
    const offers = data.hasOfferCatalog;
    const partner = offers.itemListElement.find(offer => offer.url?.endsWith("#website-offer"));
    offers.itemListElement = items.map(task => ({
      "@type": "Offer",
      ...task.from ? {
        priceSpecification: { "@type": "PriceSpecification", minPrice: String(task.price), priceCurrency: "EUR" },
      } : { price: String(task.price), priceCurrency: "EUR" },
      url: origin + page + "#" + (home ? "tasks" : task.anchor),
      itemOffered: { "@type": "Service", name: task.title, description: task.description },
    }));
    if (partner) offers.itemListElement.push(partner);
    return tag.replace(body, "\n" + JSON.stringify(data, null, 2).replaceAll("<", "\\u003c") + "\n    ");
  });
  if (!found) throw new Error("Missing offer schema on " + page);
  return result;
}

for (const lang of ["en", "fr"]) {
  const fr = lang === "fr";
  const home = fr ? "/fr/" : "/";
  const tasks = catalogue(lang);
  const featured = tasks.filter(task => !task.linked);
  const pageFile = page => new URL(".." + page + "index.html", import.meta.url);
  const seen = new Set();

  for (const page of paths[lang]) {
    const file = pageFile(page);
    const items = [];
    const html = readFileSync(file, "utf8").replace(
      /<li class="cat-task" id="([^"]+)">([\s\S]*?)\n          <\/li>/g,
      (_, anchor, body) => {
        // Preserve the published hash for the private viewing room.
        const id = anchor === "viewing-room" ? "private-viewing-room" : anchor;
        const task = tasks.find(item => item.id === id);
        if (!task || seen.has(id)) throw new Error("Unknown or duplicate service " + id);
        seen.add(id);
        items.push({ ...task, anchor });
        const scope = body.match(/<ul class="cat-task__scope">[\s\S]*?<\/ul>/)?.[0] || "";
        const title = escape(task.title);
        const label = fr ? "Ajouter au devis" : "Add to estimate";
        return `<li class="cat-task" id="${anchor}">
            <div class="cat-task__text"><h3>${title}</h3><p>${escape(task.description)}</p>${scope}</div>
            <p class="cat-task__price">${cost(task, lang)}</p>
            <a class="cat-task__add" href="${home}?add=${id}#tasks" aria-label="${label} · ${title}">${label} <span aria-hidden="true">→</span></a>
          </li>`;
      },
    );
    if (!items.length) throw new Error("Empty page " + page);
    writeFileSync(file, schema(html, "Service", items, page));
  }
  if (seen.size !== tasks.length) throw new Error("Missing service in " + lang + " price list");

  const file = pageFile(home);
  let html = readFileSync(file, "utf8");
  const grid = /(<div class="task-grid" id="task-grid" aria-live="polite">)[\s\S]*?(\n        <\/div>)/;
  if (!grid.test(html)) throw new Error("Missing home grid");
  const cards = featured.map(task => `          <article class="task-card" data-preview-id="${task.id}">
            <p class="task-category">${escape(task.label)}</p>
            <h3>${escape(task.title)}</h3>
            <p class="task-price">${cost(task, lang)}</p>
            <p class="task-description">${escape(task.description)}</p>
            <a class="task-add" href="${home}contact/?interest=tasks&amp;tasks=${task.id}">${fr ? "Demander un devis" : "Request an estimate"}</a>
          </article>`).join("\n");
  html = html.replace(grid, (_, start, end) => start + "\n" + cards + end);
  html = html.replace(/(<span data-price="([^"]+)">)[^<]*/g, (_, tag, id) =>
    tag + cost(tasks.find(task => task.id === id), lang));
  writeFileSync(file, schema(html, "ProfessionalService", featured, home));
}
