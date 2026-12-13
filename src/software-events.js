// First-party hooks only. No analytics vendor, cookies or personal data.
export function softwareEvent(action, product, context = {}) {
  const detail = { action, product, lang: document.documentElement.lang, ...context };
  window.dispatchEvent(new CustomEvent("rr:software", { detail }));
}

document.addEventListener("click", event => {
  const link = event.target.closest("a[data-product]");
  if (link) softwareEvent("select", link.dataset.product, { placement: link.dataset.placement });
});
