# Logiciels de R.R Studio

Le catalogue décrit les produits commercialisés individuellement. Les prestations, leurs prix et les demandes de devis restent dans `src/catalogue.js`.

## Ajouter un logiciel

1. Dans `catalogue.mjs`, choisir un identifiant stable, un nom public, un libellé d’onglet `tab`, un logo SVG, une icône et une phrase par langue. Garder le même identifiant lors d’un changement de marque. Seules les offres confirmées figurent dans ce fichier.
2. Pour un domaine indépendant, renseigner `destinations.en` et `destinations.fr`. Pour une page locale, ajouter les deux textes dans `en.mjs` et `fr.mjs`. Les routes prennent les formes `/software/{id}/` et `/fr/logiciels/{id}/`.
3. Préparer l’aperçu en français et anglais dans `scenes/`. La scène CRM est construite dans `scripts/lib/software-template.mjs` à partir de ses exemples. Les interactions des pages locales sont dans `src/software.js`. Sans interaction, l’aperçu reste fixe. Présenter des exemples fictifs sans coordonnées client.
4. Confirmer le mode d’accès et le tarif. Les pages actuelles proposent une demande de démonstration ou de prix. Aucun montant ni abonnement commun n’est présumé. Si l’offre ne permet pas de démo, adapter le parcours et sa validation avant de la publier.
5. Mettre à jour les liens éditoriaux utiles et `public/llms.txt`. Exécuter `npm run build` et `npm test`. Versionner les HTML générés, le sitemap et les routes avec les sources. Lors d’un départ vers un domaine propre, prévoir explicitement les redirections des anciennes pages.

## Logos Figma

Le logo de l’onglet CRM provient du [cadre Collector Name 1684:1084 dans Figma](https://www.figma.com/design/GxEO7TW762qtkE6mwZWdYB/Good-Artworks?node-id=1684-1084). Le calque de texte vectorisé est conservé dans `public/logos/collector-name.svg`.

Le logo de l’onglet Inventory, `public/logos/good-artworks.webp`, est celui du site goodart.works (`good-artworks-logo.webp`). Le logo de l’onglet Messagerie, `public/logos/replywith-art.svg`, reprend en tracés le nom affiché sur replywith.art (Noto Sans, 600 puis 400).

## Aperçus Replywith.art

La fiche Replywith.art présente l’intégration des fiches d’œuvres dans Gmail et WhatsApp. Le sélecteur alterne entre les deux exemples. Les anciennes pages Mail redirigent vers l’offre Replywith.art. Son identifiant historique `good-artworks` reste inchangé pour le suivi des conversions. Le logiciel d’inventaire Good Artworks utilise l’identifiant `inventory`.

L’aperçu WhatsApp utilise les calques du [cadre Good Artworks dans Figma](https://www.figma.com/design/GxEO7TW762qtkE6mwZWdYB/Good-Artworks?node-id=1684-1083). Les bulles vectorielles et la photo sont dans `public/mockups/whatsapp/good-artworks/`. Les exemples bilingues sont dans `scenes/`.

## Suivi

Les liens de contact conservent le produit et l’intention. L’API vérifie les identifiants locaux puis ajoute par exemple `[crm/demo]` ou `[inventory/price]` au sujet du message. Les demandes multi-produits restent disponibles via le dialogue général.

Le navigateur émet l’événement `rr:software` sur `window`. Le champ `detail` contient `product`, `lang` et `action`. Les actions possibles sont les suivantes.

- `impression` quand au moins la moitié de l’onglet du logiciel est visible, une fois par page, avec `position` et `placement`.
- `panel_view` quand au moins la moitié de la présentation du logiciel est visible, une fois par page.
- `select` au clic sur un lien identifié, avec `placement`. Les liens externes emploient également des paramètres UTM.
- `view` à l’ouverture d’une page de logiciel hébergée par le studio.
- `preview` lors d’une interaction avec l’exemple, avec `choice`.
- `inquiry_start` au clic vers le formulaire et `inquiry_sent` après réponse positive de l’API, avec `intent` égal à `demo` ou `price`.

Les événements ne contiennent pas le texte du formulaire. Aucun collecteur de statistiques n’est installé. Sans intégration de mesure, ces événements restent dans le navigateur. Les demandes reçues sont identifiables dans la boîte du studio. Les essais, ventes et renouvellements se mesurent avec les données de chaque logiciel.
