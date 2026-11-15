# Zéro « à vérifier » — lot final (passe de nettoyage, 2026-10-03)

Entrée : 107 fiches repérées par une recherche de formules de doute (à vérifier, à confirmer, probablement,
semble, conflit, concordance du nom, rapprochement, seule entité, à surveiller, restent à…).

Première passe : **28 fiches corrigées** (`derniere_verification: 2026-10-03`, `statut_donnees` inchangé :
`incomplet`), **79 fiches non modifiées** (faux positifs), **0 retirée**, 0 dissoute ou fusionnée.
`scripts/redirections-zav-final.txt` est vide ; `scripts/logos-provenance-zav-final.json` ne liste aucun logo.

Faux positifs laissés tels quels : le doute n'apparaissait que dans un commentaire YAML (`# Règle zéro…`,
non affiché), ou le mot repéré était neutre (« ensemble », « rassemble », « confirmé au registre »). Exemples :
cabinet-conseil-valmy-conseil, incubateur-50-partners, incubateur-b3-village-by-ca-vierzon,
incubateur-le-village-by-ca-paris, incubateur-station-f, incubateur-village-by-ca-chateauroux,
incubateur-lyon-startup-lyon-start-up, incubateur-le-village-by-ca, onr-brgm, pui-cap-i-terr,
service-cnrs-innovation, service-inserm-transfert, service-valorisation-institut-curie-valo.

Registre relu le 2026-10-03 (recherche-entreprises.api.gouv.fr) pour chaque SIREN conservé dans une fiche
corrigée : toutes les unités légales sont actives, et le siège est identique à la valeur de la fiche.

## Valeurs passées à null (rattachement par le nom seul)

### incubateur-inter-made
- **siren, siret, adresse, departement, nature → null.** Le SIREN 441284122 (association INTER MADE, 41 rue
  Jobin, Marseille 3e) ne reposait que sur le nom. Aucune source de l'organisation ne donne un numéro ni une adresse.
- **site_web → null** : inter-made.org (et /mentions-legales) renvoie une erreur HTTP 500 le 2026-10-03.
  `page_utile` = page KEDGE du programme AgriFoodTech (lue le 2026-10-03 : développé en 2024 par KEDGE
  Entrepreneurship et Inter-Made, deuxième appel à projets pour le printemps 2026). Ce sont les éléments qui
  montrent que la structure est active ; fiche gardée.
- mission réécrite d'après la page KEDGE (l'ancienne reprenait le site, qui ne répond plus). `perimetre` vidé
  (« ESS, impact », « Social/environmental innovation » : cartographie seule). Région PACA prouvée par la page
  KEDGE (région Sud, campus de Marseille-Luminy) ; ville Marseille gardée (implantation du programme).
- Source « Annuaire des Entreprises » retirée.

### incubateur-le-village-by-ca-martinique
- **siren, siret, adresse, departement, nature, ville → null / [].** Le site n'a toujours pas de mentions
  légales (page vide le 2026-10-03), et aucune page ne donne d'adresse. Le rattachement à la SAS « VILLAGE BY CA
  MARTINIQUE GUYANE » (834085391, Le Lamentin) ne reposait que sur le nom.
- **region : « Martinique » → « Martinique / Guyane »** : le seul fait prouvé est le territoire donné par le
  nom de la structure (« Martinique-Guyane »). Mettre seulement « Martinique » aurait été une déduction. Effet
  sur l'accueil : la fiche passe de « Outre-mer » à « Plusieurs régions » (zoneDe le prévoit).
- Source « Annuaire des Entreprises » retirée.

### incubateur-les-premieres
- **siren, siret, adresse, departement, nature → null.** Rattachement à « FEDERATIONLES PREMIERES » (503866543)
  par le nom seul. Le 2026-10-03, le site ne donne ni numéro ni adresse : /mentions-legales et /contact sont en 404.
  Seul indice : un lien HelloAsso « federation-les-premieres », illisible (accès bloqué).
- Région « National » gardée : la fédération présente un réseau d'incubateurs en France hexagonale et
  ultramarine. Source « Annuaire des Entreprises » retirée.

## Rangement tranché (règle de src/lib/architecture.ts)

Pour être rangé en `incubateur`, il faut être adossé à un établissement public ET dédié aux start-up issues
de la recherche. Les trois fiches ci-dessous passent de `incubateur` à `incubateur-autre` :
- **incubateur-creativ-labz-universite-de-reims-champagne-ardenne** : adossé à l'URCA, mais ouvert aux
  étudiants et aux projets sans lien avec les laboratoires (culturels, artisanaux, sociaux).
- **incubateur-n7-enseeiht-toulouse-inp** : réservé aux étudiants et jeunes diplômés de l'ENSEEIHT.
- **incubateur-tech-forward** : porté avec une école de commerce privée (EDHEC) et destiné à des
  « start-up technologiques » en général (page EURECOM relue le 2026-10-03). `nature` réécrite sans « identifiée ».
Les thèmes de la cartographie dans `domaines` restent inchangés.

## Fiches reposant sur un document interne : vérifiées sur les sources primaires

- **technopole-axelera** : mentions légales relues le 2026-10-03. L'éditeur est « Pôle AXELERA », avec son siège au
  Rond-Point de l'échangeur, Les Levées, 69360 Solaize. C'est la même adresse que l'unité légale AXELERA (485210082)
  au registre, qui est active et a été créée le 2005-06-28 : SIREN, SIRET, adresse, ville, département et date
  sont confirmés. La phrase « Historique : … restent à confirmer sur la source primaire » a été supprimée.
- **technopole-lyonbiopole** : les mentions légales donnent le SIRET 485 243 174 00029 (ancien établissement,
  321 avenue Jean Jaurès). Le registre donne le siège actuel au 63 avenue Tony Garnier (SIRET …00037), et le pied
  de page du site donne la même adresse. Valeurs confirmées ; phrase « Historique » supprimée.
- **technopole-systematic-paris-region** : les mentions légales (Association Systematic Paris-Region, Site
  Nano-Innov, 2 bd Thomas Gobert, Palaiseau) correspondent au registre (SYSTEM@TIC PARIS REGION, 485364525,
  actif, créé le 2005-10-12). Valeurs confirmées ; phrase « Historique » supprimée. Région Île-de-France prouvée.

## Doutes retirés des notes, valeurs gardées

- **accelerateur-h7**, **incubateur-le-village-by-ca-champagne-bourgogne**, **incubateur-ilo21** : le nom et
  l'adresse donnés par le site de l'organisation (mentions légales, ou page de l'incubateur sur le site du Pôle
  Agglo 21 pour Ilô21 : 58 rue Lycette Darsonval, Saint-Lô) correspondent au registre. C'est un rattachement
  acceptable : formules « seule entité », « rapprochement à confirmer » et « concordance du nom » supprimées.
- **ite-nobatek-inef4**, **pole-alpha-rlh** : même cas (nom + adresse affichée par le site). Pour pole-alpha-rlh,
  « date conventionnelle probable » est devenu « le registre affiche un 1er janvier » (date toujours vide).
- **pole-aquimer**, **pole-astech-paris-region** : nom + adresse donnée par la DGE (source indépendante)
  correspondent au registre ; formule « concordance » réécrite.
- **cti-cticm** : l'adresse du registre (siège, Massy) est gardée. La mention de Saint-Aubin (Réseau CTI) est
  reformulée comme une implantation ; « Écart à vérifier » est supprimé.
- **incubateur-atlanpole** : le code postal différait (44000 au registre, 44300 dans les mentions légales).
  L'adresse est celle du siège au registre, donc la valeur du registre est gardée et la phrase de conflit est
  supprimée.
- **incubateur-paca-est** : le registre donne le siège à Biot, le site une implantation à Valbonne. Le schéma
  sépare `adresse` (siège) et `ville` (implantations), donc les deux valeurs sont gardées. La phrase « Siège en
  conflit » est remplacée par deux faits sourcés.
- **incubateur-le-village-by-ca-reunion** : adresse = siège au registre. La phrase sur l'« ancienne adresse » des
  mentions légales est retirée.
- **incubateur-helioparc** : la région est prouvée par le siège au registre (Pau, 64). La phrase « La
  cartographie se contredit… A confirmer » est supprimée. Pour mémoire, la cartographie donnait
  Nouvelle-Aquitaine (2 fois) et Auvergne-Rhône-Alpes (1 fois).
- **incubateur-technopole-de-l-aube** : SIREN toujours null. Les mentions légales relues le 2026-10-03 nomment
  l'éditeur sans numéro ni adresse ; elles citent le directeur délégué Michaël Noblot. Le lien avec la SEMTAC
  (428168991) n'est pas prouvé, et la phrase qui le disait est retirée. Ajout : ville Troyes (le site situe
  l'accompagnement « à Troyes »).
- **incubateur-vinci-leonard** : les notes disaient « région laissée vide (“National” non confirmée) » alors que
  la fiche affichait « National ». La région devient **Île-de-France** et la ville **Paris** : adresse de Leonard
  dans les mentions légales (6 place du Colonel Bourgoin, 75012 Paris, lues le 2026-10-03). `nature` réécrite.
- **incubateur-ipeps** : « le site semble peu mis à jour » et le domaine qui ne répondait pas sont retirés des notes.
- **carnot-voir-et-entendre** : retiré des notes le récit de la recherche infructueuse au registre (Fondation
  Institut de la Vision, « aucun rapprochement »), ainsi que la consigne « à mettre à jour ». Reste un fait daté :
  les résultats de l'appel Carnot 2026 n'étaient pas publiés au 2026-09-28.
- **irt-bioaster** : « Conflit non reproduit ; à surveiller » est retiré. Seul reste le fait vérifié (les deux
  pages FIT listent 8 IRT, dont BIOASTER).
- **accelerateur-future4care**, **accelerateur-wilco** : les mentions « non vérifiée / non confirmée » des
  anciennes valeurs du tableur sont retirées des notes. Ces valeurs n'étaient pas affichées.

## Deuxième passe (2026-10-03) : 14 fiches restantes et recherche élargie

Recherche élargie sur toutes les fiches, dans les notes et les valeurs affichées (commentaires exclus) :
concordance, rapproch, seule entité, homonyme, non retrouvé, introuvable, hypothèse, vraisembl, plausib,
approximat, estim, non établi, inférence, probable, ainsi que les variantes sans accents (« a confirmer »,
« non reverifies »). Le registre a été relu le 2026-10-03 pour chaque SIREN gardé ci-dessous : tous sont actifs,
avec un siège identique à la fiche.

### Valeurs passées à null
- **incubateur-les-premieres-occitanie** : siren, siret, adresse, departement, nature → null, ville → [].
  Le rattachement à l'association « LES PREMIERES OCCITANIE » (828224121, La Cité, Toulouse) ne reposait que sur
  le nom. Le site ne donne ni numéro ni adresse : /mentions-legales et /contact sont absents. Source registre retirée.

### Rattachements prouvés par le nom et l'adresse donnés par l'organisation (formule de doute retirée)
- **incubateur-da-vinci-labs** : le pied de page du site donne 7 place des Petites Boucheries, 37000 Tours,
  la même adresse qu'au registre.
- **incubateur-live-for-good** : les données structurées du site donnent 6B avenue de Villars, 75007 Paris,
  la même adresse qu'au registre.
- **pole-aktantis, pole-bioeconomy-for-change, pole-capenergies, pole-eurobiomed, pole-nextmove, pole-team2** :
  le nom et l'adresse, tirés des mentions légales ou de la fiche DGE, correspondent au registre. « SIREN retenu
  par concordance » est remplacé par le constat « le registre inscrit … à cette adresse ».
- **pole-agri-sud-ouest-innovation** : « rapproché » devient « retrouvé dans le numéro de TVA ». La preuve est
  numérique ; la valeur ne change pas.

### Formules réécrites, valeurs inchangées
- **incubateur-dev-up-centre-val-de-loire, incubateur-grand-e-nov, pole-hippolia** : « date conventionnelle
  probable » devient « le registre affiche un 1er janvier » ; la date reste vide. Pour incubateur-grand-e-nov, la
  phrase « Positionnement et domaine repris de la cartographie, non reverifies » est supprimée.
- **cti-cetim** : la phrase « cartographie non vérifiée… contredisait le siège » est supprimée. La note ne garde
  que le retrait de l'ancienne fiche.
- **incubateur-incubateur-essec-ventures** : « Cergy probable, non vérifié » est supprimé ; la ville reste non
  renseignée.
- **incubateur-imt-starter** : « entité mère exacte non établie » devient « SIREN non renseigné ». Dans `nature`,
  « identifiée » est supprimé.
- **irt-nanoelec, ite-ines-2s** : dans `nature`, « sans personnalité morale propre identifiée » est supprimé.
  Pour irt-nanoelec, « ville non reprise faute de source » devient « Ville non renseignée ».
- **irt-railenium** : l'adresse de Valenciennes n'est plus mentionnée. L'adresse affichée est le siège au registre
  (Famars) ; le SIREN figure aussi dans les mentions légales.
- **incubateur-vipe-vannes** : « deux associations plausibles » est supprimé ; le SIREN reste null. Ajout de la
  ville « Vannes », d'après les mentions légales (4 place Albert Einstein, PIBS, Vannes).
- **incubateur-eurodev-center** : « (et non à Longwy) » et « non retrouvée » sont supprimés ; le SIREN reste non
  renseigné.
- **incubateur-grenoble-alpes-innovation-giant** : la phrase « nom de la cartographie non retrouvé » est supprimée.
- **service-cnrs-innovation** : « date … n'est pas établie » devient « n'est pas renseignée ».
- **incubateur-bic-montpellier, incubateur-biopole-clermont-limagne** : la phrase « positionnement … (cartographie)
  repris ici » est supprimée. Dans incubateur-eurasante, incubateur-technopole-quimper-cornouaille,
  incubateur-technowest et technopole-systematic-paris-region, le mot « positionnements » est retiré du récit
  de fusion.
- Laissés tels quels, car ce sont des faits neutres : chu-poitiers (entité homonyme cessée), les fiches IRT, ITE
  et CTI (« le déduire du code postal serait une inférence »), le chiffre « montant approximatif » d'Inserm
  Transfert (formulation de la source), et les missions qui emploient le verbe « rapprocher ».

## `perimetre` issu de la seule cartographie

Méthode :
- Champ : les fiches qui citent la cartographie des incubateurs. Les PEPITE sont exclus, car leur périmètre vient
  de Pépite France.
- Lecture : le `site_web` de chaque fiche, et sa `page_utile` quand elle existe, relus le 2026-10-03.
- Une entrée n'est gardée que si le site de l'organisation l'énonce. Elle est traduite avec les mots du site.
- Supprimées :
  - les entrées génériques (« Territorial innovation », « Innovation, incubation », « Entrepreneurship support »,
    nom de ville) ;
  - les entrées appuyées seulement sur une mention incidente (actualité, start-up du portefeuille, menu d'une école).
- Site illisible (403, page rendue en JavaScript) : périmètre vidé.
- `domaines` n'a pas été modifié. Le `consulte_le` de la source « site officiel » passe au 2026-10-03 quand cette
  source existe.

Gardés sans changement : filiale-avrul (« Limousin » ; avrul.fr parle de « recherche en Limousin »),
incubateur-euramaterials (Hauts-de-France), technopole-systematic-paris-region (Île-de-France) et incubateur-inco
(« Entrepreneuriat à impact »).

Vidés (62) : incubateur-7-technopoles-bretagne, incubateur-adecal-technopole, incubateur-adim-agence-de-developpement-et-d-innovation-de-mayotte, incubateur-alter-incub, incubateur-alter-incub-occitanie, incubateur-angers-technopole, incubateur-belle-de-mai, incubateur-bge, incubateur-bic-montpellier, incubateur-biopole-clermont-limagne, incubateur-bsb-entrepreneurial-garden, incubateur-busi-biopole-clermont-limagne, incubateur-carburateur, incubateur-castres-mazamet-technopole, incubateur-ceei-nice-cote-d-azur, incubateur-clu-ster-jura, incubateur-cnam-incubateur, incubateur-dev-up-centre-val-de-loire, incubateur-enstartups-ensta-bretagne, incubateur-escp-business-school-incubator, incubateur-euratechnologies, incubateur-eurodev-center, incubateur-grand-nancy-innovation, incubateur-grenoble-ecole-management-incubator, incubateur-hall-24, incubateur-helioparc, incubateur-ilo21, incubateur-imt-atlantique-incubateur, incubateur-incubateur-brest-business-school, incubateur-incubateur-hec-paris, incubateur-incubateur-inside-em-normandie, incubateur-inizia, incubateur-innovact, incubateur-kpsul, incubateur-l-escalator, incubateur-la-cantine-nantes, incubateur-laval-mayenne-technopole, incubateur-m3-technopole-bordeaux-montesquieu, incubateur-marseille-innovation, incubateur-mines-saint-etienne-team, incubateur-n7-enseeiht-toulouse-inp, incubateur-neoma-bs-incubateurs, incubateur-orleans-val-de-loire-technopole, incubateur-pc-up, incubateur-pepiniere-27, incubateur-pulse, incubateur-quest-for-change, incubateur-reseau-entreprendre, incubateur-rimbaud-tech, incubateur-schoolab, incubateur-sciences-po-entrepreneurs, incubateur-technopole-brest-iroise, incubateur-technopole-de-l-aube, incubateur-technopole-de-la-reunion, incubateur-technopole-quimper-cornouaille, incubateur-technowest, incubateur-the-place-by-cci-18, incubateur-the-place-by-cci-36, incubateur-unitec, incubateur-via-innova, incubateur-vipe-vannes, incubateur-wacano.

Réécrits en français d'après le site de l'organisation (74) :

- incubateur-104factory : « Cultural/creative tech » → « Entreprises culturelles et créatives »
- incubateur-agoranov : « Deeptech, biotech, numérique » → « Deeptech » ; « Industrie et greentech » ; « Numérique » ; « Santé »
- incubateur-agrifoodtech-marseille-kedge-inter-made : « Agritech, foodtech » → « Agriculture et alimentation durable »
- incubateur-agropole : « Agri-food, biotech » → « Agroalimentaire »
- incubateur-antropia-essec : « Social entrepreneurship, impact ; Social entrepreneurs » → « Entreprises sociales » ; « Impact »
- incubateur-atis : « ESS, social innovation ; Innovation / social entrepreneurship » → « Innovation sociale » ; « Économie sociale et solidaire »
- incubateur-atlanpole : « Deeptech, biotech, numérique, maritime ; CEEI, research incubation ; Deeptech ; Agtech, food ; Blue economy, climate ; Industry, maritime, digital » → « Deeptech » ; « Valorisation de travaux de recherche par la création d’entreprise »
- incubateur-avise-reseau-national-des-incubateurs-ess : « ESS, innovation sociale » → « Économie sociale et solidaire » ; « Innovation sociale »
- incubateur-bio-incubateur-eurasante : « Biotech, medtech, e-santé » → « Santé et nutrition » ; « Biotech » ; « Medtech » ; « E-santé »
- incubateur-creatis : « Culture, creative industries, innovation » → « Culture, médias et territoires en mutation »
- incubateur-creativ-labz-universite-de-reims-champagne-ardenne : « University entrepreneurship » → « Étudiants, jeunes diplômés et étudiants-chercheurs »
- incubateur-creinnov-universite-de-lille : « Deeptech, innovation » → « Entreprises innovantes et deeptech »
- incubateur-da-vinci-labs : « Deeptech, quantum, IA, synthetic biology » → « Deeptech : technologies quantiques, intelligence artificielle, biologie de synthèse »
- incubateur-deca-bfc : « Entrepreneuriat académique, deeptech ; Academic innovation ; Deeptech académique » → « Start-up deeptech »
- incubateur-defstart : « Defense industry, innovation, Bourges » → « Innovation de défense »
- incubateur-emergys : « Deeptech, innovation ; Deeptech » → « Deeptech »
- incubateur-euralimentaire : « Nutrition, foodtech ; Foodtech, nutrition » → « Foodtech » ; « Alimentation durable » ; « Nutrition et santé »
- incubateur-eurasante : « Biotech, medtech, santé ; Health innovation ; Deeptech santé » → « Santé et nutrition »
- incubateur-eurekatech : « Territorial innovation ; Healthtech, numérique, industrie » → « Image et industrie culturelle et créative » ; « Industrie du futur (électronique, stockage de l’énergie, procédés industriels) »
- incubateur-georgia-agro-innovation : « Agro-innovation, Bourges » → « Projets agro-innovants »
- incubateur-grand-e-nov : « Industry, energy, innovation » → « Transformation industrielle des entreprises et des territoires »
- incubateur-grenoble-alpes-innovation-giant : « Energy, climate, deeptech » → « Transformation digitale » ; « Énergie » ; « Ressources et environnement »
- incubateur-impulse : « Deeptech, innovation ; Deeptech » → « Deeptech »
- incubateur-incuballiance : « Deeptech, recherche » → « Innovation deeptech issue de la recherche publique »
- incubateur-incubateur-arts-et-metiers : « Deeptech, engineering » → « Deeptech » ; « Technologies pour l’industrie »
- incubateur-incubateur-centralesupelec : « Deeptech, numérique, industrie » → « Deeptech » ; « Industrie du futur »
- incubateur-incubateur-essec-ventures : « Généraliste, impact » → « Projets à fort impact »
- incubateur-incubateur-lorrain : « Recherche publique, deeptech » → « Projets issus ou en lien avec la recherche académique »
- incubateur-incubateur-paris-dauphine-d-incubator : « University entrepreneurship » → « Étudiants et alumni »
- incubateur-initium-universite-de-montpellier : « Deeptech, recherche, santé » → « Deeptech »
- incubateur-iot-valley : « IoT, deeptech, digital » → « Objets connectés (IoT) »
- incubateur-iterra : « Bioeconomy, agtech, sustainable territories ; Agtech, digital, innovation ; Agtech, food » → « Bioéconomie »
- incubateur-katapult : « Social and environmental innovation » → « Innovation sociale » ; « Impact social et environnemental »
- incubateur-kedge-entrepreneurship : « Généraliste, impact, agri-food » → « Agrifoodtech » ; « CircularTech »
- incubateur-la-coque : « Digital, innovation ; Digital innovation, Marseille » → « Numérique »
- incubateur-la-plaine-images : « Creative industries, digital ; Creative industries, gaming, AR/VR » → « Industries culturelles et créatives (jeu vidéo, musique, audiovisuel, design, spectacle) »
- incubateur-la-ruche : « ESS, impact, entrepreneurship ; Impact, entrepreneurship ; Tech, impact, social innovation » → « Entrepreneuriat à impact positif » ; « Talents sous-représentés »
- incubateur-la-ruche-bordeaux : « Impact entrepreneurship » → « Entrepreneuriat à impact positif » ; « Talents sous-représentés »
- incubateur-la-turbine : « Social innovation » → « Innovation numérique et sociale »
- incubateur-le-catalyseur : « Social/digital innovation ; Digital, student entrepreneurship » → « Étudiants et personnels »
- incubateur-le-liberte-living-lab : « Social innovation, digital » → « Communs numériques »
- incubateur-les-canaux : « ESS, circular economy » → « Économie solidaire et circulaire »
- incubateur-les-ecossolies : « ESS, social innovation » → « Économie sociale et solidaire »
- incubateur-les-premieres : « Women, impact, entrepreneurship ; Women entrepreneurship ; Women entrepreneurs » → « Entrepreneures et équipes mixtes » ; « Entreprises innovantes et à impact »
- incubateur-les-premieres-guyane : « Women, entrepreneurship » → « Femmes entrepreneures »
- incubateur-les-premieres-normandie : « Women entrepreneurship » → « Femmes et équipes mixtes »
- incubateur-les-premieres-occitanie : « Women entrepreneurship » → « Femmes entrepreneures »
- incubateur-live-for-good : « Social/environmental innovation » → « Jeunes de 18 à 30 ans porteurs d’un projet à impact social ou environnemental »
- incubateur-lorient-technopole : « Territorial innovation ; Maritime, industry » → « Construction et réparation navales, énergies marines renouvelables » ; « Agro mer et terre » ; « Numérique et électronique » ; « Écoactivités et énergie »
- incubateur-lyon-urban-data : « Smart city, climate, data » → « Données » ; « Numérique responsable » ; « Transitions urbaines »
- incubateur-makesense : « Social innovation, impact ; Impact, climate, social innovation » → « Mission sociale et environnementale »
- incubateur-mame : « Innovation, digital, entrepreneurship, Tours » → « Innovation et numérique »
- incubateur-normandie-incubation : « Research innovation ; Deeptech, recherche ; Industry, deeptech » → « Deeptech »
- incubateur-nubbo : « Deeptech, innovation ; Incubation ; Deeptech ; Industry, aerospace » → « Deeptech »
- incubateur-nwx : « Digital, entrepreneurship » → « Numérique »
- incubateur-paca-est : « Deeptech ; Deeptech, innovation ; Research incubation » → « Deeptech issue de la recherche publique »
- incubateur-paris-biotech-sante : « Biotech, medtech, santé ; Biotech, medtech, healthtech » → « Santé humaine »
- incubateur-paris-et-co : « Digital, innovation, urban tech » → « Expérimentation urbaine » ; « Innovation sociale » ; « Alimentation durable » ; « Futur des organisations » ; « Santé » ; « Sport » ; « Tourisme et culture » ; « Ville durable »
- incubateur-ronalpia : « Social innovation » → « Innovation sociale »
- incubateur-shadok : « Digital innovation, Strasbourg » → « Cultures numériques »
- incubateur-singa : « Entrepreneurs with migration backgrounds » → « Personnes nouvelles arrivantes »
- incubateur-sport-dans-la-ville-entrepreneurship : « Youth, entrepreneurship » → « Jeunes : du sport à l’emploi »
- incubateur-technopole-de-l-environnement-arbois-mediterranee : « Environment, cleantech » → « Environnement »
- incubateur-technopole-grand-poitiers : « Deeptech, santé, edtech » → « Santé » ; « Digital » ; « Edutainment » ; « Transition écologique » ; « Legaltech »
- incubateur-telecom-paris-entrepreneurs : « Deeptech, digital » → « Technologies du numérique » ; « Deeptech »
- incubateur-thi-pi : « Digital, Thionville » → « Numérique »
- incubateur-ticket-for-change : « Social innovation » → « Innovation sociale » ; « Impact »
- incubateur-transalley : « Mobility, digital, industry ; Mobility, industry ; Mobility, transport, industry » → « Mobilités et transports durables » ; « Industrie du futur »
- incubateur-tvt-innovation : « Technopole, incubation ; Healthtech, maritime, numérique ; Blue economy, climate, industry ; Maritime, industry » → « Industrie 4.0 »
- incubateur-vivalley : « Sport, santé, bien-être » → « Sport, santé et bien-être »
- incubateur-willa : « Women entrepreneurship » → « Égalité économique et professionnelle entre les femmes et les hommes »
- incubateur-x-up : « Deeptech ; Deeptech, healthtech, greentech, industrie » → « Deeptech » ; « Greentech » ; « Healthtech » ; « Industries du futur » ; « Edtech » ; « Newspace et défense »
- satt-linksium : « Grenoble Alpes ; Deeptech, recherche ; Deeptech, transfert » → « Recherche de Grenoble Alpes » ; « Deeptech »
- satt-pulsalys : « Lyon et Saint-Étienne ; Université de Lyon ; Deeptech, recherche, santé ; Deeptech, transfert » → « Lyon et Saint-Étienne » ; « Deeptech »

## Ce qui reste hors de portée

- Inter-Made : son site renvoie une erreur 500. Seule la page KEDGE prouve que la structure est active. SIREN
  impossible à établir.
- Village by CA Martinique-Guyane, Les Premières, Technopole de l'Aube : sans numéro ni adresse publiés par
  l'organisation elle-même, le SIREN ne peut pas devenir sûr.
- (Traitées en deuxième passe.) Hors liste d'entrée, 14 fiches affichaient encore des formules du même type dans `notes`. Elles ont échappé à la
  recherche initiale, par exemple « concordance exacte du nom » ou « rapprochement » écrit autrement :
  cti-cetim, incubateur-da-vinci-labs, incubateur-dev-up-centre-val-de-loire, incubateur-grand-e-nov,
  incubateur-incubateur-essec-ventures, incubateur-les-premieres-occitanie, incubateur-live-for-good,
  pole-aktantis, pole-bioeconomy-for-change, pole-capenergies, pole-eurobiomed, pole-hippolia, pole-nextmove,
  pole-team2.

- SIREN impossible à établir : Les Premières Occitanie, IMT Starter, Vipe Vannes et Eurodev Center ; ESSEC Ventures
  n'a pas de personnalité juridique propre.
- Périmètres vidés faute de site lisible (pages en JavaScript ou erreur 403) : Alter'Incub, Alter'Incub Occitanie,
  Belle de Mai, Kpsul, PC'UP, Biopôle Clermont-Limagne, Marseille Innovation, Technowest et Technopole de La Réunion.
  Une relecture dans un vrai navigateur pourrait rétablir des entrées prouvées.

`npx astro check` : 0 erreur, 0 avertissement (1 indication préexistante dans scripts/couleurs.mjs), relancé après la deuxième passe.
