// Temporary comparison page: six forms for the four Workshop cards of the French home.
import { topics, scene, copy, all } from './topics.mjs';

const forms = [
  ['Carrousel', `<div class="rail" tabindex="0" role="region" aria-label="Sujets de Workshop">${all(i => `<article>${scene(i)}${copy(i)}</article>`)}</div><div class="controls"><button data-move="-1" aria-label="Précédent">←</button><button data-move="1" aria-label="Suivant">→</button></div>`],
  ['Pile', `<div class="deck">${all(i => `<article>${scene(i)}${copy(i)}</article>`)}</div><div class="controls"><button class="wide" data-next>Sujet suivant</button></div>`],
  ['Liste', `<div class="list">${all(i => `<article><button aria-expanded="${!i}" aria-controls="l${i}"><span>${topics[i][0]}</span><span class="plus" aria-hidden="true"></span></button><p>${topics[i][1]}</p><div class="fold" id="l${i}"><div>${scene(i)}<small>${topics[i][2]}</small></div></div></article>`)}</div>`],
  ['Grande scène', `<div class="theatre"><div class="screen">${all(scene)}</div><div class="choices">${all(i => `<button aria-pressed="${!i}"><strong>${topics[i][0]}</strong><span>${topics[i][1]}</span><small>${topics[i][2]}</small></button>`)}</div></div>`],
  ['Quatre images', `<div class="four">${all(i => `<article>${scene(i)}${copy(i)}</article>`)}</div>`],
  ['Volets', `<div class="blinds">${all(i => `<article class="${i ? '' : 'on'}">${scene(i)}<button aria-expanded="${!i}"><strong>${topics[i][0]}</strong><span class="more"><span>${topics[i][1]}</span><small>${topics[i][2]}</small></span></button></article>`)}</div>`],
];

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
$('.bar').innerHTML = forms.map(([name], i) => `<a href="#${i + 1}"><b>${i + 1}</b> <span>${name}</span></a>`).join('');
$('main').innerHTML = forms.map(([name, html], i) => `<section id="${i + 1}" aria-label="Forme ${i + 1}, ${name}"><p class="name">${i + 1}. ${name}</p><h2>Que faire pendant un Workshop ?</h2>${html}</section>`).join('');

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const rail = $('.rail');
$$('[data-move]').forEach(b => b.onclick = () => {
  const step = rail.children[1].offsetLeft - rail.children[0].offsetLeft;
  rail.scrollBy({ left: step * b.dataset.move, behavior: calm ? 'auto' : 'smooth' });
});

const deck = $('.deck');
let order = [0, 1, 2, 3];
const stack = () => order.forEach((card, depth) => {
  const el = deck.children[card];
  el.style.setProperty('--d', depth);
  el.style.zIndex = 4 - depth;
  el.inert = depth > 0;
});
const next = () => {
  const leaving = deck.children[order[0]];
  leaving.classList.add('leaving');
  setTimeout(() => { order = [...order.slice(1), order[0]]; stack(); leaving.classList.remove('leaving'); }, calm ? 0 : 260);
};
let busy = false;
const advance = () => { if (busy) return; busy = true; next(); setTimeout(() => { busy = false; }, calm ? 0 : 700); };
stack();
deck.onclick = advance;
$('[data-next]').onclick = advance;

const rows = $$('.list article');
rows.forEach(row => $('button', row).onclick = () => {
  const open = $('button', row).getAttribute('aria-expanded') === 'true';
  rows.forEach(r => $('button', r).setAttribute('aria-expanded', r === row && !open));
});

const show = n => {
  $$('.screen .scene').forEach((s, i) => s.classList.toggle('on', i === n));
  $$('.choices button').forEach((b, i) => b.setAttribute('aria-pressed', i === n));
};
$$('.choices button').forEach((b, i) => { b.onclick = () => show(i); });
show(0);

const blinds = $$('.blinds article');
blinds.forEach(item => {
  const open = () => blinds.forEach(b => { b.classList.toggle('on', b === item); $('button', b).setAttribute('aria-expanded', b === item); });
  item.onclick = open;
  $('button', item).onfocus = open;
  item.onpointerenter = e => { if (e.pointerType === 'mouse' && innerWidth > 760) open(); };
});

const watch = new IntersectionObserver(seen => seen.forEach(e => {
  if (e.isIntersecting) $$('.bar a').forEach(a => a.toggleAttribute('aria-current', a.hash === '#' + e.target.id));
}), { rootMargin: '-45% 0px -45%' });
$$('section').forEach(s => watch.observe(s));
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' });
