import "./category.js";
import "./styles/article.css";
import "./styles/software.css";
import "./styles/workshop-list.css";
import "./styles/ai-page.css";

// Each illustration plays only while it is on screen; without scripts it shows its final state.
const observer = new IntersectionObserver(entries => {
  for (const { target, isIntersecting } of entries) target.classList.toggle("is-open", isIntersecting);
}, { threshold: .2 });
for (const article of document.querySelectorAll(".ai-uses article")) observer.observe(article);
