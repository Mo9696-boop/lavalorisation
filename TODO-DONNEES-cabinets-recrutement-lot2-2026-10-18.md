# Cabinets de recrutement — deuxième lot (liste du propriétaire), 2026-10-18

Écarté à la fusion : Invenia Search (postes en France surtout commerciaux, même règle que HAPI Conseil et Serendip).


---

# lot-A

# Cabinets de recrutement — lot A — 18 octobre 2026

21 noms examinés : **2 retenus**, **16 écartés**, **3 introuvables**.
Chaque décision repose sur la page officielle ouverte le 2026-10-18. Les annuaires (blog-rh, Indeed, etc.) ont servi de pistes seulement.

## Retenus

| id | famille | offres_url | logo |
|---|---|---|---|
| cabinet-recrutement-life-science-hires | scientifique-rd | https://hires.group/fr/life-science-hires/life-science-jobs/ | non : le site n'a qu'une version blanche du logo, invisible sur fond clair |
| cabinet-recrutement-elatos | scientifique-rd | https://www.elatos.fr/nos-offres/ | oui (.jpg, 435 px, en-tête de elatos.fr) |

Points à arbitrer :
- **Elatos** recrute des dirigeants et des cadres dans l'énergie, l'environnement et le numérique. Ses offres comptent des postes d'ingénieur (hydroélectricité, solaire, sécurité industrielle) mais aussi des postes commerciaux. Je l'ai classé en `scientifique-rd` avec les secteurs énergie-environnement et numérique-données. Le numérique est cité sur l'accueil, mais aucune offre numérique n'était en ligne.
- **Life Science Hires** : la page d'offres se charge en JavaScript. Je l'ai lue dans le navigateur : 3 annonces, dont 2 en France (Saclay, Gidy).

## Écartés

| nom | raison |
|---|---|
| PhDTalent | Plateforme en libre-service (job board, CVthèque, salons, speed-meetings), pas un cabinet de recrutement (page /recrutement lue) |
| RD2 Conseil | A cessé son activité : rd2conseil.com affiche « Arrêt Activité » (erreur 503 avec message du fondateur) |
| Kelly Scientifique | Kelly Services est une agence de travail temporaire (intérim exclu). De plus, kellyservices.fr n'est pas publié (« Site not found ») |
| ABG (Association Bernard Gregory) | Association et job board, pas un cabinet (déjà hors périmètre dans la spec) |
| Kicklox | Plateforme freelance d'ingénieurs : sourcing freelance, CVthèque, portage, logiciel. La chasse en CDI n'est qu'un service parmi d'autres |
| Strammer | Chasse de têtes en sciences de la vie (Paris, Madrid, Barcelone), mais aucune page d'offres sur strammer.com |
| Alcandre | Chasse de têtes généraliste (IT, industrie, énergie, finance, luxe…), 20 personnes, donc pas un grand cabinet. Seulement 2 offres (alcandre.catsone.com), aucune en R&D ou en data |
| HAPI Conseil | Recrutement pour l'industrie de santé, mais ses offres sont des postes de vente (délégués hospitaliers, KAM, directeurs de zone), pas scientifiques ni R&D |
| Amalo Recrutement | Spécialiste de la logistique, de la supply chain et de l'industrie. La R&D n'est qu'une famille métier parmi dix |
| Celetis | Société d'ingénierie et de conseil qui recrute ses propres consultants, pas un cabinet de recrutement |
| Serendip Consulting | Recrutement santé centré sur les fonctions commerciales, marketing et siège. Une seule offre « médicale » (MSL) sur 13 (3 pages lues), aucune en R&D. À rediscuter si le propriétaire veut inclure les affaires médicales |
| Vauban Executive Search | Chasse de têtes généraliste (immobilier, finance, luxe…). 4 offres, aucune scientifique |
| GenSearch | Chasse de têtes en sciences de la vie (gensearch-consulting.com), mais aucune page d'offres |
| Turnpoint | Spécialiste du transport, de la logistique et de la supply chain, hors périmètre scientifique |
| Virdis Group | Chasse de têtes en sciences de la vie, bureaux à Oxford, Lausanne, Boston et Abu Dhabi. Pas de page d'offres et aucun bureau ni offre en France |
| Grant Alexander | Groupe généraliste d'executive search. Ses offres ne sont visibles qu'après connexion à l'espace candidat |

## Introuvables

| nom | ce qui a manqué |
|---|---|
| BlueMind | Aucun cabinet de recrutement trouvé sous ce nom. bluemind.fr est une agence de communication print, bluemind.net un éditeur de messagerie |
| Hommes & Entreprises | Aucun site officiel trouvé (domaines testés : hommes-entreprises.fr/.com, hommesetentreprises.fr, hommes-et-entreprises.fr). Les recherches renvoient vers « Homme & Entreprise », un réseau de formation en franchise, pas un cabinet |
| Taste | Aucun cabinet trouvé sous ce nom. taste.fr est un domaine à vendre |

## Fichiers

- `organisations/cabinet-recrutement-life-science-hires.yaml`, `organisations/cabinet-recrutement-elatos.yaml`
- `logos/cabinet-recrutement-elatos.jpg`, `logos-provenance.json`
- Contrôle : `node ../valider-lot.cjs organisations` donne « OK » pour les 2 fiches. Le script vérifie les clés du modèle, la famille, les secteurs, `cible_docteurs` (true ou null), les sources avec `consulte_le`, la présence de offres_url dans les sources et l'absence de page d'accueil comme lien d'offres.


---

# lot-B

# Lot B — cabinets de recrutement — 18 octobre 2026

21 noms vérifiés sur les sites officiels ouverts le 2026-10-18 (curl avec un navigateur simulé, et le panneau navigateur pour les recherches d'offres chargées par script). Annuaires et moteurs de recherche : pistes seulement, jamais sources.

**Bilan : 5 retenus, 16 écartés, 0 introuvable.**

## Retenus (5) — tous en famille « Recrutement scientifique, R&D et data »

| id | offres_url | offres en France le 2026-10-18 | logo |
|---|---|---|---|
| cabinet-recrutement-barrington-james | https://www.barringtonjames.com/job-search/?keyword=France | 5 (Paris surtout : biologie translationnelle, in vivo, market access) | oui (.svg) |
| cabinet-recrutement-epm-scientific | https://www.epmscientific.com/en-fr/jobs/lc-france | 11 (Lyon, Paris, Clermont-Ferrand, Dinard…) | oui (.png) |
| cabinet-recrutement-nonstop-consulting | https://nonstopconsulting.com/fr/job-search/ | une dizaine (Paris, Lille, Rungis, Orly) ; pas de lien filtré par pays | oui (.png) |
| cabinet-recrutement-real-staffing | https://www.realstaffing.com/fr-fr/recherchez-un-emploi/toutes-les-offres/ | page France : surtout missions freelance/consulting, quelques CDI | oui (.svg) |
| cabinet-recrutement-warman-obrien | https://www.warmanobrien.com/job-search/?keyword=France | 1 poste en France (télétravail) + 4 en Europe « France possible » | non (logo gris clair pour fond sombre) |

`cible_docteurs` : null pour les cinq (aucun ne parle des docteurs sur les pages lues).

Points à connaître :
- **NonStop Consulting** couvre aussi l'informatique, le médico-social et l'administratif ; seuls sciences de la vie et chimie sont repris. Sa page « Solutions temporaires » cite freelance, portage et location de main-d'œuvre : activité secondaire, pas une agence d'intérim.
- **Real** (ex-Real Staffing, groupe SThree) : la plupart des offres France sont des missions freelance ou consulting, et certaines sont hors sciences de la vie (informatique, logistique). Gardé car le site se présente comme cabinet spécialisé sciences de la vie avec CDI/CDD et freelance (pas d'intérim). À écarter si le propriétaire juge que le freelance compte comme de l'intérim.
- **Warman O'Brien** : très peu d'offres en France (cas comparable à Harnham, déjà retenu avec 1 offre).
- **EPM Scientific** fait partie de Phaidon International ; aucun bureau en France confirmé (ville vide).

## Écartés (16)

| nom | raison | page ouverte |
|---|---|---|
| Lincoln HR (Lincoln HR Group) | chasse de têtes généraliste (finance, private equity, juridique…) ; a une practice Santé, mais **aucune offre publiée** sur le site (seulement candidature spontanée et ses propres postes internes) | https://lincoln-group.fr/ , /solutions-rh/secteur/sante/ , /nous-rejoindre/ |
| Hobson Prior (devenu R&D Partners) | une seule offre en France le 2026-10-18 (infirmière de recherche **freelance**, Lille) ; groupe Acacium, déjà présent via Proclinical. Cas limite : à reprendre si des offres France apparaissent | https://www.r-dpartners.com/jobs/?_job_country=france |
| SEC Life Sciences | **aucune page d'offres** sur le site (site vitrine, bureau à Londres) | https://www.seclifesciences.com/ |
| Page Personnel | **doublon** : pagepersonnel.fr redirige vers michaelpage.fr (Michael Page, déjà dans le site) ; fait aussi de l'intérim | https://www.pagepersonnel.fr/ |
| Adecco Medical | **intérim** (groupe Adecco) et recrutement de soignants (médical, paramédical, pharmacie d'officine) | https://www.adecco.com/fr-fr/medical |
| Randstad Professionals | **intérim** : marque du groupe Randstad (le site randstad.fr renvoie vers Randstad Search pour les cadres) ; règle du propriétaire « intérim et leurs branches » | https://www.randstad.fr/ , /recruteurs/recrutement-cadres/ |
| Manpower Life Science | **intérim** (groupe Manpower) ; manpower.fr était en maintenance le 2026-10-18, aucune page Life Science ouverte | https://www.manpower.fr/ |
| G&L Scientific | **pas un cabinet de recrutement** : société de conseil en affaires réglementaires, qualité et développement pharmaceutique ; sa plateforme « The Source » sert aux consultants indépendants (freelance) | https://gandlscientific.com/ |
| Meet Recruitment (Meet Life Sciences) | une seule offre en France, **commerciale** (visiteur médical à Lyon), rien en R&D ; bureau à Londres | https://www.meetlifesciences.com/job-search/?keyword=France |
| Hyper Recruitment Solutions (HRS) | **aucune offre en France** (96 offres, Royaume-Uni, Irlande, Belgique…) | https://www.hyperec.com/jobs/ |
| AL Solutions | **aucune offre visible** sur le site : la page Jobs renvoie vers LinkedIn | https://alsolutions.co.uk/ , /jobs |
| Fed Santé | **recrutement médical** (soins) : Fed Santé s'appelle désormais **FED Medical** (« anciennement Fed Santé », dit la page) ; sanitaire, médico-social, santé au travail, en intérim, vacation, CDD et CDI. Pas de recherche ni de R&D | https://www.fed-group.fr/fed-medical (l'adresse /fed-sante renvoie une erreur 500) |
| Appel Médical Search | **recrutement médical hospitalier** (médecins, chirurgiens, directeurs d'établissement) ; Appel Médical est l'intérim santé du groupe Randstad | https://www.appelmedical.com/ , /etablissement-de-sante/appel-medical-search/recrutement/ |
| Tessi | **pas un cabinet de recrutement** : société de BPO (traitement de documents, paiements, relation client) | https://www.tessi.eu/fr/ |
| Vitalis Medical | **intérim médical** (paramédical, médical, social ; réseau de franchises) | https://www.vitalis-medical.com/ |
| Samsic Medical | **intérim médical** (soignants ; Samsic Emploi est une enseigne de travail temporaire) | https://samsic-medical.com/ , https://www.samsic-emploi.fr/ |

## Fed Santé et la fiche FED Group existante

Fed Santé est l'ancien nom de **FED Medical**, la marque médicale de FED Group. C'est du recrutement et de l'intérim de soignants (sanitaire, médico-social), pas un département recherche ou R&D. La fiche `cabinet-recrutement-fed-group` cite déjà FED Medical dans ses sources et explique dans ses notes qu'elle n'est pas retenue (soins). **Pas besoin de la changer.** On peut seulement ajouter « (anciennement Fed Santé) » après « FED Medical » dans ses notes internes, pour que personne ne la recherche encore sous l'ancien nom.

## Introuvables

Aucun.

## Logos

4 logos dans `lot-B/logos/` (provenance dans `lot-B/logos-provenance.json`), regardés sur une planche fond blanc :
- EPM Scientific (.png, 454 px, version couleur ; l'en-tête du site affiche une version blanche) ;
- NonStop Consulting (.png, 780 px) ;
- Real (.svg vectoriel, largeur nominale 109 px, « real part of SThree ») ;
- Barrington James (.svg vectoriel, noir et rouge, malgré « white2 » dans le nom du fichier).

Non retenu : Warman O'Brien (le seul logo du site est gris très clair, prévu pour fond sombre).

## Contrôle

`node lot-B/work/valider.cjs` : 5 fiches, 0 erreur (sources avec consulte_le, offres_url présente dans les sources et différente de la racine, cible_docteurs true ou null, famille et secteurs dans le vocabulaire, description de 50 mots au plus et sans mots creux).


---

# lot-C

# Lot C — cabinets de recrutement (surtout chasse de têtes) — 18 octobre 2026

21 noms reçus. **14 retenus**, **2 écartés**, **5 introuvables**.
Toutes les informations viennent des pages officielles ouvertes le 2026-10-18 (curl avec un navigateur déclaré, ou le navigateur intégré pour les pages chargées par script). Les annuaires (Leaders League, blog-rh, etc.) n'ont servi que de pistes. Aucun formulaire rempli, aucun compte créé, aucun PDF ouvert. Bandeaux de cookies : « tout refuser ».

Contrôle : `work-C/valider.mjs` → « 14 fiche(s), aucune erreur » (sources datées, offres_url dans les sources et différente de l'accueil, cible_docteurs true ou null, famille et secteurs du vocabulaire, pas de mot interdit, description ≤ 47 mots). Aucun id ne double une fiche existante.

## Choix de famille

- **Famille 2 « scientifique-rd »** : les cabinets dont le site dit qu'ils sont spécialisés en sciences de la vie : **Coulter Partners**, **Antenor**.
- **Famille 3 « departement-grand-cabinet »** : les cabinets généralistes de chasse de têtes qui ont une page officielle propre à leur pôle santé ou sciences de la vie. La description présente ce pôle, pas le cabinet entier.
- `cible_docteurs` vaut null partout : aucun site ne parle des docteurs.

## Retenus avec une page d'offres (1)

| id | famille | page d'offres |
|---|---|---|
| cabinet-recrutement-antenor | scientifique-rd | https://offres.antenor.fr/offres-emploi/science-de-la-vie (10 offres le 18/10) |

## Retenus sans page d'offres (13) : la fiche n'affichera que « Visiter le site officiel »

| id | famille | pourquoi pas de page d'offres |
|---|---|---|
| cabinet-recrutement-korn-ferry | departement-grand-cabinet | le site d'offres public n'avait aucune offre en France (États-Unis, Australie, Canada, Royaume-Uni seulement) |
| cabinet-recrutement-egon-zehnder | departement-grand-cabinet | ne publie pas d'offres (le lien « Careers » concerne les postes chez Egon Zehnder) |
| cabinet-recrutement-spencer-stuart | departement-grand-cabinet | ne publie pas d'offres |
| cabinet-recrutement-heidrick-struggles | departement-grand-cabinet | ne publie pas d'offres (le lien Workday concerne les postes chez Heidrick) |
| cabinet-recrutement-russell-reynolds | departement-grand-cabinet | seulement un espace candidat avec compte, sans liste publique |
| cabinet-recrutement-coulter-partners | scientifique-rd | seulement un dépôt de CV |
| cabinet-recrutement-boyden | departement-grand-cabinet | seulement une inscription dans sa base (formulaire) |
| cabinet-recrutement-eric-salmon-partners | departement-grand-cabinet | aucune page d'offres sur le site |
| cabinet-recrutement-odgers | departement-grand-cabinet | la page « Opportunities » France demande un CV par courriel et ne liste aucune offre |
| cabinet-recrutement-mercuri-urval | departement-grand-cabinet | la page d'offres France existe (13 offres), mais aucune en sciences de la vie, et le filtre « Life Sciences » n'a pas d'adresse propre : un lien vers toutes les offres ne viserait pas le pôle |
| cabinet-recrutement-alexander-hughes | departement-grand-cabinet | seulement un envoi de CV |
| cabinet-recrutement-stanton-chase | departement-grand-cabinet | aucune page d'offres (« Careers » = postes chez Stanton Chase) |
| cabinet-recrutement-transearch | departement-grand-cabinet | seulement « Submit Your Resumé » |

Bureaux en France lus sur les sites : Paris pour tous ; aussi Lyon (Korn Ferry, Egon Zehnder, Mercuri Urval, Alexander Hughes) et Écully (Stanton Chase). Antenor : Boulogne-Billancourt et Sucé-sur-Erdre (près de Nantes).

Points à connaître :
- **Odgers** : le site s'appelle maintenant « Odgers » ; il cite encore « Odgers Berndtson » à un endroit. La fiche porte le nom affiché, « Odgers ».
- **Antenor** fait partie du Groupe Partnaire (qui fait aussi de l'intérim). Antenor lui-même recrute en approche directe, en CDI : gardé.
- **Korn Ferry** : sa page Sciences de la vie parle surtout de conseil (organisation, talents) ; elle nomme quand même des postes « Executive Search & Succession Life Sciences » et « Pharmaceutical & Biotechnology Practice ».
- **Russell Reynolds** : la page Santé générale ne parle que d'organisations de santé ; c'est la sous-page « Pharmaceuticals and Biotechnology » qui justifie la fiche.

## Écartés (2)

| nom | raison |
|---|---|
| The RSA Group | spécialiste de la chasse de têtes en sciences de la vie (thersagroup.com), mais aucun bureau en France (Royaume-Uni, Allemagne, Suisse, Singapour) et aucune offre publiée pour la France |
| Scientific Search | cabinet américain (Cherry Hill, New Jersey) ; ses offres (scientificsearch.com/open-job-positions) sont toutes aux États-Unis ; aucune mention de la France |

## Introuvables (5)

| nom | ce qui a été cherché |
|---|---|
| Fitch Bennett Partners | le site cité par l'annuaire Leaders League (fitchbennettpartners.com) est un domaine parqué chez IP Twins ; aucun autre site officiel trouvé. D'après les annuaires, c'est un cabinet généraliste (industrie), sans pôle sciences annoncé |
| Borec | aucun cabinet de ce nom trouvé (borec.fr ne répond pas, borec.com renvoie vers une page publicitaire) ; le nom le plus proche, Borea, recrute dans les énergies renouvelables |
| Clement Leonard | aucun cabinet de ce nom trouvé ; le plus proche, Leonard Conseil, est un cabinet de chasse de têtes généraliste, sans lien établi |
| EuroPharma | aucun cabinet de ce nom trouvé ; EuroPharmaJobs est un site d'annonces (job board), pas un cabinet de recrutement |
| Medic'Emploi | aucun site trouvé (medicemploi.fr, medic-emploi.fr/.com ne répondent pas). Les noms proches (Medical Emploi, Medi Emploi) sont des sites d'annonces ou des agences de placement de personnel soignant (médecins, infirmiers) : hors périmètre de toute façon |

## Logos (11 sur 14)

Pris sur le site officiel, regardés à l'œil sur une planche (fond blanc), tous lisibles sur fond clair ; SVG ou PNG ≥ 120 px. Provenance : `logos-provenance.json`.

| id | fichier | remarque |
|---|---|---|
| alexander-hughes | .svg | logo de l'en-tête |
| antenor | .svg | logo de l'en-tête (custom-logo) |
| boyden | .svg | SVG de l'en-tête, intégré à la feuille de style officielle https://www.boyden.com/css/web.css (gris et bleu) |
| egon-zehnder | .svg | version rouge de l'en-tête (la version blanche est illisible sur fond clair) |
| eric-salmon-partners | .svg | logo de l'en-tête |
| heidrick-struggles | .svg | emblème « H&S » de l'en-tête (sans le nom complet) |
| korn-ferry | .png (256 px) | emblème « KF » seul (icône du site) : le logo complet de l'en-tête est blanc |
| russell-reynolds | .svg | emblème « R » de l'en-tête (fichier rra-logo.svg), sans le nom |
| spencer-stuart | .svg | logo de l'en-tête |
| stanton-chase | .svg | version bleue utilisée sur le site (logo-blue.svg) |
| transearch | .svg | logo de l'en-tête |

Non trouvés (logo seulement en blanc sur le site) : **coulter-partners**, **odgers**, **mercuri-urval**.

À surveiller : egon-zehnder est rouge (le rouge est réservé au logo du site LaValorisation ; ici c'est la couleur du logo du cabinet, à valider par le propriétaire) ; korn-ferry, heidrick-struggles et russell-reynolds n'ont qu'un emblème, comme robert-half dans le lot précédent.


---

# lot-D

# Lot D — cabinets de recrutement — vérification du 18 octobre 2026

24 noms vérifiés sur les sites officiels (pages ouvertes le 2026-10-18). Règle appliquée : le cabinet est gardé seulement s'il publie des offres pour des postes situés en France. Les annuaires tiers et la recherche web ont servi seulement à trouver les sites officiels.

**Bilan : 2 retenus, 15 écartés, 7 introuvables.**

## Retenus (2)

| id | famille | offres | remarque |
|---|---|---|---|
| cabinet-recrutement-altigapharma | scientifique-rd | https://www.altigapharma.com/offres-emploi | Trouvé en vérifiant **MacAnders** : le site de MacAnders ne répond pas. Des annuaires présentent Altigapharma comme une marque de MacAnders ; son propre site dit seulement « société du groupe MENWAY ». Cabinet parisien « dédié exclusivement aux industries de la santé » (créé en 2006). Une offre récente en France (Medical Advisor, Île-de-France, CDI, parue le 14/10/2026). La page d'offres est un moteur de recherche par métier et par région. |
| cabinet-recrutement-invenia-search | scientifique-rd | https://inveniasearch.com/live-roles | Nom de la liste : **Invenia Group**. L'ancienne adresse inveniagroup.com redirige vers inveniasearch.com. Chasse de têtes en santé (diagnostic, biotech, pharma, medtech). Aucun bureau en France, mais 4 postes situés en France sur environ 33 annonces le 2026-10-18, surtout commerciaux. Le site n'a pas de filtre par pays : le lien mène à toutes les annonces. |

Logos : 2 sur 2 (voir `logos-provenance.json`). Celui d'Altigapharma a un fond sombre intégré à l'image d'origine.

## Écartés (15)

| nom | raison |
|---|---|
| RBW Consulting | 26 annonces le 2026-10-18 (toutes chargées) : aucune en France (Royaume-Uni, Belgique, Pays-Bas…). Pas de filtre par pays sur rbwconsulting.com/jobs. |
| Carrot Recruitment (Carrot Life Sciences) | 78 annonces le 2026-10-18 (toutes chargées) : aucune en France (Royaume-Uni, États-Unis, Canada, « Europe » à distance). |
| CPL Life Sciences (Cpl) | Recherche d'offres limitée à l'Irlande et au Royaume-Uni ; fait aussi de l'intérim (« Temporary Recruitment »). |
| CK Group | N'existe plus sous ce nom : ckgroup.co.uk redirige vers talentmark.co.uk (« CK Group is now known as Talentmark »). Voir Talentmark. |
| Talentmark | Filtres pays de la recherche : Angleterre, Écosse, Pays de Galles, Suisse, États-Unis. Aucune offre en France. |
| Entrust Resource Solutions | Toutes les offres de son tableau (JobAdder) sont au Royaume-Uni ; une partie en « Contract or Temp ». |
| Next Phase Recruitment | 54 offres le 2026-10-18 : localisations Royaume-Uni, Allemagne, États-Unis ; aucune en France. |
| Zenopa | Le filtre France de sa recherche affiche « No Jobs » ; filtre Union européenne : 42 offres, aucune en France. |
| Planet Pharma | **Cas limite.** 5 offres en France (https://careers.planet-pharma.com/?_country=france), mais toutes en « Contract », c'est-à-dire du placement temporaire (« contract staffing », « short-term specialists » sur sa page Contract & Direct Hire). Écarté au titre de la règle sur l'intérim ; le propriétaire peut le reprendre s'il le juge comme FED Group. |
| Pirean | Pas un cabinet de recrutement : pirean.com redirige vers Exostar, éditeur de logiciels. (Nom proche : PIR International, chasse de têtes en sciences de la vie à Londres ; son site pir-intl.com ne publie aucune offre d'emploi.) |
| Urvika | Cabinet généraliste (Lyon, Paris) : industrie, transport, logistique, distribution… Aucun département sciences ou R&D ; 2 offres le 2026-10-18 (industrie, BTP au Mali). |
| VIDAL Associates | Cabinet généraliste de chasse de têtes. Aucun département sciences ou R&D sur son site, seulement un filtre « Etudes - R & D - Ingénierie » dans sa recherche d'offres (qui renvoie vers Talentup.com). |
| Arthur Hunt | Groupe de conseil RH généraliste (conseil, recrutement, management de transition). Aucune spécialité sciences ou R&D ni page d'offres sur arthur-hunt.com. |
| Grafton | Grafton France (fr.grafton.com) : « recrutement permanent et temporaire », titre de la page d'accueil « Intérim et CDI », marque du groupe d'intérim Gi Group. Exclu au titre de la règle sur l'intérim. |
| Cabinet R.C.V. Conseil | Spécialisé BTP, immobilier, énergies et industrie (rcv-conseil.com) ; offres du 2026-10-18 hors sciences et R&D (études de prix bâtiment, comptable, convoyeurs de fonds, direction de filiale CVC). |

## Introuvables (7)

| nom | ce qui a été essayé |
|---|---|
| Clinical Professionals | clinicalprofessionals.co.uk affiche un avertissement Cloudflare « Suspected Phishing » (site signalé) ; avertissement non contourné. Aucun autre domaine officiel trouvé. |
| Compass Life Sciences | compassls.co.uk redirige vers compass-ls.com, en erreur Cloudflare 526 (certificat invalide) le 2026-10-18. compasslifesciences.com est une autre société (conseil réglementaire aux États-Unis). |
| Liftstream | liftstream.com affiche seulement la page par défaut d'un serveur Windows (IIS) ; aucun contenu. |
| Aspen Clinical | Aucun cabinet de recrutement de ce nom trouvé (seulement des centres d'essais cliniques et Aspen People, cabinet écossais de recrutement de dirigeants). |
| Ruston Poole | Domaines testés sans réponse. D'après le registre britannique des sociétés (piste seulement), Ruston Poole International Ltd a été dissoute en 2014 après sa fusion avec Horton International. |
| Search & Selection | Nom trop générique (expression du métier) : aucun cabinet précis trouvé. |
| Scalene | scalene.fr est une agence d'architecture à Toulouse ; aucun cabinet de recrutement de ce nom trouvé. |

## Notes

- **MacAnders** : site officiel injoignable (macanders.com). Il n'est pas compté à part : il est couvert par la fiche Altigapharma (voir plus haut). Si le propriétaire ne veut pas d'Altigapharma, MacAnders passe en « introuvable ».
- Aucune fiche ne met `cible_docteurs: true` : aucun des deux sites ne parle des docteurs (PhD).
- Contrôle : `node tools/valider.cjs` donne « 2 fiche(s), 0 erreur(s) » (sources avec date, offres_url présent dans les sources, pas de page d'accueil, famille et secteurs valides, cible_docteurs vrai ou vide).
