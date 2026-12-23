// Temporary design lab: ten takes on the Studio Partner card. Not part of the build.
const icon = d => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const services = [
  ['Website included', 'Creation or redesign with no upfront fee under eligible paid Studio Partner agreements. Hosting and maintenance quoted separately.', icon('<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M8 22h8M12 18v4"/>')],
  ['Connected tools', 'Your inventory, email and existing apps connected to keep information moving between them.', icon('<path d="m16 3-4 4h5l-4 4M8 12l-3 3a4 4 0 0 0 6 6l3-3M2 22l3-3M6 10l8 8"/>')],
  ['AI setup', 'ChatGPT or Claude connected to your gallery’s data, with practical uses for your team.', icon('<path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3Z"/>')],
  ['Ongoing support', 'Regular updates, technical fixes and improvements as your gallery’s needs evolve.', icon('<path d="M21 6a6 6 0 0 1-8 7L5 21a2 2 0 0 1-3-3l8-8a6 6 0 0 1 7-8l-4 4 1 4 4 1 3-5Z"/>')],
];
const title = 'Your gallery’s tech person.<br>Without hiring one.';
const lead = 'Work directly with the studio for ongoing technical support, website improvements and tools that work together.';
const eyebrow = '<p class="eyebrow">Studio Partner</p>';
const arrow = icon('<path d="M5 12h14M13 6l6 6-6 6"/>');
const form = `<form novalidate><label>${icon('<rect x="3.5" y="5.5" width="17" height="13" rx="2.5"/><path d="m4 7 8 6 8-6"/>')}<input type="email" placeholder="Your email" aria-label="Your email"><button aria-label="Send">${arrow}</button></label><small>I’ll only use your email to write back to you.</small></form>`;
const head = `${eyebrow}<h2>${title}</h2><p class="lead">${lead}</p>`;
const list = (withIcon = true) => `<ul class="list">${services.map(([t, d, i]) => `<li>${withIcon ? i : ''}<div><h3>${t}</h3><p>${d}</p></div></li>`).join('')}</ul>`;
const me = '<img class="me" src="/images/raphael.jpg" alt="Raphael">';

const stack = (...logos) => `<span class="stack">${logos.map(l => `<i>${l}</i>`).join('')}</span>`;
const logo = file => `<img src="/logos/${file}" alt="">`;
const marks = [
  '<span class="site-glyph"><img src="/mockups/your-friends.jpg" alt=""><em><b>GALERIE</b>Exhibitions &nbsp;Artists &nbsp;Fairs</em></span>',
  stack(logo('gmail.png'), logo('whatsapp.svg'), logo('google-drive.svg')),
  stack(logo('chatgpt.svg'), logo('claude.svg')),
  stack(services[3][2]),
];

const short = ['No upfront fee*', 'Inventory, email and apps', 'ChatGPT or Claude, on your data', 'Updates, fixes, improvements'];

const designs = [
  ['Épuré', 'La version actuelle sans la carte dans la carte : tout respire, le champ email suit le texte.',
    `<div class="two"><div>${head}${form}</div>${list(false)}</div>`],
  ['Centré', 'Le titre prend toute la place, les quatre services passent en colonnes.',
    `<div class="centre">${head}${form}</div><ul class="cols">${services.map(([t, d, i]) => `<li>${i}<h3>${t}</h3><p>${d}</p></li>`).join('')}</ul>`],
  ['La personne', 'L’offre, c’est toi : ta photo et une phrase à la première personne passent devant.',
    `<div class="two"><div class="letter">${eyebrow}<p class="say">“I’m Raphael. I get to know your tools, fix what breaks and stay involved as your gallery evolves.”</p><div class="sign">${me}<span><b>Raphael</b>R.R Studio</span></div></div><div><h2>${title}</h2><ul class="ticks">${services.map(([t]) => `<li>${icon('<path d="M20 6 9 17l-5-5"/>')}${t}</li>`).join('')}</ul>${form}<p class="terms">${services[0][1]}</p></div></div>`],
  ['Conversation', 'On montre la relation : la galerie écrit, le studio s’en occupe. Les services suivent, avec leurs vrais logos.',
    `<div class="talk"><div class="talk-text">${head}${form}</div><div class="chat" role="img" aria-label="Example conversation between a gallery and the studio"><p class="in">Can the new show go online by Thursday?<time>11:45</time></p><p class="out">Yes. Send me the images and the list.<time>11:47</time></p><p class="in pic"><img src="/mockups/your-friends.jpg" alt=""><span>Your friends, 12 works<time>11:52</time></span></p><p class="out">It’s ready, and linked to your inventory.<time>16:20</time></p><p class="in">Perfect, thank you!<time>16:24</time></p></div></div><ul class="cols">${services.map(([t], i) => `<li><div class="mark" aria-hidden="true">${marks[i]}</div><h3>${t}</h3><p>${short[i]}</p></li>`).join('')}</ul><p class="terms">* Creation or redesign, under eligible paid Studio Partner agreements. Hosting and maintenance quoted separately.</p>`],
  ['Mosaïque', 'Chaque service a sa tuile et son petit exemple visuel.',
    `<div class="bento"><div class="tile big">${head}${form}</div>
      <div class="tile web"><img src="/images/home-page.png" alt=""><div><h3>${services[0][0]}</h3><p>${services[0][1]}</p></div></div>
      <div class="tile"><div class="logos"><img src="/logos/gmail.png" alt="Gmail"><img src="/logos/whatsapp.svg" alt="WhatsApp"><img src="/logos/google-drive.svg" alt="Google Drive"></div><h3>${services[1][0]}</h3><p>${services[1][1]}</p></div>
      <div class="tile"><div class="logos"><img src="/logos/chatgpt.svg" alt="ChatGPT"><img src="/logos/claude.svg" alt="Claude"></div><h3>${services[2][0]}</h3><p>${services[2][1]}</p></div>
      <div class="tile"><div class="logos"><span>${services[3][2]}</span></div><h3>${services[3][0]}</h3><p>${services[3][1]}</p></div></div>`],
  ['Accordéon', 'Les services en très grand : on n’ouvre que celui qui intéresse.',
    `<div class="top"><div>${eyebrow}<h2>${title}</h2></div><div><p class="lead">${lead}</p>${form}</div></div><div class="folds">${services.map(([t, d], i) => `<details name="partner" ${i ? '' : 'open'}><summary>${t}<i></i></summary><p>${d}</p></details>`).join('')}</div>`],
  ['Exposition', 'La photo d’une galerie en fond, le texte posé dans l’ombre du sol.',
    `<div class="photo"><div>${eyebrow}<h2>${title}</h2></div><div class="photo-side"><p class="lead">${lead}</p>${form}</div></div><ul class="cols">${services.map(([t, d]) => `<li><h3>${t}</h3><p>${d}</p></li>`).join('')}</ul>`],
  ['Au centre des outils', 'Un schéma : le studio relie tout ce que la galerie utilise déjà.',
    `<div class="two"><div>${head}${form}</div><div class="hub" role="img" aria-label="The studio connects the website, inventory, Gmail, WhatsApp, Claude and ChatGPT"><svg viewBox="0 0 400 400" aria-hidden="true"><circle cx="200" cy="200" r="150"/><path d="M200 200V50M200 200l130-75M200 200l130 75M200 200v150M200 200 70 275M200 200 70 125"/></svg>${me}${[['Website', services[0][2]], ['Gmail', '<img src="/logos/gmail.png" alt="">'], ['WhatsApp', '<img src="/logos/whatsapp.svg" alt="">'], ['Inventory', icon('<path d="M7 2h10M5 6h14"/><rect width="18" height="12" x="3" y="10" rx="2"/>')], ['Claude', '<img src="/logos/claude.svg" alt="">'], ['ChatGPT', '<img src="/logos/chatgpt.svg" alt="">']].map(([n, i], k) => `<span class="n${k}"><b>${i}</b><em>${n}</em></span>`).join('')}</div></div><ul class="cols">${services.map(([t, d]) => `<li><h3>${t}</h3><p>${d}</p></li>`).join('')}</ul>`],
  ['Un mois ensemble', 'On voit concrètement ce que « suivi continu » veut dire, semaine par semaine.',
    `<div class="top"><div>${eyebrow}<h2>${title}</h2></div><div><p class="lead">${lead}</p></div></div><p class="label">An example month</p><ol class="month">${[['Week 1', 'New exhibition online', 'Website'], ['Week 2', 'Inventory linked to the website', 'Connected tools'], ['Week 3', 'Claude set up for the team', 'AI setup'], ['Week 4', 'Fixes and small improvements', 'Ongoing support']].map(([w, t, s]) => `<li><small>${w}</small><h3>${t}</h3><span>${s}</span></li>`).join('')}</ol><div class="foot">${form}<p class="terms">${services[0][1]}</p></div>`],
  ['Bicolore', 'Moitié noire pour la promesse, moitié crème pour le détail : moins sombre dans la page.',
    `<div class="half dark">${head}${form}</div><div class="half light">${list()}</div>`],
];

const pad = i => String(i + 1).padStart(2, '0');
document.querySelector('nav').innerHTML = designs.map(([n], i) => `<a href="#d${i + 1}" title="${n}">${i + 1}</a>`).join('');
document.querySelector('main').innerHTML = designs.map(([n, why, html], i) => `<section id="d${i + 1}"><header><b>${pad(i)} — ${n}</b><span>${why}</span></header><article class="card v${i + 1}">${html}</article></section>`).join('');
document.addEventListener('submit', event => event.preventDefault());

const links = [...document.querySelectorAll('nav a')];
const seen = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) links.forEach(a => a.toggleAttribute('aria-current', a.hash === `#${entry.target.id}`));
}), { rootMargin: '-45% 0px -50%' });
document.querySelectorAll('section').forEach(s => seen.observe(s));
