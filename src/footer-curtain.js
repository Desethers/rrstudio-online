import "./styles/footer-curtain.css";

/* Home footer: pure CSS sticky, this file only measures the footer and keeps keyboard focus in view. */
export function initFooterCurtain() {
  const root = document.documentElement;
  const main = document.querySelector("main:has(> .offers)");
  const footer = document.querySelector(".big-footer");
  if (!main || !footer || root.dataset.component || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  new ResizeObserver(() => root.style.setProperty("--footer-height", `${footer.offsetHeight}px`)).observe(footer);
  root.style.setProperty("--footer-height", `${footer.offsetHeight}px`);
  root.classList.add("has-curtain");

  // A link reached with Tab may still be under the page: lift the page off it.
  footer.addEventListener("focusin", ({ target }) => {
    const covered = main.getBoundingClientRect().bottom - target.getBoundingClientRect().top;
    if (covered > 0) scrollBy({ top: covered + 24, behavior: "instant" });
  });
}
