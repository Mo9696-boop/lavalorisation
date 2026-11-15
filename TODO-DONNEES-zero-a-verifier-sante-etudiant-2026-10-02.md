# Zéro « à vérifier » — lot sante-etudiant (changelog)

Consigne : `CONSIGNE-ZERO-A-VERIFIER.md`. Lot : tous les `ihu-*`, `onr-*`, `biocluster-*` et `pepite-*`, sauf `pepite-corse`, `pepite-guyane` et `pepite-paca-est` (un autre lot les traite). 58 fiches.

Travail fait le 2026-10-03 (les agents lancés le 2026-10-02 se sont arrêtés sans rien écrire : tout a été repris à la main). Dans chaque fiche, `consulte_le: 2026-10-03` veut dire que la page a été rouverte ce jour-là. Une source qu'on n'a pas pu rouvrir garde sa date d'origine, et aucune valeur affichée ne repose plus uniquement sur elle. `derniere_verification: 2026-10-03` partout.

## Bilan

- **Fiches gardées** : 58 sur 58. Aucune n'a été retirée, aucune n'est dissoute ni fusionnée.
- **Statut final** : 23 `complet`, 35 `incomplet`, 0 `a-verifier`.
- **Redirections** : aucune (`scripts/redirections-zav-sante-etudiant.txt`, fichier vide de règles).
- **Logos** : aucun changement (`scripts/logos-provenance-zav-sante-etudiant.json`).
- `npx astro check` : 0 erreur, 0 avertissement (1 suggestion déjà présente dans `scripts/couleurs.mjs`).

## Sources rouvertes le 2026-10-03

- **IHU** : les 17 fiches projet de l'ANR (`anr.fr/ProjetIA-…-IAHU-…`). Chacune confirme l'acronyme, la région, l'établissement coordinateur, les partenaires, le montant de l'aide et les dates de début et de fin. S'y ajoutent le dossier de presse France 2030 du 16 mai 2023, la synthèse ANR du suivi des IHU (2011-2022), les sites des instituts et les communiqués cités.
- **Registre** (API recherche-entreprises, mêmes données que l'Annuaire des entreprises) : 499166510 (Imagine), 501616122 (Institut du Cerveau), 501980882 (Méditerranée Infection), 932618473 (Infectious Diseases Cluster), 923771729 (Brain & Mind), 928589001 (Genother), 909390031 (Paris Saclay Cancer Cluster). Toutes sont actives, et le SIREN, le SIRET du siège, l'adresse, la date de création et la forme juridique correspondent à la fiche.
- **PEPITE** : la liste « Trouver mon Pépite » de Pépite France, avec ses établissements membres par pôle (nouvelle adresse : `https://www.pepite-france.fr/trouver-mon-pepite-pepite-france/`), et le site propre de chaque pôle.

### Sources impossibles à rouvrir (protection anti-robots ou erreur 403)

- Page AP-HP « 7 IHU liés à l'AP-HP… » et page AP-HP sur Genother.
- Page du ministère sur le Paris Saclay Cancer Cluster (`enseignementsup-recherche.gouv.fr`, erreur 403).
- `hal-hceres` (BRGM), deux mémoires sur `dumas.ccsd.cnrs.fr` (CNES, Onera), la brochure PRISM 2020 archivée.

Les valeurs qui ne reposaient que sur ces sources ont été retirées (détail plus bas). Les sources sans valeur dépendante ont été retirées aussi, ou gardent leur date d'origine.

## Doutes et contradictions sortis des fiches publiques

Les `notes` des fiches IHU et biocluster décrivaient des contradictions entre sources. Elles ne gardent désormais que des faits neutres. Ces contradictions sont consignées ici :

- **Porteur ou coordinateur des IHU.** Les fiches gardent l'établissement coordinateur désigné par la fiche projet de l'ANR, présenté comme tel. Les autres sources désignent quelqu'un d'autre :
  - EVEREST : le dossier de presse de 2023 cite la Fondation pour l'Université de Lyon, le communiqué lyonnais cite les HCL, l'UCBL, l'Inserm et le CLB.
  - FOReSIGHT : l'Institut de la Vision cite la Fondation Institut de la Vision.
  - HealthAge : le dossier de presse cite le CHU de Toulouse.
  - Immun4Cure : le dossier de presse cite le CHU de Montpellier.
  - INFINY : le dossier de presse cite l'Institut des MICI et la Fondation ID+.
  - RespirERA : le dossier de presse cite la Fondation Université Côte d'Azur.
  - VBHI : l'université de Bordeaux, le dossier de presse ANR et l'AP-HP donnent trois porteurs différents.
- **Dates et durées de financement.**
  - Imagine, ICM, Liryc, Méditerranée Infection : dotation « jusqu'en 2024 » (sites des instituts, synthèse ANR) contre « décembre 2028 » (fiche ANR). Le chiffre affiché reste celui de la fiche ANR.
  - FOReSIGHT : 2019 selon l'AP-HP et l'institut, 2018 selon l'ANR.
  - Robert-Debré : créé en 2021 selon la Fondation Grandir, en mai 2024 selon l'ANR.
  - SEPSIS : objectif fixé à 2030 en 2023, puis sur dix ans.
  - Bâtiment EVEREST : 2026 annoncé en 2023, printemps 2028 aujourd'hui. Seule la date actuelle est gardée.
- **Institut des Cancers des Femmes** : « 20 à 30 M€ » selon le Journal de l'Institut Curie, 20 M€ selon l'ANR. Le chiffre ANR est affiché, la fourchette est retirée.
- **Immun4Cure** : le dossier de presse ANR évoque le « SIDA ». C'est une erreur manifeste, et la mention est retirée des notes.
- **Méditerranée Infection** : la fiche ANR liste encore le CNRS et l'Inserm. Le Hcéres les dit anciens membres fondateurs (jusqu'en 2016 et 2019), et l'écosystème garde la version du Hcéres.
- **Marseille Immunology Biocluster** : aide de 97 M€ (AMU) ou 96 M€ (MIB, Région, CCI), coordination par AMU ou par la Fondation A*Midex. Rien de cela n'est affiché.
- **Paris Saclay Cancer Cluster** :
  - Forme juridique : association déclarée au registre, mais le menu du site dit « La fondation ». Le registre fait foi.
  - Adresse : le siège au registre est au 3 mail Dr Nicole Girard Mangin, le site indique « The Hive, 125 rue Édouard Vaillant ». L'adresse du registre est gardée.
  - Localisation : « plateau de Villejuif » selon le ministère, « plateau de Saclay » selon le dossier de presse ANR. Ce point n'est plus affiché.
- **Liryc** : le site donne Pessac, l'ANR dit « localisé à Bordeaux ». La ville reste Pessac, d'après l'adresse officielle de l'institut.
- **onr-cnes** : le nom « CNES Tech » (document d'origine) n'existe sur aucune page officielle. La fiche décrit désormais l'offre officielle « Connect by CNES » (pages cnes.fr/entreprises).
- **onr-onera** : le nom « DVPI », cité par le Réseau C.U.R.I.E., ne figure pas sur onera.fr. La mention est retirée.
- **PEPITE** :
  - Les notes « Nom relevé lors d'une passe de recherche documentaire… reste à confirmer », « figure aussi dans la cartographie… » et « Fusion du 2026-09-28… » sont supprimées (fusions déjà journalisées par les lots incubateurs).
  - Les liens « Site web » de Pépite France sont parfois morts : pepite3ef.fr, cy-entreprendre.fr, d2er.univ-reunion.fr, pepite-mayotte.inook.website, pari.univ-antilles.fr/pepite (erreur 500). Les fiches gardent un site vérifié vivant.

## Détail par fiche

### IHU (17 fiches, toutes gardées)

Pour toutes, l'établissement coordinateur, les partenaires, la région, l'aide et la période ont été reconfirmés sur la fiche ANR. Les notes sont réécrites en faits neutres.

| Fiche | Statut | Changements |
|---|---|---|
| ihu-everest | incomplet | notes : coordinateur ANR, bâtiment livré au printemps 2028 |
| ihu-foresight | incomplet | notes : coordinateur ANR, période 2018-2028 |
| ihu-healthage | incomplet | notes : Fondation Pastel ; « dotation de 10 M€ sur dix ans par tranches de 5 ans » (dossier de presse 2024) |
| ihu-imagine | incomplet | notes : retrait du conflit sur la période de financement |
| ihu-immun4cure | incomplet | notes : retrait de la mention « SIDA » et du conflit sur le porteur |
| ihu-infiny | incomplet | **voie « Partenariats industriels » retirée** (aucune source ne l'atteste) |
| ihu-institut-des-cancers-des-femmes | incomplet | notes : retrait de la fourchette 20-30 M€ |
| ihu-institut-du-cerveau | **complet** | notes : retrait du conflit sur la période |
| ihu-liryc | incomplet | notes : adresse à Pessac seulement |
| ihu-mediterranee-infection | **complet** | notes : statut de fondation de coopération scientifique depuis 2011 (Hcéres), réorganisation de 2022 (ANR) |
| ihu-prism | incomplet | **« L'AP-HP est partenaire » retiré** (seule source : la page AP-HP illisible, et l'AP-HP est absente de la fiche ANR) ; source brochure 2020 retirée avec le fait qui en dépendait (5 M€ en 2018) |
| ihu-reconnect | incomplet | **« Situé à l'hôpital Lariboisière » remplacé** par « réunit des équipes de l'Institut de l'Audition et des hôpitaux Necker, Pitié-Salpêtrière et Lariboisière » (communiqué Pasteur) |
| ihu-respirera | incomplet | notes : coordinateur ANR |
| ihu-robert-debre-cerveau-enfant | incomplet | **« Situé à l'hôpital Robert-Debré » corrigé** : les équipes doivent y être rassemblées en 2027 (site de l'institut) |
| ihu-sepsis | incomplet | **retrait de l'UVSQ comme cofondatrice** (seule source : la page AP-HP illisible) |
| ihu-thema | incomplet | notes : retrait du « Centre national… 15 M€ » (page AP-HP illisible) et du nom « THEMA Saint-Louis » |
| ihu-vbhi | incomplet | notes : coordinateur ANR, fondation abritante (communiqué du 11 juillet 2024) |

**Ce qui ne peut pas devenir sûr pour les IHU sans entité juridique propre** : SIREN, adresse et date de création ne sont pas applicables ou pas publiés. C'est pourquoi ces fiches restent `incomplet`.

### Bioclusters (5 fiches, toutes gardées)

- **biocluster-bcf2i** — complet. Registre conforme. Notes réécrites (industriels cités, avec leur source).
- **biocluster-brain-mind** — complet. Registre conforme. Chiffre « plus de 135 M€ » reconfirmé (Institut du Cerveau, Sorbonne Université). Retrait de « siège transféré le 9 août 2024 » (pas revérifiable aujourd'hui).
- **biocluster-genother** — complet. Registre conforme. Retrait de « douze partenaires, dont l'AFM-Téléthon et l'Institut Imagine » (seule source : la page AP-HP illisible). Date de l'assemblée constitutive précisée : 25 mars 2024 (AFM-Téléthon).
- **biocluster-marseille-immunology-biocluster** — incomplet :
  - `nature` mise à null : la forme juridique n'est pas publiée, et le texte précédent était une explication, pas une valeur.
  - Voie « Diagnostic in vitro et tests compagnons » retirée : dans le dossier de presse, la mention désigne des partenaires.
  - Notes réécrites.
  - Ce qui reste à trouver : SIREN, forme juridique, adresse (aucune trouvée au registre).
- **biocluster-paris-saclay-cancer-cluster** — complet :
  - Chiffre « Engagement de Sanofi : 50 M€ » retiré (page du ministère en 403, aucune autre page officielle lisible).
  - Chiffres « plus de 48 équipes » et « plus de 31 start-up » resourcés sur le dossier de presse ANR (année 2023).
  - Label : « lancé en décembre 2022 » (dossier de presse ANR) au lieu de « premier lauréat… 5 décembre 2022 » (page du ministère illisible).
  - Source ministère retirée.

### Organismes nationaux de recherche (6 fiches, toutes gardées)

- **onr-brgm** — incomplet :
  - Voies réécrites d'après la page « Innovation et transfert » : licences de brevets, start-up et filiales, co-développement industriel, logiciels et savoir-faire. « Prestations d'expertise » retirée.
  - L'écosystème est daté de 2020 (Hcéres).
  - Sources retirées : `hal-hceres` (illisible) et Futura-Sciences (source non officielle). Orléans reste prouvé par le rapport Hcéres.
- **onr-cirad** — incomplet. Voies « Licences » et « Création de start-up » retirées (non attestées). Les chiffres 260 partenaires et 70 contrats par an (2020) sont reconfirmés.
- **onr-cnes** — incomplet. Fiche réorientée vers les pages officielles actuelles :
  - `site_web` : https://cnes.fr/entreprises ; `page_utile` : https://cnes.fr/entreprises/brevets-logiciels.
  - Mission : « Connect by CNES », portefeuille de plusieurs centaines de brevets et de plusieurs dizaines de logiciels.
  - Périmètre : domaines techniques listés par le CNES.
  - Écosystème : ESA BIC Sud France, depuis 2013. Le titre « membre fondateur » et France Brevets sont retirés, faute d'attestation lisible.
  - Le mémoire DUMAS est retiré. CNESmag n°66 est redaté à octobre 2015 (et non 2016).
  - Paris et Toulouse sont prouvés par les mentions légales. Notes sans doute.
- **onr-ifremer** — incomplet :
  - Mission réécrite d'après « Innover avec l'Ifremer ». Le texte « pilote la chaîne détection-protection-maturation » n'était pas attesté.
  - Retrait de « institut Sea-Tech » et des « cellules de valorisation universitaires locales » (non trouvés). Ajout de l'Institut Carnot MERS.
  - Voies : brevets, accords de valorisation, co-développement, création de start-up.
- **onr-ird** — incomplet :
  - Retrait de « 58 unités », « plus de 50 pays, 40 % hors métropole » et du chiffre « 4 M€ de revenus (2010) ». Seule source : une présentation de 2012 hébergée par l'USJ (Liban), trop ancienne et non officielle.
  - Ajout de la participation à 8 PUI (ird.fr). Siège à Marseille, d'après les mentions légales.
  - Les chiffres 2018 (69 brevets, 121 contrats, 5,5 M€) sont reconfirmés.
- **onr-onera** — incomplet :
  - Mission, voies et `page_utile` (onera.fr/fr/valorisation/demarche) sont réécrits d'après la page officielle « Démarche ».
  - Retrait de l'ESA BIC Sud France (seule source : un mémoire DUMAS illisible). Accord avec France Brevets du 16 juillet 2012 reconfirmé.
  - Sources retirées : DUMAS, Theatrum Belli (source non officielle) et Réseau C.U.R.I.E. Notes sans la mention « DVPI ».

### PEPITE (30 fiches, toutes gardées)

Changements communs :
- `perimetre` remplacé par « Entrepreneuriat des étudiants et jeunes diplômés : sensibilisation, formation, accompagnement, statut national d'étudiant-entrepreneur ». Les anciennes valeurs (« Étudiants, deeptech », « Étudiants, recherche »…) venaient de la cartographie interne.
- Notes réécrites, avec les établissements membres lus sur Pépite France.
- Source « Trouver mon Pépite » mise à jour (nouvelle adresse), source « site officiel » ajoutée là où elle manquait.
- `region` et `ville` renseignées seulement quand le site du pôle ou la liste Pépite France les prouvent (ville citée, ou établissements membres d'une même région).

Les 15 fiches qui citent la cartographie des incubateurs gardent leur titre de thème « 2. Incubateurs universitaires / entrepreneuriat académique » et la source `cartographie_…docx`. Leur région est désormais prouvée publiquement.

| Fiche | Statut | Corrections particulières |
|---|---|---|
| pepite-3ef | incomplet | région Île-de-France (membres : UPEC, Gustave Eiffel…) ; pepite3ef.fr (lien Pépite France) ne répond plus, site Pépitizy gardé |
| pepite-a2u | incomplet | région Hauts-de-France |
| pepite-antilles | incomplet | région « Guadeloupe / Martinique » |
| pepite-beelys | complet | page_utile mise à null (doublon du site) ; villes Lyon, Saint-Étienne ; beelys.org redirige encore vers le site (constaté le 2026-10-03) |
| pepite-bfc | incomplet | nom_complet ; région |
| pepite-bretagne | incomplet | site protégé par Anubis, lu dans le navigateur le 2026-10-03 (titre et actualités) |
| pepite-centre-val-de-loire | incomplet | site en https ; région |
| pepite-champagne-ardenne | complet | région Grand Est ; villes Reims, Charleville-Mézières |
| pepite-clermont-auvergne | complet | site_web = entrepreneuriat.uca.fr (était en page_utile) ; ville Clermont-Ferrand |
| pepite-creaj-idf | incomplet | **site_web pepite-creteil.fr mort**, remplacé par creaj-idf.univ-paris13.fr (lien Pépite France) ; page_utile null |
| pepite-cy-entreprendre | complet | région ; ville Cergy |
| pepite-eca | complet | page_utile null (doublon) ; villes Bordeaux, La Rochelle |
| pepite-ecrin | incomplet | région Occitanie ; ville Toulouse |
| pepite-etena | complet | page_utile null (doublon) ; villes Strasbourg, Mulhouse |
| pepite-hesam-entreprendre | incomplet | site_web = page du Cnam (lien Pépite France), Pépitizy en page_utile |
| pepite-lille-hauts-de-france | complet | **nom corrigé : « Pépite Hauts-de-France »** (site et Pépite France) ; ville Lille |
| pepite-lr | complet | nom_complet « Pépite Languedoc-Roussillon » ; villes Montpellier, Perpignan (adresses sur le site) ; source du site ajoutée ; note de fusion retirée |
| pepite-mayotte | incomplet | région Mayotte ; le lien Pépite France (inook) est mort, site Pépitizy gardé |
| pepite-nord-aquitain | incomplet | région Nouvelle-Aquitaine (membres : Université de Poitiers, IAE de Limoges) |
| pepite-normandie | complet | villes Caen, Rouen, Le Havre |
| pepite-nouvelle-caledonie | incomplet | site_web = page de l'UNC (était en page_utile) |
| pepite-oz-er | complet | **nom corrigé : « Pépite oZer »** ; ville Grenoble ; note de fusion retirée |
| pepite-pays-de-la-loire | complet | villes Nantes, Angers, Le Mans |
| pepite-peel | complet | **nom corrigé : « Pépite PeeL »** ; nom_complet ; site en https ; villes Nancy, Metz |
| pepite-peips | incomplet | nom_complet « Pôle de l'Entrepreneuriat et de l'Innovation à Paris-Saclay » ; note de fusion retirée |
| pepite-pon | complet | nom_complet « Pépite Paris Ouest Nord » ; ville Nanterre |
| pepite-provence | complet | région Provence-Alpes-Côte d'Azur ; ville Marseille |
| pepite-psl | complet | ville Paris |
| pepite-reunion | complet | **site_web d2er.univ-reunion.fr mort**, remplacé par s2er.univ-reunion.fr ; région La Réunion ; ville Saint-Denis |
| pepite-sorbonne-universite | complet | page_utile null (page d'accueil générique de l'université) ; ville Paris |

**Ce qui ne peut pas devenir sûr pour les PEPITE** :
- SIREN : un PEPITE n'a pas de personnalité morale.
- Ville des pôles multi-sites sans siège publié (3EF, A2U, Antilles, BFC, Bretagne, Centre-Val de Loire, CréaJ IDF, HESAM, Mayotte, Nord-Aquitain, Nouvelle-Calédonie, PEIPS).
- Les `stades` (incubation, création-amorçage) sont un classement éditorial du site, pas une donnée sourcée.
