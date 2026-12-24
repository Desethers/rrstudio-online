// Temporary page: ten layouts for the software card copy. Same words and prices everywhere.
const PRICE = { monthly: ["19 €", "mois"], annual: ["190 €", "an"] };
const logo = '<img class="logo" src="/logos/liquid-artwork.svg" alt="Liquid Artwork">';
const text = '<p class="text">Intégrez vos fiches d’œuvres dans vos réponses Gmail et vos conversations WhatsApp.</p>';
const up = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19 19 5M6 5h13v13"/></svg>';
const right = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16M13 5l7 7-7 7"/></svg>';
const more = `<a class="more" href="#">Découvrir ${up}</a>`;
const roll = (key) => `<span class="roll"><span data-${key}></span></span>`;
const cycle = '<div class="cycle" role="group" aria-label="Période de facturation"><button type="button" data-set="monthly">Mensuel</button><button type="button" data-set="annual">Annuel</button></div>';
const flip = (label) => `<button class="flip" type="button" data-flip aria-label="Changer de période">${label}</button>`;
const note = '<small>14 jours sans carte bancaire</small>';

const versions = [
  ["bar", "Tout dans une seule barre", `<div class="top">${logo}${text}${more}</div>
    <div class="bar"><span class="amount">${roll("price")} ${flip(`/ ${roll("unit")}`)}</span><a class="go" href="#">Essayer gratuitement</a></div>${note}`],
  ["giant", "Le prix en très grand", `<div class="top row">${logo}${more}</div>
    <div class="huge">${roll("price")}</div>
    <div class="row end">${text}<div class="stack">${cycle}<a class="go" href="#">Essayer gratuitement</a></div></div>`],
  ["slide", "Glisser pour essayer", `<div class="top">${logo}${text}${more}</div>
    <div class="slide"><span class="slide__label">Glissez pour essayer</span><span class="slide__fill"></span><a class="slide__knob" href="#" draggable="false" aria-label="Essayer gratuitement">${right}</a></div>
    <div class="row"><span class="amount">${roll("price")} ${flip(`/ ${roll("unit")}`)}</span>${note}</div>`],
  ["ruler", "La règle : du mois à l’année", `<div class="top">${logo}${text}</div>
    <div class="ruler"><span class="ruler__price">${roll("price")} <i>par ${roll("unit")}</i></span>
      <div class="ruler__track"><span class="ruler__ticks" aria-hidden="true">${"<i></i>".repeat(49)}</span><input type="range" min="0" max="100" value="0" aria-label="Période de facturation"></div></div>
    <div class="row"><a class="go" href="#">Essayer gratuitement</a>${note}</div>`],
  ["circle", "Le bouton rond", `<div class="top">${logo}${text}</div>
    <div class="row end"><div class="stack left"><span class="amount">${roll("price")} <i>/ ${roll("unit")}</i></span>${cycle}</div><a class="disc" href="#">${right}<span>Essayer</span></a></div>`],
  ["choice", "Deux prix à choisir", `<div class="top">${logo}${text}</div>
    <div class="choice" role="group" aria-label="Période de facturation"><button type="button" data-set="monthly"><b>19 €</b>par mois</button><button type="button" data-set="annual"><b>190 €</b>par an</button></div>
    <div class="row"><a class="go" href="#">Essayer gratuitement</a>${note}</div>`],
  ["inside", "Le bouton s’agrandit et montre le prix", `<div class="top">${logo}${text}${more}</div>
    <div class="try"><a class="wide" href="#"><span>Essayer gratuitement</span><span class="soft">puis ${roll("price")} / ${roll("unit")}</span></a>
    <div class="row">${note}</div></div>`],
  ["quiet", "Le bouton s’ouvre au survol", `<div class="top">${logo}${text}${more}</div>
    <div class="row end"><span class="amount">${roll("price")} ${flip(`/ ${roll("unit")}`)}</span><a class="open" href="#" aria-label="Essayer gratuitement"><span>Essayer gratuitement</span>${right}</a></div>`],
  ["panel", "Le petit panneau blanc", `<div class="top">${logo}${text}${more}</div>
    <div class="sheet"><div class="row"><span class="amount">${roll("price")} <i>/ ${roll("unit")}</i></span>${cycle}</div><a class="go" href="#">Essayer gratuitement</a></div>`],
  ["corners", "La phrase en grand", `<div class="row">${logo}<span class="amount">${roll("price")} ${flip(`/ ${roll("unit")}`)}</span></div>
    <div class="row end">${text}<a class="go" href="#">Essayer gratuitement</a></div>`],
];

// The real picture of the home card, taken from the page itself.
const home = new DOMParser().parseFromString(await (await fetch("/fr/")).text(), "text/html");
const picture = home.querySelector("#panel-good-artworks .software-example");
picture.querySelector(".channel-picker").hidden = false;
picture.querySelector("#good-artworks-gmail").hidden = true;
picture.querySelectorAll("[id]").forEach((el) => { el.dataset.view = el.id; el.removeAttribute("id"); });

document.querySelector("#grid").innerHTML = versions.map(([key, name, html], i) => `
  <section><p class="name"><b>${i + 1}</b>${name}</p><article class="card v-${key}"><div class="copy">${html}</div><div class="visual portfolio-panel">${picture.outerHTML}</div></article></section>`).join("");

const show = (card, period, animate) => {
  card.dataset.period = period;
  card.querySelectorAll("[data-set]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.set === period));
  card.querySelectorAll("[data-price], [data-unit]").forEach((el) => {
    const next = PRICE[period]["price" in el.dataset ? 0 : 1];
    if (!animate || matchMedia("(prefers-reduced-motion: reduce)").matches) return void (el.textContent = next);
    const move = { duration: 180, easing: "ease-in", fill: "forwards" };
    el.animate([{ transform: "none" }, { transform: "translateY(-105%)" }], move).finished.then((old) => {
      el.textContent = PRICE[card.dataset.period]["price" in el.dataset ? 0 : 1];
      el.animate([{ transform: "translateY(105%)" }, { transform: "none" }], { duration: 420, easing: "cubic-bezier(.22, 1, .36, 1)" });
      old.cancel();
    });
  });
};
document.querySelectorAll(".card").forEach((card) => {
  show(card, "monthly", false);
  card.addEventListener("click", (event) => {
    if (event.target.closest("a")) event.preventDefault();
    const channel = event.target.closest(".channel-picker button");
    if (channel) {
      card.querySelectorAll(".channel-picker button").forEach((b) => b.setAttribute("aria-pressed", b === channel));
      card.querySelectorAll("[data-view]").forEach((view) => { view.hidden = view.dataset.view !== channel.getAttribute("aria-controls"); });
    }
    const set = event.target.closest("[data-set]")?.dataset.set;
    if (set && set !== card.dataset.period) show(card, set, true);
    if (event.target.closest("[data-flip]")) show(card, card.dataset.period === "monthly" ? "annual" : "monthly", true);
  });
});

const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
// Eases a number to its target; a new call replaces the running one.
const glide = (state, to, draw) => {
  cancelAnimationFrame(state.frame);
  if (calm) return draw(to);
  const from = state.x, start = performance.now();
  const step = (now) => {
    const t = Math.min(1, (now - start) / 520);
    draw(from + (to - from) * (1 - (1 - t) ** 4));
    if (t < 1) state.frame = requestAnimationFrame(step);
  };
  state.frame = requestAnimationFrame(step);
};

// 3. Slide to try. A click or Enter on the knob slides it too.
{
  const track = document.querySelector(".slide"), knob = track.querySelector(".slide__knob"), label = track.querySelector(".slide__label");
  const state = { x: 0 };
  const draw = (x) => { state.x = x; track.style.setProperty("--x", x); };
  let grab = null, moved = false;
  const finish = () => {
    glide(state, 1, draw);
    track.classList.add("is-done");
    label.textContent = "C’est parti";
    setTimeout(() => { track.classList.remove("is-done"); label.textContent = "Glissez pour essayer"; glide(state, 0, draw); }, 1600);
  };
  knob.addEventListener("pointerdown", (event) => {
    cancelAnimationFrame(state.frame);
    knob.setPointerCapture(event.pointerId);
    grab = { at: event.clientX, x: state.x };
    moved = false;
  });
  knob.addEventListener("pointermove", (event) => {
    if (!grab) return;
    const room = track.clientWidth - knob.offsetWidth - 12;
    moved ||= Math.abs(event.clientX - grab.at) > 4;
    draw(Math.max(0, Math.min(1, grab.x + (event.clientX - grab.at) / room)));
  });
  const release = () => {
    if (!grab) return;
    grab = null;
    if (moved) state.x > .8 ? finish() : glide(state, 0, draw);
  };
  knob.addEventListener("pointerup", release);
  knob.addEventListener("pointercancel", release);
  knob.addEventListener("click", () => { if (!moved) finish(); moved = false; });
}

// 4. The ruler: ticks rise under the cursor, the price changes halfway.
{
  const card = document.querySelector(".v-ruler"), input = card.querySelector("input"), ticks = [...card.querySelectorAll(".ruler__ticks i")];
  const state = { x: 0 };
  const draw = (x) => {
    state.x = x;
    input.value = x * 100;
    ticks.forEach((tick, i) => {
      const near = Math.exp(-(((i / (ticks.length - 1) - x) / .07) ** 2));
      tick.style.transform = `scaleY(${.26 + .74 * near})`;
      tick.style.opacity = .28 + .72 * near;
    });
    const period = x < .5 ? "monthly" : "annual";
    input.setAttribute("aria-valuetext", period === "monthly" ? "19 € par mois" : "190 € par an");
    if (period !== card.dataset.period) show(card, period, true);
  };
  draw(0);
  input.addEventListener("input", () => { cancelAnimationFrame(state.frame); draw(input.value / 100); });
  input.addEventListener("change", () => glide(state, state.x < .5 ? 0 : 1, draw));
  input.addEventListener("keydown", (event) => {
    const to = { ArrowRight: 1, ArrowUp: 1, End: 1, ArrowLeft: 0, ArrowDown: 0, Home: 0 }[event.key];
    if (to === undefined) return;
    event.preventDefault();
    glide(state, to, draw);
  });
}
