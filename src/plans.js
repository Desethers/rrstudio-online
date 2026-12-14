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

summary.querySelector("[data-date]").textContent = new Intl.DateTimeFormat(fr ? "fr-FR" : "en-GB", {
  day: "numeric", month: "short", year: "numeric",
}).format(new Date());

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
  summary.querySelector("[data-period]").textContent = periods[Number(plan.annual)].textContent;
  summary.querySelector("[data-term]").textContent = plan.annual
    ? (fr ? "12 mois" : "12 months") : (fr ? "1 mois" : "1 month");
  summary.querySelector("ul").replaceChildren(...plan.items.map(item => {
    const li = document.createElement("li");
    li.className = "invoice-row invoice-row--item";
    const description = document.createElement("div");
    const name = document.createElement("strong");
    name.textContent = item.name;
    const category = document.createElement("small");
    category.textContent = {
      inventory: fr ? "Inventaire" : "Inventory",
      "good-artworks": "Gmail & WhatsApp",
    }[item.id] || item.tab;
    description.append(name, category);
    const rate = document.createElement("span");
    rate.textContent = money(item.monthly, lang);
    const amount = document.createElement("strong");
    amount.textContent = money(item.amount, lang);
    li.append(description, rate, amount);
    return li;
  }));
  summary.querySelector("[data-empty]").hidden = !!plan.items.length;
  summary.querySelector(".plan-total strong").textContent = money(plan.total, lang) + unit;
  jump.hidden = !plan.items.length;
  jump.querySelector("span").textContent = summary.querySelector(".plan-total strong").textContent;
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
  plan = selection(ids, plan.annual ? "annual" : "monthly");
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
