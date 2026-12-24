// Five ways to make the Workshop list more inviting. source.html is the list as it was before the choice.
import source_html from './source.html?raw';

const names = ['Bouton pilule', 'Grandes pilules', 'Vignettes', 'Pilules en haut', 'Image entrouverte'];
const short = ['Assistant quotidien', 'Tâches répétitives', 'Outils existants', 'Vos workflows'];
const bar = document.querySelector('.bar');
const stage = document.querySelector('#stage');
const home = new DOMParser().parseFromString(source_html, 'text/html');
const source = home.querySelector('.workshop-list');
source.querySelectorAll('[loading]').forEach(img => img.removeAttribute('loading'));

const make = (tag, className, html = '') => Object.assign(document.createElement(tag), { className, innerHTML: html });

function initWorkshopList(root) {
  const buttons = [...root.querySelectorAll('h3 button')];
  for (const button of buttons) button.onclick = () => {
    const open = button.getAttribute('aria-expanded') === 'true';
    for (const other of buttons) other.setAttribute('aria-expanded', String(other === button && !open));
  };
}

function list(n) {
  const root = source.cloneNode(true);
  root.classList.add(`v${n}`);
  for (const article of root.querySelectorAll('article')) {
    const button = article.querySelector('h3 button');
    const plus = button.querySelector('.wl-plus');
    const head = make('div', 'head');
    article.prepend(head);
    head.append(article.querySelector('h3'), article.querySelector(':scope > p'));
    if (n === 1 || n === 5) plus.replaceWith(make('span', 'pill', '<span class="when-closed">Voir l’exemple</span><span class="when-open">Fermer</span>'));
    if (n === 2 || n === 3) { const disc = make('span', 'disc'); plus.replaceWith(disc); disc.append(plus); }
    if (n === 3) { const thumb = make('img', 'thumb'); thumb.alt = ''; thumb.src = article.querySelector('.wl-wash').getAttribute('src'); head.prepend(thumb); }
    if (n === 5) { const peek = make('div', 'peek'); const scene = article.querySelector('.wl-scene'); scene.before(peek); peek.append(scene); }
  }
  initWorkshopList(root);
  return root;
}

function tabs() {
  const root = make('div', 'workshop-list v4');
  const row = make('div', 'tabs');
  row.setAttribute('role', 'tablist');
  row.setAttribute('aria-label', 'Sujets de Workshop');
  const panels = [...source.querySelectorAll('article')].map((article, i) => {
    const panel = make('div', 'panel');
    panel.id = `sujet-${i}`;
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', `onglet-${i}`);
    panel.append(article.querySelector('.wl-scene').cloneNode(true), make('h3', '', article.querySelector('h3 span').textContent), article.querySelector(':scope > p').cloneNode(true), article.querySelector('small').cloneNode(true));
    const tab = make('button', '', `<img src="${article.querySelector('.wl-wash').getAttribute('src')}" alt="">${short[i]}`);
    tab.type = 'button';
    tab.id = `onglet-${i}`;
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panel.id);
    row.append(tab);
    return panel;
  });
  const all = [...row.children];
  const pick = i => all.forEach((tab, j) => { tab.setAttribute('aria-selected', i === j); tab.tabIndex = i === j ? 0 : -1; panels[j].hidden = i !== j; });
  all.forEach((tab, i) => {
    tab.onclick = () => pick(i);
    tab.onkeydown = e => {
      const way = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!way) return;
      const next = (i + way + all.length) % all.length;
      pick(next); all[next].focus();
    };
  });
  pick(0);
  root.append(row, ...panels);
  return root;
}

function show() {
  const n = Math.min(5, Math.max(1, Number(location.hash.slice(1)) || 1));
  bar.querySelectorAll('a').forEach((a, i) => i + 1 === n ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  stage.replaceChildren(n === 4 ? tabs() : list(n));
  scrollTo(0, 0);
}
bar.innerHTML = names.map((name, i) => `<a href="#${i + 1}">${i + 1}<span>. ${name}</span></a>`).join('');
addEventListener('hashchange', show);
show();
