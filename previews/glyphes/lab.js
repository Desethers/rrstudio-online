import { gallery } from '../gallery.js';
import { section, sets } from './sets.js';
import '../../src/styles/tokens.css';
import '../../src/styles/base.css';
import '../../src/styles/sections.css';
import '../../src/styles/studio-scenes.css';
import '../../src/styles/product-scenes.css';
import '../../src/styles/software.css';
import '../../src/styles/category.css';
import '../logiciels/lab.css';
import './styles.css';

let above = false;

function sample(part, layout) {
  const component = part.node.cloneNode(true);
  const frame = document.createElement('div');
  frame.className = 'sample ' + layout;
  if (part.node.closest('.history-profile') && layout === 'strip') frame.classList.add('history-profile');
  if (part.node.closest('.cat-task')) frame.classList.add('cat-task');
  frame.inert = true;
  frame.append(component);
  return frame;
}

function build(n, mini) {
  const view = document.createElement('div');
  const {parts, layout} = sets[n - 1];
  view.className = 'view';
  const samples = parts.map(part => sample(part, layout));
  if (mini) {
    view.append(...samples);
    return view;
  }

  const copy = section.cloneNode(true);
  const cards = [...copy.querySelectorAll('article')];
  cards.forEach((card, i) => {
    const link = card.querySelector('a');
    link.href = new URL(link.getAttribute('href'), location.origin + '/fr/');
    link.target = '_blank';
    link.rel = 'noopener';
    card.querySelector('.studio-options__example').replaceWith(samples[i]);
  });

  const control = document.createElement('div');
  control.className = 'placement';
  control.setAttribute('role','group');
  control.setAttribute('aria-label','Position des composants');
  control.innerHTML = '<button>Sous le texte</button><button>Au-dessus du titre</button>';
  function place(top) {
    above = top;
    copy.classList.toggle('above', top);
    [...control.children].forEach((btn, i) => btn.setAttribute('aria-pressed', i === Number(top)));
    cards.forEach((card, i) => card.insertBefore(samples[i], card.querySelector(top ? ':scope > h3' : ':scope > a')));
  }
  control.children[0].onclick = () => place(false);
  control.children[1].onclick = () => place(true);
  place(above);

  const links = document.createElement('div');
  links.className = 'sources';
  links.textContent = 'Composants de';
  const sources = new Map(parts.map(part => [part.href, part.label]));
  for (const [href, label] of sources) {
    const a = document.createElement('a');
    a.href = href;
    a.textContent = label;
    a.target = '_blank';
    a.rel = 'noopener';
    links.append(a);
  }
  view.append(control, copy, links);
  return view;
}

gallery({styles: sets.map(set => set.name), build, storage: 'rr-components-v1'});
