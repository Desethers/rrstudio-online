# ChatGPT et les galeries d’art / ChatGPT and art galleries

Un article, deux versions complètes, sans rubrique ni index :

- Français : `/fr/chatgpt-galerie-art/`, contenu dans `chatgpt-galerie-art.fr.mjs`.
- Anglais : `/chatgpt-art-galleries/`, contenu dans `chatgpt-art-galleries.en.mjs`.

`npm run article:generate` produit les deux HTML, les entrées du sitemap et les règles de routes. Il est exécuté avant le développement et le build.

Le gabarit `scripts/lib/article-template.mjs` réutilise les composants SEO partagés : `svc`, `svc-head`, `svc-lead`, `svc-row`, `svc-group`, `svc-card`, `svc-related` et `svc-cta`. Le texte complet figure dans le HTML initial. Les textes français et anglais conservent chacun trois paragraphes d’introduction, trois points « En bref », sept sections, deux listes et l’exemple de mission Work.

Les illustrations HTML/SVG de `scripts/lib/article-visuals.mjs` utilisent le dictionnaire de textes `scripts/lib/article-languages.mjs`. Les contrôles d’animation sont traduits dans `src/article.js`. Les données et œuvres sont fictives. Les noms des produits restent inchangés.

Les deux versions déclarent leurs canonical et hreflang réciproques, ainsi que leurs métadonnées et schémas Article/BreadcrumbList. Le sélecteur de langue en haut et dans le footer mène à la version équivalente. Les liens des footers du site ouvrent directement l’article dans la langue de la page.

Les anciennes URL `/insights/` et `/insights/chatgpt-galerie-art/` redirigent vers la version française. Leurs fichiers locaux ne contiennent qu’une redirection ; aucun index n’est généré ou présent dans le build.

Les animations de dix secondes se déclenchent à l’entrée dans le viewport et se mettent en pause hors écran. Chaque démonstration offre pause, reprise et relecture. Les états finaux restent lisibles sans JavaScript et avec `prefers-reduced-motion`.

Les dates sont éditoriales et ne changent pas à chaque build. Les sources OpenAI ont été consultées le 2 décembre 2026 ; les vérifier à nouveau avant publication si elle est différée. L’accès aux fonctionnalités dépend du compte et de sa configuration. Une génération locale ne publie pas le site.
