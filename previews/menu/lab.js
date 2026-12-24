// Ten ways for the burger to unfold, over the real home page. Same links everywhere: only the CSS and a few gestures change.
const p = "/mockups/paintings/";
const links = [
  ["Membership", "/fr/#membership", "On s’occupe de la tech de votre galerie.", p + "wheat-field-with-cypresses-van-gogh.jpg"],
  ["Workshop", "/fr/#workshop", "Mettez l’IA au travail sur un cas concret.", p + "boating-manet.jpg"],
  ["Logiciels", "/fr/#products", "Quand Claude ou ChatGPT ne suffit pas.", p + "ia-orana-maria-gauguin.jpg"],
  ["À la carte", "/fr/taches/", "Une tâche ponctuelle, sans abonnement.", p + "still-life-apples-primroses-cezanne.jpg"],
  ["Sites web", "/fr/creation-site-galerie-art/", "Des sites pour galeries et marchands d’art.", "/mockups/website/caillebotte.webp"],
  ["Contact", "/fr/contact/", "Parlons de votre galerie.", p + "cypresses-van-gogh.jpg"],
];
const names = ["Le bouton devient carte", "L’îlot", "Les pilules", "L’éventail", "Les grands mots", "L’aperçu", "La barre s’étire", "La pile de cartes", "La page glisse", "La roue"];

const $ = selector => document.querySelector(selector);
const body = document.body, tog = $(".tog"), menu = $(".menu"), inner = $(".in"), frame = $("iframe"), list = $(".pick__list");
inner.innerHTML = `<div class="its">${links.map(([title, href, text, src], i) =>
  `<a class="it${i === 5 ? " it--talk" : ""}" style="--i:${i}" href="${href}"><img src="${src}" alt=""><span class="t">${title}</span><span class="d">${text}</span></a>`).join("")}</div><div class="shots" aria-hidden="true">${links.map(l => `<img src="${l[3]}" alt="">`).join("")}</div><i class="glide" aria-hidden="true"></i>`;
const items = [...inner.querySelectorAll(".it")], shots = [...inner.querySelectorAll(".shots img")], glide = $(".glide");
const shown = () => items.filter(item => item.offsetParent);
let current = 0, timer;

// The page behind keeps everything but its own header.
const bare = () => {
  const style = frame.contentDocument.createElement("style");
  style.textContent = ".header > *{visibility:hidden}";
  frame.contentDocument.head.append(style);
  frame.contentDocument.addEventListener("pointerdown", () => set(false));
};
frame.addEventListener("load", bare);
if (frame.contentDocument?.readyState === "complete" && frame.contentDocument.URL !== "about:blank") bare();

function size() {
  menu.style.setProperty("--h", `${inner.offsetHeight}px`);
  menu.style.setProperty("--w", `${inner.offsetWidth}px`);
  body.style.setProperty("--push", `${inner.offsetHeight + 64}px`);
}

// Which link is in the light: hover, focus, or the first one.
function light(index) {
  items.forEach((item, i) => item.classList.toggle("on", i === index));
  shots.forEach((shot, i) => shot.classList.toggle("on", i === index));
  body.classList.toggle("lit", index >= 0);
  const item = items[index];
  if (item?.offsetParent) glide.style.cssText = `left:${item.offsetLeft}px;top:${item.offsetTop}px;width:${item.offsetWidth}px;height:${item.offsetHeight}px;opacity:1`;
  else glide.style.opacity = 0;
}
const rest = () => light([6].includes(current + 1) ? 0 : -1);
items.forEach((item, i) => {
  item.addEventListener("pointerenter", () => { if (current !== 9) light(i); });
  item.addEventListener("focus", () => { if (!item.matches(":focus-visible")) return; light(i); if (current === 9) turn(shown().indexOf(item)); });
});
menu.addEventListener("pointerleave", rest);

// 10: the wheel follows the pointer's height.
let wheel = 0, target = 0, spin;
function turn(to) { target = to; cancelAnimationFrame(spin); roll(); }
function roll() {
  wheel += (target - wheel) * .14;
  const still = Math.abs(target - wheel) < .002;
  if (still) wheel = target;
  // Endless: a word leaving at the top comes back at the bottom.
  const count = shown().length;
  shown().forEach((item, i) => {
    const offset = ((i - wheel + count / 2) % count + count) % count - count / 2;
    item.style.setProperty("--o", offset.toFixed(3));
    item.style.setProperty("--a", Math.min(1, Math.abs(offset)).toFixed(3));
  });
  if (!still) spin = requestAnimationFrame(roll);
}
menu.addEventListener("pointermove", event => {
  if (current !== 9 || !body.classList.contains("open")) return;
  const box = menu.getBoundingClientRect();
  const y = (event.clientY - box.top - box.height * .2) / (box.height * .6);
  const next = Math.round(Math.max(0, Math.min(1, y)) * (shown().length - 1));
  if (next !== target) turn(next);
});
const follow = item => { frame.src = item.getAttribute("href"); set(false); };
menu.addEventListener("click", event => {
  event.preventDefault();
  // The mouse takes the word in the light; a tap takes the word under the finger.
  const item = current === 9 && event.pointerType === "mouse" ? shown()[target] : event.target.closest(".it");
  if (item) follow(item);
});
document.querySelectorAll(".brand, .talk").forEach(link => link.addEventListener("click", event => { event.preventDefault(); follow(link); }));

function set(open) {
  clearTimeout(timer);
  if (open) {
    size(); rest();
    if (current === 9) { wheel = shown().length + 1; turn(0); }
  }
  body.classList.toggle("open", open);
  tog.setAttribute("aria-expanded", String(open));
  menu.inert = !open;
}
tog.addEventListener("click", () => set(!body.classList.contains("open")));
$(".veil").addEventListener("click", () => set(false));

function choose(index, show = true) {
  set(false);
  current = (index + names.length) % names.length;
  body.classList.add("swap");
  body.dataset.m = current + 1;
  $(".pick p").textContent = names[current];
  [...list.children].forEach((button, i) => button.setAttribute("aria-pressed", String(i === current)));
  history.replaceState(null, "", `#${current + 1}`);
  size(); rest();
  menu.offsetHeight;
  body.classList.remove("swap");
  if (show) timer = setTimeout(() => set(true), 450);
}
names.forEach((name, i) => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = i + 1;
  button.setAttribute("aria-label", `${i + 1}. ${name}`);
  button.addEventListener("click", () => choose(i));
  list.append(button);
});
addEventListener("keydown", event => {
  if (event.key === "ArrowRight") choose(current + 1);
  if (event.key === "ArrowLeft") choose(current - 1);
  if (event.key === "Escape") { set(false); tog.focus(); }
});
addEventListener("resize", size);
await document.fonts.ready;
const asked = Number(location.hash.slice(1));
choose(asked >= 1 && asked <= 10 ? asked - 1 : 0);
