// A stable public ID follows the product even if its commercial name or domain changes.
export const liquidArtwork = {
  id: "good-artworks", tab: "Mailing/Chat", tabFr: "Messagerie", name: "Reply with art", icon: "messages-square", access: "external",
  logo: "/logos/reply-with-art.svg",
  en: "Use your inventory in your Gmail and WhatsApp conversations.",
  fr: "Utilisez votre inventaire dans vos conversations Gmail et WhatsApp.",
  destinations: {
    en: "https://replywith.art/",
    fr: "https://replywith.art/fr",
  },
};

export const legacyMailRoutes = { en: "/software/mail/", fr: "/fr/logiciels/mail/" };

export const products = [
  { id: "assistant", tab: "Assistant", name: "Liquid Artwork", logo: "/logos/liquid-artwork-wordmark.svg", icon: "sunrise", access: "demo",
    en: "The assistant that tells you who’s waiting for a reply and what was said.", fr: "L’assistant qui vous dit à qui répondre et ce qui s’est déjà dit.",
    site: { en: "https://liquidart.work/", fr: "https://liquidart.work/fr" } },
  { id: "crm", tab: "Viewing room", name: "Viewing Room Studio", logo: "/logos/viewing-room-studio.svg", icon: "presentation", access: "demo",
    en: "Send a private selection of works by link or PDF.", fr: "Envoyez une sélection d’œuvres privée, par lien ou en PDF.",
    site: { en: "https://viewingroom.studio/", fr: "https://viewingroom.studio/fr" } },
  liquidArtwork,
  { id: "inventory", tab: "Inventory", tabFr: "Inventaire", name: "Good Artworks", logo: "/logos/good-artworks.webp", icon: "gallery-vertical-end", access: "demo",
    en: "Check which works are available, reserved or sold.", fr: "Vérifiez les disponibilités, les réservations et les ventes.",
    site: { en: "https://goodart.works/", fr: "https://goodart.works/fr" } },
];

export const hosted = products.filter(product => !product.destinations);

// `site`: the product has its own website, which our links open; its local page stays online.
export function productUrl(product, lang, placement) {
  const sites = product.destinations || (placement && product.site);
  if (!sites) return (lang === "fr" ? "/fr/logiciels/" : "/software/") + product.id + "/";
  const url = new URL(sites[lang]);
  if (placement) {
    url.search = new URLSearchParams({
      utm_source: "rrstudio", utm_medium: "referral", utm_campaign: product.id,
      utm_content: placement + "_" + lang,
    });
  }
  return url.href;
}
