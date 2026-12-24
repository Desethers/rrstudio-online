// Rebuild the carousel copy of the home page from fr/index.html: node previews/workshop/build-home.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { topics, scene, copy, all } from './topics.mjs';

const root = new URL('../../', import.meta.url);
const home = readFileSync(new URL('fr/index.html', root), 'utf8');
const forms = {
  carrousel: `<div class="rail" tabindex="0" role="region" aria-label="Sujets de Workshop">${all(i => `<article>${scene(i)}${copy(i)}</article>`)}</div><div class="controls"><button type="button" aria-label="Sujet précédent">←</button><button type="button" aria-label="Sujet suivant">→</button></div>`,
};
for (const [name, html] of Object.entries(forms)) {
  const links = '<a href="/previews/accueil-carrousel/#workshop-sujets" aria-current="page">Carrousel</a><a href="/fr/">Liste (accueil)</a>';
  const page = home
    .replace(/<link rel="canonical"[^>]*>/, '<meta name="robots" content="noindex,nofollow" />')
    .replace('</head>', '  <link rel="stylesheet" href="/previews/workshop/home.css" />\n    <script type="module" src="/previews/workshop/home.js"></script>\n  </head>')
    .replace(/<section class="first-tasks"[\s\S]*?<\/section>/, `<section class="first-tasks" id="workshop-sujets" aria-labelledby="first-tasks-title">\n        <h2 id="first-tasks-title">Que faire pendant un Workshop ?</h2>\n        <div class="wk">${html}</div>\n      </section>`)
    .replace('</body>', `  <nav class="compare" aria-label="Comparer les deux formes">${links}</nav>\n  </body>`);
  if (!page.includes('class="wk"') || !page.includes('noindex')) throw new Error(`Page ${name} incomplète`);
  mkdirSync(new URL(`previews/accueil-${name}/`, root), { recursive: true });
  writeFileSync(new URL(`previews/accueil-${name}/index.html`, root), page);
}
