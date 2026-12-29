// "The Gallery in the Age of AI": one editorial page, two languages. Rendered by scripts/lib/ai-template.mjs.
export const aiRoutes = { en: "/ai-for-art-galleries/", fr: "/fr/ia-galerie-art/" };
export const published = "2026-12-26";
export const updated = "2026-12-26";

// Running text accepts [label](url) links.
export default {
  fr: {
    title: "IA pour galeries d’art : usages et accompagnement — R.R Studio",
    description: "Ce que l’IA change dans une galerie d’art : usages concrets, limites, confidentialité et place de l’humain. Workshop à 350 € et accompagnement par le studio.",
    crumb: "L’IA et les galeries",
    h1: ["La galerie à l’heure de", "l’intelligence artificielle."],
    lead: "Comment intégrer l’IA au quotidien de votre galerie, tout en préservant votre manière de travailler et la singularité de vos relations avec les artistes et les collectionneurs ?",
    cta: "Découvrir notre accompagnement",
    alt: "Une personne vue de profil, en silhouette, la main près du visage, devant des tableaux accrochés à un mur orangé.",
    points: [
      ["Retrouver", "Une provenance, un échange, une liste de foire, à partir d’une simple question."],
      ["Écrire", "Un premier jet, que votre voix reprend et corrige."],
      ["Suivre", "Un rappel au bon moment ; les mots restent les vôtres."],
    ],
    chapters: ["Métier", "Usages", "Limites", "Accompagnement", "Questions"],
    brief: {
      text: "Dans une galerie d’art, l’IA sert surtout à retrouver une information, préparer un premier texte et ne pas oublier une relance. Elle s’appuie sur vos courriels, votre inventaire et vos archives, si vous les lui ouvrez. Le choix des œuvres, les prix et la parole donnée aux artistes et aux collectionneurs restent entre vos mains.",
    },
    change: {
      label: "Le métier",
      title: "Ce que l’IA change dans le métier de galeriste",
      paragraphs: [
        "Une galerie vit de ce qu’elle retient : une conversation de vernissage, l’histoire d’un tableau, l’œuvre qu’une collectionneuse a longtemps regardée sans rien dire. Cette mémoire se partage souvent entre une messagerie, quelques carnets et deux ou trois personnes.",
        "L’IA aide à la consulter. Vous posez une question comme vous la poseriez à un collègue ; elle relit les documents auxquels elle a accès et prépare une réponse, que vous corrigez.",
      ],
      rows: [
        ["Retrouver", "Une provenance, un échange de l’an dernier, la liste des œuvres montrées à une foire. Ce qui demandait une matinée de recherche commence par une question."],
        ["Écrire", "Un premier jet de communiqué, un cartel, une traduction, une réponse à un courriel. Un point de départ, auquel votre voix donne sa justesse."],
        ["Suivre", "Une demande restée sans réponse, une promesse faite pendant une foire, un prêt qui arrive à son terme. L’IA rappelle ; vous choisissez le moment et les mots."],
      ],
    },
    uses: {
      label: "Au quotidien",
      title: "Quatre usages concrets de l’IA en galerie",
      intro: "Quatre moments ordinaires, avec ce que l’IA prépare et ce qui reste entre vos mains.",
      yours: "Ce qui vous revient",
      items: [
        { scene: 0, title: "Commencer la journée", text: "Avant d’ouvrir la galerie, vous demandez ce qui vous attend. L’assistant relève les demandes restées ouvertes et rappelle le contexte de chacune.", yours: "Décider à qui répondre d’abord, et ce qui peut attendre.", link: ["Liquid Artwork, pour les demandes à traiter", "/fr/logiciels/assistant/"] },
        { scene: 2, title: "Répondre à un collectionneur", text: "Marie Beaumont demande des nouvelles d’un tableau vu en foire. L’œuvre, ses dimensions et sa disponibilité sont retrouvées dans l’inventaire et insérées dans votre réponse, sans quitter Gmail.", yours: "Le ton de la lettre, et l’œuvre que vous auriez envie de lui montrer ensuite.", link: ["Relier Gmail et WhatsApp à votre inventaire", "/fr/integration-gmail-whatsapp-galerie-art/"] },
        { scene: 1, title: "Compléter une fiche d’œuvre", text: "Les images sont dans un dossier, le certificat dans un courriel, les dimensions dans un tableur. L’IA aide à les rapprocher et signale ce qui manque à la fiche.", yours: "Vérifier l’attribution, la provenance et le prix avant tout partage.", link: ["Nettoyer et migrer votre inventaire", "/fr/migration-inventaire-art/"] },
        { scene: 3, title: "Garder le fil après une foire", text: "Une demande arrive : une réponse est préparée avec la fiche de l’œuvre, un rappel est créé pour la semaine suivante. Les rencontres du stand ne se perdent plus au retour.", yours: "Relire, envoyer, ou décrocher le téléphone.", link: ["Relancer après une foire ou un vernissage", "/fr/relance-collectionneurs-apres-foire-art/"] },
      ],
      note: "Illustrations tirées des outils du studio. Les noms, les œuvres et les prix sont fictifs.",
      more: "Pour aller plus loin dans la pratique, lisez notre guide [ChatGPT et les galeries d’art](/fr/chatgpt-galerie-art/).",
    },
    limits: {
      label: "Confiance",
      title: "Les limites de l’IA, et la place de l’humain",
      rows: [
        ["Elle peut se tromper", ["Une IA peut inventer une exposition, une date ou une provenance, avec la même assurance qu’un fait exact. Toute biographie, tout prix et toute disponibilité se vérifient à la source avant de quitter la galerie."]],
        ["La confidentialité se choisit", [
          "Les formules ne se valent pas. [OpenAI](https://openai.com/enterprise-privacy/) et [Anthropic](https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training), les éditeurs de ChatGPT et de Claude, indiquent ne pas utiliser par défaut les données de leurs offres professionnelles pour entraîner leurs modèles. Sur un compte ChatGPT personnel, cette utilisation est [activée par défaut](https://help.openai.com/en/articles/7730893-data-controls-faq) ; elle se désactive dans les réglages.",
          "La [CNIL](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative) recommande de ne jamais confier de données confidentielles à un service grand public, et de fixer des règles claires pour l’équipe. Le nom d’un acheteur, un prix négocié ou une adresse de livraison méritent cette prudence.",
        ]],
        ["Ouvrir le moins possible", ["Nous commençons par décider avec vous ce que l’IA peut consulter, ce qu’elle peut préparer et ce qui lui reste fermé. Rien n’est connecté sans votre accord."]],
        ["Ce qui ne se délègue pas", ["Reconnaître une œuvre avant les autres. Accompagner un artiste dans une période de doute. Sentir qu’un collectionneur a besoin de temps. Ce sont ces gestes qui font une galerie ; l’IA n’a d’intérêt que si elle leur laisse plus de place."]],
      ],
      sources: "Conditions d’OpenAI et d’Anthropic et recommandations de la CNIL consultées le 26 décembre 2026.",
    },
    support: {
      label: "Le studio",
      title: "L’accompagnement du studio",
      paragraphs: [
        "R.R Studio est un studio parisien de design et de technologie consacré au monde de l’art. Nous partons de votre travail tel qu’il est, avec vos outils et vos habitudes.",
        "Le Workshop convient pour un premier pas : un cas réel, une demi-journée, une équipe qui sait refaire seule. Le Membership s’adresse aux galeries qui souhaitent avancer sur la durée, avec un studio qui connaît leur maison.",
      ],
    },
    faqTitle: "Questions sur l’IA en galerie d’art",
    faq: [
      ["Comment utiliser l’IA dans une galerie d’art ?", "Commencez par une tâche répétée chaque semaine : répondre aux demandes, compléter des fiches d’œuvres, traduire un communiqué ou préparer les relances après une foire. Essayez-la sur un cas réel, relisez le résultat, puis décidez si elle mérite d’entrer dans vos habitudes."],
      ["ChatGPT ou Claude : quelle IA choisir pour une galerie ?", "Les deux savent rédiger, lire des documents et se relier à certains outils. Le choix dépend de votre messagerie, de votre inventaire, de la formule souscrite et de l’aisance de votre équipe. Pendant le Workshop, nous configurons celle qui vous convient."],
      ["L’IA peut-elle remplacer un galeriste ou un assistant de galerie ?", "Non. Elle peut préparer un texte, retrouver une information ou rappeler une échéance. Elle ne connaît ni l’atelier d’un artiste, ni ce qui se joue dans une conversation avec un collectionneur. Ses réponses demandent toujours une relecture."],
      ["Peut-on confier les données de ses collectionneurs à ChatGPT ?", "Pas sur un compte grand public. La CNIL recommande de ne pas y saisir de données confidentielles ou personnelles. Choisissez une offre professionnelle, vérifiez ses conditions, limitez les accès au nécessaire et fixez une règle commune à toute l’équipe."],
      ["L’IA peut-elle fonctionner avec Artlogic et Gmail ?", "Gmail peut se relier à ChatGPT et à Claude selon la formule choisie. Pour Artlogic, cela dépend des accès de votre compte ; un export de l’inventaire suffit souvent pour commencer. Nous étudions les possibilités avant de proposer une [connexion à Artlogic](/fr/connecter-artlogic-outils-galerie/)."],
      ["Faut-il s’y connaître en technologie ?", "Non. Il suffit de savoir décrire son travail. Nous installons les outils avec vous et partons de vos propres documents."],
      ["Combien coûte un accompagnement à l’IA pour une galerie ?", "Le Workshop coûte 350 € TTC pour une demi-journée. Le Membership coûte 700 € TTC par mois et comprend deux journées de travail du studio. Il s’arrête avec un mois de préavis."],
    ],
    relatedTitle: "Poursuivre la lecture",
    related: [
      ["ChatGPT et les galeries d’art", "/fr/chatgpt-galerie-art/"],
      ["Automatiser une réponse à un collectionneur", "/fr/guides/automatiser-reponses-collectionneurs/"],
      ["Un CRM pour votre galerie", "/fr/crm-galerie-art/"],
      ["Être trouvé par Google et les IA", "/fr/referencement-galerie-art/"],
      ["Notre approche", "/fr/approach/"],
    ],
    service: "Accompagnement à l’IA pour les galeries d’art",
    about: ["Intelligence artificielle", "Galerie d’art"],
  },
  en: {
    title: "AI for Art Galleries: Uses, Limits and Support — R.R Studio",
    description: "What AI changes in an art gallery: everyday uses, limits, confidentiality and the human part. Half-day Workshop at €350 and ongoing support from the studio.",
    crumb: "AI and galleries",
    h1: ["The Gallery", "in the Age of AI."],
    lead: "How can you bring AI into the daily life of your gallery while keeping your own way of working, and all that is particular to your relationships with artists and collectors?",
    cta: "Discover how we work with you",
    alt: "A person in silhouette, seen in profile with a hand near their face, in front of paintings on a glowing orange wall.",
    points: [
      ["Finding", "A provenance, an exchange, a fair list, starting from a simple question."],
      ["Writing", "A first draft, which your own voice takes up and corrects."],
      ["Following up", "A reminder at the right time; the words remain yours."],
    ],
    chapters: ["The work", "Uses", "Limits", "Support", "Questions"],
    brief: {
      text: "In an art gallery, AI is mostly useful for finding information, preparing a first draft and remembering to follow up. It works from your emails, inventory and archives, if you choose to open them. Selecting works, setting prices and speaking with artists and collectors remain yours.",
    },
    change: {
      label: "The work",
      title: "What AI changes in a gallerist’s work",
      paragraphs: [
        "A gallery lives by what it remembers: a conversation at an opening, the history of a painting, the work a collector looked at for a long time without saying a word. That memory is often spread between an inbox, a few notebooks and two or three people.",
        "AI helps you consult it. You ask a question as you would ask a colleague; it reads the documents it has access to and prepares an answer, which you then correct.",
      ],
      rows: [
        ["Finding", "A provenance, an exchange from last year, the list of works shown at a fair. What used to take a morning of searching now starts with a question."],
        ["Writing", "A first draft of a press release, a wall label, a translation, a reply to an email. A place to begin, which your own voice then puts right."],
        ["Following up", "An unanswered enquiry, a promise made at a fair, a loan coming to an end. AI reminds you; you choose the moment and the words."],
      ],
    },
    uses: {
      label: "Every day",
      title: "Four concrete uses of AI in a gallery",
      intro: "Four ordinary moments, with what AI prepares and what stays in your hands.",
      yours: "What stays with you",
      items: [
        { scene: 0, title: "Starting the day", text: "Before the gallery opens, you ask what is waiting for you. The assistant lists the enquiries still open and recalls the context of each one.", yours: "Deciding whom to answer first, and what can wait.", link: ["Liquid Artwork, for enquiries that need a reply", "/software/assistant/"] },
        { scene: 2, title: "Replying to a collector", text: "Marie Beaumont asks about a painting she saw at a fair. The work, its dimensions and its availability are found in the inventory and placed in your reply, without leaving Gmail.", yours: "The tone of the letter, and the work you would like to show her next.", link: ["Automating a reply to a collector", "/guides/gallery-email-automation/"] },
        { scene: 1, title: "Completing an artwork record", text: "The images are in a folder, the certificate in an email, the dimensions in a spreadsheet. AI helps bring them together and points out what the record is missing.", yours: "Checking attribution, provenance and price before anything is shared.", link: ["Cleaning and migrating your inventory", "/art-inventory-migration/"] },
        { scene: 3, title: "Keeping the thread after a fair", text: "An enquiry arrives: a reply is prepared with the artwork record, and a reminder is set for the following week. The people you met on the stand are not lost on the way home.", yours: "Reading it over, sending it, or picking up the phone.", link: ["Liquid Artwork, for the history of each relationship", "/software/assistant/"] },
      ],
      note: "Illustrations taken from the studio’s own tools. Names, works and prices are fictional.",
      more: "For a more practical read, see our guide to [ChatGPT for art galleries](/chatgpt-art-galleries/).",
    },
    limits: {
      label: "Trust",
      title: "The limits of AI, and the human part",
      rows: [
        ["It can be wrong", ["AI can invent an exhibition, a date or a provenance with the same confidence as a true fact. Every biography, price and availability should be checked at the source before it leaves the gallery."]],
        ["Confidentiality is a choice", [
          "Not all plans are alike. [OpenAI](https://openai.com/enterprise-privacy/) and [Anthropic](https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training), the companies behind ChatGPT and Claude, state that they do not use data from their business plans to train their models by default. On a personal ChatGPT account, that use is [on by default](https://help.openai.com/en/articles/7730893-data-controls-faq) and can be turned off in the settings.",
          "The [CNIL](https://www.cnil.fr/fr/les-questions-reponses-de-la-cnil-sur-lutilisation-dun-systeme-dia-generative), the French data protection authority, advises never giving confidential data to a consumer service, and setting clear rules for the team. A buyer’s name, a negotiated price or a delivery address deserve that care.",
        ]],
        ["Opening as little as possible", ["We begin by deciding with you what AI may consult, what it may prepare and what stays closed to it. Nothing is connected without your agreement."]],
        ["What cannot be delegated", ["Recognising a work before others do. Standing by an artist through a period of doubt. Sensing that a collector needs time. These gestures make a gallery; AI is only worth having if it leaves more room for them."]],
      ],
      sources: "OpenAI and Anthropic terms and CNIL guidance consulted on 26 December 2026.",
    },
    support: {
      label: "The studio",
      title: "Working with the studio",
      paragraphs: [
        "R.R Studio is a Paris-based design and technology studio devoted to the art world. We start from your work as it is, with your tools and your habits.",
        "The Workshop is a good first step: one real case, half a day, and a team that can do it again on its own. The Membership is for galleries that want to move forward over time, with a studio that knows the house.",
      ],
    },
    faqTitle: "Questions about AI in art galleries",
    faq: [
      ["How can an art gallery use AI?", "Start with a task you repeat every week: replying to enquiries, completing artwork records, translating a press release or preparing follow-ups after a fair. Try it on a real case, read the result closely, then decide whether it deserves a place in your routine."],
      ["ChatGPT or Claude: which AI is best for a gallery?", "Both can write, read documents and connect to certain tools. The choice depends on your email, your inventory, the plan you take and how at ease your team feels. During the Workshop, we set up the one that suits you."],
      ["Can AI replace a gallerist or a gallery assistant?", "No. It can prepare a text, find information or recall a deadline. It knows neither an artist’s studio nor what is at stake in a conversation with a collector. Its answers always need to be read over."],
      ["Is it safe to give collectors’ data to ChatGPT?", "Not on a consumer account. The CNIL, the French data protection authority, advises against entering confidential or personal data there. Choose a business plan, check its terms, limit access to what is needed and agree on one rule for the whole team."],
      ["Can AI work with Artlogic and Gmail?", "Gmail can connect to ChatGPT and Claude, depending on the plan. For Artlogic, it depends on your account’s access; an inventory export is often enough to begin. We look at what is possible before suggesting a connection. See also our guide to [Artlogic alternatives](/guides/artlogic-alternatives/)."],
      ["Do we need technical knowledge?", "No. Being able to describe your work is enough. We set up the tools with you and start from your own documents."],
      ["How much does AI support cost for a gallery?", "The Workshop costs €350 including VAT for half a day. The Membership costs €700 a month including VAT and covers two days of studio work. It can be stopped with one month’s notice."],
    ],
    relatedTitle: "Further reading",
    related: [
      ["ChatGPT for art galleries", "/chatgpt-art-galleries/"],
      ["Automating a reply to a collector", "/guides/gallery-email-automation/"],
      ["Being found by Google and AI search", "/art-gallery-seo/"],
      ["Artlogic alternatives", "/guides/artlogic-alternatives/"],
      ["Our approach", "/approach/"],
    ],
    service: "AI support for art galleries",
    about: ["Artificial intelligence", "Art gallery"],
  },
};
