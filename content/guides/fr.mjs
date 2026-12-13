import { catalogue, cost, estimate } from "../../src/catalogue.js";
import { liquidArtwork, productUrl } from "../software/catalogue.mjs";

const services = catalogue("fr");
const price = id => cost(services.find(task => task.id === id), "fr");
const opening = estimate(["publish-exhibition", "artist-page"], "fr");

export default {
  index: {
    title: "Guides pour galeries d’art",
    description: "Estimer le coût d’un site, choisir un logiciel d’inventaire et préparer les réponses aux collectionneurs. Les méthodes et exemples de R.R Studio.",
    intro: "Des exemples et des outils à utiliser avec votre équipe, du prochain vernissage au changement de logiciel.",
  },
  website: {
    category: "Site web",
    title: "Combien coûte un site de galerie d’art ?",
    description: "Estimez vos mises à jour avant un vernissage et comparez le coût d’une intervention, d’une migration WordPress et d’une refonte sur devis.",
    intro: `Chez R.R Studio, publier une exposition sur un site existant coûte ${price("publish-exhibition")}. Ajouter la page d’un artiste coûte ${price("artist-page")}. Le budget de création d’un site complet dépend surtout des contenus à reprendre et du travail que l’équipe souhaite faire elle-même.`,
    sections: [
      {
        title: "Le budget d’un vernissage",
        paragraphs: [
          `Prenons une première exposition personnelle. La galerie a déjà un site, les photographies sont légendées et la biographie est prête. Une page artiste et une page d’exposition reviennent ensemble à ${cost({ price: opening.total }, "fr")}. Si l’artiste a déjà une page à jour, seule la publication de l’exposition est à prévoir.`,
          "Choisissez les interventions dont vous avez besoin. Le calcul utilise les tarifs du studio pour une unité de chaque prestation. La galerie fournit les textes et les images.",
        ],
        feature: "estimate",
      },
      {
        title: "Quand faut-il envisager une refonte ?",
        paragraphs: [
          "Demandez à la personne qui prépare le prochain vernissage de publier une exposition test. Peut-elle réutiliser la fiche de l’artiste, remplacer une vue d’installation et programmer le passage aux archives ? Notez l’étape qui l’oblige à appeler quelqu’un.",
          `Un défaut isolé peut faire l’objet d’une correction ciblée à ${price("fix-website-issue")}. Si chaque exposition impose de recréer les mêmes fiches, il faut examiner la structure du site. Une migration depuis WordPress est facturée séparément (${price("website-migration").toLowerCase()}). La reprise d’archives complexes fait l’objet d’un devis.`,
        ],
      },
      {
        title: "Comparer deux devis sur le même exemple",
        paragraphs: [
          "Donnez aux deux studios la même exposition passée. Demandez-leur de chiffrer la reprise du communiqué, des vues, des légendes et des liens vers les artistes, puis la redirection de l’ancienne adresse. La réponse révèle qui prépare les fichiers et qui vérifie la publication.",
          "Pour comparer le coût de la première année, additionnez la création, la reprise des archives, les licences, l’hébergement et les interventions prévues. Isolez les dépenses qui reviendront la deuxième année.",
        ],
      },
      {
        title: "Les éléments à réunir pour un devis",
        list: [
          "L’adresse du site, le nom de la plateforme et deux pages que vous voulez conserver.",
          "Le nombre d’artistes, d’œuvres et d’expositions à reprendre dans chaque langue.",
          "Les informations qui doivent venir de l’inventaire et les champs que la galerie veut garder privés.",
          "La date du prochain vernissage et le nom de la personne qui validera les contenus.",
        ],
      },
    ],
    link: ["/fr/creation-site-galerie-art/", "Préparer mon projet de site"],
    secondary: ["/fr/taches/site-web/", "Toutes les prestations web"],
  },
  inventory: {
    category: "Inventaire",
    title: "Quelle alternative à Artlogic pour votre galerie ?",
    description: "Comparez Artlogic, Artwork Archive et Art Galleria avec cinq tests portant sur les éditions, les dépôts, les sélections privées, le site et l’export.",
    intro: "Une galerie qui envoie surtout des sélections privées et une galerie qui suit des centaines de dépôts ont des priorités différentes. Pour choisir, faites reproduire aux éditeurs les mêmes opérations à partir de cinq fiches fictives.",
    sections: [
      {
        title: "Trois démonstrations à demander",
        paragraphs: ["Les fonctions citées ci-dessous sont présentées par les éditeurs. Demandez à voir la formule que vous envisagez, avec les droits d’un membre de votre équipe."],
        feature: "vendors",
      },
      {
        title: "Le test des cinq fiches",
        paragraphs: [
          "Préparez deux exemplaires numérotés d’une même édition, une œuvre en dépôt chez un tiers, une œuvre réservée et une œuvre disponible avec un prix interne. Donnez à chacune une référence et une image distinctes.",
          "Faites exécuter les cinq opérations de la grille pendant la démonstration. Notez si votre équipe peut les réaliser seule, si une intervention est nécessaire ou si la question reste ouverte.",
        ],
        feature: "checks",
      },
      {
        title: "Quand garder l’outil actuel ?",
        paragraphs: [
          "Si la recherche de « Marée basse » renvoie deux entrées identiques, vérifiez d’abord les numéros d’édition. Les exemplaires 2/8 et 3/8 peuvent avoir le même titre et la même photographie tout en se trouvant dans deux galeries différentes.",
          `Un contrôle d’export Artlogic à ${price("artlogic-check")} vous donne une liste d’anomalies à vérifier. Les fiches restent intactes. Vous pouvez [consulter un exemple fictif de rapport](/samples/artlogic-fr.csv) avant de décider si un nettoyage suffit.`,
        ],
      },
      {
        title: "Avant de signer une migration",
        paragraphs: [
          "Demandez un export de vos cinq fiches depuis le logiciel testé. Ouvrez-le dans un tableur et retrouvez, pour chaque référence, son emplacement, sa disponibilité et le lien avec son fichier image. Faites expliquer toute donnée absente.",
          "Comparez ensuite le coût annuel pour votre nombre d’utilisateurs, le paramétrage initial, la reprise des images et le temps de formation. La décision dépend souvent de l’opération que vous répétez chaque jour.",
        ],
      },
    ],
    vendors: [
      ["Artlogic", "Partez d’une œuvre de l’inventaire, ajoutez-la à une sélection privée, puis montrez comment l’équipe actualise sa page publique."],
      ["Artwork Archive", "Préparez une proposition pour un collectionneur à partir des fiches d’œuvres. Vérifiez le contenu du document et de la présentation privée."],
      ["Art Galleria", "Enregistrez deux exemplaires d’une édition, placez-en un en dépôt et retrouvez sa localisation dans un rapport."],
    ],
    checks: [
      ["Édition", "Réserver le 2/8 et vérifier que le 3/8 reste disponible."],
      ["Dépôt", "Retrouver le lieu et la date de retour de l’œuvre confiée."],
      ["Sélection", "Ouvrir la sélection côté collectionneur et contrôler les prix visibles."],
      ["Site", "Modifier une disponibilité et observer ce qui change sur la page publique."],
      ["Export", "Récupérer les cinq références et rattacher chaque image à sa fiche."],
    ],
    link: ["/fr/migration-inventaire-art/", "Préparer une migration"],
    secondary: ["/fr/taches/inventaire/#artlogic-check", "Vérifier mon export Artlogic"],
  },
  automation: {
    category: "Relations collectionneurs",
    title: "Comment automatiser une réponse à un collectionneur ?",
    description: "Un exemple d’e-mail, un prompt à copier et trois tests pour préparer une réponse depuis un inventaire tout en gardant la validation en galerie.",
    intro: "« Le petit format bleu vu hier est-il encore disponible ? » Avant de répondre, il faut identifier l’œuvre, vérifier sa disponibilité et retrouver le prix que la galerie autorise à communiquer. Voici un exercice à faire avec votre équipe.",
    sections: [
      {
        title: "Deux sources se contredisent",
        paragraphs: [
          "Dans cet exemple fictif, la référence RR-024 figure dans le PDF du vernissage. Depuis, une collègue a posé une option sur l’œuvre. Une réponse fondée sur le PDF seul annoncerait à tort que la pièce est disponible.",
          "Pour tester le scénario, copiez la consigne et les données ci-dessous dans votre assistant. L’exercice fonctionne avec du texte brut, sans connexion à votre messagerie.",
        ],
        feature: "prompt",
      },
      {
        title: "Ce que la galerie doit recevoir",
        paragraphs: [
          "Note interne attendue — RR-024 apparaît réservée dans la fiche la plus récente. Le PDF est antérieur à la réservation. Confirmer l’option avec la personne qui l’a enregistrée avant de donner un prix ou de proposer l’œuvre.",
          "Brouillon possible — « Bonjour, merci pour votre visite hier. Je vérifie la disponibilité de Reflet auprès de l’équipe et je reviens vers vous. Souhaitez-vous aussi recevoir une vue de l’œuvre dans l’exposition ? »",
        ],
      },
      {
        title: "Trois essais avant d’utiliser un compte réel",
        list: [
          "Enlevez la référence et ajoutez une autre œuvre portant le même titre. Le brouillon doit demander un détail qui permet de choisir entre les deux.",
          "Ajoutez un prix interne. Vérifiez qu’il reste absent du texte destiné au collectionneur.",
          "Remplacez la réservation par une disponibilité confirmée et un prix public daté. Contrôlez la référence, la devise et le montant dans le brouillon.",
        ],
      },
      {
        title: "Passer du test à Gmail",
        paragraphs: [
          "Commencez avec un export limité aux références, titres, dimensions, disponibilités et prix communicables. Pour un essai sur tableur, consultez le guide OpenAI sur [l’analyse des fichiers CSV](https://help.openai.com/en/articles/9213685-extracting-insights-with-chatgpt-data-analysis).",
          "Pour une installation dans Gmail, choisissez avec l’équipe quelle fiche fait foi et qui valide les réponses. R.R Studio examine ensuite les accès disponibles et la compatibilité avec votre inventaire. L’équipe relit le brouillon et décide de l’envoi.",
        ],
      },
    ],
    prompt: `Prépare une note interne et un brouillon d’e-mail distincts. Utilise uniquement les éléments ci-dessous. Signale à l’équipe toute contradiction et toute donnée manquante. Si l’œuvre est réservée ou son identité incertaine, demande une vérification. Garde le prix interne et le nom des autres clients confidentiels. Laisse l’envoi à la galerie.

Demande : « Après ma visite hier, pouvez-vous me confirmer la disponibilité et le prix de Reflet, RR-024 ? »
PDF du 8 décembre : RR-024, Reflet, disponible.
Fiche du 10 décembre : RR-024, Reflet, réservée. Prix public à confirmer.`,
    link: [productUrl(liquidArtwork, "fr"), "Insérer une fiche dans Gmail avec Liquid Artwork"],
    secondary: ["/fr/chatgpt-galerie-art/", "Autres usages de ChatGPT en galerie"],
  },
};
