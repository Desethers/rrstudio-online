// Exact text-node translations for the illustrative interfaces. Product names stay unchanged.
const entries = [
['De la conversation','From conversation'],['à l’action','to action'],
['Nouvelle mission','New task','+ Nouvelle mission'],
['Inventaire d’œuvres','Gallery Inventory'],['Préférences du collectionneur','Collector preferences'],
['Œuvres disponibles','Available artworks'],['Visuels et documents','Images and documents','Visuels & documents'],
['À vérifier','Ready for review'],['Vous gardez le dernier regard.','You have the final say.'],
['Prépare une sélection d’œuvres pour mon prochain rendez-vous.','Prepare an artwork selection for my next appointment.'],
['Je rassemble les informations utiles.','I’m gathering the relevant information.'],
['E-mails · Inventaire · Visuels','Emails · Inventory · Images','Emails · Inventaire · Visuels'],
['Sélection privée.pdf','Private Selection.pdf'],
['Visuels, dimensions et prix · À vérifier','Images, dimensions and prices · For review'],
['Votre galerie. Vos outils. Une seule demande.','Your gallery. Your tools. One request.'],
['Vos outils existants','The tools you already use'],['Les bonnes sources.','The right sources.'],
['Correspondances','Correspondence'],['Documents','Documents'],['Google Agenda','Google Calendar','Calendar'],['Rendez-vous','Appointments'],
['À connecter sur mesure','Custom connections'],['Votre inventaire aussi.','Your inventory, too.'],
['Œuvres et disponibilités','Artworks and availability','Œuvres & disponibilités'],['Compatibilité à vérifier','Compatibility to check'],
['Les accès et possibilités techniques de chaque outil sont à étudier.','Access and technical capabilities need to be checked for each tool.'],
['Prépare mon prochain rendez-vous collectionneur.','Help me prepare for my next collector appointment.'],
['Les derniers échanges','The latest correspondence'],['Le dossier de l’exposition','The exhibition folder'],['Les œuvres disponibles','Available works'],
['Connecter les sources utiles, puis les retrouver dans une même conversation. Disponibilité selon le compte.','Connect the sources you need and use them in one conversation. Availability depends on the account.'],
['La source','The source'],['Votre inventaire.','Your inventory.'],['Inventaire.xlsx','Inventory.xlsx'],['Export','Export'],
['Artiste','Artist'],['Titre','Title'],['Année','Year'],['Médium','Medium'],['Dimensions','Dimensions'],['Prix','Price'],['Disponibilité','Availability'],['Disponible','Available'],['Vendu','Sold'],
['Huile','Oil'],['La Classe de danse','The Dancing Class'],['Parade de cirque','Circus Sideshow'],['Les Cyprès','Cypresses'],['En bateau','Boating'],['vers 1870','c. 1870'],['Acrylique','Acrylic'],['Encre','Ink'],['5 œuvres','5 artworks'],['Fichier de démonstration','Sample file'],
['Quelles peintures disponibles entre 5 000 et 15 000 € ?','Which paintings are available between €5,000 and €15,000?'],
['D’un fichier d’inventaire à une sélection. Peintures du domaine public ; prix et disponibilités fictifs.','From an inventory file to a selection. Public-domain paintings; fictional prices and availability.'],
['La programmation','The schedule'],['07 h 59','07:59'],['08 h 00','08:00','08:00 AM'],
['Le point du matin','Gallery Daily Brief'],['Fréquence','Frequency'],['Du lundi au vendredi','Every weekday'],['Envoi','Delivery'],
['+ Recherche en ligne','+ Web research'],['E-mail / Notification','Email / Notification'],
['Récapitulatif préparé','Briefing ready','Briefing préparé'],['Bonjour.','Good morning.'],['Voici votre journée.','Here’s your day.'],
['Mercredi 2 décembre','Wednesday, December 2'],['Aujourd’hui','Today'],
['10 h 30 — Visite d’atelier','10:30 — Studio visit'],['14 h 00 — Rendez-vous collectionneur','14:00 — Collector appointment'],
['Relances','Follow-ups'],['3 demandes de collectionneurs attendent une réponse.','3 collector inquiries awaiting a reply.'],
['1 réservation d’œuvre à confirmer.','1 artwork reservation to confirm.'],['Actualités des artistes','Artist news'],
['2 annonces institutionnelles.','2 new institutional announcements.'],['Cette semaine','This week'],
['Date limite de candidature à la foire : vendredi.','Art fair application deadline on Friday.'],
['D’autres rendez-vous','Other recurring tasks'],['Un rythme à vous.','Your own rhythm.'],
['Suivi des collectionneurs','Collector Follow-up'],['Chaque lundi','Every Monday'],['Veille sur les artistes','Artist Watch'],['Chaque vendredi','Every Friday'],['Rapport des ventes','Sales Report'],['Chaque mois','Every month'],
['Configurer une fois, recevoir un point régulier. Exemple fictif ; contenu et canal de livraison selon configuration.','Set it up once and receive regular updates. Fictional example; content and delivery depend on the setup.'],
['La mission','The task'],['Retrouve les préférences de Marie, sélectionne cinq peintures et prépare le PDF et l’e-mail.','Find Marie’s preferences, select five paintings and prepare the PDF and email.','Retrouve les préférences de Marie, sélectionne cinq peintures et prépare le PDF et l’email.'],
['À partir des sources autorisées.','Using the approved sources.'],['Le travail en cours','Work in progress'],['Les étapes s’enchaînent.','One step after another.'],
['Lecture des échanges du collectionneur','Reading collector emails'],['Identification de ses préférences','Identifying preferences'],['Recherche dans l’inventaire','Searching gallery inventory'],['Sélection des œuvres disponibles','Selecting available artworks'],['Création du PDF','Generating PDF'],['Préparation du brouillon d’e-mail','Preparing email draft'],
['Le résultat','The result'],['Une sélection.','A selection.'],['Un point de vue.','A point of view.'],['5 œuvres · Aperçu 1–3','5 artworks · Preview 1–3'],
['Suivi du collectionneur','Collector follow-up'],['Brouillon d’e-mail · À vérifier','Email draft · For review','Email draft · À vérifier'],
['Une demande, des étapes, deux livrables à vérifier. Interfaces fictives ; peintures historiques à titre d’illustration.','One request, several steps, two outputs to review. Fictional interfaces; historic paintings for illustration.'],['Prix sur demande','Price on request'],['Nature morte, pommes et primevères, vers 1890','Still Life with Apples and a Pot of Primroses, c. 1890'],['Champ de blé avec cyprès, 1889','Wheat Field with Cypresses, 1889'],['Vassily Kandinsky','Wassily Kandinsky'],
['Espace de la galerie','Gallery Workspace'],['Un projet par sujet.','A project for each subject.'],
['Artistes','Artists'],['Expositions','Exhibitions'],['Communication','Communication'],['Relations collectionneurs','Collector Relations'],['Art Basel Paris / Sources','Art Basel Paris / Sources'],
['Les références utiles.','The reference material.'],['Biographie de l’artiste.pdf','Artist biography.pdf'],['Archives d’exposition.pdf','Exhibition archive.pdf'],['Ton de la galerie.md','Gallery tone of voice.md'],['Communiqué de presse.docx','Press release.docx'],
['Instructions du projet','Project instructions'],['Un ton direct.','A direct tone.'],['Des détails précis.','Precise details.'],['Votre vocabulaire.','Your vocabulary.'],
['Toujours vérifier les prix et les destinataires avant partage.','Always check prices and recipients before sharing.'],
['Des projets, des sources, des instructions. Un contexte organisé, sans mémoire exhaustive.','Projects, sources and instructions. Organised context, not an exhaustive memory.'],
['Les accès utiles','Useful access'],['Lire et préparer.','Read and prepare.'],['Lire l’inventaire','Read inventory'],['Rechercher des e-mails','Search emails'],['Créer des documents','Create documents'],['Autorisé','Allowed'],
['Votre validation','Your approval'],['Décider avant d’agir.','Decide before acting.'],['Modifier l’inventaire','Modify inventory'],['Envoyer des e-mails','Send emails'],['Validation requise','Approval required'],
['Les informations et actions sensibles restent sous votre contrôle.','Sensitive information and actions remain under your control.'],
['Exemple de politique d’accès, à définir avec votre équipe. Ces blocs ne reproduisent pas un écran natif.','An example access policy to agree with your team. These blocks do not reproduce a native settings screen.'],
['Rejouer l’animation','Replay animation'],
['De la conversation à l’action : Gmail, l’inventaire et Google Drive alimentent une demande dans ChatGPT, qui aboutit à une sélection en PDF à vérifier.','From conversation to action: Gmail, the inventory and Google Drive feed a request in ChatGPT, which produces a PDF selection for review.'],
['De la conversation à l’action. Interfaces illustratives et données fictives ; le résultat reste à vérifier.','From conversation to action. Illustrative interfaces and fictional data; the result must be reviewed.'],
['Trois petits modules : applications Gmail, Drive et Calendar ; inventaire et Artlogic sur mesure ; conversation ChatGPT utilisant ces sources.','Three small modules: Gmail, Drive and Calendar apps; custom inventory and Artlogic connections; a ChatGPT conversation using these sources.'],
['Deux cartes distinctes : un export Excel avec sept colonnes et cinq peintures du domaine public ; une requête ChatGPT fait apparaître trois peintures disponibles entre 5 000 et 15 000 euros.','Two separate cards: an Excel export with seven columns and five public-domain paintings; a ChatGPT query returns three available paintings between €5,000 and €15,000.'],
['Trois modules séparés : configuration quotidienne à 8 heures ; email fictif avec rendez-vous, relances, nouvelles d’artistes et échéance ; trois autres tâches hebdomadaires ou mensuelles.','Three separate modules: a daily 8 am schedule; a sample email with appointments, follow-ups, artist news and a deadline; three other weekly or monthly tasks.'],
['Trois petites cartes montrent une mission Work : demande, six étapes, puis PDF et brouillon à vérifier. Aucun envoi automatique. Trois peintures historiques illustrent l’aperçu de sélection.','Three small cards show a Work task: request, six steps, then a PDF and email draft for review. Nothing is sent automatically. Three historic paintings illustrate the selection preview.'],
['Trois petits blocs montrent les projets Gallery Workspace, les sources du projet Art Basel Paris et les instructions rédactionnelles propres à la galerie.','Three small blocks show gallery projects, source files for Art Basel Paris and the gallery’s writing instructions.'],
['Exemple de politique : lecture d’inventaire, recherche d’emails et création de documents autorisées ; modification d’inventaire et envoi d’emails soumis à approbation. Deux blocs distincts illustrent ces choix, pas un écran natif.','Example policy: reading inventory, searching email and creating documents are allowed; modifying inventory and sending email require approval. Two illustrative blocks, not a native settings screen.']
];
const translations = new Map();
for (const [fr,en,...aliases] of entries) for (const source of [fr,en,...aliases]) translations.set(source,{fr,en});
function translate(value,language) {
  const leading=value.match(/^\s*/)[0], trailing=value.match(/\s*$/)[0];
  const raw=value.trim(); if(!raw)return value;
  let text=translations.get(raw)?.[language] || raw;
  if(language==='en') {
    text=text.replaceAll('Huile ·','Oil ·').replaceAll('Acrylique ·','Acrylic ·').replaceAll(' · Huile',' · Oil').replaceAll(' · Acrylique',' · Acrylic');
    text=text.replace(/(\d[\d ]*) €/g,(_,n)=>'€'+Number(n.replaceAll(' ','')).toLocaleString('en-US'));
  } else {
    text=text.replaceAll('Gallery Workspace','Espace de la galerie').replaceAll('Calendar','Google Agenda').replaceAll('emails','e-mails').replaceAll('email','e-mail');
  }
  return leading+text+trailing;
}
export function localizeVisual(html,language) {
  return html.replace(/(?<=>)[^<>]+(?=<)/g,text=>translate(text,language))
    .replace(/aria-label="([^"]*)"/g,(_,label)=>`aria-label="${translate(label,language)}"`);
}
