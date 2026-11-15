# Zéro « à vérifier » — lot divers (consigne du 2026-10-02, travail des 2 et 3 octobre 2026)

26 fiches. Résultat : **14 gardées** (toutes en `statut_donnees: incomplet`, `derniere_verification: 2026-10-03`),
**12 retirées** (déplacées dans `donnees-retirees/zero-a-verifier-2026-10-02/divers/`, redirections 301 dans
`scripts/redirections-zav-divers.txt`). Aucune fiche passée en `dissoute` ou `fusionnee`. Aucun logo déplacé
(aucune fiche retirée n'avait de logo) : voir `scripts/logos-provenance-zav-divers.json`.

Les doutes et conflits ci-dessous ont été retirés des `notes` publiques.

## Gardées et corrigées

### chu-guyane
- Gardée : CHU réel, listé par le Réseau des CHU (chu-media.info/33-chru, lu le 2026-10-02), site actif.
- **SIREN/SIRET restent null.** Conflit non résolu :
  - mentions légales du site (relues le 2026-10-02) : « Centre Hospitalier Universitaire de Guyane, inscrite au
    répertoire SIREN sous le numéro 269 733 028 00 113 » ;
  - registre (2026-10-02) : 269733028 = « CENTRE HOSPITALIER DE CAYENNE », actif, siège avenue des Flamboyants ;
    931700595 = « CENTRE HOSPITALIER REGIONAL DE GUYANE (CHR) », créé le 2024-07-29, siège 3 avenue Alexis Blaise,
    FINESS 970306817 / 970306833 (FINESS consulté le 2026-09-28 par le lot CHU : 931 700 595 = « CHU DE GUYANE ») ;
  - marchés publics (BOAMP, avis 26-94466 du 2026-10-02, objet « … stérilisation du CHU de Guyane ») : l'acheteur
    publie encore sous le nom « Centre Hospitalier de Cayenne "Andrée ROSEMON" », sans SIREN dans l'avis.
  - Aucune source ne tranche ; l'interface finess.esante.gouv.fr n'a pas été rouverte (formulaire dynamique).
- Sources retirées de la fiche : FINESS et les deux pages Annuaire des Entreprises (elles ne soutenaient plus
  aucune valeur affichée). Notes réduites à la provenance du nom complet et de l'adresse.

### incubateur-hall-24
- Site actif (« Incubateur & Coworking à Rouen », lu le 2026-10-02). Ajouté : adresse « 24 rue Pavée, 76100 Rouen »
  et département 76 (mentions légales). Mission alignée sur le site (plus de 1 000 m², domiciliation, startup studio).
- SIREN null : le SIRET des mentions légales (834 497 737 00017, ADDRESS OFFICE NORMANDIE) est cessé au registre
  depuis le 2023-10-03 ; exploitant actuel non identifié. Retiré des notes et des sources.

### incubateur-inco
- Site actif (inco-group.co/fr et entrepreneurs.inco-group.co, lus le 2026-10-02). site_web → version française,
  page_utile → page des programmes. Écosystème : programmes en cours INCOPLEX IDF et Prevent2Care (France et pays
  nordiques). Région « National » conservée (programmes en France, dont un national).
- perimetre ramené à « Entrepreneuriat à impact » (« underrepresented founders », « climate » : cartographie seule).
- SIREN null : pas de mentions légales, plusieurs « INCO » au registre sans lien établi.

### incubateur-les-premieres-normandie
- Site actif (« seul incubateur en Normandie qui accompagne les femmes et les équipes mixtes », lu le 2026-10-03).
- Mis à null : `ville` (Caen ne venait que de Caen Normandie Développement ; le site ne nomme pas la ville),
  SIREN (conflit : le siège des mentions légales, 11 allée des Chênes 14920 Mathieu, correspond à l'association
  LES PREMIERES NORMANDIE, SIREN 928627157, **cessée** le 2026-03-27 ; NORMANDIE PIONNIERES, 499453058, Colombelles,
  active, sans lien publié). Adresse non reprise pour la même raison.
- Ajouté : nature « Association (mentions légales du site) ».
- Note : le logo existant (public/logos/incubateur-les-premieres-normandie.png) n'a pas été revérifié ici ;
  `scripts/logos-provenance.json` le classe aussi dans `refuses` (« marque du réseau ») — incohérence à arbitrer
  par le coordinateur.

### incubateur-m3-technopole-bordeaux-montesquieu
- Existence prouvée par la Communauté de communes de Montesquieu (lu le 2026-10-03) : « la Technopole Bordeaux
  Montesquieu vous accueille sur 45 hectares paysagés à Martillac avec … bureaux, laboratoires, incubateur,
  pépinière ». Mission ajoutée, page_utile → cette page.
- `adresse` mise à null : « 1 allée Jean Rostand, 33650 Martillac » est l'adresse de la Communauté de communes en
  pied de page, pas celle publiée pour la technopole.
- SIREN null : « TECHNOPOLE DE BORDEAUX » (450204839, même adresse) n'est relié par aucune source primaire.
  technopole-bordeaux-montesquieu.fr redirige vers bordeauxhotels.org (site tiers) : non retenu.
- Notes : seulement l'ancien nom de la fiche.

### incubateur-nwx
- Site actif (lu le 2026-10-03). Ajouté : adresse du siège (72 rue de la République, Le Petit-Quevilly, Seine
  Innopolis), département 76, nature « Association », écosystème (antenne au Forum digital, Colombelles).
  Mission réécrite d'après l'accueil du jour.
- SIREN null : le SIRET des mentions légales est celui de l'hébergeur OVH ; « Normandie Web Xperts » introuvable au
  registre.
- Point ouvert (hors consigne) : NWX est une association professionnelle du numérique, pas un incubateur ; le type
  `incubateur-autre` hérité du lot 4 mériterait d'être revu.

### incubateur-schoolab
- Site actif (lu le 2026-10-03) : « Schoolab opère quatre incubateurs et hubs d'innovation en Île-de-France » (Le
  Perqo à Saint-Ouen, La Station numixs à Sarcelles, Hub Rungis&Co, Hub The Future Is NEUTRAL à Flins). Écosystème
  ajouté, page_utile → /startup-entrepreneuriat/ (l'ancienne /startups y redirige).
- SIREN null : pas de mentions légales ; l'association SCHOOLAB (802269795) n'est pas reliée à la société.

### organisme-afpc
- Registre revérifié le 2026-10-03 (802547125, actif) ; « À propos » relu (créée le 16 décembre 2013). Notes
  purgées : contradiction sur la présidence (« À propos » : Jean-Luc Beylat ; « La gouvernance » : Christian
  Deleuze — aucune direction affichée), site en partie ancien, chiffres non datés.

### organisme-les-france
- SIREN null maintenu : une association « LES FRANCE » (390125037, 76 rue de la Pompe, Paris, 1976, active)
  existe, mais aucun document de LES France ne publie ce numéro. Retiré des notes, comme l'écart 560 / 400 membres.

### organisme-reseau-satt
- SIREN/SIRET gardés (registre = SIRET des mentions légales).
- Mis à null : `adresse` et `ville` (mentions légales : c/o SATT Ouest Valorisation, Rennes ; registre : 94 rue
  Saint-Lazare, Paris) ; `date_creation` (2014-05-30 = date d'inscription au répertoire SIRENE, pas une date de
  fondation publiée par l'association).
- Notes purgées : conflit 12 / 13 SATT, chiffres non datés, bureau.

### organisme-retis
- Registre revérifié le 2026-10-03 (429720204, actif, Hélioparc Pau). Notes purgées : écart « plus de 30 ans » /
  registre 2000, conflit 80 / près de 100 membres, mention de la préfecture du Var.

### pepite-corse, pepite-guyane, pepite-paca-est
- Sites pepitizy actifs et liste Pépite France relus le 2026-10-03.
- Ajouté : région « Corse » et « Guyane » (nom officiel du pôle ; le site de Pépite Guyane s'adresse « aux jeunes
  entrepreneurs de l'enseignement supérieur en Guyane »). pepite-paca-est garde « PACA » (coordonné par Université
  Côte d'Azur et l'Université de Toulon).
- Notes : formules « reste à confirmer » supprimées ; pepite-paca-est garde l'ancien nom (redirection
  pepite-pacaest.pepitizy.fr → pepite-mediterranee, constatée le 2026-10-03) et la coordination.

## Retirées (12)

| Fiche | Pourquoi | Redirection |
|---|---|---|
| critt-agroalimentaire | Nom ambigu, déjà éclaté en deux fiches vérifiées (critt-agroalimentaire-nouvelle-aquitaine, critt-agroalimentaire-sud) ; un 3e « CRITT agro alimentaire d'Auch » existe aussi | page CRITT |
| critt-materiaux | Aucune structure actuelle unique : un CRITT Matériaux Poitou-Charentes ancien, un CRITT Matériaux Innovation (Charleville) au nom différent | page CRITT |
| incubateur-boost10x | Site actif (boost10x.co, lu le 2026-10-02) mais aucune adresse, mention légale ni trace au registre : région Île-de-France non prouvable ; collectif de conseil, pas un incubateur | autres incubateurs |
| incubateur-diagora-incub | Aucune trace officielle d'un incubateur de ce nom (Diagora = centre de congrès de Labège) | autres incubateurs |
| incubateur-hemera | hemera.camp (lu le 2026-10-02) présente aujourd'hui un réseau de coworking, événementiel, domiciliation et cafés ; l'activité d'accélérateur (presse 2016) n'est plus attestée | accélérateurs |
| incubateur-la-cavalerie-pole-capital | Aucun site ; seule trace, un article de presse non daté | autres incubateurs |
| incubateur-la-fabrique-rennes | Location de salles et coworking, aucun programme d'incubation : hors périmètre | autres incubateurs |
| incubateur-la-nurserie-numerique | Site mort ; traces de presse 2015-2017 uniquement | autres incubateurs |
| incubateur-les-premieres-guadeloupe | Association active au registre (842245334) mais aucun site, absente de la page réseau de lespremieres.com (lue le 2026-10-03), page de l'État de 2023 inaccessible (HTTP 401) : activité d'incubation non prouvable | autres incubateurs |
| incubateur-nfactory-invest | nfactory.fr et nfactory.io injoignables (2026-10-02) ; SAS NFACTORY cessée, NFACTORY INVEST sans lien établi | autres incubateurs |
| incubateur-scal-e-nov | scalenov.com est un domaine à vendre (Sedo, lu le 2026-10-02) ; aucune autre source | accélérateurs |
| incubateur-skema-ventures | ventures.skema.edu ne résout plus ; skema.edu bloque les robots (Incapsula) ; le plan du site ne contient que des actualités SKEMA Ventures de 2021-2023 : activité actuelle non prouvable sur source ouverte | autres incubateurs |

Les fiches critt-agroalimentaire-nouvelle-aquitaine et critt-agroalimentaire-sud (hors lot) peuvent encore citer
« critt-agroalimentaire » dans leurs notes : à nettoyer par leur lot.

## Ce qui ne peut pas devenir sûr
- SIREN du CHU de Guyane (mentions légales contre registre/FINESS).
- SIREN de Hall 24, INCO, Les Premières Normandie, NWX, Schoolab, Technopole Bordeaux Montesquieu, LES France.
- Adresse et date de création du Réseau SATT.
- SKEMA Ventures : probablement actif, mais aucune page ouvrable aujourd'hui ; à réintégrer si une page officielle
  lisible est trouvée.
