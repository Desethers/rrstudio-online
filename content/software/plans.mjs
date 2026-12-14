import { products } from "./catalogue.mjs";

export const planRoutes = { fr: "/fr/logiciels/", en: "/software/" };
// Indicative monthly amounts in euros. Annual estimates use twelve months.
const rates = { crm: 39, assistant: 19, "good-artworks": 19, inventory: 49 };
export const offers = Object.entries(rates).map(([id, monthly]) => ({
  ...products.find(product => product.id === id), monthly,
}));

export function selection(ids, period = "monthly") {
  const chosen = new Set(ids);
  if (chosen.has("assistant")) chosen.add("crm");
  const annual = period === "annual";
  const items = offers.filter(item => chosen.has(item.id)).map(item => ({
    ...item, amount: item.monthly * (annual ? 12 : 1),
  }));
  const total = items.reduce((sum, item) => sum + item.amount, 0);
  const query = new URLSearchParams({
    plan: items.map(item => item.id).join(","),
    period: annual ? "annual" : "monthly",
  }).toString();
  return { items, total, annual, query };
}

export function money(amount, lang) {
  return lang === "fr" ? amount + " €" : "€" + amount;
}

export function priceLabel(id, lang) {
  const fr = lang === "fr";
  const rate = money(rates[id], lang);
  return id === "assistant"
    ? (fr ? "Option Collector Name · +" + rate + "/mois" : "Collector Name add-on · +" + rate + "/month")
    : rate + (fr ? "/mois" : "/month");
}

export function planText(plan, lang) {
  const fr = lang === "fr";
  const period = plan.annual ? (fr ? "Annuel" : "Annual") : (fr ? "Mensuel" : "Monthly");
  return [
    ...plan.items.map(item => item.name + " · " + money(item.amount, lang)),
    (fr ? "Total indicatif" : "Estimated total") + " · " + period + " · " + money(plan.total, lang),
  ].join("\n");
}
