import home from '../../fr/index.html?raw';
import { gallery } from '../gallery.js';
import '../../src/styles/tokens.css';
import '../../src/styles/base.css';
import '../logiciels/lab.css';
import '../accompagnement/styles.css';
import './styles.css';

const styles = ['En pratique','Dessin technique','Papier découpé','Sans image'];
const source = new DOMParser().parseFromString(home,'text/html').querySelector('.studio-process');
const cards = [...source.querySelectorAll('article')];
const art = ['boating-manet','still-life-apples-primroses-cezanne','cypresses-van-gogh'];
const img = i => `<img alt="" src="/mockups/paintings/${art[i]}.jpg">`;
const tick = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4 4L19 6"/></svg>';
const menu = '<div class="chrome"><i></i><i></i><i></i></div>';
const scenes = [
  `<div class="page">${menu}<div class="poster">${img(0)}<span>Au fil de l’eau</span><small>Exposition &nbsp; · &nbsp; 12 juin — 27 juillet</small></div></div><div class="badge">${tick} Exposition publiée</div>`,
  `<div class="crm"><b>Collectionneurs</b><div class="filters"><span>Activité</span> Prochaines relances</div>${['Marie Beaumont','Paul Vidal','Lou Martin'].map((name,i)=>`<div class="client">${img([1,2,0][i])}<div><b>${name}</b><small>${['Fiche envoyée','Rendez-vous confirmé','Demande de prix'][i]}</small></div><time>${['10:32','Hier','Lun.'][i]}</time></div>`).join('')}</div>`,
  `<div class="connection"><svg viewBox="0 0 400 260" stroke="#799386" fill="none"><path d="M92 101v42q0 26 26 26h72q10 0 10-10v-58q0-10 10-10h72q26 0 26 26v28" stroke-width="2" stroke-dasharray="4 4" stroke-linecap="round"/></svg><div class="database"><svg viewBox="0 0 48 48" stroke="currentColor" stroke-width="2.4" fill="none"><ellipse cx="24" cy="12" rx="15" ry="6"/><path d="M9 12v24a15 6 0 0 0 30 0V12M9 24a15 6 0 0 0 30 0"/></svg>Inventaire</div><div class="site">${menu}${img(2)}Site web</div><div class="synced">${tick}</div></div>`
];
const rep=(count,fn)=>Array.from({length:count},(_,i)=>fn(i)).join('');
const svg=(body)=>`<svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const plate = (y,inner='')=>`<g transform="translate(200 ${y}) scale(1 .53) rotate(45)"><rect x="-78" y="-78" width="156" height="156" rx="9"/>${inner}</g>`;
const drawings = [
  `<g transform="translate(203 125) rotate(-17) skewX(13)"><rect x="-67" y="-75" width="134" height="180" rx="5"/><rect x="-73" y="-85" width="134" height="180" rx="5"/><rect x="-79" y="-95" width="134" height="180" rx="5"/><rect x="-64" y="-80" width="104" height="73"/><circle cx="-37" cy="-60" r="8" class="solid"/><path d="M-64-17l19-17 10 8L0-61 40-22V-7H-64Z" class="stripe"/>${rep(4,i=>`<path d="M-63 ${13+13*i}h${[69,91,72,48][i]}"/>`)}</g><circle cx="276" cy="159" r="29"/><path d="m264 159 8 8 16-17" stroke-width="3.5"/>`,
  plate(166)+plate(133,`<rect class="stripe" x="-64" y="-62" width="126" height="40"/>`)+plate(99,`<path d="M-78-47H78"/><circle cx="-61" cy="-62" r="3" class="solid"/><circle cx="-49" cy="-62" r="3" class="solid"/><circle cx="-37" cy="-62" r="3" class="solid"/><rect x="-63" y="-32" width="50" height="93" class="stripe"/><rect x="1" y="-32" width="61" height="35"/><path d="M1 21h61M1 36h41M1 51h51"/>`)+`<path d="M235 116l15 53 10-19 25 14 6-10-25-14 16-11Z" class="solid"/>`,
  `<g transform="translate(200 130) rotate(-29)">${rep(2,i=>`<g transform="rotate(${180*i})"><path d="M-27-35h-28q-39 1-39 35t39 35h28Z"/><rect x="-37" y="-39" width="11" height="78" rx="4" class="stripe"/><path d="M-94-6h-18q-32 0-32-37v-14M-94 6h-18q-44 0-44-49v-14"/><path d="M-54-24v48M-62-22v44M-70-17v34"/></g>`)}<path d="M-26-18H0v8h-26M-26 10H0v8h-26"/><path d="M2-46v-20m-11 24-9-13m30 13 9-13M2 46v20m-11-24-9 13m30-13 9 13"/></g>`
].map((body,i)=>svg(`<defs><pattern id="lines${i}" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><path d="M0 0V5" stroke-width="2"/></pattern></defs><g stroke="currentColor" fill="#f8f7f2" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" style="--stripe:url(#lines${i})">${body}</g>`));

const paper=[
  `<g transform="translate(203 130)"><path fill="#d47a52" d="M-77-77 52-89 66 73-64 92Z" transform="rotate(-12)"/><path fill="#fcf5e3" d="M-68-87 67-85 63 89-66 86Z" transform="rotate(7)"/><g transform="rotate(6)" fill="#1e2822"><path d="M-47-58h87v6h-87zm0 17h57v5h-57zm1 17h71v5h-71z"/><path d="M-40 20q10-8 20-7L-3 32 67-34l8 13L-8 63Z" fill="#266841"/></g></g>`,
  `<g transform="translate(199 128) rotate(-6)"><path fill="#252a29" d="M-100-67 103-66 101 78-102 75Z"/><path fill="#fdf5db" d="M-93-45 95-44 94 69-94 69Z"/><circle cx="-84" cy="-56" r="4" fill="#e56d3a"/><circle cx="-70" cy="-56" r="4" fill="#f4d75b"/><path d="M-84-33H-5V56H-84Z" fill="#3562a6"/><path fill="#f7c852" d="M-77 47q6-57 32-56t31 57Z"/><circle cx="-25" cy="-20" r="8" fill="#fff3db"/><path d="M10-25h72v7H10zm0 15h53v6H10zm0 15h63v6H10zm28 7 15 79 15-26 22 32 13-10-25-29 31-5Z" fill="#1b2926"/></g>`,
  `<g transform="translate(200 130) rotate(-22)"><path fill="#1b6248" fill-rule="evenodd" d="M-5-86a66 66 0 1 1-1 0ZM-4-55a35 35 0 1 0 1 0Z" transform="translate(-39 15)"/><path fill="#e16c3f" fill-rule="evenodd" d="M-2-65a65 65 0 1 1-1 0ZM-3-34a34 34 0 1 0 1 0Z" transform="translate(52 6)"/><path d="M-27-35Q3-11-26 21L-9 48Q40-2-9-62Z" fill="#1b6248"/><path d="M-3-74l-2-26 13 1-7 25zm-19 0-13-15 9-4 9 20zm34 5 16-21 8 9-20 15Z" fill="#292923"/></g>`
].map(svg);

function build(n) {
  const view=document.createElement('section');
  view.className='view v10 art'+n;
  view.innerHTML=`<div class="wrap"><h2>${source.querySelector('h2').textContent}</h2><div class="three">${cards.map((card,i)=>{
    const a=card.querySelector('a');
    const href=new URL(a.getAttribute('href'),location.origin+'/fr/');
    const visual=[scenes,drawings,paper][n-1]?.[i]||'';
    return `<article><div class="cover" aria-hidden="true">${visual}</div>${card.querySelector('h3').outerHTML}${card.querySelector('p').outerHTML}<a class="visit" href="${href}" target="_blank" rel="noopener">${a.textContent}</a></article>`;
  }).join('')}</div></div>`;
  return view;
}
const scale=new ResizeObserver(items=>items.forEach(({target,contentRect})=>target.style.setProperty('--mini',contentRect.width/1360)));
gallery({styles,build,storage:'rr-preview-illustrations-v1',scale});
