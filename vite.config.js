import { defineConfig } from "vite";
import path from "path";
import galleryArticles from "./content/articles/guides.fr.mjs";
import { aiRoutes } from "./content/pages/ai-galleries.mjs";
import { guideRoutes } from "./content/guides/routes.mjs";
import { hosted, legacyMailRoutes, productUrl } from "./content/software/catalogue.mjs";

import { taskRoutes } from "./content/software/plans.mjs";

const generatedInputs = [
  ...Object.values(aiRoutes),
  ...Object.values(taskRoutes),
  "/fr/logiciels/", "/software/",
  ...galleryArticles.map(article => article.path),
  ...Object.values(guideRoutes).flatMap(routes => Object.values(routes)),
  ...hosted.flatMap(product => ["en", "fr"].map(lang => productUrl(product, lang))),
  ...Object.values(legacyMailRoutes),
].map(route => [
  route.slice(1, -1).replaceAll("/", "-"), path.resolve(import.meta.dirname, route.slice(1), "index.html"),
]);

export default defineConfig({
  base: "/",
  server: {
    port: process.env.PORT ? Number(process.env.PORT) : undefined,
  },
  build: {
    outDir: "dist",
    rollupOptions: {
      // Both locales must be build inputs: Vite rewrites the hashed asset tags
      // in every input HTML, so /fr can't drift onto a stale bundle.
      input: {
        ...Object.fromEntries(generatedInputs),
        main: path.resolve(import.meta.dirname, "index.html"),
        fr: path.resolve(import.meta.dirname, "fr/index.html"),
        components: path.resolve(import.meta.dirname, "components/index.html"),
        seo0Fr: path.resolve(import.meta.dirname, "fr/creation-site-galerie-art/index.html"),
        seo0: path.resolve(import.meta.dirname, "art-gallery-websites/index.html"),
        seo1: path.resolve(import.meta.dirname, "art-gallery-seo/index.html"),
        seo1Fr: path.resolve(import.meta.dirname, "fr/referencement-galerie-art/index.html"),
        seo2: path.resolve(import.meta.dirname, "art-inventory-migration/index.html"),
        seo2Fr: path.resolve(import.meta.dirname, "fr/migration-inventaire-art/index.html"),
        seo3: path.resolve(import.meta.dirname, "art-advisor-websites/index.html"),
        editorialEn0: path.resolve(import.meta.dirname, "use-cases/index.html"),
        editorialEn1: path.resolve(import.meta.dirname, "what-we-do/index.html"),
        editorialEn2: path.resolve(import.meta.dirname, "approach/index.html"),
        editorialFr0: path.resolve(import.meta.dirname, "fr/use-cases/index.html"),
        editorialFr1: path.resolve(import.meta.dirname, "fr/what-we-do/index.html"),
        editorialFr2: path.resolve(import.meta.dirname, "fr/approach/index.html"),
        chatgptFr: path.resolve(import.meta.dirname, "fr/chatgpt-galerie-art/index.html"),
        chatgptEn: path.resolve(import.meta.dirname, "chatgpt-art-galleries/index.html"),
        // Task category pages (EN + FR).
        contact: path.resolve(import.meta.dirname, "contact/index.html"),
        contactFr: path.resolve(import.meta.dirname, "fr/contact/index.html"),
        tasksWebsite: path.resolve(import.meta.dirname, "tasks/website/index.html"),
        tasksInventory: path.resolve(import.meta.dirname, "tasks/inventory/index.html"),
        tasksSales: path.resolve(import.meta.dirname, "tasks/sales-material/index.html"),
        tachesSiteWeb: path.resolve(import.meta.dirname, "fr/taches/site-web/index.html"),
        tachesInventaire: path.resolve(import.meta.dirname, "fr/taches/inventaire/index.html"),
        tachesSupports: path.resolve(import.meta.dirname, "fr/taches/supports-de-vente/index.html"),
      },
    },
  },
});
