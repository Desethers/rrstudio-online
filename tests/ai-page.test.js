import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import pages, { aiRoutes } from "../content/pages/ai-galleries.mjs";

const root = new URL("..", import.meta.url).pathname;
const read = (path) => readFileSync(decodeURIComponent(root) + path, "utf8");
const strip = (text) => text.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, "$1");

for (const lang of ["fr", "en"]) {
  const page = pages[lang];
  const html = read(aiRoutes[lang] + "index.html");
  test(`${lang} AI page: metadata, translations and structured data match the visible page`, () => {
    assert.ok(page.title.length <= 62 && page.description.length <= 165);
    assert.equal(html.split("<h1").length - 1, 1);
    assert.ok(html.includes(`<h1>${page.h1[0]} <span class="ie-title-note">${page.h1[1]}</span></h1>`));
    assert.ok(html.includes(`rel="canonical" href="https://www.rrstudio.online${aiRoutes[lang]}"`));
    for (const other of ["fr", "en"]) assert.ok(html.includes(`hreflang="${other}" href="https://www.rrstudio.online${aiRoutes[other]}"`));
    const graph = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])["@graph"];
    const faq = graph.find((node) => node["@type"] === "FAQPage").mainEntity;
    assert.deepEqual(faq.map((q) => [q.name, q.acceptedAnswer.text]), page.faq.map(([q, a]) => [q, strip(a)]));
    const prices = graph.find((node) => node["@type"] === "Service").offers.map((offer) => offer.priceSpecification.price);
    const offers = html.split('id="offers"')[1].split("</section>")[0];
    for (const price of prices) assert.match(offers, new RegExp(String(price)));
    assert.doesNotMatch(html.split("<main")[1].split("</main>")[0], /Raphaël/);
  });
  test(`${lang} AI page: links resolve, and the site leads to it`, () => {
    const main = html.split("<main")[1].split("</main>")[0];
    for (const [, href] of main.matchAll(/href="(\/[^"#?]*)/g)) assert.ok(existsSync(decodeURIComponent(root) + href + "index.html"), href);
    for (const [, id] of main.matchAll(/href="#([^"]+)"/g)) assert.equal(main.split(`id="${id}"`).length - 1, 1, id);
    assert.ok(read("/public/sitemap.xml").includes(`<loc>https://www.rrstudio.online${aiRoutes[lang]}</loc>`));
    assert.ok(read("/public/llms.txt").includes(aiRoutes[lang]));
    const home = read((lang === "fr" ? "/fr/" : "/") + "index.html");
    assert.equal(home.split(`href="${aiRoutes[lang]}"`).length - 1, 2);
  });
}
