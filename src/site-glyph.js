import "./styles/site-glyph.css";

/* Home title glyph: hover is pure CSS, a tap opens and closes it on touch screens. */
export function initSiteGlyph(glyph) {
  if (!glyph) return;
  document.addEventListener("click", (event) => {
    const tapped = glyph.contains(event.target) && !matchMedia("(hover: hover)").matches;
    glyph.classList.toggle("is-open", tapped && !glyph.classList.contains("is-open"));
  });
}
