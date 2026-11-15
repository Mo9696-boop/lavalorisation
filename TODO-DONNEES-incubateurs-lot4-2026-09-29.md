# Données : incubateurs, lot 4 (autres incubateurs), vérification du 29 septembre au 1er octobre 2026

Ce lot couvre les écoles de commerce, l'économie sociale et solidaire (ESS) et les incubateurs généralistes ou privés, ce qui correspond au type `incubateur-autre` et à la page `/ecosysteme/incubateurs-deeptech/autres-incubateurs`.

Sources consultées le 2026-09-29 (fiches d'Île-de-France) et le 2026-10-01 (toutes les autres). Chaque fiche porte la date de lecture réelle dans `consulte_le` et `derniere_verification`.

Méthode suivie pour chaque fiche :
- ouvrir le site officiel et ses mentions légales ;
- interroger le registre (recherche-entreprises.api.gouv.fr / annuaire-entreprises.data.gouv.fr) ;
- un SIREN n'est attaché que si les mentions légales le donnent, ou si le nom et l'adresse du registre correspondent à ce que dit le site ;
- pour un programme sans personnalité juridique (incubateur d'école, dispositif de CCI ou d'agglomération), le SIREN reste vide et le porteur est indiqué dans `chef_de_file` ;
- `date_creation` reste vide partout : la date du registre est une date d'immatriculation, pas une date de fondation.

Piège rencontré plusieurs fois : le SIRET 424 761 419 00045 (Roubaix) affiché dans de nombreuses mentions légales est celui de l'hébergeur OVH. Il n'a jamais été attaché à une fiche.

## 1. Bilan

| | Nombre |
|---|---|
| Fiches du lot (triage `autre-incubateur` et paires de doublons attribuées) | 100 |
| Fiches vérifiées et réécrites (conservées) | 86 |
| Fiches vérifiées par le lot 2, que ce lot n'a pas touchées (Station F, Matrice) | 2 |
| Fiches fusionnées puis supprimées par ce lot | 8 |
| Fiches fusionnées puis supprimées par le lot 3 avant ce passage | 4 |
| Changements de type | 17 |
| Fiches passées en `dissoute` | 0 (aucune preuve de fermeture trouvée) |
| Fiches `a-verifier` : activité ou entité non confirmée | 14 |
| Logos ajoutés | 15 |
| Logos supprimés avec leur fiche | 3 |

`npx astro check` : 0 erreur, 0 avertissement.

## 2. Fusions et suppressions

Chaque suppression a lieu une fois le contenu utile reporté dans la fiche gardée (notes, villes, sources). Les redirections 301 sont listées dans `scripts/redirections-lot4.txt`, à reporter dans `netlify.toml`.

| Fiche supprimée | Fiche gardée | Raison (sources dans la fiche gardée) |
|---|---|---|
| `incubateur-incubateur-paris-dauphine-d-incubator` ← `incubateur-dauphine-psl-entrepreneurial-center` | `incubateur-incubateur-paris-dauphine-d-incubator` | « Entrepreneurial Center » n'apparaît sur aucune page officielle : c'est la House of Entrepreneurship, qui porte l'Incubateur Paris Dauphine-PSL. La fiche gardée a été modifiée a minima (relue juste avant, lot 3 n'y avait pas touché). |
| `incubateur-pulse-montreuil` | `incubateur-pulse` | Même personne morale (Groupe SOS Pulse) ; PULSE Montreuil en est un établissement (SIRET 500 176 896 00073). |
| `incubateur-incubateur-au-feminin` | `incubateur-willa` | « INCUBATEUR AU FÉMININ (WILLA) » est la dénomination légale de l'éditeur de hellowilla.co (SIREN 452740285). |
| `incubateur-sensecube` | `incubateur-makesense` | SenseCube était le nom de l'incubateur de makesense (publication de makesense sur Medium) ; sensecube.cc ne répond plus. |
| `incubateur-blanchemaille-by-euratechnologies` | `incubateur-euratechnologies` | Blanchemaille est le campus de Roubaix d'EuraTechnologies (page « Nos sites »). |
| `incubateur-kedge-entrepreneurship-marseille` | `incubateur-kedge-entrepreneurship` | Un seul incubateur, KEDGE Entrepreneurship, sur trois sites (Paris, Bordeaux, Marseille). |
| `incubateur-neoma-business-school-startup-lab-reims` | `incubateur-neoma-bs-incubateurs` | Un seul dispositif, NEOMA Incubators, sur trois campus (Reims, Rouen, Paris). |
| `incubateur-alter-incub-grand-est` | `incubateur-alter-incub` | Le site du réseau ne liste que quatre incubateurs (AURA, Centre-Val de Loire, Occitanie Méditerranée, Occitanie Pyrénées). Aucune trace d'un Alter'Incub Grand Est. |

Fusions déjà faites par le lot 3, dont la redirection figure dans `scripts/redirections-lot3.txt`. Ce lot a vérifié et réécrit les fiches gardées :
- `incubateur-singa-france` → `incubateur-singa`. wearesinga.org appartient à SINGA Global (association, 8 rue Srebrenica, Paris 20e). Aucune entité « SINGA France » n'existe au registre. L'adresse de Roubaix relevée auparavant était celle d'OVH.
- `incubateur-kedge-business-nursery-bordeaux` → `incubateur-kedge-entrepreneurship`. Business Nursery est le programme d'incubation de KEDGE Entrepreneurship.
- `incubateur-climate-house-paris-et-co-urban-lab` → `incubateur-paris-et-co`. L'Urban Lab est un programme de Paris&Co ; la Climate House est un lieu indépendant sans lien visible avec Paris&Co.
- `incubateur-la-ruche-women-impact-programs` → `incubateur-la-ruche`. Ce sont des programmes de La Ruche, pas une organisation.

Doublons laissés au lot 2 (consigne du coordinateur) : `accelerateur-matrice` et `accelerateur-station-f-health`. Le lot 2 les a fusionnés dans `incubateur-matris-matrice` et `incubateur-station-f`, deux fiches que ce lot n'a pas réécrites.

## 3. Changements de type

Vers le type d'un autre lot (seul le champ `type` change ; la fiche est vérifiée) :

| Fiche | Avant | Après | Raison |
|---|---|---|---|
| `incubateur-eurekatech` | incubateur | technopole | Association « TECHNOPOLE EUREKATECH » (Grand Angoulême, Charente, et non Bordeaux) ; les incubateurs WizzStart et InduStart sont ses programmes |
| `incubateur-antropia-essec` | incubateur-autre | accelerateur | Le site se présente comme un accélérateur de projets à impact |
| `incubateur-hemera` | incubateur-autre | accelerateur | La presse décrit un accélérateur privé ; aucun site actif (voir section 5) |

Vers `incubateur-autre` (règle du coordinateur : la page « recherche publique » ne retient que les structures adossées à un établissement public **et** dédiées aux start-up issues de travaux de recherche) :
- `incubateur-sciences-po-entrepreneurs` : réservé aux étudiants et jeunes diplômés de Sciences Po.
- `incubateur-incubateur-paris-dauphine-d-incubator` : réservé aux étudiants et diplômés de l'université.
- `incubateur-innovact` et `incubateur-rimbaud-tech` : incubateurs généralistes du réseau Quest for Change (voir section 6).
- `incubateur-kpsul` : partenariat entre la CCI Portes de Normandie et le Campus de l'Espace.
- `incubateur-da-vinci-labs` : SAS privée, siège à Tours.

Vers `autre` (aucune offre d'incubation sur le site officiel) : `incubateur-le-liberte-living-lab`, `incubateur-boost10x`, `incubateur-la-turbine`, `incubateur-shadok`, `incubateur-clu-ster-jura`, `incubateur-la-coque`, `incubateur-la-fabrique-rennes`, `incubateur-lyon-urban-data`. Attention : aucune page de l'arborescence n'affiche le type `autre`. Ces fiches ne restent accessibles que par leur adresse (voir section 6).

## 4. Sites corrigés

Sites faux ou périmés, remplacés uniquement par un site officiel vérifié :
- **Héméra** : hemera.fr menait à une société d'analyseurs de gaz sans rapport. Lien vidé.
- **La Plaine Images** : redirige vers euracreative.fr. La structure s'appelle désormais **EuraCreative** (GIP, SIREN 941677411). L'identifiant de la fiche est conservé.
- **Thi'Pi** : thipi.fr est un domaine parqué → thi-pi.eu.
- **Eurodev Center** : situé à Forbach, et non à Longwy → pepiniere-forbach.fr.
- **Ilô21** : le lien pointait vers l'accueil de Saint-Lô Agglo → page dédiée sur poleagglo21.fr.
- **Katapult** : le lien pointait vers une actualité de 2019 → page « Être incubé par Katapult ».
- **Via Innova** : le domaine renvoie vers la page de Lunel Agglo.
- **ATIS** : répond sur atis-asso.org (sans www).
- **La Coque** : répond sur lacoque-numerique.fr (sans www).
- **Écoles** : la page d'accueil générique de l'école est remplacée par la page de l'incubateur pour BSB, GEM (IncubaGEM), Brest BS, EM Normandie, ESSEC, ESCP (Blue Factory), Sciences Po et Dauphine.
- **Le Catalyseur** (Université de Toulouse) et **Le Carburateur** (Marseille) : site officiel trouvé, la fiche n'en avait pas.
- **Les Premières** : site propre trouvé pour Normandie, Occitanie et Guyane, qui pointaient vers la fédération.

Sites vidés parce qu'ils ne répondent plus du tout : NFactory (nfactory.fr, nfactory.io), Les Premières de Guadeloupe (femme-entreprendre-guadeloupe.com), Héméra.

## 5. Fiches à vérifier (activité ou entité non confirmée)

Statut laissé `active` faute de preuve de fermeture, `statut_donnees: a-verifier`, explication en note :
- `incubateur-la-cavalerie-pole-capital` : aucun site, seule trace un article de presse non daté.
- `incubateur-diagora-incub` : aucune trace ; Diagora est un centre de congrès de Labège. Candidate à la suppression.
- `incubateur-nfactory-invest` : sites injoignables. Au registre, la SAS NFACTORY est cessée et NFACTORY INVEST est active.
- `incubateur-la-nurserie-numerique` : site mort, dernières traces de presse en 2015-2017.
- `incubateur-hemera` : aucun site actif.
- `incubateur-les-premieres-guadeloupe` : association active au registre, mais site mort.
- `incubateur-skema-ventures` : ventures.skema.edu ne répond plus et les pages de skema.edu s'affichent vides.
- `incubateur-hall-24` : site actif, mais le SIRET des mentions légales correspond à une société cessée en 2023. Exploitant inconnu.
- `incubateur-les-premieres-normandie` : site actif. L'association de l'adresse du siège (SIREN 928627157) est cessée le 2026-03-27. NORMANDIE PIONNIERES (SIREN 499453058) est active. SIREN laissé vide.
- `incubateur-inco`, `incubateur-nwx`, `incubateur-schoolab` : aucune entité identifiable avec certitude au registre.
- `incubateur-boost10x` : site sans adresse ni mentions légales.
- `incubateur-la-fabrique-rennes` : location de salles, pas d'incubateur.

Discordances d'adresse notées sans trancher (l'adresse du registre est retenue) :
- makesense : registre au 11 rue Biscornet, mentions légales au 36 rue Étienne Dolet.
- Ronalpia : registre à l'École 3A, mentions légales au Campus René-Cassin.

## 6. Questions ouvertes

1. **Type `autre`.** Huit fiches (lieux et tiers-lieux sans offre d'incubation) ne figurent plus sur aucune page de catégorie. Faut-il les garder hors catégorie, créer une rubrique « tiers-lieux », ou les supprimer ?
2. **Innovact et Rimbaud'Tech.** Ce sont des établissements de l'association Quest for Change, que le lot 3 classe parmi les incubateurs de la recherche publique (`incubateur-quest-for-change`, type `incubateur`). Ils sont rangés ici en `incubateur-autre` parce qu'ils sont généralistes. À arbitrer pour toute la famille Quest for Change.
3. **Grand Nancy Innovation et Vivalley.** Le premier se dit aussi technopole, le second cluster. Ils sont laissés en `incubateur-autre`, à arbitrer avec le lot 1.
4. **Le Catalyseur (Université de Toulouse).** Adossé à une université publique, mais destiné aux étudiants et aux personnels. Rangé en `incubateur-autre` selon la règle, à confirmer.
5. **Paris&Co.** Se présente comme « agence d'innovation territoriale ». Laissé en `incubateur-autre` (activité d'incubation sectorielle) plutôt que `agence-innovation`.
6. **Frui'T.** Incubateur d'innovation sociale créé en 2025 par Clus'Ter Jura, Coopilote et France Active Franche-Comté. Il n'a pas de fiche : à créer ?
7. **Incub'SPN** (Sorbonne Paris Nord), signalé par le lot 3 comme incubateur généraliste à proposer au lot 4. Non traité ici : nouvelle fiche à créer après vérification.
8. **Les Premières.** Le SIREN de la fédération (503866543) et celui de Les Premières Occitanie (828224121) sont rattachés sur la seule concordance du nom : à confirmer.

## 7. Logos

- 15 logos ajoutés, pris sur le site officiel et vérifiés à l'œil sur une planche. La provenance est dans `scripts/logos-provenance-lot4.json`.
- Écartés après contrôle :
  - Innovact et IoT Valley : versions blanches illisibles ;
  - Rimbaud'Tech : le fichier repéré était le logo d'une start-up hébergée ;
  - ESCP Blue Factory et Dauphine : rendu vide ;
  - Boost10x : icône de menu.
- Supprimés avec leur fiche : `incubateur-kedge-entrepreneurship-marseille.png`, `incubateur-neoma-business-school-startup-lab-reims.svg`, `incubateur-pulse-montreuil.svg`.
