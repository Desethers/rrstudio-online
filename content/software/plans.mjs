import { products } from "./catalogue.mjs";

export const planRoutes = { fr: "/fr/logiciels/", en: "/software/" };
export const annualMonthsBilled = 10;
export const legacyPersonalRoutes = { fr: "/fr/logiciel-sur-mesure/", en: "/custom-software/" };
export const taskRoutes = { fr: "/fr/taches/", en: "/tasks/" };
const rates = { crm: 29, assistant: 9, "good-artworks": 19, inventory: 39 };
export const offers = Object.entries(rates).map(([id, monthly]) => ({
  ...products.find(product => product.id === id), monthly,
}));

export function selection(ids, period = "monthly") {
  const chosen = new Set(ids);
  const annual = period === "annual";
  const items = offers.filter(item => chosen.has(item.id)).map(item => ({
    ...item, amount: item.monthly * (annual ? annualMonthsBilled : 1),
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
  return rate + (fr ? "/mois" : "/month");
}

export function planText(plan, lang) {
  const fr = lang === "fr";
  const period = plan.annual ? (fr ? "Annuel" : "Annual") : (fr ? "Mensuel" : "Monthly");
  return [
    ...plan.items.map(item => item.name + (item.id === "good-artworks" ? " (Gmail & WhatsApp)" : "") + " · " + money(item.amount, lang)),
    (fr ? "Total indicatif" : "Estimated total") + " · " + period + " · " + money(plan.total, lang),
  ].join("\n");
}
