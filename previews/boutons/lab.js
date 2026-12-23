const text = {
  en: {
    copy: 'R.R Studio is an independent software studio for the art world. We also help galleries build websites, organise artwork records and connect the tools they use.',
    a: 'Explore our software', b: 'Services and pricing', or: 'or see',
  },
  fr: {
    copy: 'R.R Studio est un éditeur indépendant de logiciels pour le marché de l’art. Nous accompagnons aussi les galeries sur leurs sites, leurs inventaires et leurs projets sur mesure.',
    a: 'Découvrir les logiciels', b: 'Services et tarifs', or: 'ou voir les',
  },
};
const arrow = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const down = arrow.replace('M5 12h14M13 6l6 6-6 6', 'M12 5v14M6 13l6 6 6-6');
const pair = (a = x => x, b = x => x) => t => `<a class="a" href="#">${a(t.a)}</a><a class="b" href="#">${b(t.b)}</a>`;

const designs = [
  ['Actuels', 'Les boutons en ligne. Les deux textes n’ont pas la même graisse ni les mêmes marges.', pair()],
  ['Harmonisés', 'Le même duo, corrigé : même texte, mêmes marges, seul le fond change.', pair()],
  ['Noir et contour', 'Le premier bouton devient l’action principale, sans hésitation.', pair()],
  ['Noir et lien', 'Un seul vrai bouton. Les tarifs restent accessibles, en retrait.', pair(x => x, x => x + arrow)],
  ['Flèche ronde', 'Le rond blanc du champ email de Studio Partner, repris ici.', pair(x => `${x}<span class="dot">${arrow}</span>`)],
  ['Flèche vers le bas', 'Les deux boutons font descendre dans la page : la flèche le dit.', pair(x => x + down, x => x + down)],
  ['Coins doux', 'Des rectangles arrondis, comme les logos et les bulles. Plus proche d’une application.', pair()],
  ['Deux gris', 'Aucun contour, deux tons proches. Le plus discret.', pair()],
  ['Réunis', 'Les deux choix dans une seule pastille, présentés à égalité.', t => `<span class="group">${pair()(t)}</span>`],
  ['Liens soulignés', 'Pas de boutons, deux liens de la taille du texte. Très éditorial.', pair()],
  ['Un seul bouton', 'Une action, puis une phrase pour ceux qui cherchent les tarifs.', t => `<span class="solo"><a class="a" href="#">${t.a}</a><small>${t.or} <a class="b" href="#">${t.b.replace(/^S/, 's')}</a></small></span>`],
];

const main = document.querySelector('main');
const nav = document.querySelector('nav');
const num = i => (i ? String(i).padStart(2, '0') : '00');
nav.innerHTML = designs.map((d, i) => `<a href="#b${i}" aria-label="${d[0]}">${i}</a>`).join('');

const draw = lang => {
  const t = text[lang];
  main.innerHTML = designs.map(([name, why, html], i) =>
    `<section id="b${i}"><header><b>${num(i)} — ${name}</b><span>${why}</span></header><div class="hero" lang="${lang}"><p>${t.copy}</p><div class="actions s${i}">${html(t)}</div></div></section>`).join('');
  document.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
  const seen = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) nav.querySelectorAll('a').forEach(a => a.toggleAttribute('aria-current', a.hash === `#${e.target.id}`));
  }), { rootMargin: '-130px 0px -75%' });
  main.querySelectorAll('section').forEach(s => seen.observe(s));
};
draw('en');
document.querySelector('.lang').addEventListener('click', e => {
  if (!e.target.dataset.lang) return;
  const y = scrollY;
  draw(e.target.dataset.lang);
  scrollTo(0, y);
});
/* Test buttons go nowhere. */
main.addEventListener('click', e => { if (e.target.closest('.actions a')) e.preventDefault(); });
if (location.hash) document.querySelector(location.hash)?.scrollIntoView();
