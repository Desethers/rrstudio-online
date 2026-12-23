import { gallery } from '../gallery.js';
import home from '../../fr/index.html?raw';
import '../../src/styles/tokens.css';
import '../../src/styles/base.css';
import '../../src/styles/product-scenes.css';
import '../../src/styles/software.css';
import './lab.css';
import './styles.css';
import './more.css';

const source = new DOMParser().parseFromString(home, "text/html");
const num = n => String(n).padStart(2, '0');
const styles = ['Nuancier','Répertoire','Onglets','Revue','Mosaïque','Accordéon','Nocturne','Cimaise','Parcours','Affiche'];
const artwork = ['wheat-field-with-cypresses-van-gogh','still-life-apples-primroses-cezanne','boating-manet','composition-vii-kandinsky','cypresses-van-gogh'];
const colors = ['#f5eddb','#e8e4ee','#e1ece1','#f5e1d8','#e1eaf4'];
const list = [...source.querySelectorAll('.portfolio-tabs button')].map((el,i) => {
  const visual = source.querySelector(`[data-scene="${el.dataset.product}"]`);
  const panel = visual.closest('.portfolio-panel');
  visual.setAttribute('aria-hidden','true');
  return {
    id:i, name: el.textContent, copy:panel.querySelector('p').textContent,
    icon:el.querySelector('svg').outerHTML, visual:visual.outerHTML, cover:`<img class="cover" alt="" src="/mockups/paintings/${artwork[i]}.jpg">`,
    attrs:`data-id="${i}" style="--wash:${colors[i]};--order:${i}"`,
    link:`href="${panel.querySelector('a').getAttribute('href').split('?')[0]}" target="_blank" rel="noopener"`,
  };
});
const heading = source.querySelector('#software-promo-title').textContent;
const head = `<header class="intro"><span>Logiciels</span><h2>${heading}</h2></header>`;
const tag = p => `<span class="tag">${p.icon}${p.name}</span>`;
const cta = p => `<a class="visit" ${p.link}>Découvrir ${p.name}</a>`;
const all = render => list.map(render).join('');
const nav = (label, cls='') => `<div class="choose ${cls}">${all(p=>`<button type="button" ${p.attrs} aria-label="${p.name}">${label(p)}</button>`)}</div>`;
const focus = p => `<div class="focus-copy"><h3>${p.name}</h3><p>${p.copy}</p>${cta(p)}</div>`;
const panels = (content) => `<div class="panels">${all(p=>`<article ${p.attrs}>${content(p)}</article>`)}</div>`;
const layouts = [
  () => head + `<div class="cards">${all(p=>`<a ${p.link} ${p.attrs}>${tag(p)}<p>${p.copy}</p>${p.visual}</a>`)}</div>`,
  () => head + `<div class="directory">${all(p=>`<a ${p.link} ${p.attrs}><small>${num(p.id+1)}</small><h3>${p.name}</h3><p>${p.copy}</p>${p.cover}${p.visual}</a>`)}</div>`,
  () => head + nav(tag) + panels(p=>focus(p)+p.visual),
  () => `<div class="edition">${head}${nav(p=>num(p.id+1))}${panels(p=>`<div class="print">${p.cover}${p.visual}</div>${focus(p)}`)}</div>`,
  () => head + `<div class="tiles">${all(p=>`<a ${p.link} ${p.attrs}><div>${tag(p)}<p>${p.copy}</p></div>${p.visual}</a>`)}</div>`,
  () => `<div class="fold">${head}<div class="folds">${all(p=>`<article ${p.attrs}><button aria-expanded="false">${tag(p)}<span class="symbol" aria-hidden="true"></span></button><div class="inside"><p>${p.copy}</p>${cta(p)}${p.visual}</div></article>`)}</div></div>`,
  () => head + `<div class="deck">${all(p=>`<button ${p.attrs} aria-label="Aperçu de ${p.name}">${p.visual}</button>`)}</div>` + nav(p=>p.name) + panels(p=>`<p>${p.copy}</p>${cta(p)}`),
  () => head + `<div class="wall">${all(p=>`<a ${p.link} ${p.attrs}><div class="canvas">${p.cover}${p.visual}</div><h3>${p.name}</h3><p>${p.copy}</p></a>`)}</div>`,
  () => `<div class="trail">${head}<div class="chapters">${all(p=>`<article ${p.attrs}>${p.visual}<small>${num(p.id+1)} / 05</small>${focus(p)}</article>`)}</div></div>`,
  () => head + `<div class="poster">${all(p=>`<a ${p.link} ${p.attrs}><span>${p.name}</span><i>${p.cover}</i></a>`)}</div>` + panels(p=>`<p>${p.icon}${p.copy}</p>${cta(p)}`),
];

const scale = new ResizeObserver(items=>{
  for (const {target, contentRect:{width}} of items) {
    if(target.classList.contains('mini')) target.style.setProperty('--mini',width/1360);
    else if(width) target.style.setProperty('--ps-scale',width/360);
  }
});
function build(n, mini=false) {
  const frame=document.createElement('section');
  frame.className='view v'+n;
  frame.innerHTML=`<div class="wrap">${layouts[n-1]()}</div>`;
  frame.querySelectorAll('.product-scene').forEach(el=>scale.observe(el));
  function pick(id) {
    frame.querySelectorAll('[data-id]').forEach(el=>{
      const active=+el.dataset.id===id;
      el.classList.toggle('picked',active);
      if(el.matches('button')) el.setAttribute('aria-pressed',active);
      if(el.parentElement.matches('.panels')) el.hidden=!active;
      if(el.parentElement.matches('.folds')){
        el.querySelector('button').setAttribute('aria-expanded',active);
        el.querySelector('.inside').hidden=!active;
      }
      if(el.parentElement.matches('.deck')){
        const offset=(+el.dataset.id-id+7)%5-2;
        el.style.setProperty('--x',offset);
        el.style.setProperty('--z',Math.abs(offset));
        el.tabIndex=-1;
      }
    });
  }
  pick(({3:4,4:2,7:2,10:3})[n] ?? 0);
  if(!mini) {
    frame.querySelectorAll('.choose button,.deck button,.folds button,.poster a').forEach(el=>{
      const choose=()=>pick(+el.closest('[data-id]').dataset.id);
      if(el.matches('.poster a')) {
        el.addEventListener('pointerenter',choose);
        el.addEventListener('focus',choose);
      }else el.addEventListener('click',choose);
    });
  }
  return frame;
}

gallery({ styles, build, storage: 'rr-preview-logiciels-v1', scale });
