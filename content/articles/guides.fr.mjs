const liquid = 'https://liquidart.work/fr';
const artlogic = 'https://support.artlogic.net/hc/en-gb/articles/360020534099-How-to-export-artwork-details-images-and-image-filenames-to-excel';
const whatsapp = 'https://faq.whatsapp.com/3398508707096369/?cms_platform=web&locale=fr_FR';

const guides = [
{
 cover:'/mockups/artworks/g1.jpg',
 slug: 'integration-gmail-whatsapp-galerie-art',
 title:'Comment connecter Gmail et WhatsApp', subtitle:'à l’inventaire d’une galerie d’art ?',
 seoTitle:'Gmail et WhatsApp pour galeries d’art | Connecter son inventaire',
 description:'Retrouvez une œuvre depuis Gmail ou WhatsApp, partagez son prix et ses dimensions et gardez une trace des envois avec Liquid Artwork.',
 intro:['« La grande peinture près de l’entrée est-elle toujours disponible ? Pourriez-vous m’envoyer son prix et ses dimensions ? »','Pour répondre à ce message, on ouvre l’inventaire, on retrouve la vue d’exposition, on vérifie la disponibilité auprès d’un collègue et on cherche le bon fichier image. Pendant une foire, la même opération se répète d’un collectionneur à l’autre.','Chez R.R Studio, nous avons conçu Liquid Artwork pour rendre les fiches des œuvres accessibles là où l’équipe rédige ses réponses.'],
 points:[['Gmail','Insérer une œuvre dans un brouillon.'],['WhatsApp','Obtenir une fiche à transférer soi-même.'],['Suivi','Retrouver les œuvres proposées à un contact.']],
 chapters:[
 ['Inventaire','Quelles informations faut-il connecter ?',[
 'Partez d’une demande récente. Pour la peinture près de l’entrée, une vue du stand permet d’identifier la toile. Sa référence permet ensuite de retrouver le bon format, même si plusieurs tableaux de la série portent le même titre.',
 'Choisissez les champs à communiquer au collectionneur. Une image, le nom de l’artiste, le titre, l’année, la technique, les dimensions et le prix dans la bonne devise suffisent souvent. Le coût d’achat et les conditions du dépôt restent dans la fiche interne.',
 'Liquid Artwork accepte les fichiers Excel ou CSV. La connexion à Artlogic est proposée en bêta. Si vous travaillez à partir d’un export, décidez qui actualise les disponibilités avant de commencer à partager des fiches.'
 ]],
 ['Gmail','Insérer une œuvre dans une réponse Gmail',[
 'Ouvrez le message du collectionneur et commencez votre réponse. Dans le brouillon, ouvrez Liquid Artwork et recherchez le nom de l’artiste. Sélectionnez l’œuvre en vous aidant de sa vignette et de ses dimensions. Son image et son prix rejoignent votre e-mail.',
 'Vous pouvez consacrer le reste du message à ce que le collectionneur a remarqué pendant sa visite. Voici une réponse possible pour une œuvre fictive.'
 ],'Bonjour Marie, vous aviez raison, il s’agit bien du grand format de la série. Evening Field mesure 120 × 120 cm et son prix est de 8 000 €. Je vous joins aussi une vue de l’accrochage pour que vous puissiez apprécier son échelle.'],
 ['WhatsApp','Retrouver une fiche depuis son téléphone',[
 'Sur WhatsApp, la recherche se fait dans une conversation dédiée avec l’assistant Liquid Artwork. Envoyez-lui le nom de l’artiste et le titre. Il vous retourne la fiche avec le prix et la disponibilité enregistrés.',
 'Touchez « Envoyer à… » et choisissez le contact pour consigner la sélection dans son historique. Transférez ensuite vous-même la fiche depuis votre compte WhatsApp. L’assistant ne lit pas vos conversations habituelles et n’envoie rien au collectionneur.',
 'Cette distinction compte pour le suivi. Une fiche préparée pour Marie ne prouve ni son envoi effectif ni sa lecture.'
 ]],
 ['Historique','Reprendre une conversation trois mois plus tard',[
 'Une nouvelle peinture de la série arrive à la galerie. Avant d’écrire à Marie, recherchez la sélection associée à son nom. Avait-elle vu le grand format ou le petit dessin préparatoire ? Cette précision change le message que vous allez lui adresser.',
 'Lorsque vous testez une intégration, essayez aussi de retrouver l’information depuis le compte d’un collègue autorisé. Une partie de la valeur de cet historique tient à la possibilité de reprendre un échange en l’absence de la personne qui l’a initié.'
 ]],
 ['Sur mesure','Quand adapter l’intégration à sa galerie ?',[
 'Si vous transmettez régulièrement des sélections de cinq ou six œuvres, une fiche à la fois peut devenir laborieuse. Un développement sur mesure peut regrouper les œuvres dans un PDF ou une viewing room privée, avec une version sans prix pour un prescripteur.',
 'Pour définir le premier développement utile, reprenez vos dix dernières réponses. Repérez l’étape que vous avez répétée presque à l’identique et celle qui exigeait votre jugement. La première est généralement un bon point de départ.'
 ]]],
 cta:['Essayez avec une vraie demande','Choisissez un e-mail récent et une œuvre de votre inventaire. La démonstration de Liquid Artwork permet de suivre le parcours de la recherche au partage.','Découvrir Liquid Artwork',liquid],
 refs:[['Liquid Artwork — fonctionnement des intégrations',liquid],['Préparer un inventaire pour une migration','/fr/migration-inventaire-art/']], related:[1,2]
},
{
 cover:'/mockups/paintings/ia-orana-maria-gauguin.jpg',
 slug: 'whatsapp-business-galerie-art',
 title:'WhatsApp Business',subtitle:'pour une galerie d’art',
 seoTitle:'Comment utiliser WhatsApp Business en galerie d’art ?',
 description:'Organisez les demandes de prix, partagez les fiches des œuvres et préparez vos rendez-vous avec WhatsApp Business. Exemples de messages pour galeries.',
 intro:['Un collectionneur envoie une photo de votre stand avec deux mots. « Celle-ci ? » Sur l’image, trois dessins se superposent. Avant de parler de prix, il faut savoir lequel a retenu son attention.','Voici comment organiser WhatsApp Business pour passer de cette première photo à une visite, tout en gardant le ton personnel de la conversation.'],
 points:[['Identifier','Confirmer le détail qui distingue l’œuvre.'],['Classer','Donner à chaque échange une prochaine étape.'],['Partager','Préparer une fiche lisible sur téléphone.']],
 chapters:[
 ['Profil','Que voit un collectionneur qui reçoit votre numéro ?',[
 'Imaginez qu’un conseiller transmette votre numéro à sa cliente après une foire. Vérifiez depuis un autre téléphone que le nom et l’image du profil permettent de reconnaître la galerie. Renseignez l’adresse, les horaires habituels et le site où retrouver les artistes.',
 'Si le numéro est partagé, signez le premier message de votre prénom. La personne saura qui demander lorsqu’elle passera sur le stand. Lors d’un déplacement, précisez quand vous pourrez confirmer une disponibilité auprès de la galerie.'
 ]],
 ['Étiquettes','Organiser les conversations selon le travail à faire',[
 'Dans WhatsApp Business, les étiquettes permettent de regrouper les discussions. Pour une petite équipe, commencez par trois catégories. « À identifier » rassemble les photos à rapprocher de l’inventaire. « Prix à confirmer » suppose une vérification interne. « Visite à fixer » regroupe les personnes qui attendent un créneau.',
 'En fin de journée, ouvrez chaque catégorie avec la personne qui reprend le téléphone. Si une même discussion concerne plusieurs œuvres à des étapes différentes, créez une ligne de suivi par œuvre dans votre CRM.'
 ]],
 ['Réponses','Préparer trois messages qui laissent place à la conversation',[
 'Gardez quelques formulations en réponses rapides. Modifiez le détail qui situe la rencontre avant chaque envoi. Pour lever une ambiguïté, vous pouvez écrire « Vous pensez au dessin à l’encre accroché à gauche, juste au-dessus du petit paysage ? »',
 'Si une option est en cours, indiquez une échéance réaliste. « Une personne a posé une option jusqu’à demain midi. Souhaitez-vous que je vous prévienne dès que j’ai sa réponse ? »',
 'Pour proposer une visite, repartez de la question posée. « Vous vouliez voir le relief de près. L’œuvre revient à la galerie jeudi. Est-ce que vendredi vers 11 h vous conviendrait ? »'
 ]],
 ['Fiches','Que mettre dans une fiche d’œuvre sur WhatsApp ?',[
 'Sur un petit écran, associez une image nette à une légende courte. Indiquez si les dimensions comprennent le cadre. Pour une édition, précisez le numéro de l’exemplaire proposé. Un second visuel peut montrer le détail demandé, par exemple la tranche d’une toile ou la signature.',
 'Si retrouver la bonne image prend trop de temps, un assistant relié à l’inventaire comme Liquid Artwork peut préparer la fiche dans une discussion séparée. Vous la vérifiez puis la transférez au destinataire. Cette recherche dans votre base nécessite une intégration complémentaire à WhatsApp Business.'
 ]],
 ['Relance','Que faire une fois la fiche envoyée ?',[
 'Consignez la référence, la date et l’engagement pris. « Envoyer une vue encadrée jeudi » suffit pour qu’un collègue puisse reprendre la conversation. Si la personne demande à poursuivre par e-mail, notez ce choix et envoyez les documents sur ce canal.',
 'Une fois le rendez-vous fixé, retirez l’étiquette correspondante. Une liste courte de demandes ouvertes reste beaucoup plus facile à parcourir pendant une journée de vernissage.'
 ]]],
 cta:['Préparer vos fiches depuis WhatsApp','Montrez-nous une fiche type et les informations que vous souhaitez partager selon le destinataire.','Parler au studio','/fr/contact/'],
 refs:[['WhatsApp — utiliser les étiquettes',whatsapp],['Liquid Artwork — assistant WhatsApp',liquid]],related:[0,3]
},
{
 cover:'/mockups/artworks/g4.jpg',
 slug: 'connecter-artlogic-outils-galerie',
 title:'Comment connecter Artlogic',subtitle:'aux autres outils de la galerie ?',
 seoTitle:'Connecter Artlogic à Excel, Gmail et WhatsApp | R.R Studio',
 description:'Comment choisir entre export Excel et synchronisation pour utiliser vos données Artlogic dans Gmail, WhatsApp ou une application sur mesure.',
 intro:['Vendredi, une galerie exporte les œuvres de son prochain stand. Samedi, une toile est réservée dans Artlogic. Lundi, elle apparaît encore disponible dans le fichier utilisé pour répondre aux collectionneurs.','Avant de connecter Artlogic à une messagerie ou à un outil de vente, décidez combien de temps une information peut rester exacte sans être actualisée.'],
 points:[['Export','Une sélection datée pour un usage ponctuel.'],['Synchronisation','Un flux à vérifier pour les données qui évoluent.'],['Contrôle','Une fiche de référence en cas de divergence.']],
 chapters:[
 ['Usages','Quelles données doivent circuler ?',[
 'Prenez deux documents de la même exposition. Le cartel imprimé reprend le titre, la date et la technique. La liste de vente comporte également le prix, la devise et la disponibilité. Une correction de titre peut attendre le prochain tirage. Une réservation change immédiatement la réponse à donner.',
 'Pour chaque destination, notez les champs nécessaires et la personne qui les valide. Si Artlogic fait foi pour le statut commercial, une modification dans une copie Excel ne doit pas annuler une option saisie par la galerie.'
 ]],
 ['Excel','Préparer un export Artlogic pour Excel',[
 'Dans la base d’œuvres, limitez la sélection aux pièces concernées. Consultez les options d’export de votre compte pour choisir les données et le traitement des images. Artlogic documente notamment l’export des informations et des noms de fichiers image vers Excel.',
 'Conservez une référence stable par œuvre. Deux pièces peuvent s’appeler Sans titre, partager la même année et avoir des dimensions proches. Pour un multiple, vérifiez que la référence identifie aussi le bon exemplaire.',
 'Datez le fichier et ouvrez-le sur le poste qui servira à préparer les envois. Une colonne de noms de fichiers peut sembler complète alors que les images restent sur un disque inaccessible à l’équipe.'
 ]],
 ['Messageries','Utiliser les données dans Gmail ou WhatsApp',[
 'Pour un premier essai, importez une sélection Excel dans Liquid Artwork. Recherchez un même artiste depuis un brouillon Gmail puis depuis la conversation WhatsApp dédiée. Comparez les fiches obtenues avec celles d’Artlogic avant tout envoi.',
 'Ce test valide la présentation et la correspondance des données. Tant que vous travaillez sur un fichier exporté, les changements ultérieurs dans Artlogic restent à reporter. Vérifiez les options en cours dans la base de référence.'
 ]],
 ['Connexion','Quand passer à une synchronisation ?',[
 'Si deux personnes mettent à jour les statuts pendant une foire, des exports successifs deviennent difficiles à suivre. Liquid Artwork présente sa connexion directe à Artlogic en version bêta. Vérifiez sa disponibilité pour votre compte, les champs pris en charge, le sens des échanges et le délai de mise à jour.',
 'Pour une intégration sur mesure, demandez d’abord quels accès sont disponibles auprès de l’éditeur. Une lecture à sens unique peut suffire si les ventes et les réservations continuent à être saisies dans Artlogic.'
 ]],
 ['Recette','Tester quatre cas avant de connecter tout le stock',[
 'Choisissez deux homonymes, une œuvre sans prix public, une édition et une pièce sous option. Vérifiez les images, la devise, le numéro d’édition et la manière dont un prix absent est présenté. Un champ vide ne doit jamais devenir « 0 € ».',
 'Modifiez ensuite un statut sur une fiche de test. Chronométrez son apparition dans l’outil connecté. Enfin, demandez ce que voit l’équipe si la connexion s’interrompt. Afficher la date du dernier échange réussi aide à décider quand revenir à Artlogic.'
 ]]],
 cta:['Tester votre export Artlogic','Nous pouvons examiner un extrait anonymisé de votre inventaire et identifier les champs à reprendre pour votre usage.','Étudier une intégration','/fr/contact/'],
 refs:[['Artlogic — exporter les œuvres et les images vers Excel',artlogic],['Liquid Artwork — options d’import',liquid],['Nettoyage et migration d’inventaire','/fr/migration-inventaire-art/']],related:[0,4]
},
{
 cover:'/mockups/paintings/cypresses-van-gogh.jpg',
 slug: 'relance-collectionneurs-apres-foire-art',
 title:'Après une foire d’art,',subtitle:'comment automatiser les relances ?',
 seoTitle:'Après une foire d’art, comment relancer les collectionneurs ?',
 description:'Organisez les demandes du stand, préparez des brouillons personnalisés et planifiez vos relances après une foire avec trois exemples de messages.',
 intro:['Le lundi matin, deux membres de la galerie s’apprêtent à écrire à la même collectionneuse. L’un lui a promis un prix sur le stand. L’autre a déjà reçu sa demande de visite sur WhatsApp.','Pour automatiser le suivi après une foire, commencez par réunir les promesses faites à chaque personne. Un seul message bien informé peut alors répondre aux deux demandes.'],
 points:[['Sur le stand','Noter l’œuvre et la demande précise.'],['Au retour','Attribuer chaque réponse à une personne.'],['Ensuite','Automatiser les rappels et vérifier les brouillons.']],
 chapters:[
 ['Collecte','Que noter pendant la rencontre ?',[
 'Prévoyez un formulaire utilisable sur téléphone. Renseignez le nom, le canal de contact préféré, la référence de l’œuvre, la demande, le responsable et l’échéance. Ajoutez une phrase reprenant les mots de votre interlocuteur.',
 '« Aime la série » laisse peu de pistes. « Cherche une œuvre horizontale de moins de 90 cm pour la bibliothèque » permet de préparer une proposition dès le retour. Si la personne souhaite seulement recevoir le dossier de l’artiste, limitez le suivi à cette demande.'
 ]],
 ['Priorités','Dans quel ordre reprendre les demandes ?',[
 'Le soir même, relisez les notes du stand avec les messages reçus. Rapprochez les contacts en vérifiant les adresses et numéros. Deux personnes d’une même collection peuvent utiliser une adresse commune tout en ayant des rôles différents.',
 'Traitez d’abord les options qui expirent et les documents promis pour une date précise. Préparez ensuite les sélections et les propositions de rendez-vous. Pour un contact qui a demandé des nouvelles à la prochaine exposition, programmez un rappel lié à cette exposition.'
 ]],
 ['Automatisation','Un exemple de suivi avec un tableur et Gmail',[
 'Une ligne du tableur correspond à une demande. Lorsqu’elle passe au statut « À préparer », une automatisation peut rechercher la référence dans l’inventaire et créer un brouillon Gmail pour le responsable. Si la référence est ambiguë ou si le prix manque, la ligne passe « À vérifier ».',
 'Enregistrez l’identifiant du brouillon dans la ligne. Ainsi, une correction de dimensions peut mettre à jour le brouillon existant sans en créer un deuxième. Le responsable vérifie la disponibilité et le destinataire avant l’envoi.',
 'Chaque matin, un récapitulatif peut lister les échéances dépassées. Retirez les demandes closes et suspendez le rappel dès qu’une réponse arrive. Pour une conversation menée sur WhatsApp, prévoyez une mise à jour manuelle si votre outil n’a pas accès à cet échange.'
 ]],
 ['Messages','Trois exemples de relance après une foire',[
 'Pour un document promis. « Bonjour Jeanne, voici la vue de profil de la sculpture dont nous parlions dimanche. Le socle mesure 32 cm de profondeur. Je vous joins le plan coté pour que vous puissiez vérifier la place disponible. »',
 'Pour une option qui arrive à échéance. « Bonjour David, comme convenu, je vous confirme que le dessin est réservé pour vous jusqu’à jeudi à 18 h. Souhaitez-vous le revoir à la galerie demain après-midi ? »',
 'Pour une nouvelle sélection. « Bonjour Inès, j’ai retrouvé deux œuvres sur papier de la série que vous aviez repérée sur le stand. La plus petite mesure 72 cm avec son cadre. Souhaitez-vous recevoir une photo des deux côte à côte ? »'
 ]],
 ['Bilan','Que mesurer une semaine après la foire ?',[
 'Comptez les demandes auxquelles la galerie a répondu dans le délai promis, celles qui restent sans responsable et celles qui ont abouti à une visite ou à une seconde sélection. Relisez ensuite les dossiers en retard.',
 'Si plusieurs réponses attendaient une image, préparez un dossier de visuels avant la prochaine foire. Si les doublons viennent de conversations réparties entre plusieurs téléphones, privilégiez une vue partagée des engagements.'
 ]]],
 cta:['Préparer la prochaine foire','Nous pouvons concevoir un formulaire de stand, un tableau de suivi et des brouillons Gmail à partir des outils de votre équipe.','Organiser le suivi','/fr/contact/'],
 refs:[['Préparer des PDF et des viewing rooms','/fr/taches/supports-de-vente/'],['ChatGPT pour les galeries','/fr/chatgpt-galerie-art/']],related:[4,1]
},
{
 cover:'/mockups/artworks/g5.jpg',
 slug: 'crm-galerie-art',
 title:'Quel CRM choisir',subtitle:'pour une galerie d’art ?',
 seoTitle:'Quel CRM choisir pour une galerie d’art ? Guide pratique',
 description:'Comparez tableur, CRM intégré à l’inventaire, logiciel généraliste et développement sur mesure à partir de trois situations de vente en galerie.',
 intro:['« À qui avons-nous déjà montré ce dessin, à quel prix et qui devait rappeler le collectionneur ? » Posez cette question à deux personnes de la galerie. Si chacune doit fouiller dans ses e-mails pour retrouver la moitié de la réponse, vous avez un bon scénario pour comparer des CRM.','Un CRM est un outil de gestion de la relation client. En galerie, son intérêt tient à la façon dont il relie une personne, une œuvre et une conversation dans le temps.'],
 points:[['En solo','Un tableur structuré peut suffire.'],['En équipe','Tester d’abord les fonctions de la base existante.'],['Sur mesure','Cibler la tâche qui reste difficile à accomplir.']],
 chapters:[
 ['Structure','Que doit contenir une fiche collectionneur ?',[
 'Séparez les informations durables des événements. Le nom, les coordonnées et le canal préféré appartiennent à la fiche contact. Une proposition de prix appartient à un échange daté, lié à une œuvre et à une devise.',
 'Si le prix catalogue change en janvier, vous devez pouvoir retrouver celui communiqué en octobre. De même, un conseiller peut représenter plusieurs collections. Une note unique dans sa fiche risque de mélanger des projets distincts.',
 'Pour démarrer dans un tableur, créez un onglet Contacts et un onglet Échanges. Reliez-les par un identifiant stable. Une ligne par proposition permet de filtrer les personnes qui ont vu une œuvre sans écraser les échanges précédents.'
 ]],
 ['Comparaison','Quelle solution pour quelle organisation ?',[
 'Un tableur partagé convient si une seule personne suit la plupart des échanges et peut revoir régulièrement les demandes ouvertes. Son point faible apparaît quand plusieurs personnes créent des copies ou modifient différemment les mêmes statuts.',
 'Si votre galerie gère déjà les œuvres dans un logiciel spécialisé comme Artlogic, testez en premier les fonctions de gestion des contacts disponibles dans votre formule. Voyez si l’équipe peut retrouver une proposition en partant de la fiche de l’œuvre.',
 'Un CRM généraliste mérite un essai si votre difficulté principale concerne la répartition des demandes entre commerciaux. Vérifiez le travail nécessaire pour rattacher plusieurs œuvres à une proposition et distinguer une option sur une pièce d’une vente confirmée.',
 'Une extension sur mesure devient intéressante lorsque la base convient à l’équipe mais que les échanges par Gmail ou WhatsApp restent difficiles à consigner. Une intégration ciblée peut éviter de migrer tout l’historique.'
 ]],
 ['Essai','Trois scénarios à faire jouer pendant une démo',[
 'Premier essai. Un collectionneur a vu six œuvres à Paris, puis deux à Bruxelles. Demandez à retrouver uniquement les œuvres encore disponibles qu’il a déjà vues, avec les prix transmis à chaque date.',
 'Deuxième essai. Une collaboratrice part en congé demain. Son collègue doit retrouver toutes les options qui expirent cette semaine, les documents promis et la personne à contacter pour chaque dossier.',
 'Troisième essai. Exportez un contact fictif avec ses propositions et ses prochaines échéances. Ouvrez le fichier obtenu et vérifiez que les liens entre les œuvres et les échanges restent compréhensibles en dehors du logiciel.'
 ]],
 ['Budget','Comparer le coût sur deux ans',[
 'Additionnez vingt-quatre mois d’abonnement pour toute l’équipe, la reprise des données, la formation, les intégrations et la maintenance. Pour une application sur mesure, incluez également les adaptations aux changements des messageries et l’assistance après livraison.',
 'Prenons une galerie fictive qui saisit quarante propositions par semaine. Trois minutes de double saisie par proposition représentent deux heures hebdomadaires, soit 92 heures sur 46 semaines. Mesurez ce temps sur un échantillon avant de le compter comme une économie possible.'
 ]],
 ['Décision','Comment trancher après le test ?',[
 'Demandez à deux membres de l’équipe d’utiliser les solutions retenues avec les mêmes dossiers fictifs. Notez le temps de saisie, les informations perdues et les opérations qui nécessitent une aide extérieure.',
 'Si votre système actuel passe les trois essais mais que personne ne pense à reporter les envois, commencez par simplifier cette étape. Si vous ne pouvez pas reconstituer une proposition même avec des données complètes, le choix de la base mérite d’être revu.'
 ]]],
 cta:['Comparer vos options avec le studio','Prenons une vente récente, du premier message à la facture. Nous regarderons ce que vos outils couvrent déjà et ce qui mérite d’être adapté.','Parler de votre CRM','/fr/contact/'],
 refs:[['Notre approche des outils sur mesure','/fr/approach/'],['Liquid Artwork — suivi des œuvres partagées',liquid]],related:[3,0]
}
];

export default guides.map(g => ({
 ...g, language:'fr', category:'Outils pour galeries', guide:true,
 path:'/fr/'+g.slug+'/', translations:{fr:'/fr/'+g.slug+'/'},
 author:{name:'R.R Studio',type:'Organization',url:'/fr/'},
 published:'2026-12-14',updated:'2026-12-14',
 sources:g.refs.map(([,url])=>url).filter(url=>url.startsWith('https://')),
 sections:[...g.chapters.map(([label,title,paragraphs,quote],i)=>({label,title,paragraphs,quote,id:'chapitre-'+(i+1)})),
 {type:'ArticleCTA',id:'contact-studio',title:g.cta[0],paragraphs:[g.cta[1]],cta:{text:g.cta[2],href:g.cta[3]}}],
 related:[...g.related.map(i=>[guides[i].title+' '+guides[i].subtitle,'/fr/'+guides[i].slug+'/']),...g.refs]
}));
