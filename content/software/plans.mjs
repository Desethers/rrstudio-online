import { products } from "./catalogue.mjs";

export const planRoutes = { fr: "/fr/logiciels/", en: "/software/" };
export const legacyPersonalRoutes = { fr: "/fr/logiciel-sur-mesure/", en: "/custom-software/" };
export const taskRoutes = { fr: "/fr/taches/", en: "/tasks/" };
// Prices follow the ones shown on viewingroom.studio, liquidart.work, replywith.art and goodart.works: update both together.
const rates = {
  crm: { monthly: 29, annual: 279, trialDays: 7, signup: "https://viewingroom.studio/editor?sample=1" },
  assistant: { monthly: 49, annual: 588, trialDays: 0,
    demo: { fr: "https://liquidart.work/fr#contact", en: "https://liquidart.work/#contact" },
    offer: { fr: "Offre de lancement", en: "Early access" },
    note: { fr: "Tarif réservé aux 3 premières galeries, puis 99 € par mois.", en: "Price for the first 3 galleries, then €99 a month." } },
  "good-artworks": { monthly: 49, annual: 588, trialDays: 0,
    demo: { fr: "https://replywith.art/fr#contact", en: "https://replywith.art/#contact" },
    offer: { fr: "Offre de lancement", en: "Early access" },
    note: { fr: "Tarif réservé aux 3 premières galeries, puis 99 € par mois.", en: "Price for the first 3 galleries, then €99 a month." } },
  inventory: { monthly: 15, annual: 144, regular: 29, trialDays: 7, signup: "https://app.goodart.works/signup",
    note: { fr: "Tarif réservé aux 100 premiers comptes, puis 29 € par mois.", en: "Price for the first 100 accounts, then €29 a month." } },
};
export const offers = Object.entries(rates).map(([id, rate]) => ({
  ...products.find(product => product.id === id), ...rate,
}));
export const offer = id => offers.find(item => item.id === id);

export function selection(ids, period = "monthly") {
  const chosen = new Set(ids);
  const annual = period === "annual";
  const items = offers.filter(item => chosen.has(item.id)).map(item => ({
    ...item, amount: annual ? item.annual : item.monthly,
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
  const rate = money(rates[id].monthly, lang);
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
