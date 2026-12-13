// A stable public ID follows the product even if its commercial name or domain changes.
export const products = [
  { id: "assistant", name: "Assistant", icon: "sunrise", access: "demo",
    en: "See who’s waiting for a reply today.", fr: "Voyez qui attend une réponse aujourd’hui." },
  { id: "crm", name: "CRM", icon: "contact", access: "demo",
    en: "See which works you’ve shown a collector.", fr: "Retrouvez les œuvres présentées à un collectionneur." },
  { id: "good-artworks", name: "Good Artworks", icon: "messages-square", access: "external",
    logo: "/logos/good-artworks.svg",
    en: "Share artwork details in a WhatsApp conversation.", fr: "Partagez une fiche d’œuvre dans WhatsApp.",
    destinations: {
      en: "https://goodart.works/product/sales-conversations",
      fr: "https://goodart.works/fr/product/sales-conversations",
    } },
  { id: "inventory", name: "Inventory", icon: "gallery-vertical-end", access: "demo",
    en: "Check which works are available, reserved or sold.", fr: "Vérifiez les disponibilités, les réservations et les ventes." },
  { id: "mail", name: "Mail", icon: "mail", access: "demo",
    en: "Add artwork details to a Gmail reply.", fr: "Insérez une fiche d’œuvre dans une réponse Gmail." },
];

export const hosted = products.filter(product => !product.destinations);

export function productUrl(product, lang, placement) {
  if (!product.destinations) return (lang === "fr" ? "/fr/logiciels/" : "/software/") + product.id + "/";
  const url = new URL(product.destinations[lang]);
  if (placement) {
    url.search = new URLSearchParams({
      utm_source: "rrstudio", utm_medium: "referral", utm_campaign: product.id,
      utm_content: placement + "_" + lang,
    });
  }
  return url.href;
}
