import home from '../../fr/index.html?raw';
import cases from '../../fr/use-cases/index.html?raw';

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

export const sets = [
  {
    name: 'Détails',
    layout: 'detail',
    parts: [
      crm('#panel-crm .history-name > span'),
      studio('#studio .intro-opening'),
      inventory('#panel-inventory .ps-gr__image')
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
  }
];
