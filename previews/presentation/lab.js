import home from '../../fr/index.html?raw';
import { gallery } from '../gallery.js';
import '../../src/styles/tokens.css';
import '../../src/styles/base.css';
import '../logiciels/lab.css';
import './styles.css';

const styles = ['Au fil du texte', 'Portrait', 'Lettre', 'Deux colonnes', 'Conversation', 'En images', 'Contraste', 'Signature'];
const source = new DOMParser().parseFromString(home, 'text/html').querySelector('#studio');
const portrait = source.querySelector('.intro-name img').outerHTML;
const intro = 'Je conçois les logiciels de R.R Studio et je travaille directement avec vous sur les outils de votre galerie.';
const read = source.querySelector('.studio-card__label').textContent;
const details = [...source.querySelectorAll('#studio-lead, #studio-notes p')].map(p => {
  // Extract the copy without the captions inside the inline illustrations.
  p.querySelectorAll('[aria-hidden="true"], svg').forEach(el => el.remove());
  return `<p>${p.textContent}</p>`;
}).join('');

const heading = '<h2>Je suis <span>Raphaël.</span></h2>';
const photo = `<span class="portrait">${portrait}</span>`;
const illustrated = intro
  .replace('logiciels', '<span class="piece"><img src="/mockups/artworks/t1.jpg" alt=""><img src="/mockups/gmail/painting-01.jpg" alt=""></span> logiciels')
  .replace('galerie.', '<img class="room" src="/mockups/opening-glyph.jpg" alt=""> galerie.');

function build(n, mini) {
  const view = document.createElement('section');
  view.className = 'view v' + n;
  const message = `<p class="message">${n === 6 ? illustrated : intro}</p>`;
  const name = `<div class="name">${heading}${photo}</div>`;
  const action = mini ? `<span class="read">${read}</span>` :
    `<button class="read" type="button" aria-expanded="false" aria-controls="continued">${read}</button>`;
  const layouts = [
    `${name} ${message} ${action}`,
    `<div>${heading}${message}${action}</div>${photo}`,
    `${name}${message}${action}`,
    `${name}<div>${message}${action}</div>`,
    `${photo}<div class="bubble">${heading}${message}${action}</div>`,
    `${name} ${message}<div>${action}</div>`,
    `<div>${name}${message}</div>${action}`,
    `${message}${name}${action}`
  ];
  view.innerHTML = `<div class="frame"><div class="teaser">${layouts[n - 1]}</div>
    ${mini ? '' : `<div id="continued" hidden>${details}</div>`}
  </div>`;
  if (!mini) {
    const button = view.querySelector('button');
    const body = view.querySelector('#continued');
    button.onclick = () => {
      body.hidden = !body.hidden;
      button.setAttribute('aria-expanded', String(!body.hidden));
      button.textContent = body.hidden ? read : 'Réduire';
      if (body.hidden) window.scrollTo(0, 0);
      else if (body.getBoundingClientRect().bottom > innerHeight) {
        button.scrollIntoView({block: 'start'});
      }
    };
  }
  return view;
}

const scale = new ResizeObserver(items => items.forEach(({target, contentRect}) =>
  target.style.setProperty('--mini', contentRect.width / 1120)
));
gallery({styles, build, storage: 'rr-presentation-v1', scale});
