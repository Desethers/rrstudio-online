import "./styles/product-scenes.css";
import "./styles/software.css";
import { softwareEvent } from "./software-events.js";

const fit = new ResizeObserver(entries => {
  for (const {target, contentRect} of entries) {
    if (contentRect.width) target.style.setProperty("--ps-scale", contentRect.width / 360);
  }
});
document.querySelectorAll(".software-example .product-scene").forEach(scene => fit.observe(scene));

const rows = document.querySelectorAll(".portfolio-links a");
const scenes = document.querySelectorAll(".portfolio-previews [data-scene]");
function preview(id) {
  scenes.forEach(scene => scene.classList.toggle("is-active", scene.dataset.scene === id));
  rows.forEach(row => row.classList.toggle("is-active", row.dataset.product === id));
}

if (rows.length) {
  preview(rows[0].dataset.product);
  const exposure = new IntersectionObserver(entries => {
    for (const {target, isIntersecting, intersectionRatio} of entries) {
      if (!isIntersecting || intersectionRatio < .5) continue;
      softwareEvent("impression", target.dataset.product, {
        position: [...rows].indexOf(target) + 1,
        placement: "portfolio",
      });
      exposure.unobserve(target);
    }
  }, { threshold: .5 });
  for (const row of rows) {
    row.addEventListener("pointerenter", () => preview(row.dataset.product));
    row.addEventListener("focus", () => preview(row.dataset.product));
    exposure.observe(row);
  }
}
