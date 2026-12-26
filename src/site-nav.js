// The site header. Desktop: the burger stretches into a bar of titles, each opening a small card. Below 900px: a full-screen menu.
import "./styles/site-nav.css";

const nav = document.querySelector("#site-nav");
const burger = document.querySelector(".burger");
if (nav && burger) {
  const root = document.documentElement;
  const wide = window.matchMedia("(min-width: 901px)");
  const items = [...nav.querySelectorAll(".nav-item")];
  const button = (item) => item.querySelector("button");
  let hovered = null; // the card the mouse opened: a click then keeps it instead of closing it
  let timer;

  // The white pill follows the pointer or the focus, and rests on the open title or the current section.
  const glide = document.createElement("i");
  glide.className = "nav-glide";
  glide.setAttribute("aria-hidden", "true");
  nav.prepend(glide);
  const light = (item) => {
    glide.style.opacity = item ? 1 : 0;
    if (!item) return;
    glide.style.width = `${item.offsetWidth}px`;
    glide.style.transform = `translateX(${item.offsetLeft}px)`;
  };
  const rest = () => light(menuOpen() ? opened() ?? nav.querySelector(".nav-item.is-current") : null);

  // Beside the links, three overlapping previews of the one under the pointer. Images load when the card first opens.
  const spread = (link) => {
    const panel = link.closest(".nav-panel");
    panel.querySelectorAll(".nav-fan").forEach((fan) => fan.classList.toggle("is-on", fan === link.fan));
  };
  const preview = (item) => {
    const links = [...item.querySelectorAll("[data-fan]")];
    if (!links[0].fan) {
      const stage = document.createElement("div");
      stage.className = "nav-stage";
      stage.setAttribute("aria-hidden", "true");
      links.forEach((link) => {
        link.fan = document.createElement("div");
        link.fan.className = "nav-fan";
        link.fan.append(...link.dataset.fan.split(" ").map((src) => Object.assign(new Image(520, 390), { src, alt: "" })));
        stage.append(link.fan);
        link.addEventListener("pointerenter", () => spread(link));
        link.addEventListener("focusin", () => spread(link));
      });
      item.querySelector(".nav-panel").append(stage);
      stage.getBoundingClientRect(); // so the first fan opens instead of appearing open
    }
    spread(links.find((link) => link.querySelector('[aria-current="page"]')) ?? links[0]);
  };

  const show = (target) => {
    clearTimeout(timer);
    if (target && wide.matches && !target.classList.contains("is-open")) preview(target);
    items.forEach((item) => {
      const open = item === target;
      item.classList.toggle("is-open", open);
      button(item).setAttribute("aria-expanded", String(open));
    });
    if (!target) hovered = null;
    rest();
  };
  const opened = () => items.find((item) => item.classList.contains("is-open"));

  const menuOpen = () => burger.getAttribute("aria-expanded") === "true";
  const setMenu = (open) => {
    burger.setAttribute("aria-expanded", String(open));
    burger.classList.toggle("is-open", open);
    nav.classList.toggle("is-open", open);
    root.classList.toggle("menu-open", open && !wide.matches);
    show(null);
    if (open && !wide.matches) window.scrollTo(0, 0);
  };

  items.forEach((item) => {
    button(item).addEventListener("click", () => {
      if (item === hovered) hovered = null;
      else show(item.classList.contains("is-open") ? null : item);
    });
    item.addEventListener("pointerenter", ({ pointerType }) => {
      if (!wide.matches || pointerType !== "mouse") return;
      clearTimeout(timer);
      if (item.classList.contains("is-open")) return;
      // A short pause before the first card, none when moving from one to the next.
      timer = setTimeout(() => { show(item); hovered = item; }, opened() ? 0 : 90);
    });
    item.addEventListener("pointerleave", ({ pointerType }) => {
      if (!wide.matches || pointerType !== "mouse") return;
      clearTimeout(timer);
      timer = setTimeout(() => show(null), 180);
    });
  });
  nav.querySelectorAll(".nav-item, .nav-cta").forEach((item) => {
    item.addEventListener("pointerenter", () => { if (menuOpen()) light(item); });
    item.addEventListener("focusin", () => { if (menuOpen()) light(item); });
  });
  nav.querySelector(".nav-list").addEventListener("pointerleave", rest);
  nav.addEventListener("focusout", ({ relatedTarget }) => {
    if (wide.matches && relatedTarget && !opened()?.contains(relatedTarget)) show(null);
  });
  nav.addEventListener("click", ({ target }) => {
    if (target.closest("a")) setMenu(false);
  });
  document.addEventListener("pointerdown", ({ target }) => {
    if (wide.matches && menuOpen() && !nav.contains(target) && !burger.contains(target)) setMenu(false);
  });

  burger.addEventListener("click", () => setMenu(!menuOpen()));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      const item = opened();
      if (item) { show(null); button(item).focus(); }
      else if (menuOpen()) { setMenu(false); burger.focus(); }
    }
    if (event.key === "Tab" && menuOpen() && !wide.matches) {
      // The burger comes after the links in the page: Tab goes round between them.
      const focusable = [...nav.querySelectorAll("a[href], button")].filter((el) => el.checkVisibility({ visibilityProperty: true }));
      if (event.shiftKey && document.activeElement === focusable[0]) { event.preventDefault(); burger.focus(); }
      else if (!event.shiftKey && document.activeElement === burger) { event.preventDefault(); focusable[0].focus(); }
    }
  });
  wide.addEventListener("change", () => setMenu(false));
}
