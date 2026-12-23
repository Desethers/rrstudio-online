import { gallery } from '../gallery.js';
import '../../src/styles/tokens.css';
import '../../src/styles/base.css';
import '../logiciels/lab.css';
import './styles.css';

const styles = ['Triptyque', 'En détail', 'Avant / après', 'Formes', 'Édition', 'Situations', 'Connexions', 'Index', 'Conversation', 'Orientation'];
const steps = [
  ['Observer', 'Vous nous montrez comment vous retrouvez une œuvre pour répondre à un collectionneur. Ensemble, on repère ce qui prend du temps.'],
  ['Choisir', 'On vérifie si votre inventaire permet déjà de préparer une fiche. Si un logiciel manque, on vous aide à le choisir.'],
  ['Adapter', 'On relie votre inventaire à votre messagerie pour que vous puissiez joindre la bonne fiche directement à votre réponse.'],
];
const brief = [
  'On suit une demande de collectionneur, du premier message à la recherche de l’œuvre.',
  'On regarde ce que votre inventaire permet déjà et quel logiciel pourrait le compléter.',
  'On relie votre inventaire à votre messagerie pour joindre la fiche en une seule étape.',
];
const situations = [
  ['Inventaire', 'Une œuvre, une seule saisie.', 'Votre équipe modifie une disponibilité dans la base, puis sur le site. On identifie les champs à synchroniser et on relie les deux.', 'Voir la migration d’inventaire', '/fr/migration-inventaire-art/'],
  ['Ventes', 'La bonne fiche au moment de répondre.', 'Une demande arrive par e-mail. On vérifie où se trouvent les images, le prix et les dimensions, puis on configure l’accès à la fiche depuis Gmail.', 'Découvrir Mail','/fr/logiciels/mail/'],
  ['Expositions', 'Une exposition prête à publier.', 'Votre équipe a déjà sélectionné les œuvres dans sa base. On adapte la page d’exposition pour reprendre la sélection et les légendes sur le site.', 'Voir les prestations web', '/fr/taches/site-web/'],
];
const paths = [
  ["Une tâche à déléguer", "Publier une exposition, importer des fiches d’œuvres, organiser une base de données ou mettre à jour votre site internet.", "Prestations et tarifs", "/fr/#tasks"],
  ["Un logiciel spécialisé", "Retrouver les échanges avec vos collectionneurs, suivre vos ventes ou simplifier la gestion quotidienne de votre galerie grâce à nos logiciels.", "Découvrir nos logiciels", "/fr/#products"],
  ["Des outils à faire évoluer", "Connecter votre inventaire à votre site, automatiser une tâche récurrente ou développer une fonctionnalité adaptée à votre activité.", "Parler au studio", "/fr/contact/"],
];
const num=i=>String(i+1).padStart(2,'0');
const map=fn=>steps.map(([name,copy],i)=>fn(name,copy,i)).join('');
const link=(text='Notre approche',url='/fr/approach/')=>`<a class="visit" href="${url}" target="_blank" rel="noopener">${text}</a>`;
const title=(t='Des outils adaptés à votre galerie.')=>`<h2>${t}</h2>`;
const img=(n='01')=>`<img src="/mockups/gmail/painting-${n}.jpg" alt="">`;
const status='<span class="status">Disponible</span>';
const card=`<div class="record">${img()}<div><b>Evening Field</b><small>Sacha Elron, 2023</small></div>${status}</div>`;
const mockups=[
  `<div class="note"><div class="person"><b>MB</b><span>Marie Beaumont<small>Aujourd’hui, 10 h 12</small></span></div>Bonjour, <em>Evening Field</em> est-elle encore disponible ?</div>`,
  `<div class="list"><b>Inventaire</b>${card}${card.replace('01.jpg','05.jpg').replace('Evening Field','Bleu du soir').replace(status,'<span>Réservée</span>')}</div>`,
  `<div class="reply"><b>À &nbsp; Marie Beaumont</b><p>Bonjour Marie, oui, l’œuvre est disponible. Voici sa fiche.</p>${card}<span>Envoyer</span></div>`
];
const mock=i=>`<div class="stage s${i}" aria-hidden="true">${mockups[i]}</div>`;
const selector=labels=>`<div class="choices">${labels.map((t,i)=>`<button data-index="${i}">${t}</button>`).join('')}</div>`;
const panel=(i,s)=>`<div data-panel="${i}" ${i?'hidden':''}>${s}</div>`;
const accordion=()=>`<div class="folds">${map((name,copy,i)=>`<article><button data-index="${i}"><small>${num(i)}</small>${name}<i aria-hidden="true"></i></button>${panel(i,`<p>${copy}</p>`)}</article>`)}</div>`;
function shape(n) {
  const part=(i)=>[
    `<ellipse rx="25" ry="61" transform="rotate(${i*10})"/>`,
    `<rect x="-39" y="-39" width="78" height="78" transform="translate(${(i-8.5)*2.6} ${(8.5-i)*2.6})"/>`,
    `<ellipse rx="53" ry="23" transform="rotate(${i*6-51}) translate(0 ${(i-8.5)*3.2})"/>`
  ][n];
  return `<svg class="shape" viewBox="-75 -75 150 150" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true">${Array.from({length:18},(_,i)=>part(i)).join('')}</svg>`;
}
const layouts = [
  ()=>`${title('Notre accompagnement en trois étapes.')}<div class="three">${map((name,_,i)=>`<article>${mock(i)}<h3>${name}</h3><p>${brief[i]}</p></article>`)}</div>${link()}`,
  ()=>`<div class="split"><div>${title()}${accordion()}${link()}</div><div>${map((_,__,i)=>panel(i,mock(i)))}</div></div>`,
  ()=>`${title('Une œuvre, une seule saisie.')}<p class="lead">Comment le studio peut relier votre inventaire à votre site.</p>${selector(['Avant','Après'])}${[false,true].map((after,i)=>panel(i,`<div class="sync"><div class="sheet"><small>Inventaire de la galerie</small>${card.replace(status,'<span>Réservée</span>')}</div><div class="bridge"><i></i>${after?'Synchronisé':'À ressaisir'}<i></i></div><div class="sheet"><small>Site de la galerie</small>${card.replace(status,after?'<span>Réservée</span>':status)}</div></div><p class="result">${after?'Une réservation dans la base met aussi à jour la fiche publique.':'L’œuvre est réservée dans la base, mais le site l’affiche encore comme disponible.'}</p>`)).join('')}${link()}`,
  ()=>`<div class="topline">${title()}${link()}</div><div class="three">${map((name,_,i)=>`<article><small>${num(i)}</small>${shape(i)}<h3>${name}</h3><p>${brief[i]}</p></article>`)}</div>`,
  ()=>`<div class="split"><div class="plate"><img src="/mockups/paintings/boating-manet.jpg" alt="Deux personnes sur un voilier"><small>Édouard Manet, <em>En bateau</em></small></div><div>${title('Partir du travail en galerie.')}${map((name,_,i)=>`<article><h3>${name}</h3><p>${brief[i]}</p></article>`)}${link()}</div></div>`,
  ()=>`${title('Sur quoi travaillez-vous ?')}${selector(situations.map(s=>s[0]))}${situations.map(([_,name,copy,label,url],i)=>panel(i,`<div class="split"><div><h3>${name}</h3><p>${copy}</p>${link(label,url)}</div>${i===2?'<div class="expo">'+img('08')+'<em>Sacha Elron</em></div>':mock([1,2][i])}</div>`)).join('')}`,
  ()=>`<div class="topline">${title('Relier vos outils au quotidien.')}${link()}</div><div class="network">${['Inventaire','R.R Studio','Site de la galerie'].map((name,i)=>`<div>${i===1?shape(0):img('05')}<span>${name}</span></div>`).join('')}</div><div class="three">${map((name,_,i)=>`<article><h3>${name}</h3><p>${['On repère les informations saisies deux fois dans votre base et sur le site.','On identifie les champs à publier et ceux qui doivent rester privés.','On connecte le site à la base et on teste la mise à jour sur une œuvre.'][i]}</p></article>`)}</div>`,
  ()=>`<div class="topline">${title('Comment travaille le studio ?')}${link()}</div>${accordion()}`,
  ()=>`<div class="split"><div>${title('Du premier message à la fiche d’œuvre.')}<p>Une collectionneuse vous écrit. Comment lui répondre sans chercher dans trois outils différents ?</p>${link()}</div><div class="thread">${map((name,_,i)=>`<article><small>${num(i)} &nbsp; ${name}</small><div>${[mockups[0],card,mockups[2]][i]}</div></article>`)}</div></div>`,
  ()=>`${title('De quoi votre galerie a-t-elle besoin ?')}<div class="three">${paths.map(([name,copy,label,url],i)=>`<article><div class="cover">${img(['08','05','01'][i])}</div><h3>${name}</h3><p>${copy}</p>${link(label,url)}</article>`).join('')}</div>`,
];

function build(n, mini) {
  const view=document.createElement('section');
  view.className='view v'+n;
  view.innerHTML=`<div class="wrap">${layouts[n-1]()}</div>`;
  const controls=view.querySelectorAll('[data-index]');
  function pick(index) {
    for(const button of controls) button.setAttribute(button.closest('.folds')?'aria-expanded':'aria-pressed', Number(button.dataset.index)===index);
    for(const el of view.querySelectorAll('[data-panel]')) el.hidden=Number(el.dataset.panel)!==index;
  }
  pick(n===3?1:0);
  if(!mini) controls.forEach(button=>button.onclick=()=>pick(Number(button.dataset.index)));
  return view;
}
const scale=new ResizeObserver(items=>items.forEach(({target,contentRect})=>target.style.setProperty('--mini',contentRect.width/1360)));
gallery({styles, build, storage:'rr-preview-accompagnement-v1',scale});
