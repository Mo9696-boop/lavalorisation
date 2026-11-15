# Compléments financement — thèses et fondations (2026-10-08)

Réponse à la remarque du propriétaire : « C'est où l'ARC, la Ligue contre le cancer ? Et tous les dispositifs qui financent les thèses ? »

Chaque fiche a été écrite après lecture de sa page officielle le 2026-10-08 (curl, ou navigateur quand le site bloque les robots). Une valeur n'est remplie que si la page l'écrit. Un appel dont l'édition en cours est terminée est marqué `clos`, avec le rythme de l'appel dans `calendrier.note`. Les 100 fiches existantes n'ont pas été modifiées.

`npx astro check` : 0 erreur. `npm run build` : 830 pages, build terminé.

## Ajouts : 57 dispositifs et 5 organisations

### Organisations (type `financeur`), avec logo dans `public/logos/` et provenance dans `scripts/logos-provenance.json`
- `financeur-fondation-arc` : SIRET lu en pied de page du site, identique au registre.
- `financeur-ligue-contre-le-cancer` : SIRET lu dans les mentions légales, identique au registre.
- `financeur-frm` : SIREN lu en pied de page, identique au registre.
- `financeur-afm-telethon` : SIREN laissé vide. Il n'est pas dans les mentions légales et le registre ne donne pas de résultat sûr.
- `financeur-inca` : SIREN repris. SIRET laissé vide, car le site (…00025) et le registre (…00033) ne donnent pas le même.

### 1. Thèses et jeunes chercheurs
| id | statut |
|---|---|
| mesr-contrat-doctoral | actif |
| mesr-contrats-doctoraux-handicap | clos (campagne 2026 close le 11 mai) |
| ademe-theses | clos (2 mars 2026) |
| aid-theses-classiques | clos (résultats publiés le 7 juillet 2026) |
| aid-theses-idees | clos (30 mars 2026) |
| cnes-pdoc-plus | actif (candidatures au 1er trimestre) |
| region-ile-de-france-paris-region-phd | clos (23 mars 2026) |
| region-pays-de-la-loire-allocations-doctorales-cofinancees | clos (22 mai 2026) |
| region-normandie-normandie-recherche-soutien-doctorants | actif |
| region-bourgogne-franche-comte-contrats-doctoraux | actif (dépôt du 1er décembre au 15 janvier) |
| region-corse-allocations-doctorales | actif (2024-2029) |
| region-reunion-allocations-regionales-de-recherche | actif (appel annuel) |
| fondation-arc-aides-doctorales-medico-scientifiques | clos |
| fondation-arc-frm-fin-de-these-cancerologie | clos |
| fondation-arc-post-doctorants-en-france | clos |
| fondation-arc-passerelle | clos |
| fondation-arc-prix-de-these-oberling-haguenau | actif (jusqu'au 26 octobre 2026) |
| ligue-contre-le-cancer-allocations-doctorales | clos |
| ligue-contre-le-cancer-quatrieme-annee-de-these | clos |
| frm-fin-de-these | clos |
| frm-poste-de-these-internes-assistants | clos |
| frm-postdoctorat-en-france | clos |
| frm-aide-au-retour-en-france | clos |
| afm-telethon-bourse-doctorale | clos (appel 2027 du 2 février au 9 mars 2027) |
| afm-telethon-bourse-postdoctorale | clos (appel 2027 du 14 décembre 2026 au 19 janvier 2027) |
| fondation-vaincre-alzheimer-allocation-doctorale | clos |
| fondation-vaincre-alzheimer-fin-de-these | clos |
| fondation-loreal-pour-les-femmes-et-la-science-jeunes-talents-france | clos (23 mars 2026) |
| anrs-mie-allocations-maladies-infectieuses-emergentes | clos (25 mars 2026) |

### 2. Fondations et associations : projets, équipes, jeunes chercheurs
- **Fondation ARC** :
  - `fondation-arc-projets`
  - `fondation-arc-programmes-labellises`
  - `fondation-arc-leaders-in-oncology`
  - `fondation-arc-signit`
- **Ligue contre le cancer** : `ligue-contre-le-cancer-equipes-labellisees`.
- **FRM** :
  - `frm-amorcage-jeunes-equipes` (actif, session 3 jusqu'au 6 novembre 2026)
  - `frm-equipes-frm`
  - `frm-sante-du-cerveau` (actif, pré-demandes du 8 octobre au 3 décembre 2026)
  - `frm-prematuration-de-projets` (stade détection-protection, comme le proposait le lot 3)
- **AFM-Téléthon** : `afm-telethon-subvention-de-recherche`, `afm-telethon-trampoline`.
- **Fondation Vaincre Alzheimer** : `fondation-vaincre-alzheimer-subvention-recherche`, `fondation-vaincre-alzheimer-jeunes-chercheurs`.
- **Fondation Recherche Alzheimer** : `fondation-recherche-alzheimer-appel-a-projets`.
- **Fondation de France** : `fondation-de-france-maladies-cardiovasculaires`.
- **Fondation pour la Recherche sur le Cerveau** : `fondation-pour-la-recherche-sur-le-cerveau-appel-a-projets`.
- **Fondation Bettencourt Schueller** : `fondation-bettencourt-schueller-impulscience`.
- **Inserm et CNRS** : `inserm-cnrs-atip-avenir` (actif, campagne 2027 jusqu'au 2 novembre 2026).
- **INCa** : `inca-plbio`, `inca-prt-k`, `inca-phrc-k` (tous actifs).
- **ANRS MIE** : `anrs-mie-aap-generique-vih-ist-hepatites-tuberculose`.

### 3. Dispositifs connus qui manquaient (relecture des six dossiers de stade)
- `anr-labcom` : 363 000 € sur 54 mois. Les deux sessions 2026 sont closes.
- `anr-astrid` : 400 000 € au plus.
- `anr-astrid-maturation` : 800 000 € au plus.
- `aid-rapid` : appel permanent.
- `eureka-eurostars`
- `region-sud-jeunes-docteurs-innovants` : 75 %, 33 750 € au plus, 12 mois, dépôt jusqu'au 31 décembre 2026. On a repris le préfixe `region-sud-` utilisé par la fiche Sud existante.

## Écartés ou non traités, et pourquoi
- **Actions Marie Skłodowska-Curie, réseaux doctoraux et doctorats industriels européens** : déjà couverts par `commission-europeenne-msca`. Pas de doublon.
- **CIFRE et CIFRE Défense** : déjà présents. Pas de doublon.
- **Région Bretagne (ARED)** : bretagne.bzh bloque l'accès (vérification anti-robot, erreur 403 pour curl, WebFetch et le navigateur). Rien n'a pu être lu.
- **Régions Hauts-de-France** : selon l'université de Lille, il n'y a pas d'appel « allocations de recherche » en 2026. Aucune page de la Région ne dit le contraire.
- **Régions Occitanie, Grand Est, Auvergne-Rhône-Alpes, Centre-Val de Loire, Guadeloupe, Martinique, Guyane, Mayotte** : aucune page officielle actuelle sur des allocations doctorales n'a été trouvée.
  - Pour l'Occitanie, seul le règlement de 2017 est en ligne.
  - Pour le Grand Est, seuls des documents de 2019 à 2021 sont en ligne.
- **Région Nouvelle-Aquitaine** : les allocations doctorales sont déjà comprises dans `region-nouvelle-aquitaine-aap-recherche`.
- **Région Sud, « Emplois jeunes doctorants »** : seul un cadre d'intervention 2023-2025 est en ligne. La page de l'aide n'existe plus.
- **Normandie** :
  - La page est lue, mais le règlement en PDF ne s'ouvre pas.
  - La durée et le taux ne sont pas repris.
- **Pays de la Loire** : le règlement trouvé en PDF n'est pas daté et cite le cadre 2014-2020. Le taux de 50 % et le plafond de 55 000 € ne sont donc pas repris.
- **Organismes (CNRS, Inria, CEA, INRAE, Inserm, IFPEN, ONERA, Ifremer)** : ils publient des offres de thèse, pas de dispositif de financement avec ses conditions. Seuls le CNES (PDOC+) et le programme ATIP-Avenir de l'Inserm et du CNRS sont retenus. Les contrats doctoraux que la FRM propose aux écoles doctorales ne sont pas ouverts aux candidatures directes, donc pas de fiche.
- **IRD (ARTS) et bourse doctorale Fondation Mérieux-IRD** : aucune page officielle ne s'ouvre (erreur 404 sur ird.fr et sur la page de la Fondation Mérieux).
- **Programme doctoral international, contrats doctoraux pour normaliens** : aucune page officielle identifiée.
- **Institut Pasteur** : pas d'appel public trouvé.
- **Fondation Mérieux, petites subventions** : elles visent des associations de pays à revenu faible, pas la recherche en France.
- **Fondation de France** :
  - Les appels « maladies psychiatriques », « maladies neurodégénératives » et « interactions inter-organes » sont clos et leur page ne donne ni montant ni date.
  - La fondation écrit qu'elle revoit sa stratégie. Seul l'appel cardiovasculaire, documenté par son PDF 2026, est repris.
- **Ligue contre le cancer** :
  - Les appels thématiques (recherche clinique, douleurs, enfants et adolescents, thérapies cellulaires, recherche-action, mobilité) et les appels régionaux des comités ne sont pas repris un par un.
  - Ils sont listés sur l'espace chercheur. Des fiches pourront être ajoutées plus tard.
- **Fondation ARC** : les prix Griffuel, Kerner et Peters, l'appel PANCRÉAS, MOBITECH, les M2 et le soutien aux manifestations ne sont pas repris. Ce sont des récompenses de carrière, des appels ponctuels ou des aides hors recherche.
- **Prix Liliane Bettencourt** : l'édition 2026 est réservée aux chercheurs travaillant hors de France.
- **ANR Chaires industrielles** : aucun appel actuel n'a été trouvé, seulement la présentation de l'instrument.
- **Actions COST** : ce sont des financements de mise en réseau, pas de recherche.
- **ANR PEPR exploratoires** : déjà couverts par `anr-pepr`.

## Valeurs volontairement laissées à null
- Programmes labellisés de l'ARC : la page donne 50 000 à 150 000 € par an pendant 3 ans, mais aucun total. Le montant est mis dans `resume`.
- FRM fin de thèse (44 004 €/an), FRM post-doc (52 000 €/an), aide au retour en France (70 000 €/an) : ce sont des montants annuels, aucun total n'est écrit. Ils ne sont pas repris dans `montant_*`.
- ATIP-Avenir (60 000 € par an), Réunion (1 500 € par mois), contrat doctoral (2 300 € brut par mois) : ce sont aussi des montants annuels ou mensuels. Ils sont dans `resume`, pas dans `montant_*`.
- Contrats doctoraux handicap :
  - La page parle de « 30 contrats sur 3 ans », une formule ambiguë.
  - `duree_mois` est donc laissé à null.
- Thèses ADEME : le taux de cofinancement n'est que dans le cahier des charges, qui n'a pas été lu. Il est laissé à null.

## Pistes pour un prochain passage
- Ligue contre le cancer : une fiche par appel thématique national.
- Bretagne (ARED) : à lire depuis un navigateur humain.
- Normandie : lire le règlement 2026 en PDF pour la durée et le taux.
- ARTS (IRD) : trouver la page officielle actuelle.
