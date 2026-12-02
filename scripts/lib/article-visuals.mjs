import { localizeVisual } from './article-languages.mjs';
// Product demonstrations are authored HTML/SVG, with fictional gallery data.
const icon = (name) => {
  const paths = {
    arrow:'<path d="M5 12h14m-6-6 6 6-6 6"/>',
    file:'<path d="M14 3H6v18h12V7l-4-4Z"/><path d="M14 3v5h5M9 13h6m-6 4h6"/>',
    folder:'<path d="M3 6h7l2 3h9v11H3V6Z"/>',
    check:'<path d="m5 12 4 4L19 6"/>',
    clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
    mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 6 9 7 9-7"/>',
    lock:'<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>'
  };
  return `<svg class="ie-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.file}</svg>`;
};
const logo = (name) => {
  const files = {gmail:'/logos/gmail.png',drive:'/logos/google-drive.svg',chatgpt:'/logos/chatgpt.svg',calendar:'/article-assets/google-calendar.png'};
  return `<img class="ie-logo" src="${files[name]}" alt="" width="24" height="24" loading="lazy" />`;
};
// Original, fictional paintings, not photographs or reproductions of existing work.
const artwork = (n, cls = '') => `<svg class="ie-art ${cls}" viewBox="0 0 180 210" role="presentation" aria-hidden="true"><rect width="180" height="210" fill="#eeece7"/><path d="M0 175h180v35H0z" fill="#e3e1dc"/><path d="M32 26h120v139H32z" fill="#d4d1cb"/><path d="M29 23h120v139H29z" fill="#faf9f6"/>${[
  '<path d="M37 31h104v123H37z" fill="#23364a"/><path d="M37 102h104v52H37z" fill="#4c6074"/><path d="M37 96h104v7H37z" fill="#9ca4a0"/>',
  '<path d="M37 31h104v123H37z" fill="#c5c0ad"/><path d="M52 42h72v99H52z" fill="#344940"/><path d="M63 59h57v73H63z" fill="#426053"/>',
  '<path d="M37 31h104v123H37z" fill="#c0bbaf"/><path d="m37 109 104-53v98H37z" fill="#8c5041"/><path d="m37 130 104-53v35L37 154z" fill="#a66a57"/>'
][n%3]}</svg>`;
const bar = (left, right = 'Démonstration') => `<div class="ie-windowbar"><span>${left}</span><span>${right}</span></div>`;
const chatMark = () => `<div class="ie-chatmark">${logo('chatgpt')}<span>ChatGPT</span></div>`;
const output = () => `<div class="ie-output"><span class="ie-filetype">PDF</span><div><strong>Private Selection.pdf</strong><small>Visuels, dimensions et prix · À vérifier</small></div>${icon('check')}</div>`;
const demoFrame = (kind, label, caption, html, {animate = false, dark = false, extra = ''} = {}) => `<figure class="ie-figure ie-figure--${kind}${animate?' ie-demo':''}${dark?' ie-figure--dark':''}" ${animate?`data-demo="${kind}"`:''}>
  <div class="ie-scene ie-scene--${kind} ${extra}" role="img" aria-label="${label}"><div class="ie-scene__content" aria-hidden="true">${html}</div>${animate?'<span class="ie-timeline" aria-hidden="true"></span>':''}</div>
  <div class="ie-caption"><figcaption>${caption}</figcaption>${animate?'<button class="ie-demo__toggle" type="button" aria-pressed="false">Rejouer l’animation <span aria-hidden="true">↗</span></button>':''}</div>
</figure>`;

function hero() {
  return demoFrame('hero', 'De la conversation à l’action : une demande de sélection mobilise Gmail, l’inventaire et Google Drive, puis aboutit à un PDF à vérifier. Animation illustrative de dix secondes.', 'De la conversation à l’action. Interfaces illustratives et données fictives ; le résultat reste à vérifier.', `
    <div class="ie-hero-note"><span>From conversation</span><span>to action ↗</span></div>
    <svg class="ie-orbit-lines" viewBox="0 0 1200 675" preserveAspectRatio="none"><path d="M260 165 510 300M940 175 710 300M235 470 510 360M980 480 710 360"/></svg>
    <div class="ie-orbit ie-orbit--gmail ie-reveal" style="--at:1s">${logo('gmail')}<span>Gmail<small>Préférences du collectionneur</small></span>${icon('check')}</div>
    <div class="ie-orbit ie-orbit--inventory ie-reveal" style="--at:2.5s">${icon('grid')}<span>Gallery Inventory<small>Œuvres disponibles</small></span>${icon('check')}</div>
    <div class="ie-orbit ie-orbit--drive ie-reveal" style="--at:4s">${logo('drive')}<span>Google Drive<small>Visuels & documents</small></span>${icon('check')}</div>
    <div class="ie-hero-chat"><div class="ie-hero-chat__bar">${chatMark()}<span>+ Nouvelle mission</span></div><p class="ie-prompt">Prépare une sélection d’œuvres pour mon prochain rendez-vous.</p><div class="ie-hero-answer ie-reveal" style="--at:5.5s">${logo('chatgpt')}<div><p>Je rassemble les informations utiles.</p><span class="ie-micro">Emails · Inventaire · Visuels</span></div></div><div class="ie-reveal" style="--at:7s">${output()}</div></div>
    <div class="ie-orbit ie-orbit--pdf ie-reveal" style="--at:8.5s"><span class="ie-filetype">PDF</span><span>Ready for review<small>Vous gardez le dernier regard.</small></span>${icon('arrow')}</div>
    <span class="ie-hero-foot">Votre galerie. Vos outils. Une seule demande.</span>
  `, {animate:true});
}
const works = [
  ['Camille Morel','Lisière','2025','Huile','80 × 60 cm','8 500 €','Disponible'],
  ['Alex Martin','Intervalle','2026','Acrylique','100 × 80 cm','12 000 €','Disponible'],
  ['Noa Perrin','Plan rouge','2024','Huile','60 × 50 cm','6 200 €','Disponible'],
  ['Camille Morel','Ligne claire','2025','Huile','120 × 90 cm','18 000 €','Disponible'],
  ['Alex Martin','Étude 04','2024','Encre','40 × 30 cm','2 800 €','Vendu']
];
function connections() {
  return demoFrame('connections','Trois petits modules : applications Gmail, Drive et Calendar ; inventaire et Artlogic sur mesure ; conversation ChatGPT utilisant ces sources.','Connecter les sources utiles, puis les retrouver dans une même conversation. Disponibilité selon le compte.',`
    <div class="ie-modules ie-modules--three">
      <div class="svc-card ie-module"><span class="ie-module-eyebrow">Vos outils existants</span><h3>Les bonnes sources.</h3>${[['gmail','Gmail','Correspondances'],['drive','Google Drive','Documents'],['calendar','Calendar','Rendez-vous']].map(([l,n,d])=>`<div class="ie-app-row">${logo(l)}<span>${n}<small>${d}</small></span>${icon('check')}</div>`).join('')}</div>
      <div class="svc-card ie-module ie-module--paper"><span class="ie-module-eyebrow">À connecter sur mesure</span><h3>Votre inventaire aussi.</h3>${[['Gallery Inventory','Œuvres & disponibilités'],['Artlogic','Compatibilité à vérifier']].map(([n,d])=>`<div class="ie-app-row">${icon('grid')}<span>${n}<small>${d}</small></span></div>`).join('')}<p class="ie-micro">Les accès et possibilités techniques de chaque outil sont à étudier.</p></div>
      <div class="svc-card ie-module">${chatMark()}<p class="ie-mini-question">Prépare mon prochain rendez-vous collectionneur.</p><div class="ie-source-stack"><span>${logo('gmail')} Les derniers échanges</span><span>${logo('drive')} Le dossier de l’exposition</span><span>${icon('grid')} Les œuvres disponibles</span></div></div>
    </div>`);
}
function inventory() {
  return demoFrame('inventory','Deux cartes distinctes : un export Excel avec sept colonnes et cinq œuvres fictives ; une requête ChatGPT fait apparaître trois peintures disponibles entre 5 000 et 15 000 euros.','D’un fichier d’inventaire à une sélection. Œuvres et données fictives ; prix et disponibilités à confirmer.',`
    <div class="ie-modules ie-modules--two">
      <div class="svc-card ie-module ie-module--inventory"><span class="ie-module-eyebrow">La source</span><h3>Votre inventaire.</h3><div class="ie-sheet">${bar(`${icon('file')} Inventory.xlsx`,'Export')}<div class="ie-sheet__scroll"><table><thead><tr>${['Artiste','Titre','Année','Médium','Dimensions','Prix','Disponibilité'].map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${works.map((w,i)=>`<tr class="${i<3?'ie-matched':''}" style="--at:${1+i*.25}s">${w.map(v=>`<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table></div><div class="ie-sheet__foot"><span>5 œuvres</span><span>Fichier de démonstration</span></div></div></div>
      <div class="svc-card ie-module ie-module--selection">${chatMark()}<p class="ie-mini-question">Quelles peintures disponibles entre 5 000 et 15 000 € ?</p><div class="ie-selection-grid ie-reveal" style="--at:3s">${works.slice(0,3).map((w,i)=>`<div class="ie-selected-work">${artwork(i)}<strong>${w[1]}</strong><span>${w[0]}</span><small>${w[4]} · ${w[3]}</small><span>${w[5]}</span></div>`).join('')}</div></div>
    </div>`,{animate:true});
}
function brief() {
  return demoFrame('brief','Trois modules séparés : configuration quotidienne à 8 heures ; email fictif avec rendez-vous, relances, nouvelles d’artistes et échéance ; trois autres tâches hebdomadaires ou mensuelles.','Configurer une fois, recevoir un point régulier. Exemple fictif ; contenu et canal de livraison selon configuration.',`
    <div class="ie-modules ie-modules--brief">
      <div class="svc-card ie-module ie-module--schedule"><span class="ie-module-eyebrow">La programmation</span><div class="ie-clock"><span>07:59</span><span class="ie-clock__next">08:00</span></div><h3>Gallery Daily Brief</h3><p class="ie-mini-muted">Every weekday · 08:00 AM</p><div class="ie-mini-sources">${logo('gmail')}${logo('calendar')}<span>+ Web research</span></div><div class="ie-mini-delivery">${icon('mail')} Email / Notification</div><span class="ie-micro">Selon votre configuration</span><div class="ie-run-status ie-reveal" style="--at:2s">${icon('check')} Briefing préparé</div></div>
      <div class="svc-card ie-module ie-module--paper ie-module--email ie-reveal" style="--at:3.5s"><div class="ie-mini-mailhead">${icon('mail')} Gallery Daily Brief <span>08:00 AM</span></div><h3>Good morning.<br>Here’s your day.</h3><p class="ie-micro">Wednesday, December 2</p><dl class="ie-brief-items"><div><dt>Today</dt><dd>10:30 — Studio visit<br>14:00 — Collector appointment</dd></div><div><dt>Follow-ups</dt><dd>3 collector inquiries awaiting a reply.<br>1 artwork reservation to confirm.</dd></div><div><dt>Artist news</dt><dd>2 new institutional announcements.</dd></div><div><dt>This week</dt><dd>Art fair application deadline on Friday.</dd></div></dl></div>
      <div class="svc-card ie-module ie-module--recurring"><span class="ie-module-eyebrow">D’autres rendez-vous</span><h3>Un rythme à vous.</h3>${[['mail','Collector Follow-up','Every Monday'],['grid','Artist Watch','Every Friday'],['file','Sales Report','Every month']].map(([i,n,t])=>`<div class="ie-recurring-item">${icon(i)}<div><strong>${n}</strong><span>${t}</span></div></div>`).join('')}</div>
    </div>`,{animate:true});
}
function work() {
  const steps=['Reading collector emails','Identifying preferences','Searching gallery inventory','Selecting available artworks','Generating PDF','Preparing email draft'];
  return demoFrame('work','Trois petites cartes montrent une mission Work : demande, six étapes, puis PDF et brouillon à vérifier. Aucun envoi automatique. Trois œuvres fictives illustrent l’aperçu de sélection.','Une demande, des étapes, deux livrables à vérifier. Interfaces et œuvres fictives.',`
    <div class="ie-modules ie-modules--three">
      <div class="svc-card ie-module ie-module--request">${chatMark()}<span class="ie-module-eyebrow">La mission</span><p class="ie-mini-question">Retrouve les préférences de Marie, sélectionne cinq peintures et prépare le PDF et l’email.</p><div class="ie-mini-sources">${logo('gmail')}${logo('drive')}${icon('grid')}</div><p class="ie-micro">À partir des sources autorisées.</p></div>
      <div class="svc-card ie-module ie-module--dark"><span class="ie-module-eyebrow">Le travail en cours</span><h3>Les étapes s’enchaînent.</h3><ol class="ie-work-steps">${steps.map((s,i)=>`<li class="ie-reveal" style="--at:${.5+i*.65}s">${icon('check')}<span>${s}</span></li>`).join('')}</ol><div class="ie-review-state ie-reveal" style="--at:7s">${icon('check')} Ready for review</div></div>
      <div class="svc-card ie-module ie-module--paper ie-module--result ie-reveal" style="--at:5s"><span class="ie-module-eyebrow">Le résultat</span><div class="ie-mini-pdf"><div class="ie-pdf__meta"><span>Private Selection.pdf</span><span>01 / 02</span></div><h3>A selection.<br>A point of view.</h3><div class="ie-pdf__works">${works.slice(0,3).map((w,i)=>`<div>${artwork(i)}<strong>${w[0]}</strong><span>${w[1]}, ${w[2]}</span><small>${w[3]} · ${w[4]}</small><span>${w[5]}</span></div>`).join('')}</div><p class="ie-micro">5 œuvres · Aperçu 1–3</p></div><div class="ie-mini-email">${icon('mail')}<span>Collector follow-up<small>Email draft · À vérifier</small></span></div></div>
    </div>`,{animate:true});
}
function knowledge() {
  return demoFrame('knowledge','Trois petits blocs montrent les projets Gallery Workspace, les sources du projet Art Basel Paris et les instructions rédactionnelles propres à la galerie.','Des projets, des sources, des instructions. Un contexte organisé, sans mémoire exhaustive.',`
    <div class="ie-modules ie-modules--three">
      <div class="svc-card ie-module"><span class="ie-module-eyebrow">Gallery Workspace</span><h3>Un projet par sujet.</h3>${['Artists','Exhibitions','Art Basel Paris','Communication','Collector Relations'].map((x,i)=>`<div class="ie-project-item${i===2?' is-selected':''}">${icon('folder')}${x}</div>`).join('')}</div>
      <div class="svc-card ie-module ie-module--paper"><span class="ie-module-eyebrow">Art Basel Paris / Sources</span><h3>Les références utiles.</h3>${['Artist biography.pdf','Exhibition archive.pdf','Gallery tone of voice.md','Press release.docx'].map(x=>`<div class="ie-project-file">${icon('file')}<span>${x}</span></div>`).join('')}</div>
      <div class="svc-card ie-module ie-module--instructions">${icon('file')}<span class="ie-module-eyebrow">Instructions du projet</span><p>Un ton direct.<br>Des détails précis.<br>Votre vocabulaire.</p><span class="ie-micro">Toujours vérifier les prix et les destinataires avant partage.</span></div>
    </div>`);
}
function permissions() {
  return demoFrame('permissions','Exemple de politique : lecture d’inventaire, recherche d’emails et création de documents autorisées ; modification d’inventaire et envoi d’emails soumis à approbation. Deux blocs distincts illustrent ces choix, pas un écran natif.','Exemple de politique d’accès, à définir avec votre équipe. Ces blocs ne reproduisent pas un écran natif.',`
    <div class="ie-modules ie-modules--two">
      <div class="svc-card ie-module"><span class="ie-module-eyebrow">Les accès utiles</span><h3>Lire et préparer.</h3>${['Read inventory','Search emails','Create documents'].map(x=>`<div class="ie-policy-row"><span>${x}</span><span>${icon('check')} Allowed</span></div>`).join('')}</div>
      <div class="svc-card ie-module ie-module--paper"><span class="ie-module-eyebrow">Votre validation</span><h3>Décider avant d’agir.</h3>${['Modify inventory','Send emails'].map(x=>`<div class="ie-policy-row"><span>${x}</span><span>${icon('lock')} Approval required</span></div>`).join('')}<p class="ie-micro">Les informations et actions sensibles restent sous votre contrôle.</p></div>
    </div>`);
}
export const visual = (kind, language = 'fr') => {
  const render = {hero,connections,inventory,brief,work,knowledge,permissions}[kind];
  if (!render) throw new Error(`Unknown editorial visual: ${kind}`);
  return localizeVisual(render(), language);
};
