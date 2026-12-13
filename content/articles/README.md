# ChatGPT et les galeries d’art / ChatGPT and art galleries

L’article existe en deux versions complètes.

- Français : `/fr/chatgpt-galerie-art/`, contenu dans `chatgpt-galerie-art.fr.mjs`.
- Anglais : `/chatgpt-art-galleries/`, contenu dans `chatgpt-art-galleries.en.mjs`.

`npm run article:generate` produit les articles et les guides bilingues, les entrées du sitemap et les règles de routes. Il est exécuté avant le développement et le build.

Le gabarit `scripts/lib/article-template.mjs` réutilise les composants SEO partagés : `svc`, `svc-head`, `svc-lead`, `svc-row`, `svc-group`, `svc-card`, `svc-related` et `svc-cta`. Le texte complet figure dans le HTML initial. Les textes français et anglais conservent chacun trois paragraphes d’introduction, trois points « En bref », sept sections, deux listes et l’exemple de mission Work.

Les illustrations HTML/SVG de `scripts/lib/article-visuals.mjs` utilisent le dictionnaire de textes `scripts/lib/article-languages.mjs`. Les contrôles d’animation sont traduits dans `src/article.js`. Les données et œuvres sont fictives. Les noms des produits restent inchangés.

Les deux versions déclarent leurs canonical et hreflang réciproques, ainsi que leurs métadonnées et schémas Article/BreadcrumbList. Le sélecteur de langue en haut et dans le footer mène à la version équivalente. Les liens des footers du site ouvrent directement l’article dans la langue de la page.

Les anciennes URL `/insights/` et `/insights/chatgpt-galerie-art/` redirigent vers la version française. Leurs fichiers locaux ne contiennent qu’une redirection.

Les animations de dix secondes se déclenchent à l’entrée dans le viewport et se mettent en pause hors écran. Chaque démonstration offre pause, reprise et relecture. Les états finaux restent lisibles sans JavaScript et avec `prefers-reduced-motion`.

Les dates sont éditoriales et ne changent pas à chaque build. Les sources OpenAI ont été consultées le 2 décembre 2026 ; les vérifier à nouveau avant publication si elle est différée. L’accès aux fonctionnalités dépend du compte et de sa configuration. Une génération locale ne publie pas le site.

## Guides

Les index de `/guides/` et `/fr/guides/` réunissent cet article et les trois guides de `content/guides/`. Modifier les textes dans `fr.mjs` et `en.mjs`, puis lancer `npm run article:generate`. Le gabarit `scripts/lib/guide-template.mjs` utilise le catalogue du studio pour le simulateur et les critères de comparaison pour les fichiers CSV. Les routes de `routes.mjs` servent également au build Vite.
