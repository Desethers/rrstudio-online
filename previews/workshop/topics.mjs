// Texts and drawings shared by the Workshop card previews.
const P = '/mockups/paintings/';
export const topics = [
  ['Faire de l’IA votre assistant quotidien', 'Intégrez l’intelligence artificielle aux activités quotidiennes de votre galerie.', 'Ex. : briefing quotidien à partir de vos e‑mails.', 'ia-orana-maria-gauguin'],
  ['Automatiser vos tâches répétitives', 'Réduisez le temps consacré aux tâches administratives et opérationnelles.', 'Ex. : création automatique de fiches d’œuvres à partir de PDF.', 'still-life-apples-primroses-cezanne'],
  ['Mieux exploiter vos outils existants', 'Enrichissez les usages de vos logiciels sans changer votre environnement de travail.', 'Ex. : retrouver les échanges avec un collectionneur depuis votre CRM.', 'boating-manet'],
  ['Créer vos propres workflows', 'Construisez des méthodes de travail adaptées aux besoins de votre équipe.', 'Ex. : générer une sélection personnalisée d’œuvres pour un collectionneur.', 'wheat-field-with-cypresses-van-gogh'],
];
const drawings = [
  `<div class="brief"><b>Votre briefing</b><p>Claire Martin souhaite visiter l’exposition jeudi.</p><p>Le transporteur confirme l’enlèvement.</p><p>Deux dossiers à envoyer avant midi.</p></div>`,
  `<div class="pdf"><b>PDF</b><i></i><i></i><i></i><i></i><i></i></div><div class="record"><img src="${P}still-life-apples-primroses-cezanne.jpg" alt=""><b>Nature morte aux pommes et primevères</b><p>Paul Cézanne, vers 1890</p><p>Huile sur toile, 73 × 92,4 cm</p></div>`,
  `<div class="talk"><div class="query">Claire Martin</div><div class="line"><img src="/logos/gmail.png" alt=""><p>Le tableau de Manet est‑il encore disponible ?</p></div><div class="line"><img src="/logos/whatsapp.svg" alt=""><p>Je passe à la galerie samedi.</p></div></div>`,
  `<div class="pick"><img src="${P}cypresses-van-gogh.jpg" alt=""><img src="${P}wheat-field-with-cypresses-van-gogh.jpg" alt=""><img src="${P}ia-orana-maria-gauguin.jpg" alt=""><b>Sélection pour Claire Martin</b></div>`,
];
export const scene = i => `<div class="scene s${i + 1}" aria-hidden="true"><img class="wash" src="${P}${topics[i][3]}.jpg" alt=""><div class="stage">${drawings[i]}</div></div>`;
export const copy = i => `<div class="copy"><h3>${topics[i][0]}</h3><p>${topics[i][1]}</p><small>${topics[i][2]}</small></div>`;
export const all = fn => topics.map((_, i) => fn(i)).join('');

