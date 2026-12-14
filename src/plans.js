import "./category.js";
import "./software-preview.js";
import "./styles/plans.css";
import { selection, money, offers } from "../content/software/plans.mjs";
import { softwareEvent } from "./software-events.js";

const lang = document.documentElement.lang;
const fr = lang === "fr";
const page = document.querySelector(".plans");
const summary = page.querySelector(".plan-summary");
const next = summary.querySelector(".plan-link");
const jump = page.querySelector(".plan-jump");
const boxes = [...page.querySelectorAll('[name="software"]')];
const periods = page.querySelectorAll(".plan-period button");
const params = new URLSearchParams(location.search);
let plan = selection((params.get("plan") || "").split(","), params.get("period"));

function render() {
  const unit = plan.annual ? (fr ? "/an" : "/yr") : (fr ? "/mois" : "/mo");
  periods.forEach(button => button.setAttribute("aria-pressed", (button.value === "annual") === plan.annual));
  for (const box of boxes) {
    box.checked = plan.items.some(item => item.id === box.value);
    const row = box.closest(".plan-item");
    const offer = offers.find(item => item.id === box.value);
    row.querySelector("[data-amount]").textContent = money(plan.annual ? offer.monthly * 12 : offer.monthly, lang);
    row.querySelector("[data-unit]").textContent = unit;
  }
  summary.querySelector("ul").replaceChildren(...plan.items.map(item => {
    const li = document.createElement("li");
    const amount = document.createElement("span");
    amount.textContent = money(item.amount, lang);
    li.append(item.name, amount);
    return li;
  }));
  summary.querySelector("[data-empty]").hidden = !!plan.items.length;
  summary.querySelector("strong").textContent = money(plan.total, lang) + unit;
  jump.hidden = !plan.items.length;
  jump.querySelector("span").textContent = summary.querySelector("strong").textContent;
  next.setAttribute("aria-disabled", !plan.items.length);
  if (plan.items.length) next.href = (fr ? "/fr/contact/?" : "/contact/?") + plan.query;
  else next.removeAttribute("href");
  const query = plan.items.length || plan.annual ? "?" + plan.query : "";
  const url = new URL(location.href);
  url.searchParams.delete("plan");
  url.searchParams.delete("period");
  if (query) new URLSearchParams(query).forEach((value, key) => url.searchParams.set(key, value));
  history.replaceState(null, "", url);
  document.querySelectorAll("a[hreflang]").forEach(link => link.search = query);
}

for (const box of boxes) box.addEventListener("change", () => {
  const ids = boxes.filter(input => input.checked).map(input => input.value);
  plan = selection(box.value === "crm" && !box.checked ? ids.filter(id => id !== "assistant") : ids,
    plan.annual ? "annual" : "monthly");
  render();
  softwareEvent(box.checked ? "plan_add" : "plan_remove", box.value, { selection: plan.query });
});
for (const button of periods) button.addEventListener("click", () => {
  plan = selection(plan.items.map(item => item.id), button.value);
  render();
});
for (const button of page.querySelectorAll(".plan-links button")) {
  const preview = document.getElementById(button.getAttribute("aria-controls"));
  button.hidden = false;
  button.addEventListener("click", () => {
    preview.hidden = !preview.hidden;
    button.setAttribute("aria-expanded", !preview.hidden);
    if (!preview.hidden) softwareEvent("preview", button.closest(".plan-item").dataset.offer, { placement: "plans" });
  });
}
next.addEventListener("click", () => {
  for (const item of plan.items) softwareEvent("inquiry_start", item.id, {intent: "plan", selection: plan.query});
});
render();
