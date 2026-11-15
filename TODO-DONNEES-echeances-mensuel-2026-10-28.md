# Vérification mensuelle des financements — 28 octobre 2026

Tâche automatique. Pages officielles lues le 2026-10-28. Contrôle du site (`npx astro check`) : 0 erreur, 0 avertissement. 217 fiches. Rien n'a été publié.

La vérification précédente date du 22 octobre. Cette fois, on a revu :
- les fiches dont une date est passée depuis (22 au 28 octobre) ;
- les fiches « actives » dont toutes les clôtures sont passées ;
- les 12 fiches qu'on n'avait pas pu vérifier le 22 (sites en panne) ;
- les fiches Bpifrance des concours (i-Lab, i-PhD, i-Nov) et deux appels en cours.

## En bref
- **36 fiches revues.**
- **5 fiches mises à jour** (3 sur le fond, 2 avec une source ajoutée).
- **25 fiches revérifiées sans changement** : seules les dates de lecture passent au 2026-10-28.
- **8 nouveaux appels ajoutés** (2 ANR, 2 INCa, 2 ANRS-MIE, 2 Régions).
- **6 fiches non vérifiées** (sites qui refusent la connexion), laissées telles quelles.
- **1 correction technique** : le schéma des données ignorait la marque « étape 2 » (`etape2: true`). Elle est maintenant gardée (src/content.config.ts). Avant, le site la retrouvait déjà par le libellé (« Étape 2… »), donc rien ne change à l'affichage pour les fiches existantes.

## Fiches mises à jour (5)

- **anr-forest-pathways**
  - L'appel FOREST1 est ouvert depuis le 27 octobre 2026. La fiche pointait vers la pré-annonce, avec des dates au mois.
  - Nouvelles dates (au jour) : ouverture le 27 octobre 2026 ; lettres d'intention avant le 2 décembre 2026 à 13 h ; propositions détaillées (étape 2) le 2 juin 2027 à 13 h.
  - Note réécrite : 36 financeurs de 27 pays, plus de 40 M€ au total, deux étapes. Page officielle remplacée.
  - Source : https://anr.fr/fr/detail/call/forest1-developper-des-connaissances-et-des-solutions-pour-des-forets-resilientes-et-un-avenir-dura/ (lue le 2026-10-28).
- **fondation-arc-prix-de-these-oberling-haguenau**
  - La liste des appels marque le prix comme fermé. Statut : actif → clos. Note : édition 2026 close le 26 octobre 2026 à midi, résultats en décembre 2026.
  - Sources : https://www.fondation-arc.org/appels-a-projets/4e-prix-de-these-oberling-haguenau-fondation-arc/ et https://www.fondation-arc.org/appels-a-projets/ (lues le 2026-10-28).
- **ademe-grands-projets-industriels-decarbonation**
  - Le site de l'ADEME refuse la connexion (403). La page officielle du ministère (Direction générale des Entreprises) a été lue à la place. Ajouts : ouverture le 7 mai 2026, clôture le 7 septembre 2026 à 15 h. La fiche reste close, aucun nouvel appel annoncé.
  - Source : https://www.entreprises.gouv.fr/espace-entreprises/appels-a-projets-et-appels-a-manifestation-d-interet/grands-projets-0 (lue le 2026-10-28).
- **fondation-arc-programmes-labellises** : l'édition 2027 n'est toujours pas publiée (dernière : 2026, close le 8 décembre 2025). Dates inchangées, la liste des appels est ajoutée aux sources.
  - Sources : https://www.fondation-arc.org/appels-a-projets/ (pages 1 et 2) et https://www.fondation-arc.org/appels-a-projets/page-internet-programmes-labellises-2026-pga/ (lues le 2026-10-28).
- **erc-synergy-grant** : résultats 2026 pas encore publiés (« Ongoing evaluation »). Dates 2027 confirmées (17 février au 11 mai 2027). La page du calendrier d'évaluation est ajoutée aux sources.
  - Sources : https://erc.europa.eu/apply-grant/synergy-grant et https://erc.europa.eu/timeframe-synergy-grant-2026-evaluation (lues le 2026-10-28).

## Fiches revérifiées, contenu inchangé (25)
Seules les dates `consulte_le` (sources relues) et `derniere_verification` passent au 2026-10-28.
- **Bpifrance (5)** : bpifrance-i-lab (28e édition close le 3 février 2026), bpifrance-i-phd (édition 2026 close le 30 avril 2026), bpifrance-i-nov (14e vague close le 1er octobre 2024), bpifrance-organoides-organes-sur-puce (relève du 3 novembre 2026 et fin le 10 juin 2027 confirmées), bpifrance-premiere-usine (fin le 6 avril 2027 confirmée). La liste https://www.bpifrance.fr/nos-appels-a-projets-concours ne montre que des appels d'entreprises (Eureka, bilatéraux), écartés comme le mois dernier.
- **ANR, Europe, CNRS (9)** :
  - anr-rch-patrimoine-climat : toujours une pré-annonce, dates « indicatives » (26 octobre 2026, 11 janvier 2027) ;
  - eic-pathfinder : clôture des Challenges le 28 octobre 2026 confirmée, pas de date 2027 ;
  - erc-starting-grant : dates 2027 confirmées, pas d'appel 2028 ;
  - eit-rawmaterials-kava-upscaling : pas d'appel 15 ;
  - cnrs-pise, cnrs-rise : calendriers identiques ;
  - cnrs-prematuration : pas de calendrier 2027 (l'image du calendrier 2026 n'a pas été relue, sa date reste au 22 octobre) ;
  - commission-europeenne-horizon-europe-pilier-2 : aucune date d'appel ;
  - ligue-contre-le-cancer-allocations-doctorales : appel 2026 « Terminé », pas d'édition 2027 (https://www.ligue-cancer.net/espace-chercheur).
- **Fiches non vérifiées le 22, lues cette fois (6)** :
  - aid-theses-classiques (https://www.defense.gouv.fr/aid/theses-aid-classiques-2026) et aid-theses-idees : pas d'édition 2027 ;
  - anrt-cifre-defense : pas de calendrier 2027 ;
  - anrs-mie-allocations-maladies-infectieuses-emergentes : pas d'appel 2027 ;
  - cnes-pdoc-plus (https://cnes.fr/theses-post-doctorats) : candidatures « chaque année à partir du 15 février », sans année, donc pas de date ajoutée ;
  - fondation-loreal-pour-les-femmes-et-la-science-jeunes-talents-france : règlement 2026 relu, rien sur 2027.
- **Régions (5)** :
  - region-hauts-de-france-start-airr : sessions annuelles sans année, pas de date 2027 ajoutée ;
  - region-ile-de-france-sesame : « prochaine session à partir du 03 mars 2027 » confirmé ;
  - region-grand-est-start-up-premiers-developpements : toujours suspendu, nouvelles aides au 11 janvier 2027 (détail publié par la Région à partir du 16 novembre 2026) ;
  - region-auvergne-rhone-alpes-preuves-de-concept : date limite du 3 novembre 2026 à 12 h confirmée ;
  - region-pays-de-la-loire-connect-talent : relève du 4 novembre 2026 confirmée.

## Nouveaux dispositifs ajoutés (8)
Pages officielles lues le 2026-10-28.
- `anr-erdera` : recherche sur les maladies rares récemment identifiées (pré-annonce ERDERA 2027). Ouverture en décembre 2026, clôture en juin 2027 (au mois). https://anr.fr/fr/detail/call/pre-annonce-erdera-2027-catalyser-la-recherche-collaborative-pour-les-maladies-rares-recemment-ide/
- `anr-agroecology4` : transition agroécologique, environ 25 M€ (pré-annonce, dates au mois). Ouverture en décembre 2026, pré-propositions en février 2027, propositions complètes en juillet 2027 (étape 2), sélection en octobre 2027. https://anr.fr/fr/detail/call/pre-annonce-agroecology4-2027-accelerer-les-transitions-des-systemes-agroecologiques-pour-des-sys/
- `inca-high-risk-high-gain-cancers-mauvais-pronostic` : projets risqués sur les cancers de mauvais pronostic, jusqu'à 250 000 € sur 24 mois. Clôture le 15 décembre 2026 à 16 h, résultats en avril 2027. https://www.cancer.fr/professionnels-de-la-recherche/appels-a-projets-et-a-candidatures/nos-appels-a-projets/hrhg-cmp26
- `inca-prevaddict-consortiums-prevention-addictions` : deux consortiums sur la prévention des cancers liés aux addictions, 1 M€ chacun sur 48 mois. Ouverture le 20 octobre 2026, clôture le 26 janvier 2027 à 17 h. https://www.cancer.fr/professionnels-de-la-recherche/appels-a-projets-et-a-candidatures/nos-appels-a-projets/prevaddict26
- `anrs-mie-aap-emergences-prfi` : projets co-portés par une équipe en France et une équipe d'un pays à revenu faible ou intermédiaire. Ouverture le 19 octobre 2026, clôture le 7 janvier 2027 à 23 h 59, résultats en juin 2027. https://anrs.fr/financements/tous-les-appels-a-projets/appel-projets-emergences-prfi-2026/
- `anrs-mie-dzif-guerison-vih-vhb-vhd` : appel franco-allemand avec le DZIF, de 300 000 à 500 000 € par projet sur 24 ou 36 mois. Ouverture le 26 octobre 2026, clôture le 12 janvier 2027, résultats en mai 2027. https://anrs.fr/financements/tous-les-appels-a-projets/appel-projets-conjoint-recherche-vih-vhb-vhd/
- `region-occitanie-emergence` : cofinancement de bourses de thèse (50 % au plus, plafond 100 000 €). Ouvert depuis le 1er septembre 2026, clôture le 13 novembre 2026. https://www.laregion.fr/Appel-a-projets-EMERGENCE
- `region-sud-equipements-scientifiques-labcom-chaires` : équipement scientifique jusqu'à 200 000 € (80 % des dépenses) pour les lauréats 2025 des appels ANR LabCom ou Chaires industrielles. Dépôt avant le 31 décembre 2026. https://www.maregionsud.fr/vos-aides/detail/financement-des-equipements-scientifiques-des-organismes-publics-de-recherche-et-denseignement-superieur

Pour les deux fiches INCa, le texte complet de l'appel (PDF) n'a pas pu être lu : la sélection (auditions, comité) est laissée vide.

Pistes écartées :
- INCa : relabellisation de réseaux cliniques (LABREXCLI26), ZEROEXPO27 (pas présenté comme un appel de recherche, aucun montant), renouvellement d'un comité ;
- ANRS-MIE : colloques et publications 2027 (ne finance pas de recherche), PEPR maladies émergentes 2026 (clos) ;
- AID : AMI ASTRID Extrêmes climatiques (ne finance pas les propositions, clos le 15 septembre 2026), défis industriels ;
- Fondation ARC : soutien aux congrès 2027 ;
- Bpifrance : appels Eureka et bilatéraux (aides d'entreprises) ;
- ERC, EIC, FRM : aucun nouvel appel hors fiches existantes ;
- Bretagne « Recherche et société » : site inaccessible (403), donc pas de fiche.

## Non vérifié, laissé tel quel (6)
- **ademe-theses** : tout le site de l'ADEME refuse la connexion (403).
- **region-reunion-aide-fonds-propres-jeunes-entreprises-innovantes**, **region-reunion-pre-poc**, **region-reunion-allocations-regionales-de-recherche** : regionreunion.com refuse la connexion (403).
- **region-normandie-normandie-recherche-soutien-doctorants** : normandie.fr refuse la connexion (403).
- (e-cancer.fr était injoignable ; les appels INCa ont été lus sur cancer.fr.)

## Points pour le propriétaire
- **i-Lab 2027** : l'édition 2026 avait ouvert le 25 novembre 2025. La 29e édition n'est pas encore publiée ; elle devrait l'être fin novembre.
- **Programmes labellisés Fondation ARC 2027** : toujours pas publiés.
- **Grand Est** : la Région publiera ses nouvelles aides à partir du 16 novembre 2026. À regarder au prochain passage.
- **Région Sud, projets d'innovation France 2030** et **SIGN'IT** : pas revus cette fois (déjà signalés le 22 octobre).
