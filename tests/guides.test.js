import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { guideRoutes } from "../content/guides/routes.mjs";
import en from "../content/guides/en.mjs";
import fr from "../content/guides/fr.mjs";
import { comparisonCsv } from "../scripts/lib/guide-template.mjs";
import { cost, estimate } from "../src/catalogue.js";

const read = path => readFileSync(new URL(".." + path, import.meta.url), "utf8");
const sitemap = read("/public/sitemap.xml");
const origin = "https://www.rrstudio.online";

for (const [lang, guides] of Object.entries({ en, fr })) {
  test(`${lang}: each guide has a canonical, reciprocal translations and a link from the index`, () => {
    const index = read(guideRoutes.index[lang] + "index.html");
    for (const [key, routes] of Object.entries(guideRoutes)) {
      const url = origin + routes[lang];
      const html = read(routes[lang] + "index.html");
      assert.ok(sitemap.includes(`<loc>${url}</loc>`));
      assert.ok(html.includes(`<link rel="canonical" href="${url}">`));
      assert.ok(html.includes(`<h1>${guides[key].title}</h1>`));
      assert.ok(index.includes(`href="${routes[lang]}"`));
      for (const [locale, route] of Object.entries(routes)) {
        assert.ok(html.includes(`hreflang="${locale}" href="${origin}${route}"`));
        if (lang !== locale) assert.ok(html.includes(`href="${route}" hreflang="${locale}"`));
      }
    }
  });

  test(`${lang}: the calculator and downloadable comparison match the current catalogue and guide`, () => {
    const html = read(guideRoutes.website[lang] + "index.html");
    const inputs = [...html.matchAll(/name="add" value="([^"]+)"( checked)?/g)];
    const { items } = estimate(inputs.map(match => match[1]), lang);
    assert.ok(items.length > 0);
    assert.equal(items.length, inputs.length);
    for (const task of items) assert.ok(html.includes(`<span>${cost(task, lang)}</span>`));
    const selected = inputs.filter(match => match[2]).map(match => match[1]);
    const { total, from } = estimate(selected, lang);
    assert.ok(html.includes(`<output>${cost({ price: total, from }, lang)}</output>`));
    const file = `/samples/gallery-software-${lang}.csv`;
    assert.ok(read(guideRoutes.inventory[lang] + "index.html").includes(`href="${file}" download`));
    assert.equal(read("/public" + file), comparisonCsv(guides.inventory, lang));
  });
}
