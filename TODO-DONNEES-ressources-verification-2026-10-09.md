# Ressources gratuites : contre-vérification des modes d'emploi (9 octobre 2026)

J'ai rejoué chaque mode d'emploi sur l'outil réel, le 9 octobre 2026, dans un Chrome de bureau en thème clair. Pour chaque étape, j'ai vérifié trois choses : le libellé exact de la cible, la saisie et le résultat obtenu. J'ai aussi revu l'accès, les langues, les forces, les limites et les chiffres. Je n'ai résolu aucun CAPTCHA, envoyé aucun formulaire, créé aucun compte et rien téléchargé.

Le Registre européen des brevets bloque Chrome sans interface avec une vérification Cloudflare. Je l'ai donc vérifié dans le navigateur intégré, où la page s'est ouverte normalement, sans aucune interaction avec le contrôle.

**Bilan : 27 fiches vérifiées, 18 confirmées, 9 corrigées, 0 problématique.**
`derniere_verification: 2026-10-09` sur les 27 fiches. `consulte_le` mis à jour pour les sources relues (Le Lab, data.inpi, ClinicalTrials.gov, Légifrance).

## Fiches corrigées

### academie-ompi
- Étape 1, cible : « Catalogue des cours de l’Académie » → « Catalogue des cours ». Le premier libellé n'est que le titre de l'onglet du navigateur et n'apparaît pas dans la page. « Catalogue des cours » est le fil d'Ariane visible.
- Le reste est confirmé : 8 programmes avec chacun un bouton « Catalogue des Cours ». Le programme DL contient « Cours généraux » puis « Cours de perfectionnement ». DL101F figure à côté de DL001F et DL177F. « Accéder au cours » ouvre « Bienvenue à l’OMPI » avec « Créer un compte OMPI ». La page e-learning confirme que les cours généraux sont gratuits et proposés dans « plus de 10 langues ».

### clinicaltrials-gov
- Étapes 4 et 5 inversées : « Télécharger la liste » passe avant « Ouvrir une étude ». Sur la fiche d'une étude, le bouton « Download » ne télécharge que l'étude en cours. La liste se télécharge depuis la page de résultats, où « Download » propose bien CSV, JSON, RIS et le choix des champs (« Data Fields »).
- Chiffre : 606 387 → 606 601 études (accueil du 9/10). Le chiffre de 226 pays et territoires est confirmé.
- Le reste est confirmé. La recherche donne « Viewing 1-10 out of 157 studies for: Glioblastoma | In France ». « Recruiting (26) » puis « Apply Filters » laisse 26 études avec leurs villes. La fiche NCT06001281 affiche Sponsor (AP-HM), Study Overview et Contacts and Locations.

### data-inpi
- Étape 1, cible : « Je cherche » → « Nom, déposant, SIREN, dénomination, représentant... ». Sur l'accueil, « Je cherche » n'existe que dans le titre « Je cherche dans les bases Entreprises*, Marques, Brevets et Dessins et modèles ». Le champ porte le texte indicatif ci-dessus.
- Étape 3, cible : « Titre » → « DISPOSITIF D’AVERTISSEMENT POUR VEHICULES LORSQUE LA CLE DE CONTACT EST EN POSITION DE BLOCAGE AVEC FEUX ALLUMES ». « Titre » n'est que l'étiquette de colonne de la ligne de résultat.
- Le reste est confirmé : onglets Entreprises (0), Marques (0), Brevets (1), Dessins et modèles (0). La notice indique « STATUT EN FRANCE : Déchu » et une déchéance constatée le 31/08/2017. Le panneau « FILTRES » propose titre, déposants, inventeurs, date de publication, CIB et origine. L'export est limité aux « 500 premiers résultats ». La FAQ confirme les brevets français depuis 1902, européens et internationaux depuis 1978.

### euraxess
- Étape 1, cible : « Search for jobs » → « Search for Jobs » (majuscule exacte du lien sur l'accueil).
- Le reste est confirmé : filtre Country = France puis « Apply filters ». Chaque carte montre Research Field, Researcher Profile (ex. « Recognised Researcher (R2) »), Funding Programme et Application Deadline. « Save Search » affiche « To use this feature you have to be logged in as a registered user. ». L'accueil confirme 43 pays.

### hal
- Chiffres (accueil du 9/10) : 1 693 282 → 1 693 531 documents scientifiques ; 4 575 942 → 4 576 921 références.
- Étapes confirmées : « batterie sodium » donne des résultats triés par pertinence (Thèse, Article dans une revue, HDR). « Type de document » > « Brevet » laisse 1 résultat (WO2020183215A1). La notice hal-04015383 donne les auteurs, les laboratoires, le n° de brevet et la date « Soumis le ». La langue de l'interface est FR/EN.

### ip-helpdesk
- Étape 2, cible : « IP in EU-funded Projects » → « IP in EU-funded Research Projects » (libellé exact de la rubrique sur « IP management and resources »).
- Étape 1, résultat : « Rubriques : Getting started, IP in Business, IP in EU-funded Projects… » → « … IP in EU-funded Research Projects… ».
- Le reste est confirmé. La page projets UE présente Horizon Europe (95,5 Md€) et les publications du Helpdesk. « Ask us » mène à la Helpline (« Book a meeting » ou « Submit your question » par région, réponse en 3 jours ouvrés). « Horizon IP Scan » est un service gratuit pour les start-up et PME des projets collaboratifs.

### les-deeptech-tandem
- Étape 3, résultat : « « Toutes les offres », filtrables par ville, issues de projets de laboratoires. » → « « Toutes les offres » de projets deeptech, filtrables par ville. ». Sur les 159 offres, les premières viennent de start-up déjà sorties d'amorçage, pas toutes de laboratoires.
- Le reste est confirmé : « Offres Tandem » ouvre « Devenez ou recrutez un associé avec Tandem » (836 projets, 408 équipes). « Devenir associé » affiche « Tandem, comment ça marche ? » en 3 étapes. La mention « Source Dealroom » est bien sur l'accueil.

### registre-europeen-brevets
- Étape 3, résultat : « Tableau daté : chaque événement de la procédure, avec sa publication au Bulletin. » → « Tableau daté des événements, avec leur publication au Bulletin le cas échéant. ». Sur EP19734036, un seul des 7 événements renvoie au Bulletin européen des brevets.
- Le reste est confirmé : « Smart search » avec pa=cnrs and ti=sodium donne 6 demandes (titre, n° de demande et de publication, demandeur, CIB). Le dossier WO2020002246 indique « La demande est réputée retirée », avec pour demandeurs SAFT, ENSICAEN, Université de Caen Normandie et CNRS. « Veille du Registre (alertes par courrier électronique) » ouvre « Se connecter à la Veille du Registre ».

### theses-fr
- Chiffres (accueil du 9/10) : 486 919 → 486 935 thèses soutenues ; 80 775 → 80 806 en préparation.
- Langues : ajout de `multi`, car l'interface propose FR, EN et ES.
- Étapes confirmées : 172 résultats triés par pertinence. « En préparation (58) » laisse 58 sujets, chacun avec doctorant, direction, discipline, établissement et « Depuis » l'année. La fiche s428656 donne direction, établissement, laboratoire (IJL), résumé et mots clés.

## Fiches confirmées (aucune modification de fond)

- **aides-entreprises** : confirmé. « Recherche avancée » affiche 6 entrées. « Projet » ouvre « Recherche par projet ». « Innovation » se déplie. « Protéger ses innovations » puis « Rechercher » donne 26 aides, dont le Pass PI. « Créer une alerte » ouvre « Sauvegarder votre filtre » (Nom du filtre, Email). Le chiffre de 2445 aides est confirmé.
- **annuaire-entreprises** : confirmé. 2 résultats. La fiche 844 370 320 indique une création le 27/11/2018, SAS, PME, siège à Pessac. Onglets : Fiche résumé, Dirigeants, Documents, Données financières, Annonces et observations…
- **ansm** : confirmé. La page Chercheur et l'accordéon « Essais cliniques » sont classés par type de produit. « Guichet Innovation » mène à « Guichet innovation et orientation (GIO) » : accompagnement réglementaire, avis scientifiques, réunions de pré-soumission ; les consultants sont exclus. « Déposez une demande » renvoie à demarche.numerique.gouv.fr (FranceConnect ou compte).
- **bpifrance-creation** : confirmé. 27 résultats pour « deeptech » (Actualités, Documents, Manifestations). La fiche financement deeptech couvre l'apport, i-PhD, i-Lab, i-Nov, les levées de fonds et les business angels. Le lien vers l'outil ouvre la page de l'application avec le bouton « Trouver le bon financement pour mon projet ». L'aide au choix du statut est bien « en cours de refonte ». Le chiffre de 500 contenus est confirmé.
- **bpifrance-le-lab** : confirmé. Nos publications (Tout, Études, Baromètres) : 67 études et 58 baromètres. Le baromètre T3 2026 présente des « Messages clés » ; « Consulter le PDF de la publication » s'ouvre dans un nouvel onglet. La recherche « deeptech » donne 0 résultat. Seul `consulte_le` a été mis à jour.
- **conseillers-entreprises** : confirmé. Les sous-thèmes et « Réaliser un projet d’innovation » sont bien là. Le formulaire « Étape 1 sur 3 – Vos coordonnées » annonce un rappel sous 5 jours (délai moyen). Le chiffre de plus de 40 partenaires est confirmé.
- **cordis** : confirmé. 456 résultats mêlés. La fiche 856066 « Sodium_Ion_Batteries » affiche le coût total et la contribution de l'UE ; « Coordonné par » indique TIAMAT, France.
- **ctis-essais-cliniques-ue** : confirmé. La page conseille de traduire les mots-clés en anglais. 89 résultats triés par « Date de la décision ». « Localisations: » donne le statut par pays. « S’abonner à la recherche » fournit un lien RSS sur 7 jours.
- **france-biotech** : confirmé. « Annuaire des adhérents » : le filtre Type d'activité > Medtech (80) affiche adresse et site. « Offres d’emploi » se filtre par villes et type de contrat. « Voir la fiche » redirige bien vers la liste. La fondation en 1997 est confirmée.
- **google-patents** : confirmé. On obtient « (sodium ion battery); Assignee: CNRS; Country: FR; ». FR2933814A1 est « translated from French », avec CNRS et CEA comme titulaires et le statut « Expired - Fee Related ». Le lien Espacenet et la case Google Scholar sont présents.
- **horizon-europe-pcn** : confirmé. « Vos Points de Contact Nationaux » mène au tableau des PCN. « Contact » sur la ligne Juridique et Financier ouvre « Contactez les PCN » pré-rempli. Le calendrier est présenté par pilier. Le chiffre de 95,5 milliards € est confirmé.
- **legifrance** : confirmé. 191 résultats tous fonds, triés par pertinence. Le filtre « Codes » place en tête Code de la recherche, Article L531-1, EN VIGUEUR. On lit « VERSION EN VIGUEUR DEPUIS LE 27 DÉCEMBRE 2020 », modifié par la loi n°2020-1674.
- **portail-financement-ue** : confirmé. On décoche Forthcoming et Closed, puis « View results » affiche « Open For Submission ». Le sujet HORIZON-MISS-2026-07-CROSS-04 est présent en page 1, avec ses onglets. « Partner search » propose des filtres Programme, Topic et Country.
- **reseau-curie** : confirmé. Le menu « Réseau C.U.R.I.E. » mène à « Les métiers de la valorisation » (6 familles). « Découvrir le référentiel métier » pointe vers un PDF (HTTP 200, application/pdf). « Offres d'emploi » ouvre valodeck.fr. Le chiffre de 210 membres est confirmé.
- **reseau-satt** : confirmé. La page Chercheurs présente les quatre services, avec le programme « BOOST YOUR PHD » chez Lutech. Le carrousel « Découvrez les SATT en régions » est sur l'accueil. « Contact » ouvre « Contactez-nous ». Les chiffres 4650, 2357 et 987 au 1er janvier 2026 sont confirmés.
- **scanr** : confirmé. La recherche ouvre « Rechercher des structures ». « Répartition par secteur » est affichée. « Ajouter des filtres » ouvre « Filtrer les structures » (région, secteur, type d'organisme, financement…). L'interface est en FR/EN.
- **tmview** : confirmé. « photonix » donne 70 résultats (« Contient »). « Statut de la marque » distingue Cloturée, Expirée et Enregistrée. « Produits et Services » est ventilé par classe. Le chiffre de 143 131 363 marques et la recherche par image sont confirmés.
- **valodeck** : confirmé. « brevets » puis « Rechercher » donne 2 offres, dont « Assistant.e brevets F/H » (ONERA) avec Le poste, Missions et activités et Postuler. « Offres » ouvre « Toutes les offres » avec les filtres Secteur, Famille Métier, Type de contrat et Région. Le chiffre de 88 offres est confirmé.

## Points non relus en profondeur

- **reseau-curie**, limite « Pas de niveaux de salaire dans les fiches » : je n'ai pas relu le contenu du PDF du référentiel, pour ne pas le télécharger. J'ai seulement vérifié que le lien existe.
- Les exemples datés sont justes aujourd'hui mais changeront. C'est le cas du sujet d'appel UE en page 1 (tri par date d'ouverture), de l'offre Valodeck « Assistant.e brevets F/H » et du baromètre « T3 2026 » du Lab.

`npx astro check` : 0 erreur, 0 avertissement.
