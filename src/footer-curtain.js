import "./styles/footer-curtain.css";

/* Footer: pure CSS sticky, this file only measures the footer and keeps keyboard focus in view. */
export function initFooterCurtain() {
  const root = document.documentElement;
  const main = document.querySelector(".header ~ main");
  const footer = document.querySelector(".big-footer");
  if (!main || !footer || root.dataset.component || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const measure = () => {
    root.style.setProperty("--footer-height", `${footer.offsetHeight}px`);
    root.style.setProperty("--page-width", `${root.clientWidth}px`);
  };
  new ResizeObserver(measure).observe(footer);
  addEventListener("resize", measure);
  measure();
  root.classList.add("has-curtain");

  // A link reached with Tab may still be under the page: lift the page off it.
  footer.addEventListener("focusin", ({ target }) => {
    const covered = main.getBoundingClientRect().bottom - target.getBoundingClientRect().top;
    if (covered > 0) scrollBy({ top: covered + 24, behavior: "instant" });
  });
}
