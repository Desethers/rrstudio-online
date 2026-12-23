// A stable public ID follows the product even if its commercial name or domain changes.
export const liquidArtwork = {
  id: "good-artworks", tab: "Mailing/Chat", tabFr: "Messagerie", name: "Liquid Artwork", icon: "messages-square", access: "external",
  logo: "/logos/liquid-artwork.svg",
  en: "Add artwork details to a Gmail reply or share them in a WhatsApp conversation.",
  fr: "Intégrez vos fiches d’œuvres dans vos réponses Gmail et vos conversations WhatsApp.",
  destinations: {
    en: "https://goodart.works/product/sales-conversations",
    fr: "https://goodart.works/fr/product/sales-conversations",
  },
};

export const legacyMailRoutes = { en: "/software/mail/", fr: "/fr/logiciels/mail/" };

export const products = [
  { id: "assistant", tab: "Assistant", name: "The Daywork", logo: "/logos/the-daywork.svg", icon: "sunrise", access: "demo",
    en: "See who’s waiting for a reply today.", fr: "Voyez qui attend une réponse aujourd’hui." },
  { id: "crm", tab: "CRM", name: "Collector Name", logo: "/logos/collector-name.svg", icon: "contact", access: "demo",
    en: "See which works you’ve shown a collector.", fr: "Retrouvez les œuvres présentées à un collectionneur." },
  liquidArtwork,
  { id: "inventory", tab: "Inventory", tabFr: "Inventaire", name: "Good Artworks", logo: "/logos/good-artworks.svg", icon: "gallery-vertical-end", access: "demo",
    en: "Check which works are available, reserved or sold.", fr: "Vérifiez les disponibilités, les réservations et les ventes." },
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
