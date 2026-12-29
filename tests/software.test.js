import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { offer } from "../content/software/plans.mjs";
import { liquidArtwork, hosted, legacyMailRoutes, products, productUrl } from "../content/software/catalogue.mjs";
import { productLink } from "../scripts/lib/software-template.mjs";
import contact from "../api/contact.js";

const read = path => readFileSync(new URL(".." + path, import.meta.url), "utf8");
const origin = "https://www.rrstudio.online";
const sitemap = [...read("/public/sitemap.xml").matchAll(/<loc>(.*?)<\/loc>/g)]
  .map(match => new URL(match[1]).pathname);

test("Product tabs describe the use case and each brand has its own logo", () => {
  assert.deepEqual(products.map(({ tab, name, logo }) => [tab, name, logo]), [
    ["Assistant", "Liquid Artwork", "/logos/liquid-artwork-wordmark.svg"],
    ["Viewing room", "Viewing Room Studio", "/logos/viewing-room-studio.svg"],
    ["Mailing/Chat", "Reply with art", "/logos/reply-with-art.svg"],
    ["Inventory", "Good Artworks", "/logos/good-artworks.webp"],
  ]);
});

test("Every public page links to the directory and individual products in the correct language", () => {
  for (const route of sitemap) {
    const html = read(route + "index.html");
    const lang = route.startsWith("/fr/") ? "fr" : "en";
    const directory = lang === "fr" ? '/fr/#products">Tous les outils' : '/#products">All our tools';
    const header = html.split("</header>")[0];
    assert.equal(header.split(directory).length - 1, 1, route);
    const footer = html.slice(html.lastIndexOf("<footer"));
    for (const product of products) {
      assert.ok(footer.includes(productLink(product, lang, "footer") + ">" + product.name + "</a>"), route + product.id);
    }
    assert.doesNotMatch(html, />Chat<|Chat sends|Chat, l’un des outils/);
  }
});

for (const lang of ["en", "fr"]) {
  test(`${lang} software destinations, previews and enquiry paths are independent`, () => {
    const home = read(lang === "fr" ? "/fr/index.html" : "/index.html");
    const portfolio = home.split('id="products"')[1].split("</section>")[0];
    assert.equal(portfolio.match(/role="tab"/g).length, products.length);
    assert.equal(portfolio.match(/aria-selected="true"/g).length, 1);
    assert.equal(new Set(products.map(product => productUrl(product, lang))).size, products.length);
    for (const product of products) {
      assert.ok(portfolio.includes(`aria-controls="panel-${product.id}"`));
      const tab = portfolio.split(`id="tab-${product.id}"`)[1].split("</button>")[0];
      assert.ok(tab.endsWith("</svg>" + (lang === "fr" && product.tabFr || product.tab)));
      const panel = portfolio.split(`<article id="panel-${product.id}"`)[1].split("</article>")[0];
      assert.ok(panel.includes(productLink(product, lang, "portfolio")));
      assert.ok(panel.includes(`data-scene="${product.id}"`));
      if (product.logo) {
        assert.ok(panel.includes(`src="${product.logo}" alt="${product.name}"`));
        if (product.logo.endsWith(".svg")) assert.ok(read("/public" + product.logo).includes("<svg"));
        else assert.ok(existsSync(new URL("../public" + product.logo, import.meta.url)));
      }
      assert.ok(home.includes(`name="tools" value="${product.name}"`));
      const path = productUrl(product, lang);
      if (product.destinations) {
        const url = new URL(productUrl(product, lang, "portfolio"));
        assert.equal(url.host, "replywith.art");
        assert.equal(url.searchParams.get("utm_campaign"), product.id);
        continue;
      }
      assert.ok(sitemap.includes(path));
      const html = read(path + "index.html");
      assert.ok(html.includes(`rel="canonical" href="${origin}${path}"`));
      for (const locale of ["en","fr"]) {
        assert.ok(html.includes(`hreflang="${locale}" href="${origin}${productUrl(product, locale)}"`));
      }
      const schema = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1]);
      assert.equal(schema.name, product.name);
      assert.equal(schema.logo, origin + product.logo);
      assert.ok(html.includes(`src="${product.logo}" alt="${product.name}"`));
      assert.equal(schema["@type"], "SoftwareApplication");
      assert.equal(schema.url, origin + path);
      // Products with a demo on their own site send the demo request there.
      const { demo } = offer(product.id);
      if (demo) assert.ok(html.includes(`href="${demo[lang]}"`));
      for (const intent of demo ? ["price"] : ["price", "demo"]) {
        const contactPath = lang === "fr" ? "/fr/contact/" : "/contact/";
        assert.ok(html.includes(`href="${contactPath}?product=${product.id}&amp;intent=${intent}"`));
      }
    }
  });

  test(`${lang} Gmail and WhatsApp share the Reply with art listing`, () => {
    const home = read(lang === "fr" ? "/fr/index.html" : "/index.html");
    const panel = home.split('<article id="panel-good-artworks"')[1].split("</article>")[0];
    for (const channel of ["gmail", "whatsapp"]) {
      assert.ok(panel.includes(`id="good-artworks-${channel}"`));
      assert.ok(panel.includes(`aria-controls="good-artworks-${channel}"`));
    }
    assert.doesNotMatch(home, /id="(?:tab|panel)-mail"|value="Mail"/);
    const route = legacyMailRoutes[lang];
    const destination = productUrl(liquidArtwork, lang);
    assert.ok(!sitemap.includes(route));
    assert.ok(read(route + "index.html").includes(`content="0;url=${destination}"`));
    const { redirects, rewrites } = JSON.parse(read("/vercel.json"));
    for (const source of [route.slice(0, -1), route, route + "index.html"]) {
      assert.deepEqual(redirects.find(rule => rule.source === source), { source, destination, permanent: true });
      assert.ok(!rewrites.some(rule => rule.source === source));
    }
  });
}

test("Software requests reach the studio tagged by product and intent, separate from quotes", async t => {
  const saved = process.env.RESEND_API_KEY;
  process.env.RESEND_API_KEY = "local-test";
  t.after(() => {
    if (saved === undefined) delete process.env.RESEND_API_KEY;
    else process.env.RESEND_API_KEY = saved;
  });
  const send = t.mock.method(globalThis, "fetch", async () => ({ ok: true }));
  const submit = (product, intent, taskIds = []) => contact({
    method: "POST",
    body: { product, intent, taskIds, source: "contact page", email: "test@example.com", gallery: "Test", _subject: "wrong" },
  }, { setHeader() {}, status(code) { return { json: () => code }; } });
  assert.equal(await submit("unknown", "demo"), 400);
  assert.equal(await submit("crm", "other"), 400);
  assert.equal(await submit("mail", "price", ["artlogic-check"]), 400);
  assert.equal(send.mock.calls.length, 0);
  for (const {id, name} of hosted) {
    for (const intent of ["demo", "price"]) {
      assert.equal(await submit(id, intent), 200);
      const message = JSON.parse(send.mock.calls.at(-1).arguments[1].body);
      assert.equal(message.subject, `[${id}/${intent}] ${name} — Test`);
      assert.ok(message.text.includes(name + " · " + intent));
    }
  }
});

for (const lang of ["fr", "en"]) {
  test(`${lang} separates self-service products, membership and one-off work`, () => {
    const root = lang === "fr" ? "/fr/" : "/";
    const tasks = lang === "fr" ? "/fr/taches/" : "/tasks/";
    const website = lang === "fr" ? "/fr/creation-site-galerie-art/" : "/art-gallery-websites/";
    const home = read(root + "index.html");
    const main = home.split("<main")[1].split("</main>")[0];
    const membership = main.split('id="membership"')[1].split("</section>")[0];
    assert.ok(main.indexOf('id="membership"') < main.indexOf('id="workshop"'));
    assert.ok(main.indexOf('id="workshop"') < main.indexOf('id="products"'));
    assert.doesNotMatch(main, /task-grid|Studio Partner|Personal Software|partner-chat|custom-link/);
    assert.match(membership, /700/);
    assert.doesNotMatch(membership, /990/);
    assert.match(membership, /Deux journées par mois|Two days every month/);
    assert.match(membership, /350/);
    assert.ok(membership.includes(root + "contact/?interest=workshop"));
    // The studio speaks: the founder is not named.
    assert.doesNotMatch(main, /Raphaël/);
    assert.doesNotMatch(membership, /249|four products|quatre logiciels/);
    assert.ok(membership.includes(root + "contact/?interest=membership"));
    for (const product of products) {
      assert.ok(!membership.includes(product.name));
      const { signup, demo } = offer(product.id);
      assert.ok(main.includes(demo ? demo[lang] : signup || root + "contact/?plan=" + product.id + "&amp;intent=trial"));
    }
    for (const route of [tasks, website]) {
      assert.ok(sitemap.includes(route));
      assert.ok(main.includes('href="' + route + '"'));
    }
    assert.ok(read(tasks + "index.html").includes('id="task-grid"'));
    assert.ok(read(website + "index.html").includes("contact/?interest=website"));
    for (const url of sitemap.filter(url => url.startsWith("/fr/") === (lang === "fr"))) {
      const header = read(url + "index.html").split("</header>")[0];
      // One list of links serves both the desktop row and the phone menu.
      for (const [href, times] of [[root + "#membership", 1], [root + "#workshop", 1], [tasks, 1], [website, 1], [root + "contact/", 1], [root + "#studio", 1], [root + "approach/", 1], [lang === "fr" ? "/fr/guides/" : "/guides/", 1]]) {
        assert.equal(header.split('href="' + href + '"').length - 1, times, url + " → " + href);
      }
    }
  });
}
