// The site header. Desktop: a row of titles, each opening a small card. Below 900px: a full-screen menu.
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

  const show = (target) => {
    clearTimeout(timer);
    items.forEach((item) => {
      const open = item === target;
      item.classList.toggle("is-open", open);
      button(item).setAttribute("aria-expanded", String(open));
    });
    if (!target) hovered = null;
  };
  const opened = () => items.find((item) => item.classList.contains("is-open"));

  const menuOpen = () => burger.getAttribute("aria-expanded") === "true";
  const setMenu = (open) => {
    burger.setAttribute("aria-expanded", String(open));
    burger.classList.toggle("is-open", open);
    root.classList.toggle("menu-open", open);
    show(null);
    if (open) window.scrollTo(0, 0);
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
  nav.addEventListener("focusout", ({ relatedTarget }) => {
    if (wide.matches && relatedTarget && !opened()?.contains(relatedTarget)) show(null);
  });
  nav.addEventListener("click", ({ target }) => {
    if (target.closest("a")) setMenu(false);
  });
  document.addEventListener("pointerdown", ({ target }) => {
    if (wide.matches && !nav.contains(target)) show(null);
  });

  burger.addEventListener("click", () => setMenu(!menuOpen()));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      const item = opened();
      if (item) { show(null); button(item).focus(); }
      else if (menuOpen()) { setMenu(false); burger.focus(); }
    }
    if (event.key === "Tab" && menuOpen()) {
      // The burger comes after the links in the page: Tab goes round between them.
      const focusable = [...nav.querySelectorAll("a[href], button")].filter((el) => el.checkVisibility({ visibilityProperty: true }));
      if (event.shiftKey && document.activeElement === focusable[0]) { event.preventDefault(); burger.focus(); }
      else if (!event.shiftKey && document.activeElement === burger) { event.preventDefault(); focusable[0].focus(); }
    }
  });
  wide.addEventListener("change", () => setMenu(false));
}
