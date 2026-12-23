import home from '../../fr/index.html?raw';
import cases from '../../fr/use-cases/index.html?raw';
import website from '../../fr/taches/site-web/index.html?raw';

const parse = html => new DOMParser().parseFromString(html, 'text/html');
const landing = parse(home);
const useCases = parse(cases);
export const section = landing.querySelector('.studio-process');

// Each sample is a direct copy of a component already rendered on the site.
function source(doc, label, href) {
  return selector => {
    const node = doc.querySelector(selector);
    if (!node) throw new Error(`Missing component: ${selector}`);
    return {node, label, href};
  };
}

const crm = source(landing, 'Collector Name', '/fr/logiciels/crm/');
const assistant = source(landing, 'The Daywork', '/fr/logiciels/assistant/');
const inventory = source(landing, 'Good Artworks', '/fr/logiciels/inventory/');
const studio = source(landing, 'Le studio', '/fr/#studio');
const examples = source(useCases, 'Cas d’usage', '/fr/use-cases/');
const web = source(parse(website), 'Site web', '/fr/taches/site-web/#publish-exhibition');
const mail = source(landing, 'Liquid Artwork', '/fr/#products');

export const sets = [
  {
    name: 'Détails',
    layout: 'detail',
    parts: [
      crm('.studio-options article:nth-child(1) .studio-options__example'),
      studio('.studio-options article:nth-child(2) .studio-options__example'),
      inventory('.studio-options article:nth-child(3) .studio-options__example')
    ]
  },
  {
    name: 'Actions',
    layout: 'strip',
    parts: [
      assistant('#panel-assistant .ps-gos__kicker'),
      examples('.uc-publish-toolbar'),
      inventory('#panel-inventory .ps-gr__pills')
    ]
  },
  {
    name: 'Fiches',
    layout: 'strip',
    parts: [
      crm('#panel-crm .history-name'),
      examples('.uc-publish-title'),
      inventory('#panel-inventory .ps-gr__title')
    ]
  },
  {
    name: 'Cas d’usage',
    layout: 'full',
    parts: [examples('.uc-messages'), examples('.uc-publish'), examples('.uc-inventory')]
  },
  {
    name: 'Vignettes',
    layout: 'thumbnails',
    parts: [
      assistant('#panel-assistant .ps-gos__work'),
      examples('.uc-selection-images'),
      inventory('#panel-inventory .ps-gr__thumbs')
    ]
  },
  {
    name: 'En pratique',
    layout: 'strip',
    parts: [
      assistant('#panel-assistant .ps-gos__row'),
      web('#publish-exhibition .cat-task__text'),
      inventory('#panel-inventory .ps-gr__field:has(.ps-gr__input em)')
    ]
  },
  {
    name: 'Œuvres',
    layout: 'artworks',
    parts: [
      mail('#good-artworks-gmail .ps-compose-artwork'),
      examples('.uc-sheet'),
      inventory('#panel-inventory .ps-gr__media')
    ]
  },
  {
    name: 'Barres d’outils',
    layout: 'toolbar',
    parts: [
      mail('#good-artworks-gmail .ps-compose-toolbar'),
      examples('.uc-sheet-foot'),
      examples('.uc-fields')
    ]
  },
  {
    name: 'Interfaces',
    layout: 'screens',
    parts: [
      crm('#panel-crm .history-profile'),
      examples('.uc-search'),
      inventory('#panel-inventory .ps-gr__main')
    ]
  }
];
