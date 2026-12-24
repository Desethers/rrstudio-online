// The burger in the header: a full-screen list on phones; above that it stretches into a bar of links.
const burger = document.querySelector(".burger");
const menu = document.querySelector("#mobile-menu");
if (burger && menu) {
  const root = document.documentElement;
  const phone = window.matchMedia("(max-width: 640px)");
  const isOpen = () => burger.getAttribute("aria-expanded") === "true";
  const bar = menu.querySelector(".mobile-menu__nav");
  const glide = document.createElement("i");
  glide.className = "mm-glide";
  glide.setAttribute("aria-hidden", "true");
  bar.append(glide);
  menu.inert = true;
  // The bar grows leftwards from the burger.
  const fit = () => {
    menu.style.setProperty("--menu-right", `${root.clientWidth - burger.getBoundingClientRect().right}px`);
    menu.style.setProperty("--menu-width", `${bar.offsetWidth}px`);
  };
  // The white pill follows the pointer or the focus, and rests on the current page.
  const light = (link) => {
    glide.style.opacity = link ? 1 : 0;
    if (!link) return;
    glide.style.width = `${link.offsetWidth}px`;
    glide.style.transform = `translateX(${link.offsetLeft}px)`;
  };
  const rest = () => light(bar.querySelector('[aria-current="page"]'));
  bar.querySelectorAll("a").forEach((link) => {
    link.addEventListener("pointerenter", () => light(link));
    link.addEventListener("focus", () => light(link));
  });
  bar.addEventListener("pointerleave", rest);
  window.addEventListener("resize", () => { if (isOpen()) { fit(); rest(); } });
  const set = (open) => {
    if (open && !phone.matches) { fit(); rest(); }
    burger.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-hidden", String(!open));
    menu.classList.toggle("is-open", open);
    menu.inert = !open;
    burger.classList.toggle("is-open", open);
    root.classList.toggle("menu-open", open && phone.matches);
    if (!open) return;
    if (phone.matches) {
      window.scrollTo(0, 0);
      menu.querySelector("a")?.focus({ preventScroll: true });
    }
  };
  burger.addEventListener("click", () => set(!isOpen()));
  menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) set(false);
  });
  document.addEventListener("click", (event) => {
    if (isOpen() && !phone.matches && !menu.contains(event.target) && !burger.contains(event.target)) set(false);
  });
  menu.addEventListener("focusout", ({ relatedTarget }) => {
    if (isOpen() && !phone.matches && relatedTarget && !menu.contains(relatedTarget) && relatedTarget !== burger) set(false);
  });
  document.addEventListener("keydown", (event) => {
    if (!isOpen()) return;
    if (event.key === "Escape") { set(false); burger.focus(); }
    if (event.key === "Tab" && phone.matches) {
      const focusable = [burger, ...menu.querySelectorAll('a[href], button:not([disabled])')];
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });
  phone.addEventListener("change", () => set(false));
}
