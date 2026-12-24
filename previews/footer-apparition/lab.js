// The end of the real home page (questions + footer) with ten ways for the footer to appear.
const home = new DOMParser().parseFromString(await (await fetch("/fr/")).text(), "text/html");
home.head.querySelectorAll("style").forEach(style => document.head.append(style));
const page = document.querySelector(".fx-page"), slot = document.querySelector(".fx-slot"), body = document.body;
const main = document.createElement("main");
main.append(home.querySelector("main > .faq"));
page.append(main);
const footer = home.querySelector(".big-footer");
slot.append(footer);
footer.querySelector("form").addEventListener("submit", event => event.preventDefault());

const headline = footer.querySelector(".big-footer__headline");
for (const node of [...headline.childNodes]) {
  if (node.nodeType !== Node.TEXT_NODE) continue;
  const words = node.textContent.trim().split(/\s+/).flatMap(word => {
    const span = document.createElement("span");
    span.className = "fx-word";
    span.textContent = word;
    return [span, " "];
  });
  node.replaceWith(...words);
}
const words = [...headline.querySelectorAll(".fx-word")];

const clamp = x => Math.max(0, Math.min(1, x));
const span = (p, from, to) => clamp((p - from) / (to - from));
const out = x => 1 - (1 - x) ** 3;
const inOut = x => x < .5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2;
const mix = (a, b, x) => a + (b - a) * x;
const content = value => footer.style.setProperty("--content", value);

// draw(p, box): p goes from 0 (footer about to enter) to 1 (footer in place).
const effects = [
  { name: "Le rideau se lève", pin: "under", draw() {} },
  { name: "La carte s’élargit", draw(p, { w }) {
    const e = inOut(p), side = mix(Math.min(w * .14, 200), 0, e);
    footer.style.clipPath = `inset(0 ${side}px 0 ${side}px round ${mix(56, 0, e)}px ${mix(56, 0, e)}px 0 0)`;
  } },
  { name: "La courbe s’aplatit", draw(p, { w, h }) {
    const c = mix(Math.min(w * .16, 220), 0, inOut(p));
    footer.style.clipPath = `path("M0 ${c} Q${w / 2} ${-c} ${w} ${c} V${h} H0 Z")`;
  } },
  { name: "Le cercle grandit", pin: "over", draw(p, { w, view }) {
    footer.style.clipPath = `circle(${inOut(p) * Math.hypot(w / 2, view) * 1.01}px at 50% ${view}px)`;
    content(span(p, .4, .75));
  } },
  { name: "Les colonnes montent", pin: "over", draw(p, { w, h, view }) {
    const n = w < 700 ? 4 : 7, points = [];
    for (let i = 0; i < n; i++) {
      const y = p >= 1 ? 0 : view * (1 - inOut(span(p, i / n * .45, .55 + i / n * .45)));
      points.push(`${i / n * w}px ${y}px`, `${(i + 1) / n * w}px ${y}px`);
    }
    footer.style.clipPath = `polygon(${points.join()}, ${w}px ${h}px, 0 ${h}px)`;
    content(span(p, .6, .9));
  } },
  { name: "La page recule", draw(p) {
    const e = out(span(p, 0, .7));
    body.style.background = slot.style.background = p > 0 ? "#000" : "";
    page.style.transformOrigin = `50% ${scrollY + innerHeight / 2}px`;
    page.style.transform = p > 0 ? `scale(${mix(1, .84, e)})` : "";
    page.style.borderRadius = `0 0 ${e * 44}px ${e * 44}px`;
  } },
  { name: "La nuit tombe", draw(p) {
    const light = Math.round(255 * (1 - inOut(span(p, .12, .5))));
    body.style.background = page.style.background = slot.style.background = footer.style.background = `rgb(${light} ${light} ${light})`;
    main.style.opacity = 1 - span(p, .12, .38);
    content(span(p, .3, .6));
  } },
  { name: "Le bouton s’ouvre", pin: "over", draw(p, { w, h, view }) {
    const born = out(span(p, 0, .16)), open = inOut(span(p, .16, .9));
    const width = mix(230 * born, w, open), height = mix(76 * born, view, open);
    const x = (w - width) / 2, y = (view - height) / 2;
    footer.style.clipPath = p >= 1 ? "none" : `inset(${y}px ${x}px ${h - y - height}px ${x}px round ${mix(38, 0, span(open, .6, 1))}px)`;
    content(span(p, .5, .85));
  } },
  { name: "Les portes s’ouvrent", pin: "over", draw(p, { w }) {
    const e = inOut(p);
    footer.style.clipPath = p >= 1 ? "none" : `inset(0 ${(1 - e) * w / 2}px)`;
    content(span(p, .25, .7));
  } },
  { name: "Le titre s’allume", draw(p) {
    words.forEach((word, i) => word.style.setProperty("--lit", mix(.14, 1, span(p, .3 + i * .08, .45 + i * .08))));
  } },
];

const list = document.querySelector(".fx-list"), label = document.querySelector(".fx-name");
let current = 0, smooth = 0, shown = "", ride = 0;

function reset() {
  for (const element of [body, page, slot, footer, main, headline]) element.removeAttribute("style");
  words.forEach(word => word.removeAttribute("style"));
  slot.className = "fx-slot";
  slot.style.height = footer.offsetHeight + "px";
  shown = "";
}

function measure() {
  const w = slot.clientWidth, h = footer.offsetHeight, view = Math.min(h, innerHeight);
  const top = slot.getBoundingClientRect().top;
  return { w, h, view, p: clamp((innerHeight - top) / view) };
}

function frame() {
  const effect = effects[current];
  if (slot.offsetHeight !== footer.offsetHeight) slot.style.height = footer.offsetHeight + "px";
  const box = measure();
  smooth += (box.p - smooth) * .22;
  if (Math.abs(box.p - smooth) < .001) smooth = box.p;
  const key = [current, smooth, box.p, box.w, box.h, innerHeight].join();
  if (key !== shown) {
    shown = key;
    slot.className = ["fx-slot", effect.pin && `is-pinned is-${effect.pin}`, box.h > innerHeight && "is-tall", box.p >= 1 && "is-done", box.p <= 0 && "is-away"].filter(Boolean).join(" ");
    effect.draw(smooth, box);
  }
  requestAnimationFrame(frame);
}

function stop() { cancelAnimationFrame(ride); }
function play() {
  stop();
  const start = scrollY + slot.getBoundingClientRect().top - innerHeight, distance = measure().view;
  scrollTo(0, start);
  smooth = 0;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return scrollTo(0, start + distance);
  const from = performance.now() + 500;
  const step = now => {
    const t = clamp((now - from) / 2400);
    scrollTo(0, start + distance * (t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2));
    if (t < 1) ride = requestAnimationFrame(step);
  };
  ride = requestAnimationFrame(step);
}

function choose(index, replay = true) {
  current = (index + effects.length) % effects.length;
  reset();
  body.dataset.fx = current + 1;
  label.textContent = effects[current].name;
  [...list.children].forEach((button, i) => button.setAttribute("aria-pressed", String(i === current)));
  history.replaceState(null, "", `#${current + 1}`);
  if (replay) play();
}

effects.forEach((effect, i) => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = i + 1;
  button.setAttribute("aria-label", `${i + 1}. ${effect.name}`);
  button.addEventListener("click", () => choose(i));
  list.append(button);
});
addEventListener("wheel", stop, { passive: true });
addEventListener("touchstart", stop, { passive: true });
addEventListener("keydown", event => {
  if (event.target.matches("input")) return;
  if (event.key === "ArrowRight") choose(current + 1);
  if (event.key === "ArrowLeft") choose(current - 1);
});
const asked = Number(location.hash.slice(1));
await document.fonts.ready;
choose(asked >= 1 && asked <= effects.length ? asked - 1 : 0);
frame();
// Used to check one effect at a given point of the scroll.
window.fx = (n, p) => { choose(n - 1, false); stop(); scrollTo(0, scrollY + slot.getBoundingClientRect().top - innerHeight + measure().view * p); };
