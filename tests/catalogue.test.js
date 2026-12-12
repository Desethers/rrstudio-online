import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { catalogue, cost, estimate, estimateText } from "../src/catalogue.js";
import contact from "../api/contact.js";

for (const lang of ["en", "fr"]) {
  test(`${lang}: each service has one category link, visible price and matching offer`, () => {
    const pages = lang === "fr"
      ? ["fr/taches/site-web", "fr/taches/inventaire", "fr/taches/supports-de-vente"]
      : ["tasks/website", "tasks/inventory", "tasks/sales-material"];
    const tasks = catalogue(lang);
    const ids = [];
    for (const page of pages) {
      const html = readFileSync(new URL(`../${page}/index.html`, import.meta.url), "utf8");
      const data = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
        .map(match => JSON.parse(match[1])).find(schema => schema.hasOfferCatalog);
      const offers = data.hasOfferCatalog.itemListElement;
      const cards = [...html.matchAll(/<li class="cat-task" id="([^"]+)">([\s\S]*?)\n          <\/li>/g)];
      assert.equal(cards.length, offers.length);
      for (const [, anchor, body] of cards) {
        const id = body.match(/\?add=([^#]+)#tasks/)[1];
        ids.push(id);
        const task = tasks.find(item => item.id === id);
        const offer = offers.find(item => item.url.endsWith("#" + anchor));
        assert.equal(offer.itemOffered.name, task.title);
        assert.equal(Number(offer.price ?? offer.priceSpecification.minPrice), task.price);
        assert.ok(body.includes(cost(task, lang)));
      }
    }
    assert.deepEqual(ids.sort(), tasks.map(t => t.id).sort());
  });
}

test("an estimate deduplicates items, distinguishes the fair and viewing room and indicates minimum prices", () => {
  const quote = estimate(["artlogic-check", "clean-records", "artlogic-check"], "fr");
  assert.equal(quote.items.length, 2);
  assert.equal(quote.total, 500);
  assert.equal(estimate(["viewing-room"], "en").items[0].id, "art-fair");
  assert.equal(estimate(["private-viewing-room"], "en").total, 120);
  assert.match(estimateText(estimate(["website-migration", "collector-pdf"], "en"), "en"), /From €970/);
});

test("contact rejects invalid selections and recomputes the quote before sending", async t => {
  const key = process.env.RESEND_API_KEY;
  process.env.RESEND_API_KEY = "local-test";
  t.after(() => {
    if (key === undefined) delete process.env.RESEND_API_KEY;
    else process.env.RESEND_API_KEY = key;
  });
  const send = t.mock.method(globalThis, "fetch", async () => ({ ok: true }));
  const submit = taskIds => contact({
    method: "POST",
    body: { language: "fr", source: "contact page", email: "test@example.com", gallery: "Test", taskIds, total: 1 },
  }, {
    setHeader() {},
    status(code) { return { json: () => code }; },
  });
  assert.equal(await submit(["unknown"]), 400);
  assert.equal(await submit(["artlogic-check", "artlogic-check"]), 400);
  assert.equal(await submit(["artlogic-check", "clean-records"]), 200);
  assert.equal(send.mock.calls.length, 1);
  const payload = JSON.parse(send.mock.calls[0].arguments[1].body);
  assert.match(payload.text, /Total estimé · 500\s€/);
  assert.match(payload.html, /Vérifier votre inventaire Artlogic/);
});
