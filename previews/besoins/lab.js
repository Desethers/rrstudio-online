import home from '../../fr/index.html?raw';
import { gallery } from '../gallery.js';
import '../../src/styles/tokens.css';
import '../../src/styles/base.css';
import '../logiciels/lab.css';
import './styles.css';

const section = new DOMParser().parseFromString(home, 'text/html').querySelector('.studio-process');
const cards = [...section.querySelectorAll('.studio-options article')];
const image = src => `<img alt="" src="/mockups/${src}.jpg">`;

// Three original line prints, drawn directly at the display resolution.
function print(i) {
  const traces = Array.from({ length: 34 }, (_, n) => {
    const t = n / 33;
    return [
      `<rect x="-93" y="-93" width="186" height="186" rx="14" transform="translate(${150 + 72*t} 151) rotate(${-58 + t*76})"/>`,
      `<path d="M-5 ${134 + n*2} C 98 ${131 + n*2}, 89 ${12 + n*3}, 178 ${12 + n*3} S 269 ${168 - n*3.5}, 365 ${115 - n*3.2}"/>`,
      `<ellipse cx="180" cy="142" rx="143" ry="49" transform="rotate(${n*180/34} 180 142)"/>`
    ][i];
  }).join('');
  return `<svg class="print" aria-hidden="true" viewBox="0 0 360 142" fill="none" stroke="currentColor" stroke-width="1.15">${traces}</svg>`;
}

const icons = [
  '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18M10 9v11M6 6.5h.2M8 6.5h.2"/>',
  '<rect x="4" y="4" width="16" height="18" rx="3"/><rect x="8" y="2" width="8" height="5" rx="2" fill="white"/><path d="m8 14 2.5 2.5L16 11"/>',
  '<path d="M3 5h4m4 0h10M3 12h10m4 0h4M3 19h4m4 0h10"/><circle cx="9" cy="5" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="9" cy="19" r="2"/>'
];
const icon = i => `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${icons[i]}</svg>`;

const papers = [
  `<div class="photo">${image('artworks/t1')}</div>
   <div class="file"><small>Collectionneuse · Paris</small><strong>Marie Beaumont</strong><span>Bleu du soir, 2024</span><b>Offre envoyée le 12 juin</b></div>`,
  `<div class="invite"><small>Galerie Rivage</small><strong>Au fil de l’eau</strong>${image('paintings/boating-manet')}</div>
   <div class="ticket"><small>Vernissage</small><strong>12.06</strong><span>À partir de 18 h</span></div>`,
  `<div class="sheet"><small>Inventaire</small><strong>SE–023</strong><span>Evening Field, 2023</span><b>Œuvre réservée</b></div>
   <div class="proof">${image('gmail/painting-01')}<small>Site web · Mise à jour</small></div>`
];

const examples = [
  ['artworks/t1', 'Relancer Marie Beaumont', 'Offre envoyée pour Bleu du soir'],
  ['paintings/boating-manet', 'Publier Au fil de l’eau', '12 œuvres à mettre en ligne'],
  ['gmail/painting-01', 'Synchroniser les statuts', 'Inventaire et site de la galerie']
];
function example(i) {
  const [src, title, note] = examples[i];
  return `<div class="example">${image(src)}<div><b>${title}</b><small>${note}</small></div></div>`;
}

function mark(i) {
  const forms = [
    '<path d="M3 3h16v16H3zM23 3h16v16H23zM3 23h16v16H3z"/><circle cx="31" cy="31" r="8"/>',
    '<path d="M2 19 9 12 18 21 33 4 41 11 18 37Z"/>',
    '<path fill-rule="evenodd" d="M21 1a13 13 0 0 1 0 26 13 13 0 0 1 0-26Zm0 7a6 6 0 1 0 0 12 6 6 0 0 0 0-12Zm0 7a13 13 0 0 1 0 26 13 13 0 0 1 0-26Zm0 7a6 6 0 1 0 0 12 6 6 0 0 0 0-12Z" transform="rotate(45 21 21)"/>'
  ];
  return `<svg class="mark" aria-hidden="true" viewBox="0 0 42 42" fill="currentColor">${forms[i]}</svg>`;
}

const variants = [
  {name: 'Estampes', end: print},
  {name: 'Essentiel', start: icon},
  {name: 'Papier', end: i => `<div class="papers" aria-hidden="true">${papers[i]}</div>`},
  {name: 'Cartels', start: i => `<span class="index" aria-hidden="true">0${i+1}</span>`},
  {name: 'En pratique', detail: example},
  {name: 'Nocturne', start: mark},
  {name: 'Plein jour', start: mark}
];

function build(n, mini) {
  const variant = variants[n-1];
  const view = document.createElement('section');
  view.className = 'view v' + n;
  view.innerHTML = `<div class="wrap"><h2>${section.querySelector('h2').textContent}</h2>
    <div class="choices">${cards.map((card, i) => {
      const link = card.querySelector('a');
      const href = new URL(link.getAttribute('href'), location.origin + '/fr/');
      const action = mini ? `<span class="action">${link.textContent}</span>` :
        `<a class="action" href="${href}" target="_blank" rel="noopener">${link.textContent}</a>`;
      return `<article>
        ${variant.start?.(i) ?? ''}
        ${card.querySelector('h3').outerHTML}
        ${card.querySelector('p').outerHTML}
        ${variant.detail?.(i) ?? ''}
        ${action}
        ${variant.end?.(i) ?? ''}
      </article>`;
    }).join('')}</div></div>`;
  return view;
}

const scale = new ResizeObserver(items => items.forEach(({target, contentRect}) =>
  target.style.setProperty('--mini', contentRect.width / 1360)
));
gallery({styles: variants.map(v => v.name), build, storage: 'rr-besoins-v1', scale});
