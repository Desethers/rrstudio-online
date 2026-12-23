import { gallery } from '../gallery.js';
import '../../src/styles/tokens.css';
import '../../src/styles/base.css';
import '../../src/styles/sections.css';
import '../../src/styles/studio-scenes.css';
import '../../src/styles/product-scenes.css';
import '../../src/styles/software.css';
import '../logiciels/lab.css';
import './styles.css';
import source from '../../fr/index.html?raw';
import { offers, money, selection, planRoutes } from '../../content/software/plans.mjs';

const home = new DOMParser().parseFromString(source, 'text/html');
const styles = ['Prix en ligne', 'Bouton tarifé', 'Bandeau', 'Étiquette', 'Facture', 'Vitrine', 'Écran à gauche', 'Périodicité', 'Deux volets', 'À la carte'];
const euro = amount => money(amount, 'fr');
let product = 'inventory';
let annual = false;
const extras = new Map(offers.map(o => [o.id, new Set()]));
const scale = new ResizeObserver(entries => {
  for (const {target,contentRect} of entries) {
    const mini = target.matches('.mini');
    target.style.setProperty(mini ? '--mini' : '--ps-scale', contentRect.width / (mini ? 1360 : 360));
  }
});

function build(n, mini) {
  const view = document.createElement('div');
  view.className = 'view';
  const tabs = home.querySelector('.portfolio-tabs').cloneNode(true);
  const card = document.createElement('article');
  view.append(tabs, card);
  tabs.hidden = false;
  tabs.removeAttribute('aria-labelledby');
  tabs.setAttribute('aria-label','Logiciel');
  tabs.querySelectorAll('button').forEach(btn => {
    btn.removeAttribute('id');
    btn.removeAttribute('aria-controls');
    btn.onclick = () => { product = btn.dataset.product; render(); };
    btn.onkeydown = event => {
      if (!['ArrowRight','ArrowLeft'].includes(event.key)) return;
      event.preventDefault();
      event.stopPropagation();
      const next = event.key === 'ArrowRight' ? btn.nextElementSibling || tabs.firstElementChild : btn.previousElementSibling || tabs.lastElementChild;
      next.click();
      next.focus();
    };
  });

  function render() {
    tabs.querySelectorAll('button').forEach(btn => {
      const on = btn.dataset.product === product;
      btn.setAttribute('aria-selected',on);
      btn.tabIndex = on ? 0 : -1;
    });
    const panel = home.querySelector('#panel-' + product);
    const offer = offers.find(o => o.id === product);
    const selected = extras.get(product);
    const plan = selection(n === 10 ? [product, ...selected] : [product], n === 8 && annual ? 'annual' : 'monthly');
    const unit = plan.annual ? 'an' : 'mois';
    const amount = euro(plan.total);
    const logo = panel.querySelector('.portfolio-logo').outerHTML;
    const intro = '<p class="pitch">' + panel.querySelector('.portfolio-copy p').textContent + '</p>';
    const detail = panel.querySelector('.plan-more').getAttribute('href');
    const label = 'Découvrir ' + offer.name;
    const arrow = n === 8 ? `<svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M5 19 19 5M6 5h13v13"/>
    </svg>` : '';
    const more = `<a class="details" href="${detail}"><span>${label}</span>${arrow}</a>`;
    const choose = (label='Composer mon abonnement') => `<a class="choose" href="${planRoutes.fr}?${plan.query}">${label}</a>`;
    const price = `<div class="cost"><strong>${amount}</strong> / ${unit}</div>`;
    const note = '<small>Tarif indicatif</small>';
    const line = (left,right) => `<div class="entry"><span>${left}</span><span>${right}</span></div>`;
    const rows = plan.items.map(o => line(o.name, euro(o.amount))).join('');
    const brand = logo + intro;
    const actions = '<div class="actions">'+choose()+more+'</div>';
    let copy, footer = '';
    switch(n) {
      case 1:
        copy = brand + `<div class="actions">${price}${choose('Choisir cet abonnement')}</div><div class="links">${note}${more}</div>`;
        break;
      case 2:
        copy = brand + choose('Choisir · '+amount+'/'+unit) + `<div class="links">${note}${more}</div>`;
        break;
      case 3:
        copy = brand + more;
        footer = `<footer>${price}${note}${choose()}</footer>`;
        break;
      case 4:
        copy = `<div class="headline">${logo}<div class="tag">${price}${note}</div></div>` + intro + actions;
        break;
      case 5:
        copy = logo + intro + `<div class="bill"><small>Abonnement mensuel</small>${rows}<div class="sum">${line('Total indicatif',amount)}</div>${choose()}</div>` + more;
        break;
      case 6:
        copy = brand + `<div class="actions">${choose('Composer · '+amount+'/mois')}${more}</div>` + note;
        break;
      case 7:
        copy = brand + `<div class="links">${price}${note}</div>` + actions;
        break;
      case 8:
        copy = brand + more + `
          <div class="pricing">
            <div class="purchase">
              <div aria-live="polite" aria-atomic="true">${price}</div>
              <div class="cycle" role="group" aria-label="Période de facturation">
                <button aria-pressed="${!annual}">Mensuel</button>
                <button aria-pressed="${annual}">Annuel</button>
              </div>
            </div>
            ${choose()}
          </div>`;
        break;
      case 9:
        copy = brand + more;
        footer = `<aside><small>Abonnement mensuel</small>${price}${note}${choose('Choisir cette offre')}</aside>`;
        break;
      case 10: {
        const options = offers.filter(o => o.id !== product).map(o =>
          `<label><input type="checkbox" value="${o.id}" ${selected.has(o.id)?'checked':''}> Ajouter ${o.name}<span>+${euro(o.monthly)}</span></label>`
        ).join('');
        copy = brand + `<div class="items">${line(offer.name,euro(offer.monthly))}${options}</div>` +
          choose('Composer · '+amount+'/mois') + `<div class="links">${note}${more}</div>`;
        break;
      }
    }
    card.querySelectorAll('.product-scene').forEach(el => scale.unobserve(el));
    card.className = 'demo v'+n+' '+product;
    card.innerHTML = `<div class="copy">${copy}</div><div class="screen">${panel.querySelector('.software-example').outerHTML}</div>${footer}`;
    card.querySelectorAll('a').forEach(a => { a.target = '_blank'; a.rel = 'noopener'; });
    card.querySelectorAll('.cycle button').forEach((btn,i) => btn.onclick = () => {
      annual = Boolean(i);
      render();
      card.querySelectorAll('.cycle button')[i].focus();
    });
    card.querySelectorAll('.items input').forEach((box,i) => {
      box.onchange = () => {
        if (box.checked) selected.add(box.value); else selected.delete(box.value);
        render();
        card.querySelectorAll('.items input')[i].focus();
      };
    });
    const picker = card.querySelector('.channel-picker');
    if (picker) {
      picker.hidden = false;
      const channels = card.querySelectorAll('.software-channel');
      picker.querySelectorAll('button').forEach((btn,i) => {
        btn.removeAttribute('aria-controls');
        btn.onclick = () => channels.forEach((el,j) => {
          el.hidden = i !== j;
          picker.children[j].setAttribute('aria-pressed', i === j);
        });
      });
      picker.firstElementChild.click();
    }
    if (mini) card.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
    card.querySelectorAll('.product-scene').forEach(el => scale.observe(el));
  }
  render();
  return view;
}

gallery({ styles, build, storage:'rr-saas-v1', scale });
