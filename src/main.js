import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/components.css";
import "./styles/sections.css";
import "./styles/component-mode.css";
import "./styles/product-scenes.css";
import { ACCESS_ENDPOINT } from "./endpoint.js";
import "./footer-form.js";
import "./mobile-menu.js";
import {
  BrainCircuit,
  Send,
  BadgeCheck,
  BadgeEuro,
  Clock,
  createIcons,
  Database,
  Files,
  MapPin,
  Monitor,
  Plug,
  Search,
  Wrench,
} from "lucide";
import gsap from "gsap";
import { Flip } from "gsap/Flip";

gsap.registerPlugin(Flip);

/* Component mode (design-components branch): /?component=<name> shows one section of the
 * page on its own, centred on a white page. The /components/ gallery embeds these views, and
 * the same URLs are what get recorded for the videos. */
const COMPONENTS = {
  hero: ".hero",
  studio: ".studio-statement:not(.studio-services)",
  tools: "#products",
  tasks: "#tasks",
  workshop: "#ways",
  quote: ".quote",
  faq: ".faq",
};
{
  const params = new URLSearchParams(location.search);
  const name = params.get("component");
  /* ?component=task&id=<task id> shows a single task card on its own. */
  const target =
    name &&
    (name === "task" ? document.querySelector("#tasks") : COMPONENTS[name] && document.querySelector(COMPONENTS[name]));
  if (target) {
    document.documentElement.dataset.component = name;
    target.classList.add("is-component-target");
    if (name === "task") {
      const style = document.createElement("style");
      style.textContent = `.task-card:not([data-preview-id="${CSS.escape(params.get("id") || "")}"]) { display: none !important; }`;
      document.head.append(style);
    }
    /* The task grid is shown on its Website filter, as in the demo clips. */
    if (name === "tasks") document.querySelector('.filter[data-filter="website"]')?.setAttribute("data-component-default", "");
  }
}

/* The two locales share one build, so every string the page renders at runtime
 * has to exist in both. Pages declare their language on <html lang>. */
const LANG = document.documentElement.lang === "fr" ? "fr" : "en";

/* /tasks (and /fr/tasks) are Vercel rewrites to this same index.html, kept
 * as a clean, hash-free URL for outreach links. Scroll to the tasks section
 * on load instead of relying on a #tasks fragment. */
if (/^\/(fr\/)?tasks\/?$/.test(location.pathname)) {
  document.getElementById("tasks")?.scrollIntoView();
}

/* Prices read "€120" in English and "120 €" in French. */
const price = (amount) => {
  const n = amount.toLocaleString(LANG === "fr" ? "fr-FR" : "en-GB");
  return LANG === "fr" ? `${n}\u00a0€` : `€${n}`;
};

const TASK_COPY = {
  en: {
    "publish-exhibition": {
      label: "Website",
      title: "Publish an exhibition",
      description:
        "Text, images and dates turned into a published exhibition page.",
    },
    "opening-website": {
      label: "Website",
      title: "Fix your website on mobile",
      description:
        "Fix broken layouts, awkward image crops and display issues on your gallery website.",
    },
    "artist-page": {
      label: "Website",
      title: "Add an artist page",
      description:
        "Biography, works, images and basic metadata added to the gallery website.",
    },
    "connect-inventory": {
      label: "Website",
      title: "Connect your website to your inventory",
      description:
        "Keep selected artwork information updated on your website without entering it twice.",
    },
    "update-artworks": {
      label: "Website",
      title: "Update 10 artworks",
      description:
        "Update images, captions, availability or other artwork information.",
    },
    "fix-website-issue": {
      label: "Website",
      title: "Fix a website issue",
      description:
        "Something looks wrong or stopped working? I investigate and fix one defined issue.",
    },
    "organise-database": {
      label: "Inventory",
      title: "Organise your inventory",
      description: "Set clear categories and fields in your existing inventory; no record-by-record edits.",
    },
    "pdf-to-records": {
      label: "Inventory",
      title: "Turn PDFs into artwork records",
      description:
        "Turn artwork lists, catalogues and PDFs into clean, structured records, ready for your inventory.",
    },
    "import-artworks": {
      label: "Inventory",
      title: "Import 50 artworks",
      description: "Import up to 50 structured artwork rows from a spreadsheet into your existing inventory.",
    },
    "clean-records": {
      label: "Inventory",
      title: "Clean 50 artwork records",
      description: "Correct inconsistent fields in up to 50 existing artwork records.",
    },
    "artlogic-check": {
      label: "Inventory",
      title: "Check your Artlogic inventory",
      description:
        "Review one Artlogic export for duplicates and missing fields; receive a fix list, not data changes.",
    },
    "collector-pdf": {
      label: "Sales material",
      title: "Collector PDF",
      description:
        "A gallery-ready PDF of selected works, ready to send to a collector.",
    },
    "collector-emails": {
      label: "Sales material",
      title: "Prepare your collector emails",
      description:
        "Turn your artwork information into ready-to-use email templates for collector inquiries and follow-ups.",
    },
    "viewing-room": {
      label: "Sales material",
      title: "Prepare my gallery for an art fair",
      description:
        "Update fair artworks, publish fair page, check prices and prepare a collector email.",
    },
    "private-viewing-room": {
      label: "Sales material",
      title: "Private viewing room",
      description:
        "Prepare and publish a private online artwork selection for a collector.",
    },
    "seo-check": {
      label: "Visibility",
      title: "Improve your Google visibility",
      description:
        "Improve your website’s SEO so collectors can find you. No ranking is guaranteed.",
    },
    "ai-search": {
      label: "Visibility",
      title: "Prepare your gallery for AI search",
      description:
        "Help AI search tools better discover and understand your gallery, artists and exhibitions.",
    },
    "website-migration": {
      label: "Website Migration",
      title: "Move beyond WordPress.",
      description:
        "Move your gallery website to a faster, more flexible platform. Manage artists, exhibitions and artworks from one simple CMS. No coding required.",
    },
  },
  fr: {
    "publish-exhibition": {
      label: "Site web",
      title: "Publier une exposition",
      description:
        "Textes, images et dates transformés en page d’exposition publiée.",
    },
    "opening-website": {
      label: "Site web",
      title: "Corriger votre site sur mobile",
      description:
        "Corriger les problèmes de mise en page, les recadrages d’images inadaptés et les défauts d’affichage sur le site de votre galerie.",
    },
    "artist-page": {
      label: "Site web",
      title: "Ajouter une page artiste",
      description:
        "Biographie, œuvres, images et informations de base ajoutées au site de la galerie.",
    },
    "connect-inventory": {
      label: "Site web",
      title: "Relier votre site web à votre inventaire",
      description:
        "Garder certaines informations de vos œuvres à jour sur votre site, sans double saisie.",
    },
    "update-artworks": {
      label: "Site web",
      title: "Mettre à jour 10 œuvres",
      description:
        "Images, légendes, disponibilités ou autres informations d’œuvres mises à jour.",
    },
    "fix-website-issue": {
      label: "Site web",
      title: "Corriger un problème sur le site",
      description:
        "Quelque chose s’affiche mal ou ne fonctionne plus ? Je cherche et je corrige un problème défini.",
    },
    "organise-database": {
      label: "Inventaire",
      title: "Organiser votre inventaire",
      description: "Clarifier les catégories et les champs de votre inventaire, sans retoucher chaque fiche.",
    },
    "pdf-to-records": {
      label: "Inventaire",
      title: "Transformer vos PDF en fiches d’œuvres",
      description:
        "Transformer listes d’œuvres, catalogues et PDF en fiches structurées, prêtes pour votre inventaire.",
    },
    "import-artworks": {
      label: "Inventaire",
      title: "Importer 50 œuvres",
      description: "Importer jusqu’à 50 lignes structurées depuis un tableur dans votre inventaire existant.",
    },
    "clean-records": {
      label: "Inventaire",
      title: "Nettoyer 50 fiches d’œuvres",
      description: "Corriger les champs incohérents de 50 fiches d’œuvres existantes au maximum.",
    },
    "artlogic-check": {
      label: "Inventaire",
      title: "Vérifier votre inventaire Artlogic",
      description:
        "Repérer les doublons et champs manquants dans un export Artlogic ; recevoir une liste de corrections, sans modifier les données.",
    },
    "collector-pdf": {
      label: "Supports de vente",
      title: "PDF collectionneur",
      description:
        "Un PDF des œuvres sélectionnées, aux couleurs de la galerie et prêt à envoyer.",
    },
    "collector-emails": {
      label: "Supports de vente",
      title: "Préparer vos e-mails aux collectionneurs",
      description:
        "Transformer les informations sur vos œuvres en modèles d’e-mails prêts à utiliser pour les demandes et les relances.",
    },
    "viewing-room": {
      label: "Supports de vente",
      title: "Préparer ma galerie pour une foire",
      description:
        "Mettre à jour les œuvres de la foire, publier la page, vérifier les prix et préparer un e-mail aux collectionneurs.",
    },
    "private-viewing-room": {
      label: "Supports de vente",
      title: "Viewing room privée",
      description:
        "Préparation et mise en ligne d’une sélection privée d’œuvres pour un collectionneur.",
    },
    "seo-check": {
      label: "Visibilité",
      title: "Améliorer votre visibilité sur Google",
      description:
        "Améliorer le SEO de votre site pour que les collectionneurs vous trouvent. Sans promesse de classement.",
    },
    "ai-search": {
      label: "Visibilité",
      title: "Préparer votre galerie à la recherche par IA",
      description:
        "Aider les outils de recherche par IA à mieux découvrir et comprendre votre galerie, vos artistes et vos expositions.",
    },
    "website-migration": {
      label: "Migration de site",
      title: "Laisser WordPress derrière vous.",
      description:
        "Passez votre site de galerie sur une plateforme plus rapide et plus souple. Gérez artistes, expositions et œuvres depuis un seul CMS simple. Aucun code requis.",
    },
  },
};

const UI = {
  en: {
    add: "Add task",
    added: "Added",
    remove: "Remove task",
    preview: (title) => `Preview ${title}`,
    from: (amount) => `From ${amount}`,
    taskCount: (n) => `${n} task${n === 1 ? "" : "s"}`,
    estimated: (total) => `${price(total)} estimated`,
    moreTasks: (n) => `+${n} more task${n === 1 ? "" : "s"}`,
    exampleTask: "Example task",
    dateLocale: "en-GB",
    mailSubject: "R.R Studio task request",
    mailBody: (lines, total) =>
      `Hello R.R Studio,\n\nI would like to request:\n${lines}\n\nEstimated total: ${price(total)}`,
  },
  fr: {
    add: "Ajouter",
    added: "Ajoutée",
    remove: "Retirer",
    preview: (title) => `Aperçu : ${title}`,
    from: (amount) => `À partir de ${amount}`,
    taskCount: (n) => `${n} tâche${n === 1 ? "" : "s"}`,
    estimated: (total) => `${price(total)} estimés`,
    moreTasks: (n) =>
      `+${n} autre${n === 1 ? "" : "s"} tâche${n === 1 ? "" : "s"}`,
    exampleTask: "Tâche exemple",
    dateLocale: "fr-FR",
    mailSubject: "Demande de tâche R.R Studio",
    mailBody: (lines, total) =>
      `Bonjour R.R Studio,\n\nJe souhaiterais demander :\n${lines}\n\nTotal estimé : ${price(total)}`,
  },
};

const t = UI[LANG];

/* Copy shown inside the preview mockups. Same reason as UI above: one bundle,
 * two locales. */
const PREVIEW = {
  en: {
    recordsHeading: "Artwork records",
    recordsReady: "Clean &amp; ready",
    colArtist: "Artist",
    colTitle: "Title",
    colYear: "Year",
    colStatus: "Status",
    available: "Available",
    reserved: "Reserved",
    rowTitles: ["Untitled", "Blue Study", "Movement"],
    galleryName: "Gallery name",
    selectedWorks: "Selected works",
    privateSelection: "Private selection for a collector",
    collectorTitle: "Autumn Selection",
    collectorSubtitle: "Four recent paintings for a private collector",
    inquire: "Inquire",
    duplicateHeading: "Duplicate artist records",
    primaryRecord: "Primary record",
    possibleDuplicate: "Possible duplicate",
    artworksCount: (n) => `${n} artworks`,
    lastUpdated: "Last updated Feb 2026",
    missingBio: "Missing biography",
    resolveDuplicate: "Resolve duplicate",
    oneArtistRecord: "1 artist record",
    artworksConnected: (n) => `${n} artworks connected`,
    databaseCleaned: "Inventory cleaned",
    medium: "Medium",
    recordCount: (n) => `${n} records`,
    mergeValues: ["Oil", "Oil painting", "Oil on canvas"],
    mergeFields: "Merge fields",
    artworksUpdated: (n) => `${n} artworks updated`,
    fieldsMerged: (n) => `${n} fields merged`,
    imageFailed: "Image failed to load",
    fileMissing: "404 — file missing from server",
    bugCaption: "Sacha Elron — Oil on canvas, 150 × 150 cm",
    searchRanking: "Google · Search ranking",
    otherResults: "Page 1 — other results",
    rankingTitle: "Sacha Elron — Gallery Name",
    rankingDesc:
      "Biography, selected works, exhibitions and available artworks.",
    pageTwo: "Page 2",
    gauges: ["Performance", "Accessibility", "Best Practices", "SEO"],
    collectorArtwork: "Untitled (Cadmium Red)",
    collectorMedium: "Oil on canvas",
    bugUrl: "galleryname.com/artworks/paradise",
    rankingUrl: "galleryname.com › artists › sacha-elron",
    lighthouseUrl: "galleryname.com/artists/artist-name",
    searchQuery: '"sacha elron gallery paris"',
    previewAlt: {
      home: "Homepage preview",
      artist: "Artist page preview",
      artworks: "Artworks page preview",
      exhibition: "Exhibition preview",
    },
  },
  fr: {
    recordsHeading: "Fiches d’œuvres",
    recordsReady: "Propres et prêtes",
    colArtist: "Artiste",
    colTitle: "Titre",
    colYear: "Année",
    colStatus: "Statut",
    available: "Disponible",
    reserved: "Réservée",
    rowTitles: ["Sans titre", "Étude bleue", "Mouvement"],
    galleryName: "Nom de la galerie",
    selectedWorks: "Œuvres sélectionnées",
    privateSelection: "Sélection privée pour un collectionneur",
    collectorTitle: "Sélection d’automne",
    collectorSubtitle: "Quatre peintures récentes pour un collectionneur privé",
    inquire: "Demander",
    duplicateHeading: "Fiches artistes en double",
    primaryRecord: "Fiche principale",
    possibleDuplicate: "Doublon possible",
    artworksCount: (n) => `${n} œuvres`,
    lastUpdated: "Dernière mise à jour février 2026",
    missingBio: "Biographie manquante",
    resolveDuplicate: "Fusionner le doublon",
    oneArtistRecord: "1 fiche artiste",
    artworksConnected: (n) => `${n} œuvres rattachées`,
    databaseCleaned: "Inventaire nettoyé",
    medium: "Technique",
    recordCount: (n) => `${n} fiches`,
    mergeValues: ["Huile", "Peinture à l’huile", "Huile sur toile"],
    mergeFields: "Fusionner les champs",
    artworksUpdated: (n) => `${n} œuvres mises à jour`,
    fieldsMerged: (n) => `${n} champs fusionnés`,
    imageFailed: "L’image ne s’est pas chargée",
    fileMissing: "404 — fichier absent du serveur",
    bugCaption: "Sacha Elron — Huile sur toile, 150 × 150 cm",
    searchRanking: "Google · Positionnement",
    otherResults: "Page 1 — autres résultats",
    rankingTitle: "Sacha Elron — Nom de la galerie",
    rankingDesc:
      "Biographie, œuvres sélectionnées, expositions et œuvres disponibles.",
    pageTwo: "Page 2",
    gauges: ["Performance", "Accessibilité", "Bonnes pratiques", "SEO"],
    collectorArtwork: "Sans titre (rouge de cadmium)",
    collectorMedium: "Huile sur toile",
    bugUrl: "nomdegalerie.com/oeuvres/paradise",
    rankingUrl: "nomdegalerie.com › artistes › sacha-elron",
    lighthouseUrl: "nomdegalerie.com/artistes/nom-artiste",
    searchQuery: "« sacha elron galerie paris »",
    previewAlt: {
      home: "Aperçu de la page d’accueil",
      artist: "Aperçu de la page artiste",
      artworks: "Aperçu de la page œuvres",
      exhibition: "Aperçu de l’exposition",
    },
  },
};

const pv = PREVIEW[LANG];

/* A restrained document preview for tasks whose deliverable is a reviewed
 * file or a short change report, rather than a published gallery page. */
const TASK_BRIEFS = {
  en: {
    "connect-inventory": {
      file: "INVENTORY → WEBSITE",
      heading: "Connected artwork information",
      items: [
        "One connection between compatible systems.",
        "Predefined artwork fields kept updated on your website.",
      ],
    },
    "pdf-to-records": {
      file: "PDF → CSV",
      heading: "Artwork records",
      items: [
        "Up to 50 works from supplied PDFs or catalogues.",
        "Artist, title, year, medium, dimensions and price reviewed.",
        "Excel or CSV; no CRM import or missing-data research.",
      ],
    },
    "artlogic-check": {
      file: "ARTLOGIC",
      heading: "Inventory check",
      items: [
        "One export reviewed for duplicates and missing fields.",
        "A prioritised fix list; no records changed.",
      ],
    },
    "collector-emails": {
      file: "EMAIL DRAFTS",
      heading: "Collector replies",
      items: [
        "Five templates for enquiries, prices, follow-ups and invitations.",
        "Written in your gallery’s tone, ready to adapt and send.",
        "No private inbox access or automated sending.",
      ],
    },
    "ai-search": {
      file: "SITE UPDATES",
      heading: "Gallery information",
      items: [
        "Review crawlability, metadata, artists and exhibitions.",
        "Implement agreed changes; send a short change summary.",
        "No promise of inclusion or ranking in AI search.",
      ],
    },
  },
  fr: {
    "connect-inventory": {
      file: "INVENTAIRE → SITE WEB",
      heading: "Connexion à l’inventaire",
      items: [
        "Une connexion sur des systèmes compatibles.",
        "Des champs d’œuvres prédéfinis, tenus à jour sur votre site.",
      ],
    },
    "pdf-to-records": {
      file: "PDF → CSV",
      heading: "Fiches d’œuvres",
      items: [
        "Jusqu’à 50 œuvres issues de PDF ou catalogues fournis.",
        "Artiste, titre, année, technique, dimensions et prix vérifiés.",
        "Excel ou CSV ; sans import CRM ni recherche de données manquantes.",
      ],
    },
    "artlogic-check": {
      file: "ARTLOGIC",
      heading: "Vérification d’inventaire",
      items: [
        "Un export contrôlé pour les doublons et champs manquants.",
        "Une liste de corrections prioritaires ; aucune fiche modifiée.",
      ],
    },
    "collector-emails": {
      file: "E-MAILS",
      heading: "Réponses aux collectionneurs",
      items: [
        "Cinq modèles : demandes, prix, relances et invitations.",
        "Adaptés au ton de votre galerie, prêts à personnaliser.",
        "Sans accès à votre messagerie ni envoi automatique.",
      ],
    },
    "ai-search": {
      file: "SITE WEB",
      heading: "Informations de la galerie",
      items: [
        "Examen de l’accès aux pages, métadonnées, artistes et expositions.",
        "Modifications convenues et court récapitulatif des changements.",
        "Aucune promesse d’apparition ou de classement dans l’IA.",
      ],
    },
  },
};

/* Ids, categories and prices are shared; only the wording differs per locale. */
/* Task category pages link back with ?add=<task id>#tasks: that task starts in the estimate. */
const addedFromPage = new URLSearchParams(window.location.search).get("add");

/* `linked` tasks are sold on the category pages only. Their card joins the grid
 * when the visitor arrives from that task, so it can still be removed. */
const tasks = [
  { id: "publish-exhibition", category: "website", price: 250 },
  { id: "clean-records", category: "database", price: 380 },
  { id: "seo-check", category: "visibility", price: 350 },
  { id: "ai-search", category: "visibility", price: 390 },
  { id: "viewing-room", category: "sales-material", price: 490 },
  { id: "collector-emails", category: "sales-material", price: 290 },
  { id: "import-artworks", category: "database", price: 490 },
  { id: "fix-website-issue", category: "website", price: 190 },
  { id: "website-migration", category: "website", price: 890 },
  { id: "opening-website", category: "website", price: 290, linked: true },
  { id: "artist-page", category: "website", price: 90, linked: true },
  { id: "connect-inventory", category: "website", price: 490, linked: true },
  { id: "update-artworks", category: "website", price: 90, linked: true },
  { id: "organise-database", category: "database", price: 150, linked: true },
  { id: "pdf-to-records", category: "database", price: 290, linked: true },
  { id: "artlogic-check", category: "database", price: 120, linked: true },
  { id: "collector-pdf", category: "sales-material", price: 80, linked: true },
  { id: "private-viewing-room", category: "sales-material", price: 120, linked: true },
].filter((task) => !task.linked || task.id === addedFromPage).map((task) => ({ ...task, ...TASK_COPY[LANG][task.id] }));

const grid = document.querySelector("#task-grid");
const summary = document.querySelector("#request-summary");
const modal = document.querySelector("#task-modal");
const invoiceDate = document.querySelector("#invoice-date");
const selected = new Set();
let activeFilter = "all";
let previewedTask = null;
/* Every layout expands a clicked card in place (grid or carousel) instead
 * of a dialog. The carousel (flex row) and the grids (CSS grid) reflow
 * differently though, so an expanded card is reset when a resize crosses
 * that boundary. Matches the .task-grid 640px breakpoint. */
const carouselQuery = window.matchMedia("(max-width: 640px)");
let expandedTaskId = null;

if (invoiceDate) {
  invoiceDate.textContent = new Intl.DateTimeFormat(t.dateLocale, {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date());
}

/* A task's deliverable drawn as a small stack of its own components, staggered
 * like a large icon (trial: exhibition page; the page's real components, shrunk and staggered). */
const TASK_GLYPHS = {
  "organise-database": `<div class="task-glyph" aria-hidden="true">
      <span class="tg tg--mh"><u>${pv.medium}</u><u>${pv.recordCount(3)}</u></span>
      <span class="tg tg--ml">${pv.mergeValues.map((v) => `<i><span><b></b><s></s></span><em>${v}</em></i>`).join("")}</span>
      <span class="tg tg--mb">${pv.mergeFields}</span>
    </div>`,
  "import-artworks": `<div class="task-glyph" aria-hidden="true">
      <span class="tg tg--tfile"><svg viewBox="0 0 24 24" fill="none" stroke="#1d7a46" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8l6 6v12a2 2 0 0 1-2 2z" /><path d="M14 2v6h6M8 13h8M8 17h8M12 11v8" /></svg><u>artworks.xlsx</u></span>
      <span class="tg tg--th">${pv.recordsHeading}</span>
      <span class="tg tg--trows"><i></i><i></i><i></i><i></i></span>
    </div>`,
  "clean-records": `<div class="task-glyph" aria-hidden="true">
      <span class="tg tg--tbadge">✓ 50</span>
      <span class="tg tg--th">${pv.recordsHeading}</span>
      <span class="tg tg--trows tg--trows--clean"><i></i><i></i><i></i><i></i></span>
    </div>`,
  "artlogic-check": `<div class="task-glyph" aria-hidden="true">
      <span class="tg tg--dp"><b>Sacha Elron</b><em class="ok">${pv.primaryRecord}</em><small></small></span>
      <span class="tg tg--dd"><b>Sacha&nbsp; Elron</b><em class="warn">${pv.possibleDuplicate}</em><small></small></span>
      <span class="tg tg--da">${pv.resolveDuplicate}</span>
    </div>`,
  "collector-pdf": `<div class="task-glyph" aria-hidden="true">
      <span class="tg tg--ch"><small>Sacha Elron</small><strong>${pv.collectorTitle}</strong></span>
      <span class="tg tg--cm"><img src="/images/collector-pdf-artwork.jpg" alt="" /></span>
      <span class="tg tg--cmeta"><span><strong>${pv.collectorArtwork}</strong><small>${pv.collectorMedium}</small></span><u>${pv.inquire}</u></span>
    </div>`,
  "viewing-room": `<div class="task-glyph" aria-hidden="true">
      <span class="tg tg--vh"><small>${pv.galleryName}</small><strong>${pv.selectedWorks}</strong><small>${pv.privateSelection}</small></span>
      <span class="tg tg--va"></span>
      <span class="tg tg--vn">01 — 12</span>
    </div>`,
  "seo-check": `<div class="task-glyph" aria-hidden="true">
      <span class="tg tg--rh"><u>${pv.searchRanking}</u><em>${pv.searchQuery}</em></span>
      <span class="tg tg--rp"><i></i><i></i><i></i></span>
      <span class="tg tg--rr"><b>14</b><span><small>${pv.rankingUrl}</small><strong>${pv.rankingTitle}</strong></span><em>${pv.pageTwo}</em></span>
    </div>`,
  "fix-website-issue": `<div class="task-glyph" aria-hidden="true">
      <span class="tg tg--bar"><i></i><i></i><i></i><u>${pv.bugUrl}</u></span>
      <span class="tg tg--broken"><em>1</em><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4"><rect x="4" y="4" width="40" height="40" rx="4" /><circle cx="16" cy="16" r="4" /><path d="M4 32L16 22L26 30L34 20L44 30" /><line x1="2" y1="2" x2="46" y2="46" /></svg><b>404</b></span>
      <span class="tg tg--caption"><strong>Paradise, 2019</strong><small></small></span>
      <span class="tg tg--note"><em>1</em><span><strong>${pv.imageFailed}</strong><small>${pv.fileMissing}</small></span></span>
    </div>`,
  "update-artworks": `<div class="task-glyph task-glyph--tall" aria-hidden="true">
      <span class="tg tg--pill">Selected Works</span>
      <span class="tg tg--w1"><img src="/mockups/artworks/g1.jpg" alt="" /><i><u></u><b></b><em></em></i></span>
      <span class="tg tg--w2"><img src="/mockups/artworks/g2.jpg" alt="" /><i><u></u><b></b><em></em></i></span>
      <span class="tg tg--w4"><img src="/mockups/artworks/g4.jpg" alt="" /><i><u></u><b></b><em></em></i></span>
      <span class="tg tg--w5"><img src="/mockups/artworks/g5.jpg" alt="" /><i><u></u><b></b><em></em></i></span>
    </div>`,
  "artist-page": `<div class="task-glyph" aria-hidden="true">
      <span class="tg tg--portrait"><img src="/mockups/artist/portrait.jpg" alt="" /></span>
      <span class="tg tg--name"><b>Sacha Elron</b><small>Born 1975, US</small></span>
      <span class="tg tg--bio">Sacha Elron explores the boundaries of landscape and abstraction through a deeply personal visual vocabulary. His paintings, often rendered in rich, saturated color fields.</span>
      <span class="tg tg--works"><img src="/mockups/artist/work-1.jpg" alt="" /><img src="/mockups/artist/work-2.jpg" alt="" /><img src="/mockups/artist/work-3.jpg" alt="" /></span>
    </div>`,
  "opening-website": `<div class="task-glyph" aria-hidden="true">
      <span class="tg tg--photo"><img src="/mockups/your-friends.jpg" alt="" /></span>
      <span class="tg tg--nav"><b>GALERIE</b><i>Exhibitions &nbsp;Artists &nbsp;Fairs</i></span>
      <span class="tg tg--hero"><b>Sacha Elron</b><em>Your friends</em></span>
      <span class="tg tg--cta">Learn more</span>
    </div>`,
  "publish-exhibition": `<div class="task-glyph" aria-hidden="true">
      <span class="tg tg--image"><img src="/mockups/your-friends.jpg" alt="" /></span>
      <span class="tg tg--title">Sacha Elron — <em>Your friends</em></span>
      <span class="tg tg--text">A presentation of recent paintings and works on paper exploring friendship, memory, and shared light. The exhibition brings together a focused selection of pieces conceived as a single environment.</span>
      <span class="tg tg--btns"><b>Artwork Inquiry</b><u>View artist</u></span>
    </div>`,
};

Object.entries(TASK_BRIEFS[LANG]).forEach(([id, brief]) => {
  TASK_GLYPHS[id] = `<div class="task-glyph task-glyph--brief" aria-hidden="true">
    <span class="tg tg--brief-back"></span>
    <span class="tg tg--brief-front"><small>${brief.file}</small><strong>${brief.heading}</strong><i></i><i></i></span>
  </div>`;
});

/* The migration card's glyph, built from the same tiles as the other task glyphs: the old
 * WordPress page behind, the gallery CMS in front, and the redirect that keeps old links working. */
const MIGRATION_GLYPH = (() => {
  const fr = LANG === "fr";
  const rows = [
    ["/mockups/gmail/painting-01.jpg", "Evening Field", fr ? "Disponible" : "Available", "ok"],
    ["/mockups/whatsapp/horizon.jpg", "Untitled (Horizon)", fr ? "Réservée" : "On hold", "hold"],
    ["/mockups/artworks/g2.jpg", "Shared Light", fr ? "Vendue" : "Sold", "sold"],
  ];
  return `<div class="task-glyph task-glyph--migration" aria-hidden="true">
      <span class="tg tg--wp"><span class="tg--wp__bar"><i></i><i></i><i></i><u>fieldsrowe.com/?p=1847</u></span><b>Fields &amp; Rowe Gallery</b><em>${fr ? "Accueil · À propos · Artistes · Actualités" : "Home · About · Artists · News"}</em><s></s><small>${fr ? "Publié par admin" : "Posted by admin"}</small></span>
      <span class="tg tg--cms"><span class="tg--cms__tabs"><u>${fr ? "Artistes" : "Artists"}</u><u class="is-on">${fr ? "Œuvres" : "Artworks"}</u><u>${fr ? "Expositions" : "Exhibitions"}</u></span>${rows
        .map(([src, title, status, tone]) => `<span class="tg--cms__row"><img src="${src}" alt="" /><b>${title}</b><em class="tg-st tg-st--${tone}">${status}</em></span>`)
        .join("")}</span>
      <span class="tg tg--redirect">301 · /?p=1847 → /artists/sacha-elron</span>
    </div>`;
})();

/* The regular (non-wide) migration card uses the same glyph, scaled down in CSS. */
TASK_GLYPHS["website-migration"] = MIGRATION_GLYPH;

/* Phones show the task grid as a carousel of small slides; a full-width card would not fit
 * there, so it is rendered just under the carousel instead. */
const taskFeature = document.createElement("div");
taskFeature.className = "task-feature";
grid?.after(taskFeature);

function wideTaskCard(task) {
  const isSelected = selected.has(task.id);
  return `
    <article class="task-card task-card--wide has-glyph" data-preview-id="${task.id}" data-wide>
      <div class="task-card__body">
        <p class="task-category">${task.label}</p><h3>${task.title}</h3><p class="task-price">${task.from ? t.from(price(task.price)) : price(task.price)}</p><p class="task-description">${task.description}</p><p class="task-note">${task.note}</p>
        <button class="task-add ${isSelected ? "is-selected" : ""}" type="button" data-task-id="${task.id}" aria-pressed="${isSelected}">${isSelected ? t.added : t.add}</button>
      </div>
      ${MIGRATION_GLYPH}
    </article>`;
}

function renderTasks() {
  expandedTaskId = null;
  const visibleTasks =
    activeFilter === "all"
      ? tasks
      : tasks.filter((task) => task.category === activeFilter);
  const apart = carouselQuery.matches;
  taskFeature.innerHTML = apart
    ? visibleTasks.filter((task) => task.wide).map(wideTaskCard).join("")
    : "";
  grid.innerHTML = visibleTasks
    .filter((task) => !(apart && task.wide))
    .map(
      (task) => task.wide ? wideTaskCard(task) : `
    <article class="task-card${TASK_GLYPHS[task.id] ? " has-glyph" : ""}" data-preview-id="${task.id}" tabindex="0" role="button" aria-expanded="false" aria-label="${t.preview(task.title)}">
      <div class="task-card__body">
        <p class="task-category">${task.label}</p><h3>${task.title}</h3><p class="task-price">${price(task.price)}</p><p class="task-description">${task.description}</p>
        <button class="task-add ${selected.has(task.id) ? "is-selected" : ""}" type="button" data-task-id="${task.id}" aria-pressed="${selected.has(task.id)}">${selected.has(task.id) ? t.added : t.add}</button>
      </div>
      <div class="task-card__media" aria-hidden="true"></div>
      ${TASK_GLYPHS[task.id] || ""}
    </article>`,
    )
    .join("");
}

function updateSummary() {
  const selectedTasks = tasks.filter((task) => selected.has(task.id));
  const total = selectedTasks.reduce((sum, task) => sum + task.price, 0);
  const wasVisible = !summary.hidden;
  const requestItems = document.querySelector("#request-items");
  document.querySelector("#task-count").textContent = t.taskCount(
    selectedTasks.length,
  );
  document.querySelector("#task-total").textContent = t.estimated(total);
  document.querySelector("#request-total").textContent = price(total);
  requestItems.replaceChildren();
  selectedTasks.slice(0, 2).forEach((task) => {
    const item = document.createElement("div");
    item.className = "request-summary__item";
    const title = document.createElement("span");
    const amount = document.createElement("strong");
    title.textContent = task.title;
    amount.textContent = price(task.price);
    item.append(title, amount);
    requestItems.append(item);
  });
  if (selectedTasks.length > 2) {
    const more = document.createElement("div");
    more.className = "request-summary__item request-summary__item--more";
    const label = document.createElement("span");
    label.textContent = t.moreTasks(selectedTasks.length - 2);
    more.append(label, document.createElement("span"));
    requestItems.append(more);
  }
  const lines = selectedTasks
    .map((task) => `- ${task.title} (${price(task.price)})`)
    .join("\n");
  document.querySelector("#request-tasks").href =
    `mailto:studio@rrstudio.online?subject=${encodeURIComponent(t.mailSubject)}&body=${encodeURIComponent(t.mailBody(lines, total))}`;
  if (!selectedTasks.length) {
    summary.classList.remove("is-visible", "is-updated");
    summary.hidden = true;
  } else {
    summary.hidden = false;
    if (!wasVisible) {
      requestAnimationFrame(() => summary.classList.add("is-visible"));
    } else {
      summary.classList.remove("is-updated");
      requestAnimationFrame(() => {
        summary.classList.add("is-updated");
        window.setTimeout(() => summary.classList.remove("is-updated"), 280);
      });
    }
  }
  updateInvoice(selectedTasks, total);
}

function updateInvoice(selectedTasks, total) {
  const invoiceItems = document.querySelector("#invoice-items");
  if (!invoiceItems) return;
  const displayedTasks = selectedTasks.length ? selectedTasks : [tasks[0]];
  const displayedTotal = selectedTasks.length ? total : tasks[0].price;
  invoiceItems.innerHTML = displayedTasks
    .map(
      (task) =>
        `<div class="invoice-row invoice-row--item"><div><strong>${task.title}</strong><small>${selectedTasks.length ? task.label : t.exampleTask}</small></div><span>1</span><span>${price(task.price)}</span><strong>${price(task.price)}</strong></div>`,
    )
    .join("");
  document.querySelector("#invoice-subtotal").textContent =
    price(displayedTotal);
  document.querySelector("#invoice-total").textContent = price(displayedTotal);
}

const websitePreviewImages = {
  "opening-website": { src: "home-page.png", alt: pv.previewAlt.home },
  "artist-page": { src: "artist-page.png", alt: pv.previewAlt.artist },
  "update-artworks": { src: "artworks-page.png", alt: pv.previewAlt.artworks },
};
const defaultWebsitePreviewImage = {
  src: "exhibition-page.png",
  alt: pv.previewAlt.exhibition,
};

function exhibitionPageMarkup() {
  return `<div class="preview-exhibit">
      <p class="ex-crumb ex-chrome"><u>Exhibitions</u> — Your friends</p>
      <div class="ex-main">
        <div class="ex-side">
          <div class="ex-meta ex-chrome"><small>Artist</small><u>Sacha Elron</u><small>Dates</small><span>Feb 12 — Mar 22, 2026</span><small>Location</small><span>Galerie, Paris — Turenne</span></div>
          <div class="ex-btns ex-slot" data-slot="btns"><b>Artwork Inquiry</b><i>View artist</i></div>
          <u class="ex-all ex-chrome">All exhibitions</u>
        </div>
        <div class="ex-copy">
          <h2 class="ex-title ex-slot" data-slot="title">Sacha Elron — <em>Your friends</em></h2>
          <div class="ex-text ex-slot" data-slot="text">
            <p>A presentation of recent paintings and works on paper exploring friendship, memory, and shared light. The exhibition brings together a focused selection of pieces conceived as a single environment.</p>
            <p>Arranged as a sequence of rooms, the works invite a slow reading: color fields, soft gradients, and restrained surfaces echo the quiet of the gallery itself.</p>
            <p>Private viewing and availability: contact the gallery.</p>
          </div>
        </div>
      </div>
      <div class="ex-photo ex-slot" data-slot="image"><img src="/mockups/your-friends-large.jpg" alt="" /></div>
    </div>`;
}

function openingPageMarkup() {
  return `<div class="preview-exhibit preview-opening">
      <div class="op-photo ex-slot" data-slot="photo"><img src="/mockups/your-friends-large.jpg" alt="" /></div>
      <div class="op-shade ex-chrome"></div>
      <div class="op-nav ex-slot" data-slot="nav"><b>GALERIE</b><span><i>Exhibitions</i><i>Artists</i><i>Fairs</i><i>News</i><i>About</i><u></u></span></div>
      <div class="op-hero ex-slot" data-slot="hero"><small>PARIS</small><h2>Sacha Elron</h2><h3>Your friends</h3><p>Feb 12 — Mar 22, 2026</p></div>
      <div class="op-cta ex-slot" data-slot="cta">Learn more</div>
      <div class="op-dots ex-chrome"><i></i><i></i><i></i><i></i></div>
    </div>`;
}

function artistPageMarkup() {
  return `<div class="preview-exhibit preview-artist">
      <div class="ar-top">
        <div class="ar-portrait ex-slot" data-slot="portrait"><img src="/mockups/artist/portrait.jpg" alt="" /></div>
        <div class="ar-copy">
          <div class="ar-name ex-slot" data-slot="name"><h2>Sacha Elron</h2><small>Born 1975, US</small></div>
          <div class="ar-bio ex-slot" data-slot="bio">
            <p>Sacha Elron explores the boundaries of landscape and abstraction through a deeply personal visual vocabulary. His paintings, often rendered in rich, saturated color fields, evoke a contemplative stillness that hovers between representation and pure sensation.</p>
            <p>Working primarily with oil on canvas, his practice distills nature into its most essential forms — solitary trees, expansive skies, and luminous horizons emerge from layers of pigment with an almost meditative quality.</p>
          </div>
        </div>
      </div>
      <div class="ar-label ex-chrome"><span>SELECTED WORKS</span><b>Selected Works</b></div>
      <div class="ar-works ex-slot" data-slot="works"><img src="/mockups/artist/work-1.jpg" alt="" /><img src="/mockups/artist/work-2.jpg" alt="" /><img src="/mockups/artist/work-3.jpg" alt="" /></div>
    </div>`;
}

function artworksPageMarkup() {
  const card = (n, slot, title, year, medium, dims, extra = "") =>
    `<figure class="aw2-card ${extra}"${slot ? ` data-slot="${slot}"` : ""}><img src="/mockups/artworks/t${n}.jpg" alt="" /><figcaption><small>Sacha Elron</small><b>${title}, <span>${year}</span></b><em>${medium}</em><em>${dims}</em></figcaption></figure>`;
  return `<div class="preview-exhibit preview-works">
      <div class="aw2-head"><span class="aw2-label ex-chrome">SELECTED WORKS</span><span class="aw2-pill ex-slot" data-slot="pill">Selected Works</span></div>
      <div class="aw2-grid">
        ${card(1, "w1", "Amber Nocturne", "2025", "Oil on canvas", "150 × 150 cm", "ex-slot")}
        ${card(2, "w2", "Crimson Field", "2024", "Oil on linen", "130 × 110 cm", "ex-slot")}
        ${card(3, "", "Evening field", "2023", "Acrylic on canvas", "120 × 120 cm", "ex-chrome")}
        ${card(4, "w4", "Dawn Study No. 7", "2023", "Acrylic", "30 × 30 cm", "ex-slot")}
        ${card(5, "w5", "Sage Interval", "2022", "Acrylic on canvas", "100 × 140 cm", "ex-slot")}
      </div>
    </div>`;
}

function previewMarkup(task) {
  const brief = TASK_BRIEFS[LANG][task.id];
  if (brief) {
    return `<div class="preview-brief"><div class="preview-brief__sheet"><small>${brief.file}</small><h3>${brief.heading}</h3><ul>${brief.items.map((item) => `<li>${item}</li>`).join("")}</ul></div></div>`;
  }
  if (task.id === "publish-exhibition") return exhibitionPageMarkup();
  if (task.id === "update-artworks") return artworksPageMarkup();
  if (task.id === "artist-page") return artistPageMarkup();
  if (task.id === "opening-website") return openingPageMarkup();
  if (task.category === "website") {
    if (task.id === "fix-website-issue") return bugMarkup();
    const image = websitePreviewImages[task.id] || defaultWebsitePreviewImage;
    return `<div class="preview-fullbleed"><img src="/images/${image.src}" alt="${image.alt}" /></div>`;
  }
  if (task.category === "database") {
    if (task.id === "artlogic-check") return dedupeMarkup();
    if (task.id === "organise-database") return mergeFieldsMarkup();
    return `<div class="preview-table"><div class="preview-table__heading">${pv.recordsHeading} <span>${pv.recordsReady}</span></div><div class="preview-row preview-row--head"><b>${pv.colArtist}</b><b>${pv.colTitle}</b><b>${pv.colYear}</b><b>${pv.colStatus}</b></div><div class="preview-row"><span>A. Martin</span><span>${pv.rowTitles[0]}</span><span>2024</span><span>${pv.available}</span></div><div class="preview-row"><span>J. Smith</span><span>${pv.rowTitles[1]}</span><span>2023</span><span>${pv.reserved}</span></div><div class="preview-row"><span>L. Chen</span><span>${pv.rowTitles[2]}</span><span>2022</span><span>${pv.available}</span></div></div>`;
  }
  if (task.category === "sales-material") {
    if (task.id === "collector-pdf") return collectorPdfMarkup();
    return `<div class="preview-pdf"><div><small>${pv.galleryName}</small><h3>${pv.selectedWorks}</h3><p>${pv.privateSelection}</p></div><div class="preview-pdf__art"></div><span>01 — 12</span></div>`;
  }
  if (task.category === "visibility" && task.id === "seo-check")
    return rankingMarkup();
  const gauges = [58, 96, 87, 71].map((score, i) => ({
    label: pv.gauges[i],
    score,
  }));
  return `<div class="preview-lighthouse"><div class="preview-lighthouse__head"><span class="preview-lighthouse__logo">Lighthouse report</span><span class="preview-lighthouse__url">${pv.lighthouseUrl}</span></div><div class="preview-lighthouse__grid">${gauges.map((gauge) => lighthouseGauge(gauge.label, gauge.score)).join("")}</div></div>`;
}

function collectorPdfMarkup() {
  return `<div class="preview-collector">
      <div class="preview-collector__head">
        <p class="preview-collector__eyebrow">Sacha Elron</p>
        <h3>${pv.collectorTitle}</h3>
        <p class="preview-collector__subtitle">${pv.collectorSubtitle}</p>
      </div>
      <div class="preview-collector__media"><img src="/images/collector-pdf-artwork.jpg" alt="${pv.collectorArtwork}" /></div>
      <div class="preview-collector__meta">
        <div>
          <p class="preview-collector__artist">Sacha Elron</p>
          <p class="preview-collector__title"><em>${pv.collectorArtwork}</em>, 2024</p>
          <p class="preview-collector__detail">${pv.collectorMedium}</p>
          <p class="preview-collector__detail">190 × 170 cm</p>
        </div>
        <span class="preview-collector__inquire">${pv.inquire}</span>
      </div>
    </div>`;
}

function dedupeMarkup() {
  return `<div class="preview-dedupe" aria-hidden="true">
      <div class="preview-dedupe__panel">
        <div class="preview-dedupe__field"><span>${pv.duplicateHeading}</span></div>
        <div class="preview-dedupe__stack">
          <div class="preview-dedupe__card preview-dedupe__card--primary">
            <div class="preview-dedupe__card-head"><b>Sacha Elron</b><span class="preview-dedupe__status preview-dedupe__status--primary">${pv.primaryRecord}</span></div>
            <small>${pv.artworksCount(12)}</small>
            <small>${pv.lastUpdated}</small>
          </div>
          <div class="preview-dedupe__card preview-dedupe__card--duplicate">
            <div class="preview-dedupe__card-head"><b>Sacha&nbsp; Elron</b><span class="preview-dedupe__status preview-dedupe__status--duplicate">${pv.possibleDuplicate}</span></div>
            <small>${pv.artworksCount(4)}</small>
            <small>${pv.missingBio}</small>
          </div>
        </div>
        <div class="preview-dedupe__action"><span class="preview-dedupe__action-btn">${pv.resolveDuplicate}</span></div>
        <div class="preview-dedupe__result">
          <span class="preview-dedupe__check">✓</span>
          <div><b>${pv.oneArtistRecord}</b><small>${pv.artworksConnected(16)}</small></div>
        </div>
        <p class="preview-dedupe__status-line"><i class="preview-dedupe__dot"></i>${pv.databaseCleaned}</p>
      </div>
    </div>`;
}

const mergeRows = ["Paradise, 2019", "Reverie, 2021", "Coastline, 2020"].map(
  (title, i) => ({
    title,
    value: pv.mergeValues[i],
  }),
);

function mergeFieldsMarkup() {
  const rows = mergeRows
    .map(
      (row) =>
        `<li class="preview-merge__row"><div><b>Sacha Elron</b><small>${row.title}</small></div><span class="preview-merge__tag">${row.value}</span></li>`,
    )
    .join("");
  return `<div class="preview-merge" aria-hidden="true">
      <div class="preview-merge__panel">
        <div class="preview-merge__field"><span>${pv.medium}</span><span>${pv.recordCount(3)}</span></div>
        <ul class="preview-merge__list">${rows}</ul>
        <div class="preview-merge__action"><span class="preview-merge__action-btn">${pv.mergeFields}</span></div>
        <div class="preview-merge__result">
          <div><b>Sacha Elron</b><small>${pv.artworksUpdated(3)}</small></div>
          <span class="preview-merge__tag preview-merge__tag--pass">${pv.mergeValues[2]}</span>
        </div>
        <p class="preview-merge__status"><i class="preview-merge__dot"></i>${pv.fieldsMerged(3)}</p>
      </div>
    </div>`;
}

function bugMarkup() {
  return `<div class="preview-bug"><div class="preview-bug__bar ex-slot" data-slot="bar"><i></i><i></i><i></i><span>${pv.bugUrl}</span></div><div class="preview-bug__page"><small class="ex-chrome">${pv.galleryName}</small><div class="preview-bug__broken ex-slot" data-slot="broken"><span class="preview-bug__pin">1</span><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="40" height="40" rx="4" /><circle cx="16" cy="16" r="4" /><path d="M4 32L16 22L26 30L34 20L44 30" /><line x1="2" y1="2" x2="46" y2="46" /></svg><span class="preview-bug__code">404</span></div><div class="preview-bug__caption ex-slot" data-slot="caption"><h3>Paradise, 2019</h3><p>${pv.bugCaption}</p></div></div><div class="preview-bug__note ex-slot" data-slot="note"><span class="preview-bug__note-pin">1</span><div><b>${pv.imageFailed}</b><small>${pv.fileMissing}</small></div></div></div>`;
}

function rankingMarkup() {
  const skeletonRows = Array.from({ length: 4 })
    .map(
      () =>
        `<div class="preview-ranking__row"><span class="preview-ranking__bar preview-ranking__bar--url"></span><span class="preview-ranking__bar preview-ranking__bar--title"></span><span class="preview-ranking__bar preview-ranking__bar--body"></span></div>`,
    )
    .join("");
  const pages = [1, 2, 3, 4, 5]
    .map(
      (page) =>
        `<span class="${page === 2 ? "is-current" : ""}">${page}</span>`,
    )
    .join("");
  return `<div class="preview-ranking"><div class="preview-ranking__head"><span class="preview-ranking__label">${pv.searchRanking}</span><span class="preview-ranking__query">${pv.searchQuery}</span></div><div class="preview-ranking__page1"><span class="preview-ranking__page1-label">${pv.otherResults}</span>${skeletonRows}</div><div class="preview-ranking__pagination">${pages}</div><div class="preview-ranking__result"><span class="preview-ranking__position">14</span><div><p class="preview-ranking__url">${pv.rankingUrl}</p><h3>${pv.rankingTitle}</h3><p class="preview-ranking__desc">${pv.rankingDesc}</p></div><span class="preview-ranking__flag">${pv.pageTwo}</span></div></div>`;
}

const LIGHTHOUSE_RADIUS = 34;
const LIGHTHOUSE_CIRCUMFERENCE = 2 * Math.PI * LIGHTHOUSE_RADIUS;

function lighthouseTier(score) {
  if (score >= 90) return "green";
  if (score >= 50) return "orange";
  return "red";
}

function lighthouseGauge(label, score) {
  const offset = LIGHTHOUSE_CIRCUMFERENCE * (1 - score / 100);
  return `<div class="preview-lighthouse__gauge preview-lighthouse__gauge--${lighthouseTier(score)}"><div class="preview-lighthouse__ring"><svg viewBox="0 0 80 80"><circle class="track" cx="40" cy="40" r="${LIGHTHOUSE_RADIUS}" /><circle class="value" cx="40" cy="40" r="${LIGHTHOUSE_RADIUS}" style="stroke-dasharray:${LIGHTHOUSE_CIRCUMFERENCE};stroke-dashoffset:${offset}" /></svg><span class="preview-lighthouse__score">${score}</span></div><p>${label}</p></div>`;
}

function openPreview(task) {
  previewedTask = task;
  document.querySelector("#modal-category").textContent = task.label;
  document.querySelector("#modal-task-title").textContent = task.title;
  document.querySelector("#modal-price").textContent = price(task.price);
  document.querySelector("#modal-description").textContent = task.description;
  const previewEl = document.querySelector("#modal-preview");
  previewEl.innerHTML = previewMarkup(task);
  previewEl.classList.toggle(
    "modal-preview--fullbleed",
    task.category === "website" ||
      task.category === "visibility" ||
      task.id === "artlogic-check" ||
      task.id === "organise-database" ||
      task.id === "collector-pdf",
  );
  const mergeEl = previewEl.querySelector(".preview-merge");
  if (mergeEl) requestAnimationFrame(() => mergeEl.classList.add("is-inview"));
  const dedupeEl = previewEl.querySelector(".preview-dedupe");
  if (dedupeEl)
    requestAnimationFrame(() => dedupeEl.classList.add("is-inview"));
  document.querySelector("#modal-add").textContent = selected.has(task.id)
    ? t.remove
    : t.add;
  modal.showModal();
}

/* Desktop card expansion: grows the clicked card to two grid columns and
 * fills its media pane with the same previewMarkup() used by the dialog,
 * animating the whole reflow (the expanding card and every card it pushes)
 * with GSAP Flip so the grid settles back into a coherent 3-up rhythm. */
/* The preview mockups are laid out for the modal's ~700px pane. On the
 * mobile carousel the media pane is barely 166px wide, so instead of
 * reflowing each mockup we give it a roomy design box and scale the whole
 * thing down to land exactly on the pane — the same way the full-bleed
 * screenshots read as miniatures. Measured after the DOM mutation but
 * before Flip starts tweening, when the layout is already final. */
const PREVIEW_DESIGN_WIDTH_DESKTOP = 560;
/* On the phone the open card is stacked (text, then page), so the page gets the
 * card's full width and is laid out at a narrower, phone-like design width. */
const PREVIEW_DESIGN_WIDTH_PHONE = 360;
const previewDesignWidth = () =>
  carouselQuery.matches ? PREVIEW_DESIGN_WIDTH_PHONE : PREVIEW_DESIGN_WIDTH_DESKTOP;

function scalePreviewToPane(media) {
  media.style.removeProperty("--preview-scale");
  media.style.removeProperty("--preview-h");
  media.style.removeProperty("--preview-w");
  media.style.removeProperty("--preview-x");
  media.style.removeProperty("--preview-y");
  const root = media.querySelector("[data-morph]");
  if (!carouselQuery.matches && !root) return;
  const paneWidth = media.clientWidth;
  const paneHeight = media.clientHeight;
  if (!paneWidth || !paneHeight) return;
  if (root && media.closest('.is-fan-expanded')) {
    const designWidth = root.matches('.preview-pdf') ? 350 : root.matches('.preview-artist') && !carouselQuery.matches ? 420 : previewDesignWidth();
    media.style.setProperty('--preview-w', `${designWidth}px`);
    const previousHeight = root.style.height;
    if (!root.matches('.preview-pdf')) root.style.height = 'auto';
    const naturalHeight = Math.max(root.scrollHeight, root.offsetHeight, 1);
    if (previousHeight) root.style.height = previousHeight;
    else root.style.removeProperty('height');
    const inset = 8;
    const fitScale = Math.min((paneWidth - inset * 2) / designWidth, (paneHeight - inset * 2) / naturalHeight);
    media.style.setProperty('--preview-scale', `${Math.max(.01, fitScale)}`);
    media.style.setProperty('--preview-h', `${naturalHeight}px`);
    media.style.setProperty('--preview-x', `${(paneWidth - designWidth * fitScale) / 2}px`);
    media.style.setProperty('--preview-y', `${(paneHeight - naturalHeight * fitScale) / 2}px`);
    return;
  }
  let scale = paneWidth / previewDesignWidth();
  let height = paneHeight / scale;
  media.style.setProperty("--preview-w", `${previewDesignWidth()}px`);
  if (root && !root.matches(".preview-pdf")) {
    // The page is drawn at its design width. If its content is taller than the room
    // the pane leaves at that scale (wide screens), shrink the whole page to fit and
    // centre it, instead of letting content hang out of the card.
    root.style.height = "auto";
    const natural = root.scrollHeight;
    root.style.removeProperty("height");
    if (media.closest('.is-fan-expanded') && root.matches('.preview-artist')) {
      // Keep artwork proportions instead of stretching the works row to fill the pane.
      scale = Math.min(scale, paneHeight / Math.max(1, natural));
      height = natural;
      media.style.setProperty('--preview-y', `${Math.max(0, (paneHeight - natural * scale) / 2)}px`);
    } else if (natural > height) {
      scale = paneHeight / natural;
      height = natural;
    } else if (carouselQuery.matches && root.matches(".preview-artist")) {
      // Phone carousel: the artist page has a tile grid that stretches into tall
      // columns when the pane is taller than needed. Keep it at its natural
      // height and centre it. Other pages fill the pane, as they always did.
      height = natural;
      media.style.setProperty("--preview-y", `${Math.max(0, (paneHeight - natural * scale) / 2)}px`);
    }
    media.style.setProperty(
      "--preview-x",
      `${Math.max(0, (paneWidth - previewDesignWidth() * scale) / 2)}px`,
    );
  }
  if (root && root.matches(".preview-pdf")) {
    // The PDF page keeps its own size and position from the stylesheet. When the pane is
    // too short for it at this scale (wide screens: the card only grows a little), shrink
    // it to fit and centre it, so it never hangs out of the card.
    root.style.removeProperty("top");
    root.style.removeProperty("left");
    const pageW = root.offsetWidth;
    const pageH = root.offsetHeight;
    const fit = (paneHeight - 48) / pageH;
    if (pageH && fit < scale) {
      scale = Math.max(0.3, fit);
      root.style.top = `${Math.max(16, (paneHeight - pageH * scale) / 2)}px`;
      root.style.left = `${Math.max(0, (paneWidth - pageW * scale) / 2)}px`;
    }
  }
  media.style.setProperty("--preview-scale", `${scale}`);
  media.style.setProperty("--preview-h", `${height}px`);
}

/* Pages built from the older preview markup get their morph slots tagged here:
 * `slots` are the real elements the glyph tiles fly to, `chrome` is what builds in
 * afterwards. Pages written for the morph (exhibition, homepage...) tag themselves. */
const TABLE_MAP = {
  slots: { th: ".preview-table__heading", trows: ".preview-table__rows" },
  wrap: (root) => {
    const rows = [...root.querySelectorAll(".preview-row")];
    if (!rows.length) return;
    const box = document.createElement("div");
    box.className = "preview-table__rows";
    rows[0].before(box);
    rows.forEach((row) => box.append(row));
  },
};
const MORPH_MAP = {
  "organise-database": {
    slots: { mh: ".preview-merge__field", ml: ".preview-merge__list", mb: ".preview-merge__action-btn" },
  },
  "import-artworks": TABLE_MAP,
  "clean-records": TABLE_MAP,
  "artlogic-check": {
    slots: {
      dp: ".preview-dedupe__card--primary",
      dd: ".preview-dedupe__card--duplicate",
      da: ".preview-dedupe__action-btn",
    },
    chrome: [".preview-dedupe__field"],
  },
  "collector-pdf": {
    slots: { ch: ".preview-collector__head", cm: ".preview-collector__media", cmeta: ".preview-collector__meta" },
  },
  "viewing-room": {
    slots: { vh: ".preview-pdf > div", va: ".preview-pdf__art", vn: ".preview-pdf > span" },
  },
  "seo-check": {
    slots: { rh: ".preview-ranking__head", rp: ".preview-ranking__page1", rr: ".preview-ranking__result" },
    chrome: [".preview-ranking__pagination"],
  },
};

function prepareMorph(task, media) {
  const root = media.firstElementChild;
  if (!root || !TASK_GLYPHS[task.id] || TASK_BRIEFS[LANG][task.id]) return;
  root.setAttribute("data-morph", "");
  const cfg = MORPH_MAP[task.id];
  if (!cfg) return;
  cfg.wrap?.(root);
  Object.entries(cfg.slots).forEach(([key, selector]) => {
    const el = root.querySelector(selector);
    if (!el) return;
    el.classList.add("ex-slot");
    el.dataset.slot = key;
    if (getComputedStyle(el).position === "static") el.style.position = "relative";
  });
  (cfg.chrome || []).forEach((selector) =>
    root.querySelectorAll(selector).forEach((el) => el.classList.add("ex-chrome")),
  );
}

/* Glyph -> page: each glyph tile travels to its slot in the live exhibition
 * mockup and swaps with the real element; the rest of the page then builds in
 * around them. Slots and chrome start hidden (.is-morph). */
const FLY_ORDER = { btns: 0, title: 1, text: 2, image: 3, photo: 0, nav: 1, hero: 2, cta: 3, portrait: 0, name: 1, bio: 2, works: 3, w1: 0, w2: 1, w3: 2, w4: 2, w5: 3, pill: 4, bar: 0, broken: 1, caption: 2, note: 3 };

const glyphMorphTimelines = new WeakMap();

function morphGlyph(card) {
  const glyph = card.querySelector(".task-glyph");
  const page = card.querySelector("[data-morph]");
  if (!glyph || !page) return;
  const tiles = [...glyph.querySelectorAll(".tg")].flatMap(tile => {
    if (!card.classList.contains('is-fan-expanded') || !tile.matches('.tg--works')) return [tile];
    const images = [...tile.querySelectorAll('img')];
    if (!page.querySelector('[data-slot="work1"]')) return [tile];
    images.forEach((image, index) => { image.dataset.morphKey = `work${index + 1}`; });
    return images;
  });
  gsap.killTweensOf(tiles);
  const slots = [...page.querySelectorAll(".ex-slot")];
  glyphMorphTimelines.get(card)?.kill();
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    page.classList.remove('is-morph');
    gsap.set(tiles, { opacity: 0 });
    return;
  }
  const choreographed = card.classList.contains('is-fan-expanded');
  if (choreographed) card.classList.add('is-glyph-moving');
  const tl = gsap.timeline({
    onComplete: () => {
      slots.forEach((slot) => {
        // The last animated frame already matches the resting layout exactly.
        gsap.set(slot, { x: 0, y: 0, scale: 1, rotation: 0 });
        gsap.set(slot, { clearProps: "transform,clipPath" });
        ["--ex-extra", "--ex-a", "--ex-r", "--ex-bg"].forEach((p) => slot.style.removeProperty(p));
      });
      card.classList.remove('is-glyph-moving');
    },
  });
  glyphMorphTimelines.set(card, tl);
  if (choreographed) {
    tl.fromTo(page,
      { '--preview-paper': 0 },
      { '--preview-paper': 1, duration: .36, ease: 'power2.inOut' },
      .48,
    );
  }
  // Shared-element transition: each real element of the page starts exactly where
  // its glyph tile is (uniformly scaled down, so nothing stretches) and travels to
  // its place with transforms only — no layout work per frame. The tile's shape is
  // matched at the start by a backing card (::before, grows away) and a clip-path
  // (shrinks away), both paint-only.
  tiles.forEach((tile) => {
    const key = tile.dataset.morphKey || [...tile.classList].find((c) => c.startsWith("tg--"))?.slice(4);
    const slot = page.querySelector(`[data-slot="${key}"]`);
    if (!slot) {
      // A tile with no counterpart on the page simply dissolves as the others fly.
      tl.to(tile, { opacity: 0, duration: 0.3, ease: "power2.out" }, 0.05);
      return;
    }
    const to = slot.getBoundingClientRect();
    const from = tile.getBoundingClientRect();
    const W = slot.offsetWidth || to.width;
    const H = slot.offsetHeight || to.height;
    const pageScale = to.width / W;
    const relative = choreographed ? Flip.convertCoordinates(tile, slot) : null;
    const k0 = relative ? Math.hypot(relative.a, relative.b) * tile.offsetWidth / W : from.width / to.width;
    const startRotation = relative ? Math.atan2(relative.b, relative.a) * 180 / Math.PI : 0;
    const tileBg = getComputedStyle(tile).backgroundColor;
    const tileH = (from.height * W) / from.width;
    const clip = Math.max(0, H - tileH);
    const extra = Math.max(0, tileH - H);
    const bottom = clip > 0 ? clip : -(extra + 24);
    const image = ['image', 'photo', 'portrait', 'hero', 'w1', 'w2', 'w3', 'w4', 'w5', 'works', 'work1', 'work2', 'work3'].includes(key);
    const action = ['btns', 'cta', 'pill'].includes(key);
    const variation = [...key].reduce((sum, letter) => sum + letter.charCodeAt(0), 0);
    const at = choreographed
      ? (/^work[1-3]$/.test(key) ? .045 + (Number(key.slice(-1)) - 1) * .055
        : image ? .015 + (variation % 3) * .018 : action ? .23 : .105 + (variation % 4) * .023)
      : (FLY_ORDER[key] ?? tiles.indexOf(tile)) * .05;
    const startX = relative ? relative.e : (from.left - to.left) / pageScale;
    const startY = relative ? relative.f : (from.top - to.top) / pageScale;
    tl.set(
      slot,
      {
        opacity: 1,
        transformOrigin: "0 0",
        x: startX,
        y: startY,
        scale: k0,
        rotation: startRotation,
        clipPath: `inset(-24px -24px ${bottom}px -24px)`,
        "--ex-extra": `${extra}px`,
        "--ex-a": tileBg === "rgba(0, 0, 0, 0)" ? 0 : 1,
        "--ex-bg": tileBg,
        "--ex-r": `${7 / k0}px`,
      },
      at,
    );
    tl.set(tile, { opacity: 0 }, at);
    const finish = {
      x: 0, y: 0, scale: 1, rotation: 0,
      clipPath: "inset(-24px -24px -24px -24px)",
      "--ex-extra": "0px", "--ex-a": 0, "--ex-r": "0px",
    };
    if (choreographed) {
      const duration = image ? .86 + (variation % 2) * .035 : action ? .49 : .58 + (variation % 3) * .025;
      const direction = variation % 2 ? 1 : -1;
      const motion = { progress: 0 };
      const controlX = startX * .42 + direction * (image ? 9 : 5) / pageScale;
      const controlY = startY * .42 - (image ? 12 : 6) / pageScale;
      const easing = image ? 'power3.out' : action ? 'power2.out' : 'power3.out';
      // Keep each tile's own timing, but travel on one uninterrupted curve.
      tl.to(motion, {
        progress: 1,
        duration,
        ease: easing,
        onUpdate: () => {
          const p = motion.progress;
          const remaining = 1 - p;
          gsap.set(slot, {
            x: remaining * remaining * startX + 2 * remaining * p * controlX,
            y: remaining * remaining * startY + 2 * remaining * p * controlY,
            scale: k0 + (1 - k0) * p,
            rotation: startRotation * remaining + direction * (image ? .5 : .3) * Math.sin(Math.PI * p),
            force3D: true,
          });
        },
      }, at);
      tl.to(slot, {
        clipPath: finish.clipPath,
        '--ex-extra': '0px', '--ex-a': 0, '--ex-r': '0px',
        duration,
        ease: easing,
      }, at);
    } else {
      tl.to(slot, { ...finish, duration: .55, ease: 'power3.inOut', force3D: true }, at);
    }
  });
  tl.fromTo(
    page.querySelectorAll(".ex-chrome"),
    { opacity: 0, y: 6 },
    { opacity: 1, y: 0, duration: 0.3, ease: "power2.out", stagger: choreographed ? .047 : .035 },
    choreographed ? .36 : .4,
  );
}

function resetGlyph(card) {
  card.classList.remove('is-glyph-moving');
  glyphMorphTimelines.get(card)?.kill();
  glyphMorphTimelines.delete(card);
  const tiles = card.querySelectorAll(".task-glyph .tg, .task-glyph .tg img");
  if (!tiles.length) return;
  gsap.killTweensOf(tiles);
  gsap.set(tiles, { clearProps: "transform,opacity,boxShadow,width,height,fontSize,lineHeight" });
}

function collapseCard(card) {
  card.classList.remove("is-expanded");
  card.setAttribute("aria-expanded", "false");
  resetGlyph(card);
  const media = card.querySelector(".task-card__media");
  if (!media) return;
  media.innerHTML = "";
  media.style.removeProperty("--preview-scale");
  media.style.removeProperty("--preview-h");
  media.style.removeProperty("--preview-w");
}

/* Flip.getState can jump the page (the html element smooth-scrolls), so the scroll
 * position is read first, scroll animation is switched off while a card animates, and
 * the position is put back before frameCard takes over. */
const rootEl = document.documentElement;
function stateWithSteadyScroll() {
  const y = window.scrollY;
  rootEl.style.scrollBehavior = "auto";
  const state = Flip.getState(grid.querySelectorAll(".task-card"));
  if (window.scrollY !== y) window.scrollTo({ top: y, behavior: "instant" });
  return state;
}

/* Phone carousel: bring a card into frame while it animates. Called after the DOM is
 * in its final state but before Flip starts, so the card's rect is where it will end
 * up; the page and the carousel then scroll to it on the same clock as the Flip. */
function driveFrame(frame, duration, hold = 0.35) {
  // Plain requestAnimationFrame: it is queued after GSAP's own frame callback, so this
  // scroll position has the last word each frame over whatever Flip rendered.
  const t0 = performance.now();
  const tick = () => {
    const elapsed = (performance.now() - t0) / 1000;
    frame(Math.min(1, elapsed / duration));
    if (elapsed < duration + hold) requestAnimationFrame(tick);
  };
  frame(0);
  requestAnimationFrame(tick);
}

function frameCard(card, ease) {
  if (!carouselQuery.matches) {
    rootEl.style.scrollBehavior = "";
    return () => {};
  }
  const gridRect = grid.getBoundingClientRect();
  const rect = card.getBoundingClientRect();
  const margin = 16;
  const maxLeft = grid.scrollWidth - grid.clientWidth;
  const fromLeft = grid.scrollLeft;
  const toLeft = Math.min(maxLeft, Math.max(0, fromLeft + rect.left - gridRect.left - 18));
  const room = window.innerHeight - margin * 2;
  let shift = 0;
  if (rect.height >= room) shift = rect.top - margin;
  else if (rect.top < margin || rect.bottom > window.innerHeight - margin) {
    shift = rect.top - (window.innerHeight - rect.height) / 2;
  }
  const fromY = window.scrollY;
  const toY = Math.max(0, fromY + shift);
  grid.style.scrollSnapType = "none";
  const curve = gsap.parseEase(ease);
  // The caller drives this from the Flip's own update, so the scroll lands in the same
  // frame as the card's movement (Flip resets the page scroll when it renders).
  return (progress) => {
    const t = curve(Math.min(1, Math.max(0, progress)));
    grid.scrollLeft = fromLeft + (toLeft - fromLeft) * t;
    window.scrollTo({ top: fromY + (toY - fromY) * t, behavior: "instant" });
    if (progress >= 1) {
      grid.style.scrollSnapType = "";
      rootEl.style.scrollBehavior = "";
    }
  };
}

function expandCard(task, card) {
  const state = stateWithSteadyScroll();
  if (expandedTaskId && expandedTaskId !== task.id) {
    const previous = grid.querySelector(
      `.task-card[data-preview-id="${expandedTaskId}"]`,
    );
    if (previous) collapseCard(previous);
  }
  card.classList.add("is-expanded");
  card.setAttribute("aria-expanded", "true");
  const media = card.querySelector(".task-card__media");
  media.innerHTML = previewMarkup(task);
  prepareMorph(task, media);
  scalePreviewToPane(media);
  const hasGlyph = Boolean(
    card.querySelector(".task-glyph") && media.querySelector("[data-morph]"),
  );
  if (hasGlyph) media.querySelector("[data-morph]").classList.add("is-morph");
  expandedTaskId = task.id;
  // Flip's absolute:true pulls every card out of the flow for the duration
  // of the animation, so the grid — which gets its height from those
  // cards — would collapse and yank everything below it up the page.
  // Pin the grid to its current height until the flip settles.
  grid.style.height = `${grid.getBoundingClientRect().height}px`;
  const frame = frameCard(card, "power2.inOut");
  Flip.from(state, {
    absolute: !carouselQuery.matches,
    duration: hasGlyph ? 0.45 : 0.6,
    ease: "power2.inOut",
    scale: false,
    onComplete: () => {
      grid.style.height = "";
      if (hasGlyph) morphGlyph(card);
    },
  });
  driveFrame(frame, hasGlyph ? 0.45 : 0.6);
  gsap.fromTo(
    media,
    { opacity: 0 },
    { delay: 0.1, duration: 0.3, opacity: 1 },
  );
}

function collapseExpandedCard() {
  if (!expandedTaskId) return;
  const state = stateWithSteadyScroll();
  const card = grid.querySelector(
    `.task-card[data-preview-id="${expandedTaskId}"]`,
  );
  if (card) collapseCard(card);
  expandedTaskId = null;
  grid.style.height = `${grid.getBoundingClientRect().height}px`;
  const frame = card ? frameCard(card, "power2.inOut") : () => {};
  Flip.from(state, {
    absolute: !carouselQuery.matches,
    duration: 0.5,
    ease: "power2.inOut",
    scale: false,
    onComplete: () => {
      grid.style.height = "";
    },
  });
  driveFrame(frame, 0.5);
}

function toggleCardPreview(task, card) {
  if (expandedTaskId === task.id) {
    collapseExpandedCard();
  } else {
    expandCard(task, card);
  }
}

document.querySelector(".task-filters").addEventListener("click", (event) => {
  const filter = event.target.closest(".filter");
  if (!filter) return;
  activeFilter = filter.dataset.filter;
  document
    .querySelectorAll(".filter")
    .forEach((item) => item.classList.toggle("is-active", item === filter));
  renderTasks();
});
document.querySelector(".category-strip").addEventListener("click", (event) => {
  const link = event.target.closest(".category-link");
  if (!link) return;
  activeFilter = link.dataset.category;
  document
    .querySelectorAll(".filter")
    .forEach((item) =>
      item.classList.toggle("is-active", item.dataset.filter === activeFilter),
    );
  renderTasks();
});
taskFeature.addEventListener("click", (event) => {
  const button = event.target.closest(".task-add");
  if (!button) return;
  const { taskId } = button.dataset;
  selected.has(taskId) ? selected.delete(taskId) : selected.add(taskId);
  renderTasks();
  updateSummary();
});
grid.addEventListener("click", (event) => {
  const button = event.target.closest(".task-add");
  if (!button) {
    const card = event.target.closest(".task-card:not([data-wide])");
    if (card)
      toggleCardPreview(
        tasks.find((task) => task.id === card.dataset.previewId),
        card,
      );
    return;
  }
  const { taskId } = button.dataset;
  selected.has(taskId) ? selected.delete(taskId) : selected.add(taskId);
  renderTasks();
  updateSummary();
});
grid.addEventListener("keydown", (event) => {
  if (event.key !== "Enter" && event.key !== " ") return;
  const card = event.target.closest(".task-card:not([data-wide])");
  if (!card) return;
  event.preventDefault();
  toggleCardPreview(
    tasks.find((task) => task.id === card.dataset.previewId),
    card,
  );
});
document.addEventListener("click", (event) => {
  if (!expandedTaskId || event.target.closest(".task-card")) return;
  collapseExpandedCard();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && expandedTaskId) collapseExpandedCard();
});
carouselQuery.addEventListener("change", () => {
  collapseExpandedCard();
  renderTasks();
});
document
  .querySelector(".modal-close")
  .addEventListener("click", () => modal.close());
document.querySelector("#modal-add").addEventListener("click", () => {
  selected.has(previewedTask.id)
    ? selected.delete(previewedTask.id)
    : selected.add(previewedTask.id);
  renderTasks();
  updateSummary();
  modal.close();
});
modal.addEventListener("click", (event) => {
  if (event.target === modal) modal.close();
});

if (tasks.some((task) => task.id === addedFromPage)) selected.add(addedFromPage);

renderTasks();
updateSummary();
createIcons({
  icons: { BrainCircuit, Send, BadgeCheck, BadgeEuro, Clock, Database, Files, MapPin, Monitor, Plug, Search, Wrench },
});

// Drag the estimate ticket down to collapse it to a peeking strip, or up to reopen it.
const dragZone = summary.querySelector(".request-summary__drag-zone");
if (dragZone) {
  const PEEK = 56;
  let dragging = false;
  let startY = 0;
  let startOffset = 0;
  let cardHeight = 0;
  let moved = 0;

  const setCollapsed = (collapsed) =>
    summary.classList.toggle("is-collapsed", collapsed);

  dragZone.addEventListener("pointerdown", (event) => {
    dragging = true;
    moved = 0;
    startY = event.clientY;
    cardHeight = summary.getBoundingClientRect().height;
    startOffset = summary.classList.contains("is-collapsed")
      ? cardHeight - PEEK
      : 0;
    summary.classList.add("is-dragging");
    dragZone.setPointerCapture(event.pointerId);
  });

  dragZone.addEventListener("pointermove", (event) => {
    if (!dragging) return;
    const delta = event.clientY - startY;
    moved = Math.abs(delta);
    const next = Math.min(Math.max(startOffset + delta, 0), cardHeight - PEEK);
    summary.style.transform = `translate(-50%, ${next}px)`;
  });

  const endDrag = (event) => {
    if (!dragging) return;
    dragging = false;
    summary.classList.remove("is-dragging");
    summary.style.transform = "";
    if (moved < 6) {
      setCollapsed(!summary.classList.contains("is-collapsed"));
    } else {
      const delta = event.clientY - startY;
      const finalOffset = Math.min(
        Math.max(startOffset + delta, 0),
        cardHeight - PEEK,
      );
      setCollapsed(finalOffset > (cardHeight - PEEK) / 2);
    }
  };
  dragZone.addEventListener("pointerup", endDrag);
  dragZone.addEventListener("pointercancel", endDrag);
}

/* Cycles the hero title's closing word through the audiences the studio
 * serves; the "for the" ahead of it and the full stop after it stay put.
 *
 * The word lives in a horizontally clipped box (.hero-rotator__mask) whose
 * width springs to the next word's measured width, so a longer word is
 * unveiled left to right and a shorter one has its box close in on it. The
 * word crossfades under that clip rather than being cut, and the exchange
 * happens at the bottom of the fade, while the box is already moving.
 *
 * The spring and the fade are both CSS transitions, so the browser runs them
 * off the main thread and stops them outright in a background tab.
 *
 * The rotator is aria-hidden and the first word is duplicated in a
 * visually-hidden span, so assistive tech reads one stable heading. */
const heroRotator = document.querySelector("#hero-rotator");
if (heroRotator) {
  const HERO_WORDS = {
    en: ["the art world"],
    fr: ["du monde de l\u2019art"],
  };
  const words = HERO_WORDS[LANG];
  if (words.length === 1) heroRotator.classList.add('hero-rotator--static');
  const mask = heroRotator.querySelector(".hero-rotator__mask");
  const measure = heroRotator.querySelector(".hero-rotator__measure");
  const word = heroRotator.querySelector(".hero-rotator__word");
  const FADE_OUT_MS = 160;
  const SPRING_MS = 620;

  /* Width of a word at the heading's current (fluid) font size. */
  const widthOf = (text) => {
    measure.textContent = text;
    return measure.getBoundingClientRect().width;
  };

  if (
    mask &&
    measure &&
    word &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    const heading = heroRotator.closest("h1");
    const content = heading?.closest(".hero__content");
    const lines = heading?.querySelectorAll(".hero-line");
    const firstLine = lines?.[0]?.textContent.replace(/\s+/g, " ").trim();
    const prefix = lines?.[1]?.querySelector(".hero-line__l")?.textContent.trim();

    /* Fit the longest complete line before locking the two authored lines.
     * Measuring every word avoids a wrap midway through the width spring. */
    const fitHeading = () => {
      if (!heading || !content || !firstLine || !prefix) return;
      heading.style.fontSize = "";
      const baseSize = parseFloat(getComputedStyle(heading).fontSize);
      const widestLine = Math.max(
        widthOf(firstLine),
        ...words.map((entry) => widthOf(`${prefix} ${entry}.`)),
      );
      const available = content.clientWidth - 8;
      if (available > 0 && widestLine > available) {
        heading.style.fontSize = `${(baseSize * available) / widestLine}px`;
      }
      heading.classList.add("hero-title--fixed-lines");
    };

    fitHeading();
    let index = 0;
    let swapTimer;
    let fadeTimer;
    /* The box's target width, tracked here rather than read back from the
     * DOM: a mid-transition measurement would report where the animation has
     * got to, not where it is headed, and the direction of the next move is
     * decided from it. */
    let pinned = 0;
    /* Snap, never animate: this runs on load and on resize, where a visible
     * width change would read as the heading collapsing. Any cycle in flight
     * is abandoned first, so a late webfont or a resize cannot land halfway
     * through an exchange. */
    const pin = () => {
      clearTimeout(fadeTimer);
      clearTimeout(swapTimer);
      fitHeading();
      word.textContent = words[index];
      word.classList.remove("is-swapping");
      pinned = widthOf(words[index]);
      mask.style.transition = "none";
      mask.style.width = words.length === 1 ? 'max-content' : `${pinned}px`;
      void mask.offsetWidth;
      mask.style.transition = "";
    };
    const start = () => {
      pin();
      /* fonts.ready can resolve a beat before the face is actually applied to
       * the heading — the box would then hold the fallback's wider metrics.
       * One cheap re-measure, well before the first exchange, settles it. */
      setTimeout(pin, 300);
      if (words.length > 1) startCycle();
    };
    /* Wait for the webfont before starting the cycle: fallback metrics can
     * give the box a different width. Until the box holds a real length,
     * its width is "auto", which a CSS transition cannot animate from. */
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(start);
    } else {
      start();
    }

    function startCycle() {
      setInterval(() => {
        const next = (index + 1) % words.length;
        const target = widthOf(words[next]);
        const current = pinned;
        index = next;
        pinned = target;
        clearTimeout(fadeTimer);
        clearTimeout(swapTimer);

        /* A CSS transition needs a length at both ends: while the box is
         * still at its automatic width the move is skipped outright and the
         * exchange jumps. Stamping the current width with the transition off
         * first guarantees every move actually animates. */
        const from = (px) => {
          mask.style.transition = "none";
          mask.style.width = `${px}px`;
          void mask.offsetWidth;
          mask.style.transition = "";
        };

        const exchange = () => {
          word.textContent = words[next];
          if (target >= current) from(current);
          mask.style.width = `${target}px`;
          word.classList.remove("is-swapping");
        };

        if (target >= current) {
          // Longer: exchange under the fade, then let the widening box unveil
          // the new word from the left.
          word.classList.add("is-swapping");
          swapTimer = setTimeout(exchange, FADE_OUT_MS);
        } else {
          // Shorter: narrow first, cropping the outgoing word, and exchange
          // only once the box has arrived. Swapping up front would leave the
          // short word floating in a box that is still wide, opening a gap
          // between it and the full stop that follows.
          from(current);
          mask.style.width = `${target}px`;
          fadeTimer = setTimeout(
            () => word.classList.add("is-swapping"),
            SPRING_MS - FADE_OUT_MS,
          );
          swapTimer = setTimeout(exchange, SPRING_MS);
        }
      }, 3400);

      /* The heading's font size is fluid, so a resize changes every width. */
      let resizeTimer;
      window.addEventListener("resize", () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(pin, 150);
      });
    }
  }
}

/* WhatsApp tool visual: scale the fixed-width chat stage to its card. */
document.querySelectorAll(".wa-mock").forEach((mock) => {
  const set = () => mock.style.setProperty("--wa-s", String(mock.clientWidth / 480));
  set();
  new ResizeObserver(set).observe(mock);
});

/* Gmail tool visual: scale the stage to its card and, on hover, replay the mail on its own:
 * the message is typed, the artwork lands in the reply, then the window scrolls. */
document.querySelectorAll(".product-visual--gmail").forEach((visual) => {
  const mock = visual.querySelector(".gm-mock");
  if (!mock) return;
  const bodyEl = mock.querySelector(".gm-body__text");
  const body = visual.dataset.gmBody || "";
  const flags = ["is-inserted", "is-bump", "is-scrolled"];
  const scale = () => mock.style.setProperty("--gm-s", String(mock.clientWidth / 480));
  scale();
  new ResizeObserver(scale).observe(mock);

  let timers = [];
  const at = (ms, fn) => timers.push(setTimeout(fn, ms));
  const stop = () => {
    timers.forEach(clearTimeout);
    timers = [];
  };

  const showFinal = () => {
    bodyEl.textContent = body;
    mock.classList.add("is-inserted", "is-scrolled");
  };

  const play = () => {
    stop();
    mock.classList.remove(...flags);
    bodyEl.textContent = "";

    const typeStep = 36;
    const typeEnd = 150 + body.length * typeStep;
    for (let i = 1; i <= body.length; i += 1) {
      at(150 + i * typeStep, () => (bodyEl.textContent = body.slice(0, i)));
    }
    at(typeEnd + 250, () => mock.classList.add("is-bump"));
    at(typeEnd + 840, () => mock.classList.remove("is-bump"));
    at(typeEnd + 900, () => mock.classList.add("is-inserted"));
    at(typeEnd + 3500, () => mock.classList.add("is-scrolled"));
    at(typeEnd + 7000, play);
  };

  /* Rests on the finished frame; plays only while the card is hovered or focused. */
  showFinal();
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const card = visual.closest(".product-card") || visual;
  const rest = () => {
    stop();
    mock.classList.remove(...flags);
    showFinal();
  };
  card.addEventListener("mouseenter", play);
  card.addEventListener("mouseleave", rest);
  card.addEventListener("focusin", play);
  card.addEventListener("focusout", rest);
});

/* Gmail tool visual: the notification stack (as on Vitreen) scales with its card and, while
 * the card is on screen, sends the front notification to the back every 2.2s. */
document.querySelectorAll(".gm-notifs").forEach((stack) => {
  const visual = stack.closest(".product-visual") || stack.parentElement;
  const cards = [...stack.querySelectorAll(".gm-n")];
  const scale = () => stack.style.setProperty("--gn-s", String(visual.clientWidth / 430));
  scale();
  new ResizeObserver(scale).observe(visual);
  if (cards.length < 2 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let active = 0;
  let timer = 0;
  const step = () => {
    active = (active + 1) % cards.length;
    cards.forEach((card, i) => {
      card.dataset.pos = String((i - active + cards.length) % cards.length);
    });
  };
  new IntersectionObserver(([entry]) => {
    clearInterval(timer);
    if (entry.isIntersecting) timer = setInterval(step, 2200);
  }).observe(visual);
});

/* Studio intro: split into words, each at its final colour (the scroll-linked reveal is off;
 * the text shows in full). */
(() => {
  const section = document.querySelector(".studio-statement, .studio-intro");
  if (!section) return;
  const words = [];
  const split = (container) => {
    // Text nodes are split into words; an element marked .intro-name (name + photo)
    // is kept whole and counts as a single word. A .intro-tail wrapper is split in turn.
    const nodes = [...container.childNodes];
    container.textContent = "";
    nodes.forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const parts = node.textContent.split(/(\s+)/);
        parts.forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            container.append(" ");
            return;
          }
          const span = document.createElement("span");
          span.className = "rv-w";
          span.textContent = part;
          container.append(span);
          words.push(span);
        });
      } else if (node.classList?.contains("intro-tail")) {
        container.append(node);
        split(node);
      } else {
        node.classList.add("rv-w");
        container.append(node);
        words.push(node);
      }
    });
  };
  section.querySelectorAll("[data-reveal]").forEach(split);
})();

/* Tools carousel: prev / next buttons and a pagination pill (one dot per reachable
 * scroll position), centred under the cards. */
(() => {
  const track = document.querySelector(".product-cards");
  const nav = document.querySelector(".product-cards__nav");
  if (!track || !nav) return;
  const [prev, next] = nav.querySelectorAll(".product-cards__btn");
  const dotsEl = nav.querySelector(".product-cards__dots");
  const pageLabel = nav.dataset.pageLabel || "Page";
  const step = () => {
    const [card, nextCard] = track.querySelectorAll(".product-card");
    if (card && nextCard) return nextCard.offsetLeft - card.offsetLeft;
    return card ? card.offsetWidth : track.clientWidth;
  };
  const maxScroll = () => Math.max(0, track.scrollWidth - track.clientWidth);
  const positions = () => {
    const n = Math.max(1, Math.ceil(maxScroll() / step() - 0.05) + 1);
    return Array.from({ length: n }, (_, i) => Math.min(i * step(), maxScroll()));
  };
  const buildDots = () => {
    const pos = positions();
    if (dotsEl.children.length === pos.length) return;
    dotsEl.innerHTML = "";
    pos.forEach((_, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "product-cards__dot";
      dot.dataset.page = String(i);
      dot.setAttribute("aria-label", `${pageLabel} ${i + 1}`);
      dotsEl.append(dot);
    });
  };
  const sync = () => {
    buildDots();
    const pos = positions();
    let active = 0;
    pos.forEach((p, i) => {
      if (Math.abs(track.scrollLeft - p) < Math.abs(track.scrollLeft - pos[active])) active = i;
    });
    [...dotsEl.children].forEach((d, i) => d.classList.toggle("is-active", i === active));
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft >= maxScroll() - 2;
  };
  nav.addEventListener("click", (event) => {
    const btn = event.target.closest(".product-cards__btn");
    const dot = event.target.closest(".product-cards__dot");
    if (btn) {
      track.scrollBy({ left: Number(btn.dataset.dir) * step(), behavior: "smooth" });
    } else if (dot) {
      track.scrollTo({ left: positions()[Number(dot.dataset.page)], behavior: "smooth" });
    }
  });
  track.addEventListener("scroll", sync, { passive: true });
  addEventListener("resize", sync);
  sync();
})();

/* Artwork record visual: scale its fixed-width stage to the card. */
document.querySelectorAll(".aw-mock").forEach((mock) => {
  const set = () => mock.style.setProperty("--aw-s", String(mock.clientWidth / 520));
  set();
  new ResizeObserver(set).observe(mock);
});

/* Morning brief visual: scale its stage; rests on the answer, and on hover types the
 * question into the composer, then sends it and shows the answer. */
document.querySelectorAll(".product-visual--crm").forEach((visual) => {
  const mock = visual.querySelector(".mb-mock");
  if (!mock) return;
  const scale = () => mock.style.setProperty("--mb-s", String(mock.clientWidth / 480));
  scale();
  new ResizeObserver(scale).observe(mock);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const textEl = mock.querySelector(".mb-text");
  const question = visual.dataset.mbQ || "";
  let timers = [];
  const at = (ms, fn) => timers.push(setTimeout(fn, ms));
  const stop = () => {
    timers.forEach(clearTimeout);
    timers = [];
  };
  const rest = () => {
    stop();
    mock.classList.remove("is-typing", "is-composing");
    textEl.textContent = "";
  };
  const play = () => {
    stop();
    textEl.textContent = "";
    mock.classList.remove("is-typing");
    mock.classList.add("is-composing");
    const step = 42;
    const start = 650;
    mock.classList.add("is-typing");
    for (let i = 1; i <= question.length; i += 1) {
      at(start + i * step, () => (textEl.textContent = question.slice(0, i)));
    }
    const done = start + question.length * step;
    // Sent: the composer empties and the answer comes in.
    at(done + 600, () => {
      mock.classList.remove("is-composing");
      mock.classList.remove("is-typing");
      textEl.textContent = "";
    });
    at(done + 6200, play);
  };
  const card = visual.closest(".product-card") || visual;
  card.addEventListener("mouseenter", play);
  card.addEventListener("mouseleave", rest);
  card.addEventListener("focusin", play);
  card.addEventListener("focusout", rest);
});

/* Hero sub-copy: the category pill is a dropdown that lists the task section's
 * other filters. Picking one re-uses the task filter buttons (same handler). */
const heroPick = document.querySelector("#hero-pick");
if (heroPick) {
  const button = heroPick.querySelector(".hero-pick__btn");
  const label = heroPick.querySelector(".hero-pick__label");
  const menu = heroPick.querySelector(".hero-pick__menu");
  const filters = [...document.querySelectorAll(".task-filters .filter")];
  const labelOf = (filter) => filter.textContent.trim();
  let current = filters.find((f) => f.dataset.filter === "website") || filters[0];

  const setOpen = (open) => {
    if (open) {
      menu.hidden = false;
      void menu.offsetWidth;
    }
    heroPick.classList.toggle("is-open", open);
    button.setAttribute("aria-expanded", String(open));
    if (!open) {
      clearTimeout(setOpen.timer);
      setOpen.timer = setTimeout(() => {
        if (!heroPick.classList.contains("is-open")) menu.hidden = true;
      }, 220);
    }
  };
  const renderMenu = () => {
    label.textContent = labelOf(current);
    menu.innerHTML = "";
    filters
      .filter((f) => f !== current && f.dataset.filter !== "all")
      .forEach((f) => {
        const item = document.createElement("span");
        item.style.display = "block";
        item.setAttribute("role", "option");
        const choice = document.createElement("button");
        choice.type = "button";
        choice.textContent = labelOf(f);
        choice.addEventListener("click", () => {
          current = f;
          f.click();
          renderMenu();
          setOpen(false);
          button.focus();
        });
        item.append(choice);
        menu.append(item);
      });
  };
  renderMenu();
  menu.hidden = true;
  button.addEventListener("click", () => setOpen(!heroPick.classList.contains("is-open")));
  document.addEventListener("click", (event) => {
    if (!heroPick.contains(event.target)) setOpen(false);
  });
  heroPick.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setOpen(false);
      button.focus();
    }
  });
}

/* Hero sub-copy: the closing audience sits in a small label that rolls through
 * the audiences the studio serves. The box springs to each word's width. */
const heroTag = document.querySelector("#hero-tag");
if (heroTag && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const TAG_WORDS = {
    en: ["your gallery", "art dealers", "art advisors", "art foundations"],
    fr: ["votre galerie", "marchands d’art", "fondations d’art", "art advisors"],
  };
  const tagWords = TAG_WORDS[LANG];
  const tagPrefix = document.querySelector('#hero-tag-prefix');
  const tagMask = heroTag.querySelector(".hero-tag__mask");
  const tagWord = heroTag.querySelector(".hero-tag__word");
  const tagMeasure = heroTag.querySelector(".hero-tag__measure");
  const tagWidth = (text) => {
    tagMeasure.textContent = text;
    return tagMeasure.getBoundingClientRect().width;
  };
  let tagIndex = 0;
  const pinTag = () => {
    tagMask.style.transition = "none";
    tagMask.style.width = `${tagWidth(tagWords[tagIndex])}px`;
    void tagMask.offsetWidth;
    tagMask.style.transition = "";
  };
  const rollTag = () => {
    tagIndex = (tagIndex + 1) % tagWords.length;
    const next = tagWords[tagIndex];
    tagMask.style.width = `${tagWidth(next)}px`;
    /* Web Animations rather than class toggles: the new word always ends fully visible. */
    const leave = tagWord.animate(
      [
        { opacity: 1, transform: "none" },
        { opacity: 0, transform: "translateY(-70%)" },
      ],
      { duration: 220, easing: "ease", fill: "forwards" },
    );
    leave.onfinish = () => {
      tagWord.textContent = next;
      if (tagPrefix) tagPrefix.textContent = tagIndex === 0 ? 'à' : 'aux';
      leave.cancel();
      tagWord.animate(
        [
          { opacity: 0, transform: "translateY(70%)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 260, easing: "ease" },
      );
    };
  };
  (document.fonts?.ready || Promise.resolve()).then(() => {
    pinTag();
    setInterval(rollTag, 2600);
    window.addEventListener("resize", pinTag);
  });
}

/* Hero title: the two lines are anchored on the invoice gap, so the longer right
 * halves would push the composition off-centre. Shift the whole stage so the widest
 * left and right extents sit symmetrically around the page centre. */
const heroStage = document.querySelector(".hero-stage");
if (heroStage) {
  /* Union of the visible text rects only: the hidden measuring and screen-reader
   * spans inside the rotator would otherwise inflate the width. */
  const textWidth = (el) => {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    let left = Infinity;
    let right = -Infinity;
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (!node.textContent.trim()) continue;
      if (node.parentElement.closest(".visually-hidden, .hero-rotator__measure")) continue;
      const range = document.createRange();
      range.selectNodeContents(node);
      const rect = range.getBoundingClientRect();
      left = Math.min(left, rect.left);
      right = Math.max(right, rect.right);
    }
    return right > left ? right - left : 0;
  };
  const centreHero = () => {
    const lefts = [...heroStage.querySelectorAll(".hero-line__l")].map(textWidth);
    const rights = [...heroStage.querySelectorAll(".hero-line__r")].map(textWidth);
    const shift = (Math.max(...lefts) - Math.max(...rights)) / 2;
    heroStage.style.setProperty("--shift", `${shift.toFixed(1)}px`);
  };
  centreHero();
  (document.fonts?.ready || Promise.resolve()).then(centreHero);
  window.addEventListener("resize", centreHero);
}

/* Hero invoice, folded in two like a sheet of paper. The real invoice goes into a sheet that
 * shows only its top half; a blank flap hinged on the crease is the folded bottom half. Opening
 * swings the flap down, then it fades out over the sheet (.is-flat) so the text never moves.
 * Hover (or keyboard focus, or a tap) opens it; a click on it or anywhere else closes it. */
const heroInvoice = document.querySelector(".hero-stage .service-estimate");
if (heroInvoice) {
  const stage = heroInvoice.closest(".hero-stage");
  const sheet = document.createElement("div");
  sheet.className = "fold-sheet";
  sheet.append(...heroInvoice.childNodes);
  const flap = document.createElement("div");
  flap.className = "fold-flap";
  flap.innerHTML = '<div class="fold-flap__front"></div><div class="fold-flap__back"></div>';
  heroInvoice.append(sheet, flap);
  heroInvoice.dataset.fold = "";

  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const isOpen = () => stage.classList.contains("is-unfolded");
  const open = () => {
    if (isOpen()) return;
    stage.classList.add("is-unfolded");
    if (reduce.matches) stage.classList.add("is-flat");
  };
  const close = () => stage.classList.remove("is-flat", "is-unfolded");
  flap.addEventListener("transitionend", (event) => {
    if (event.target === flap && event.propertyName === "transform" && isOpen()) {
      stage.classList.add("is-flat");
    }
  });

  heroInvoice.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse") open();
  });
  heroInvoice.addEventListener("focus", () => {
    if (heroInvoice.matches(":focus-visible")) open();
  });
  heroInvoice.addEventListener("keydown", (event) => {
    if (event.key === "Escape") close();
  });
  heroInvoice.addEventListener("click", (event) => {
    event.stopPropagation();
    /* A mouse opened it on hover, so its click closes it (and drops the focus it gave). */
    if (event.pointerType === "mouse" || matchMedia("(hover: hover)").matches) {
      heroInvoice.blur();
      close();
      return;
    }
    /* Touch: tap to open, tap again (or anywhere else) to close. */
    if (isOpen()) close();
    else open();
  });
  document.addEventListener("click", close);
}

/* Studio card: shows the opening line and the first paragraph; the button (or a click on the card)
 * grows the card in place to reveal the second paragraph, and folds it back. */
(() => {
  const card = document.querySelector(".studio-statement:not(.studio-services) .studio-card");
  if (!card) return;
  const button = card.querySelector(".studio-card__more");
  const label = button.querySelector(".studio-card__label");
  const notes = card.querySelector(".studio-statement__notes");
  const extra = notes.querySelectorAll("p")[1];
  if (!extra) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const texts = LANG === "fr" ? ["Lire la suite", "Réduire"] : ["Read more", "Show less"];
  let animation = null;

  const toggle = () => {
    const opening = !card.classList.contains("is-expanded");
    animation?.cancel();
    if (!reduce && matchMedia("(max-width: 640px)").matches) {
      /* Mobile: the first paragraph also gains its tail, so animate the whole card's height. */
      const before = card.getBoundingClientRect().height;
      card.classList.toggle("is-expanded", opening);
      button.setAttribute("aria-expanded", String(opening));
      label.textContent = texts[opening ? 1 : 0];
      const after = card.getBoundingClientRect().height;
      card.style.overflow = "hidden";
      animation = card.animate([{ height: `${before}px` }, { height: `${after}px` }], {
        duration: 520,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      });
      animation.onfinish = () => {
        card.style.overflow = "";
        animation = null;
      };
      return;
    }
    card.classList.toggle("is-expanded", opening);
    button.setAttribute("aria-expanded", String(opening));
    label.textContent = texts[opening ? 1 : 0];
    if (reduce) return;
    const gap = parseFloat(getComputedStyle(notes).rowGap) || 0;
    const height = extra.getBoundingClientRect().height;
    const closed = { height: "0px", opacity: 0, marginTop: `${-gap}px` };
    const full = { height: `${height}px`, opacity: 1, marginTop: "0px" };
    extra.style.overflow = "hidden";
    animation = extra.animate(opening ? [closed, full] : [full, closed], {
      duration: 520,
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
    });
    animation.onfinish = () => {
      extra.style.overflow = "";
      animation = null;
    };
  };

  card.addEventListener("click", (event) => {
    if (window.getSelection()?.toString()) return;
    if (event.target.closest("a")) return;
    toggle();
  });
})();

/* Component mode: the "tasks" component opens on the Website filter. */
document.querySelector('.filter[data-component-default]')?.click();

/* Let’s talk: every Tools card opens the same short form, with its tool ticked. Tools are
 * never set up straight away: the form asks for a call, and the setup is decided after it.
 * The request is posted to ACCESS_ENDPOINT (see endpoint.js); until it is set, the form
 * falls back to a prefilled email so no request is lost. */
(() => {
  const dialog = document.querySelector("#access-modal");
  if (!dialog) return;
  const form = dialog.querySelector("#access-form");
  const done = dialog.querySelector("#access-done");
  const error = dialog.querySelector("#access-error");
  const submit = form.querySelector('button[type="submit"]');
  const copy = {
    en: {
      tools: "Choose at least one tool.",
      gallery: "Enter your gallery name.",
      email: "Enter a valid email address.",
      failed: "The request couldn’t be sent. Try again, or write to studio@rrstudio.online.",
      subject: (gallery) => `Call request — ${gallery}`,
      body: (d) =>
        `Hello R.R Studio,\n\nI’d like to talk about: ${d.tools.join(", ")}\n\nGallery: ${d.gallery}\nEmail: ${d.email}\nWebsite: ${d.website || "—"}\nWhere our works are today: ${d.message || "—"}`,
    },
    fr: {
      tools: "Choisissez au moins un outil.",
      gallery: "Indiquez le nom de votre galerie.",
      email: "Indiquez une adresse e-mail valide.",
      failed: "La demande n’a pas pu être envoyée. Réessayez, ou écrivez à studio@rrstudio.online.",
      subject: (gallery) => `Demande d’échange — ${gallery}`,
      body: (d) =>
        `Bonjour R.R Studio,\n\nJ’aimerais parler de : ${d.tools.join(", ")}\n\nGalerie : ${d.gallery}\nE-mail : ${d.email}\nSite : ${d.website || "—"}\nOù sont nos œuvres aujourd’hui : ${d.message || "—"}`,
    },
  }[LANG];

  const showError = (message, field) => {
    error.textContent = message;
    error.hidden = false;
    if (field) {
      field.setAttribute("aria-invalid", "true");
      field.focus();
    }
  };
  const clearError = () => {
    error.hidden = true;
    form.querySelectorAll("[aria-invalid]").forEach((el) => el.removeAttribute("aria-invalid"));
  };

  const open = (tool) => {
    form.reset();
    clearError();
    form.hidden = false;
    done.hidden = true;
    submit.disabled = false;
    form.querySelectorAll('input[name="tools"]').forEach((box) => {
      box.checked = box.value === tool;
    });
    dialog.showModal();
    form.querySelector('input[name="gallery"]').focus();
  };

  document.querySelectorAll(".product-card__add[data-tool]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      open(link.dataset.tool);
    });
  });
  dialog.querySelector(".modal-close").addEventListener("click", () => dialog.close());
  dialog.querySelector("[data-access-close]").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  form.addEventListener("input", clearError);

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    clearError();
    const data = {
      tools: [...form.querySelectorAll('input[name="tools"]:checked')].map((box) => box.value),
      gallery: form.gallery.value.trim(),
      email: form.email.value.trim(),
      website: form.website.value.trim(),
      message: form.message.value.trim(),
    };
    if (!data.tools.length) return showError(copy.tools, form.querySelector('input[name="tools"]'));
    if (!data.gallery) return showError(copy.gallery, form.gallery);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return showError(copy.email, form.email);

    if (!ACCESS_ENDPOINT) {
      window.location.href = `mailto:studio@rrstudio.online?subject=${encodeURIComponent(copy.subject(data.gallery))}&body=${encodeURIComponent(copy.body(data))}`;
    } else {
      submit.disabled = true;
      try {
        const response = await fetch(ACCESS_ENDPOINT, {
          method: "POST",
          headers: { Accept: "application/json", "Content-Type": "application/json" },
          body: JSON.stringify({
            ...data,
            tools: data.tools.join(", "),
            _subject: copy.subject(data.gallery),
            _replyto: data.email,
            language: LANG,
            hp: form.hp.value,
          }),
        });
        if (!response.ok) throw new Error(response.status);
      } catch {
        submit.disabled = false;
        return showError(copy.failed);
      }
    }
    form.hidden = true;
    done.hidden = false;
    done.focus();
  });
})();

/* A quiet, fanned preview keeps the task catalogue secondary until requested. */
(() => {
  const section = document.querySelector('#tasks');
  const taskGrid = section?.querySelector('#task-grid');
  const filters = section?.querySelector('.task-filters');
  if (!section || !taskGrid || !filters || document.documentElement.dataset.component) return;

  const fan = document.createElement('div');
  fan.className = 'task-fan';
  fan.setAttribute('aria-label', LANG === 'fr' ? 'Exemples de tâches' : 'Example tasks');
  const foldedCardStyles = new WeakMap();
  const cards = [...taskGrid.querySelectorAll('.task-card:not(.task-card--wide)')];
  [0, 6, 4, 2].forEach((index, position) => {
    const card = cards[index]?.cloneNode(true);
    if (!card) return;
    card.style.setProperty('--fan-index', position);
    const jitter = (range) => (Math.random() * 2 - 1) * range;
    card.style.setProperty('--stack-x-desktop', `${(position - 1.5) * 186 + jitter(3)}px`);
    card.style.setProperty('--stack-x-mobile', `${(position - 1.5) * 32 + jitter(1)}px`);
    card.style.setProperty('--stack-y', `${(position - 1.5) ** 2 * 8 + [0, -4, 3, -2][position] + jitter(1)}px`);
    card.style.setProperty('--stack-angle', `${(position - 1.5) * 1.6 + jitter(.25)}deg`);
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.querySelectorAll('[id]').forEach(node => node.removeAttribute('id'));
    foldedCardStyles.set(card, card.style.cssText);
    card.addEventListener('pointerleave', () => card.classList.remove('is-stack-resting'));
    fan.append(card);
  });

  const syncFanSelection = () => {
    fan.querySelectorAll('.task-add').forEach(button => {
      const isSelected = selected.has(button.dataset.taskId);
      button.classList.toggle('is-selected', isSelected);
      button.setAttribute('aria-pressed', String(isSelected));
      button.textContent = isSelected ? t.added : t.add;
    });
  };
  let expandedFanCard = null;
  const reducedFanMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const closeFanCard = (animate = true) => {
    if (!expandedFanCard) return;
    const card = expandedFanCard;
    Flip.killFlipsOf(card, true);
    const focused = document.activeElement;
    // A mouse click must not leave the collapsed card in its keyboard lift state.
    if (card.contains(focused) && !focused.matches(':focus-visible')) focused.blur();
    const state = animate && !reducedFanMotion() ? Flip.getState(card) : null;
    expandedFanCard = null;
    card.querySelector('.task-fan-close')?.remove();
    collapseCard(card);
    card.classList.remove('is-fan-expanded');
    card.classList.add('is-stack-resting');
    fan.classList.remove('has-expanded-card');
    const restoreFoldedStyle = () => { card.style.cssText = foldedCardStyles.get(card); };
    restoreFoldedStyle();
    if (state) Flip.from(state, {
      duration: .5, ease: 'power3.inOut', scale: false,
      onComplete: restoreFoldedStyle,
    });
  };
  const openFanCard = card => {
    if (card === expandedFanCard) return closeFanCard();
    const task = tasks.find(item => item.id === card.dataset.previewId);
    if (!task) return;
    closeFanCard(false);
    Flip.killFlipsOf(card, true);
    card.classList.remove('is-stack-resting');
    const state = reducedFanMotion() ? null : Flip.getState(card);
    expandedFanCard = card;
    card.classList.add('is-expanded', 'is-fan-expanded');
    card.setAttribute('aria-expanded', 'true');
    fan.classList.add('has-expanded-card');
    const media = card.querySelector('.task-card__media');
    media.innerHTML = previewMarkup(task);
    prepareMorph(task, media);
    const works = media.querySelector('.ar-works');
    if (works) {
      works.classList.remove('ex-slot');
      works.removeAttribute('data-slot');
      [...works.querySelectorAll('img')].forEach((image, index) => {
        const slot = document.createElement('span');
        slot.className = 'ex-slot';
        slot.dataset.slot = `work${index + 1}`;
        image.width = 420;
        image.height = 302;
        image.before(slot);
        slot.append(image);
      });
    }
    scalePreviewToPane(media);
    const page = media.querySelector('[data-morph]');
    const hasMorph = Boolean(page && card.querySelector('.task-glyph'));
    if (hasMorph && state) page.classList.add('is-morph');
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'task-fan-close';
    close.setAttribute('aria-label', LANG === 'fr' ? 'Replier la carte' : 'Close card');
    close.textContent = '×';
    card.append(close);
    const imagesReady = Promise.all([...media.querySelectorAll('img')].map(image => image.decode().catch(() => {})));
    const finish = async () => {
      await imagesReady;
      if (expandedFanCard !== card || media.querySelector('[data-morph]') !== page) return;
      scalePreviewToPane(media);
      if (hasMorph && state) morphGlyph(card);
    };
    if (state) Flip.from(state, { duration: .6, ease: 'power3.inOut', scale: false, onComplete: finish });
    else finish();
  };
  document.addEventListener('click', event => {
    if (expandedFanCard && !event.target.closest('.task-fan')) closeFanCard();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeFanCard();
  });
  window.addEventListener('resize', () => {
    if (expandedFanCard) scalePreviewToPane(expandedFanCard.querySelector('.task-card__media'));
  });
  fan.addEventListener('keydown', event => {
    if (event.target.closest('button') || !['Enter', ' '].includes(event.key)) return;
    const card = event.target.closest('.task-card');
    if (!card) return;
    event.preventDefault();
    setExpanded(true, true, true);
  });
  fan.addEventListener('click', event => {
    if (event.target.closest('.task-fan-close')) { closeFanCard(); return; }
    if (event.target.closest('.task-card__media')) return;
    const button = event.target.closest('.task-add');
    if (!button) {
      /* A click on a stacked card unfolds the whole catalogue instead of opening that card. */
      if (event.target.closest('.task-card')) setExpanded(true, true, true);
      return;
    }
    const taskId = button.dataset.taskId;
    selected.has(taskId) ? selected.delete(taskId) : selected.add(taskId);
    renderTasks();
    updateSummary();
    syncFanSelection();
  });

  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'task-catalogue-toggle';
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-controls', 'task-catalogue');
  const label = document.createElement('span');
  const icon = document.createElement('span');
  icon.setAttribute('aria-hidden', 'true');
  icon.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>';
  toggle.append(label, icon);

  const catalogue = document.createElement('div');
  catalogue.className = 'task-catalogue';
  catalogue.id = 'task-catalogue';
  filters.before(fan, catalogue, toggle);
  catalogue.append(filters, taskGrid, taskFeature);
  catalogue.hidden = true;
  section.classList.add('tasks--foldable');

  let catalogueTransition = null;
  /* Unfold: the fan fades and folds away while the catalogue opens in height and its cards rise
   * in one after the other. Fold is the same movement reversed. No element is scaled, so text
   * and previews never distort. */
  const setExpanded = (expanded, animate = false, fromFan = false) => {
    const changed = catalogue.hidden === expanded;
    catalogueTransition?.progress(1);
    const clearOrder = () => taskGrid.querySelectorAll('.task-card').forEach(c => { c.style.order = ''; });
    closeFanCard(false);
    syncFanSelection();
    const gridCards = [...taskGrid.querySelectorAll('.task-card')];
    const shouldAnimate = animate && changed && !reducedFanMotion();
    toggle.setAttribute('aria-expanded', String(expanded));
    label.textContent = LANG === 'fr'
      ? (expanded ? 'Replier les tâches' : 'Voir toutes les tâches')
      : (expanded ? 'Close tasks' : 'Explore all tasks');
    if (!shouldAnimate) {
      if (!expanded) clearOrder();
      catalogue.hidden = !expanded;
      fan.hidden = expanded;
      return;
    }

    section.classList.add('is-unfolding');
    toggle.disabled = true;

    /* Two beats. 1) The stacked cards line up: each one travels from its place in the stack to the
     * first row of the catalogue (they take the first slots). 2) The remaining cards then drop in
     * one after the other from above and settle with a little weight. */
    if (expanded && fromFan) {
      const origins = new Map();
      let rank = 0;
      fan.querySelectorAll('.task-card').forEach(c => {
        const r = c.getBoundingClientRect();
        if (r.width) origins.set(c.dataset.previewId, { r, rot: gsap.getProperty(c, 'rotation') || 0, rank: rank++ });
      });
      gridCards.forEach(card => {
        const o = origins.get(card.dataset.previewId);
        if (o) card.style.order = String(o.rank - origins.size);
      });
      catalogue.hidden = false;
      fan.hidden = true;
      const lined = gridCards.filter(c => origins.has(c.dataset.previewId));
      const dropped = gridCards.filter(c => !origins.has(c.dataset.previewId));
      gsap.set(filters, { opacity: 0, y: 18 });
      gsap.set(dropped, { opacity: 0, y: 22 });
      lined.forEach((card, i) => {
        const from = origins.get(card.dataset.previewId);
        const g = card.getBoundingClientRect();
        gsap.set(card, {
          x: from.r.left + from.r.width / 2 - (g.left + g.width / 2),
          y: from.r.top + from.r.height / 2 - (g.top + g.height / 2),
          scale: from.r.width / g.width,
          rotation: from.rot,
          zIndex: 10 + i,
          transformOrigin: '50% 50%'
        });
      });
      const tlFan = gsap.timeline({
        onComplete: () => {
          /* clearProps 'all' wipes the inline style, so the stack cards' order is put back after it. */
          const orders = gridCards.map(c => c.style.order);
          gsap.set([fan, catalogue, filters, ...gridCards], { clearProps: 'all' });
          gridCards.forEach((c, i) => { c.style.order = orders[i]; });
          section.classList.remove('is-unfolding');
          toggle.disabled = false;
          catalogueTransition = null;
        }
      });
      tlFan.to(lined, { x: 0, y: 0, scale: 1, rotation: 0, duration: 1.1, stagger: .06, ease: 'power2.inOut' }, 0)
        .to(filters, { opacity: 1, y: 0, duration: .6, ease: 'power2.out' }, .8)
        .to(dropped, { opacity: 1, y: 0, duration: .9, stagger: .09, ease: 'power2.out' }, .95);
      catalogueTransition = tlFan;
      return;
    }

    /* Closing mirrors the opening. 1) The other cards fade out and sink slightly, last first.
     * 2) The stack's cards glide back from the grid to their places and tilts in the stack, while the
     * catalogue shrinks to the stack's height so the content below follows without a jump. */
    if (!expanded) {
      const page = el => { const r = el.getBoundingClientRect(); return { left: r.left + scrollX, top: r.top + scrollY, width: r.width, height: r.height }; };
      const now = new Map(gridCards.map(c => [c, page(c)]));
      const afterNow = page(toggle).top;
      // Peek at the closed layout to know where every stack card ends up.
      catalogue.hidden = true;
      fan.hidden = false;
      const targets = new Map();
      fan.querySelectorAll('.task-card').forEach(c => {
        const r = page(c);
        if (r.width) targets.set(c.dataset.previewId, { r, rot: gsap.getProperty(c, 'rotation') || 0 });
      });
      const afterClosed = page(toggle).top;
      fan.hidden = true;
      catalogue.hidden = false;

      const lined = gridCards.filter(c => targets.has(c.dataset.previewId));
      const faded = gridCards.filter(c => !targets.has(c.dataset.previewId));
      const catalogueHeight = catalogue.offsetHeight;
      gsap.set(catalogue, { height: catalogueHeight, overflow: 'visible' });
      lined.forEach((c, i) => gsap.set(c, { zIndex: 10 + i, transformOrigin: '50% 50%' }));

      const tlClose = gsap.timeline({
        onComplete: () => {
          catalogue.hidden = true;
          fan.hidden = false;
          gsap.set([fan, catalogue, filters, ...gridCards], { clearProps: 'all' });
          clearOrder();
          section.classList.remove('is-unfolding');
          toggle.disabled = false;
          catalogueTransition = null;
        }
      });
      tlClose.to(faded, { opacity: 0, y: 22, duration: .6, stagger: { each: .06, from: 'end' }, ease: 'power2.in' }, 0)
        .to(filters, { opacity: 0, y: 18, duration: .45, ease: 'power2.in' }, .1)
        .to(catalogue, { height: Math.max(0, catalogueHeight + afterClosed - afterNow), duration: 1.1, ease: 'power2.inOut' }, .45);
      [...lined].reverse().forEach((c, i) => {
        const to = targets.get(c.dataset.previewId).r;
        const from = now.get(c);
        tlClose.to(c, {
          x: to.left + to.width / 2 - (from.left + from.width / 2),
          y: to.top + to.height / 2 - (from.top + from.height / 2),
          scale: to.width / from.width,
          rotation: targets.get(c.dataset.previewId).rot,
          duration: 1.1,
          ease: 'power2.inOut'
        }, .45 + i * .06);
      });
      catalogueTransition = tlClose;
      return;
    }

    const cleanup = () => {
      catalogue.hidden = !expanded;
      fan.hidden = expanded;
      gsap.set([fan, catalogue, filters, ...gridCards], { clearProps: 'all' });
      section.classList.remove('is-unfolding');
      toggle.disabled = false;
      catalogueTransition = null;
    };
    const tl = gsap.timeline({ onComplete: cleanup });
    const spacing = () => {
      const cs = getComputedStyle(fan);
      return { height: fan.offsetHeight, marginTop: parseFloat(cs.marginTop), marginBottom: parseFloat(cs.marginBottom) };
    };
    const fanBox = spacing();
    gsap.set(fan, { overflow: 'hidden' });
    if (expanded) {
      catalogue.hidden = false;
      gsap.set(catalogue, { height: 0, overflow: 'hidden' });
      gsap.set([filters, ...gridCards], { opacity: 0, y: 26 });
      tl.to(fan, { opacity: 0, y: -16, duration: .45, ease: 'power2.out' }, 0)
        .to(fan, { height: 0, marginTop: 0, marginBottom: 0, duration: 1, ease: 'power3.inOut' }, .08)
        .to(catalogue, { height: 'auto', duration: 1, ease: 'power3.inOut' }, .08)
        .to(filters, { opacity: 1, y: 0, duration: .5, ease: 'power2.out' }, .4)
        .to(gridCards, { opacity: 1, y: 0, duration: .8, stagger: .06, ease: 'power3.out' }, .45);
    } else {
      fan.hidden = false;
      const open = spacing();
      gsap.set(fan, { height: 0, marginTop: 0, marginBottom: 0, opacity: 0, y: 16, overflow: 'hidden' });
      gsap.set(catalogue, { height: catalogue.offsetHeight, overflow: 'hidden' });
      fan.style.height = '0px';
      const target = fanBox.height ? fanBox : open;
      tl.to(gridCards, { opacity: 0, y: 18, duration: .35, stagger: { each: .02, from: 'end' }, ease: 'power2.in' }, 0)
        .to(filters, { opacity: 0, duration: .25 }, 0)
        .to(catalogue, { height: 0, duration: .9, ease: 'power3.inOut' }, .25)
        .to(fan, { height: target.height || 450, marginTop: target.marginTop, marginBottom: target.marginBottom, duration: .9, ease: 'power3.inOut' }, .25)
        .to(fan, { opacity: 1, y: 0, duration: .55, ease: 'power2.out' }, .6);
    }
    catalogueTransition = tl;
  };
  setExpanded(false);
  toggle.addEventListener('click', () => setExpanded(catalogue.hidden, true, true));
  filters.addEventListener('click', () => setExpanded(true));
  document.querySelector('.category-strip')?.addEventListener('click', event => {
    if (event.target.closest('.category-link')) setExpanded(true);
  });
  document.addEventListener('click', event => {
    if (event.target.closest('a[href="#tasks"], a[href="/#tasks"], a[href="/fr/#tasks"]')) setExpanded(true);
  });
})();

/* Fit the layered product scenes without changing the carousel's card dimensions. */
document.querySelectorAll('.product-scene').forEach(scene => {
  const fit = () => scene.style.setProperty('--ps-scale', String(scene.clientWidth / 360));
  fit();
  new ResizeObserver(fit).observe(scene);
});
