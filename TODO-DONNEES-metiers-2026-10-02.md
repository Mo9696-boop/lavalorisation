# Données : métiers de la valorisation (lot 3), vérification du 2 octobre 2026

Ce lot couvre les quinze métiers de la rubrique Carrière (`src/lib/metiers.ts`). Le résultat est dans `src/data/metiers-recherche-2026-10-02.yaml`, au format B du prompt, avec un bloc par métier, les titres exacts du site et une source pour chaque valeur. Ce fichier n'est lu par aucune page : aucune collection Astro ne pointe sur la racine de `src/data`.

Toutes les sources ont été ouvertes le 2026-10-02.

## 1. Ce qu'il faut savoir d'abord

**Les quinze métiers du site sont ceux du référentiel du Réseau C.U.R.I.E.** Ce « Référentiel des métiers de la valorisation de la recherche publique » compte six familles et quinze fiches ([PDF](https://www.curie.asso.fr/sites/default/files/2025-10/Re%CC%81fe%CC%81rentiel%20me%CC%81tier%20Re%CC%81seau%20C.U.R.I.E..pdf), [page de présentation](https://www.curie.asso.fr/reseau-curie/valorisation/les-metiers-de-la-valorisation)). On y retrouve la même liste, dans le même ordre. C'est donc la fiche de référence de chaque métier. Les missions, compétences et appellations du YAML en viennent. Le PDF n'est pas daté ; son chemin contient « 2025-10 ». Il ne donne ni niveau de diplôme ni salaire.

**Les référentiels publics ne connaissent presque aucun de ces intitulés.**
- **REFERENS III (MESR, BAP J)** : un seul emploi-type générique de catégorie A, J2B43 « Chargé-e du partenariat et de la valorisation de la recherche » (IE, ancien intitulé « Chargé de la valorisation de la recherche »). Ses activités couvrent la détection, la sensibilisation, les contrats, la PI et la veille. À côté : J1B43 (le responsable, IR), J2B44 (« Chargé-e d'appui au projet de recherche », suivi des contrats ANR et européens), J3B43 (l'assistant, AI) et J2F53 (« Chargé-e des affaires juridiques »).
- **ROME 4.0 (v61, juin 2026)** : aucune fiche « valorisation de la recherche ». Seuls quelques métiers ont une fiche proche : ingénieur brevet (H1212), juriste (K1903), chargé de partenariat (M1431), conseiller en création d'entreprise (K1804), études et veille (M1430, M1420, M1403). Toutes visent l'entreprise.
- **APEC** : l'ancienne fiche « Chargé de valorisation de la recherche » (cadres.apec.fr) n'existe plus. Le domaine ne répond plus et la fiche n'est pas dans la liste actuelle des 446 fiches. Les fiches restantes utiles sont Ingénieur brevets, Juriste, Chargé d'intelligence économique, Chargé d'études marketing, Business developer, Consultant en management de l'innovation et Conseiller développement économique.
- **ONISEP** : « Chargé/e de valorisation de la recherche », « Ingénieur/e brevets », « Juriste en propriété intellectuelle », « Veilleur/euse stratégique » et « Chargé/e d'études en marketing ».

## 2. Métier par métier

| Métier (titre du site) | Fiche principale | Autres fiches | Formations ouvertes retenues | Salaire | Restés vides |
|---|---|---|---|---|---|
| Chargé·e de détection de l'innovation | C.U.R.I.E. | REFERENS J2B43 | M2 IVR (Paris-Saclay) | null | rémunération |
| Chargé·e de sensibilisation à la valorisation | C.U.R.I.E. | REFERENS J2B43, J3B43 | aucune | null | formations, rémunération |
| Juriste contrat – PI | C.U.R.I.E. | REFERENS J2F53, ROME K1903, APEC Juriste, ONISEP Juriste PI | Master IDAI (Montpellier) ; Master Droit de la PI parcours Propriété industrielle (Strasbourg) | null | rémunération ; RNCP du master IDAI |
| Ingénieur·e brevet / PI | C.U.R.I.E. | ROME H1212, APEC, ONISEP | DU brevets du CEIPI ; Master Droit de la PI parcours Propriété industrielle ; Master Management de l'innovation parcours SP2I (Strasbourg) | **médiane 52 k€** (APEC 2025, famille de métiers) | RNCP du DU (un DU n'en a pas) |
| Gestionnaire PI | C.U.R.I.E. | REFERENS J3B43 | M2 IVR | null | rémunération |
| Chargé·e de contrats partenariaux industriels | C.U.R.I.E. | REFERENS J2B43 | M2 IVR | null | rémunération |
| Chargé·e de montage de projets collaboratifs ANR | C.U.R.I.E. | REFERENS J2B44 ; APEC Consultant en management de l'innovation (pour l'appellation) | aucune | null | formations, rémunération |
| Chargé·e de montage de projets européens | C.U.R.I.E. | REFERENS J2B44 ; ROME K1404 (appellation) | Master EEI parcours IPE (Nantes) ; DESU Paris 8 | null | rémunération ; RNCP du DESU |
| Chargé·e de maturation | C.U.R.I.E. | aucune | M2 IVR | null | niveaux d'accès, employeurs, rémunération |
| Chargé·e de transfert technologique | C.U.R.I.E. | REFERENS J2B43 ; ONISEP Chargé de valorisation de la recherche | M2 IVR | null | rémunération |
| Chargé·e d'exploitation (licensing) | C.U.R.I.E. | aucune | M2 IVR | null | niveaux d'accès, employeurs, rémunération |
| Chargé·e de développement des partenariats | C.U.R.I.E. | REFERENS J2B43 ; ROME M1431 ; APEC Business developer | M2 IVR | null | rémunération |
| Chargé·e d'études marketing / veille stratégique | C.U.R.I.E. | ROME M1430, M1420 ; APEC ×2 ; ONISEP ×2 | M2 IVR | null | employeurs, rémunération |
| Chargé·e d'accompagnement à l'entrepreneuriat | C.U.R.I.E. | ROME K1804 ; APEC Conseiller développement économique | M2 IVR | null | employeurs, rémunération |
| Chargé·e de gestion des participations | C.U.R.I.E. | aucune | aucune | null | niveaux d'accès, formations, rémunération |

### Pourquoi la rémunération est presque partout vide

Aucune enquête de rémunération propre aux métiers de la valorisation n'a été trouvée : rien au Réseau C.U.R.I.E., ni sur sa page Métiers ni dans le référentiel.

Le seul chiffre retenu concerne **Ingénieur·e brevet**. Il vient de l'APEC, *Les rémunérations des cadres dans 111 familles de métiers, édition 2025* (décembre 2025, p. 94), pour la famille « Les métiers des brevets et affaires réglementaires ». La médiane est de 52 k€ brut annuel (fixe + variable) et 80 % des cadres gagnent entre 38 et 75 k€. Les données viennent des enquêtes APEC 2021 à 2025, avec 26 000 cadres du privé interrogés en 2025. Deux limites : le chiffre porte sur une famille de métiers, et sur le secteur privé.

Chiffres vus et **non retenus**, parce qu'ils ne viennent pas d'une enquête ou visent un autre métier (le détail est dans les `notes` du YAML) :
- les fourchettes des fiches APEC, qui sont les rémunérations « proposées dans les offres d'emploi », sans année ;
- les salaires débutants de l'ONISEP, donnés sans source ni population. La fiche « chargé de valorisation de la recherche » donne même un chiffre « pour un chargé de recherche … CNRS », c'est-à-dire pour un autre métier.

Piste : la même étude APEC donne des chiffres pour les familles « métiers juridiques » et « développement commercial ». Ils ne sont pas repris ici, parce que les appliquer à la recherche publique serait une analogie.

### Formations écartées

| Formation | Raison |
|---|---|
| Université de Poitiers, Master Droit de la PI, parcours « Droit de la recherche et valorisation de l'innovation » | Ce serait la formation la plus ciblée pour le juriste contrat-PI, mais sa page n'affiche aucune année universitaire (seulement des statistiques 2024-25). À revoir quand la page sera mise à jour. |
| Université de Caen, Master Innovation, entreprise et société, parcours « Valorisation des innovations biotechnologiques » | Aucune année visible sur la page. |
| IEEPI / Université de Strasbourg, M2 « Knowledge and Technology Transfer (KTT) » | Annoncé pour la rentrée 2026 par l'IEEPI, mais absent du catalogue officiel de l'université : sa page ne liste que IPI, MIC, le double diplôme franco-allemand et SP2I. À confirmer. |
| Université Paris-Saclay, M2 IVR à distance (EAD) | Même parcours que le M2 IVR retenu (candidatures jusqu'au 03/05/2026). Il peut s'ajouter si l'on veut signaler l'option à distance. |

Le **M2 IVR** de Paris-Saclay revient dans dix fiches. C'est un master généraliste « aux métiers de la valorisation de la recherche et du transfert de technologies ». Sa page énumère la PI et les licences, le portefeuille d'actifs, la maturation, les partenariats et l'accompagnement de start-up. Il n'existe pas de formation diplômante propre à chacun de ces métiers.

Codes RNCP vérifiés sur francecompetences.fr (fiches actives, établissement présent parmi les certificateurs) :
- RNCP41077, Master Innovation, entreprise et société ;
- RNCP38193, Master Droit de la propriété intellectuelle ;
- RNCP42365, Master Management de l'innovation, actif depuis le 03/04/2026 ;
- RNCP39403, Master Études européennes et internationales.

## 3. Phrases de mission modifiées dans `src/lib/metiers.ts`

Deux phrases seulement, parce que la fiche C.U.R.I.E. les contredit. Les treize autres sont cohérentes avec leur fiche et restent inchangées.

| Métier | Avant | Après | Raison |
|---|---|---|---|
| Chargé·e de maturation | « Pilote les travaux qui mènent une technologie jusqu'à la preuve de concept. » | « Fait mûrir une innovation issue de la recherche jusqu'à son transfert ou à la création d'entreprise. » | La fiche fixe l'aboutissement au « transfert vers le monde socio-économique ou la création d'entreprise », pas à la preuve de concept. |
| Chargé·e d'exploitation (licensing) | « Négocie et suit les licences d'exploitation des technologies. » | « Suit l'exécution des licences signées et l'encaissement des redevances. » | Dans le référentiel, ce métier assure « le suivi administratif, juridique et financier des contrats de licence conclus ». La négociation des licences revient au chargé de transfert de technologie. |

## 4. Métiers manquants et intitulés à revoir

### Intitulés absents de tous les référentiels publics (REFERENS, ROME, APEC, ONISEP)

Ces neuf intitulés n'existent que dans le référentiel C.U.R.I.E. :
- Chargé·e de détection de l'innovation
- Chargé·e de sensibilisation à la valorisation
- Gestionnaire PI
- Chargé·e de contrats partenariaux industriels
- Chargé·e de montage de projets collaboratifs ANR
- Chargé·e de maturation
- Chargé·e d'exploitation (licensing)
- Chargé·e de gestion des participations
- Chargé·e de transfert technologique (sous cette forme)

Ce n'est pas un problème, puisque C.U.R.I.E. est la tête de réseau du métier. Mais le site devrait dire d'où vient la liste.

### Écarts de libellé avec le référentiel C.U.R.I.E.

Propositions, rien n'a été changé :
- « Chargé·e de transfert technologique » : la fiche C.U.R.I.E. s'intitule « Chargé·e de transfert de technologie ». **Proposition : aligner le titre.**
- « Juriste contrat – PI » : la fiche s'intitule « Juriste (contrat - propriété intellectuelle) ». « Ingénieur·e brevet / PI » s'intitule « Ingénieur·e brevet / propriété intellectuelle ». « Gestionnaire PI » s'intitule « Gestionnaire propriété intellectuelle (PI) ». Les titres courts du site sont acceptables, mais à signaler.
- Familles : le site dit « Sensibilisation et détection », C.U.R.I.E. « détection et sensibilisation ». Le site dit « Juridique et propriété intellectuelle », C.U.R.I.E. « protection et contractualisation ». Le site dit « Ingénierie de projets », C.U.R.I.E. « ingénierie de projet ». **Proposition : reprendre les libellés C.U.R.I.E.** si le site veut s'y référer explicitement.

### Métiers présents dans les référentiels officiels mais absents de la liste

- **Chargé·e du partenariat et de la valorisation de la recherche** (REFERENS J2B43) : c'est l'intitulé officiel de la recherche publique et l'intitulé le plus courant des offres (« chargé de valorisation »). La fiche ONISEP porte ce titre. **Proposition : l'ajouter comme métier « chapeau »**, ou le citer comme appellation officielle sur les fiches détection, contrats et transfert.
- **Responsable du partenariat et de la valorisation de la recherche** (REFERENS J1B43, IR) : direction de service ou de cellule de valorisation. C'est le débouché naturel des quinze métiers. **Proposition : l'ajouter en « évolution de carrière ».**
- **Chargé·e d'appui au projet de recherche** (REFERENS J2B44) : suivi, justification financière et reporting des contrats ANR et européens après sélection. La liste ne couvre que le montage avant dépôt. **Proposition : l'ajouter à la famille « Ingénierie de projets ».**
- **Assistant·e en partenariat, valorisation et coopération internationale** (REFERENS J3B43, AI) : fonction support (contrats, déclarations d'invention). C'est un métier accessible à bac+2. **Proposition : à étudier.**
- **Conseil en propriété industrielle (CPI)** : profession réglementée, avec l'examen de l'INPI (fiche APEC Ingénieur brevets). Elle est en partie couverte par l'ingénieur brevet. **Proposition : la mentionner comme évolution sur la fiche Ingénieur·e brevet.**

## 5. Proposition d'affichage sur le site

1. **Une page par métier** (`/carriere/metiers/<slug>`), générée à partir du YAML une fois relu. Il suffirait alors de remplir le champ `url` de chaque métier dans `metiers.ts`, et le lien « Lire la fiche » apparaîtrait tout seul dans l'accordéon (voir le commentaire du type `Metier`). Contenu de chaque page :
   - la phrase de mission ;
   - quatre à six missions et cinq compétences ;
   - un encart « Fiches officielles » (C.U.R.I.E., REFERENS avec code, ROME avec code, APEC, ONISEP), avec liens ;
   - « Autres intitulés » ;
   - « Pour y accéder » (niveaux, puis formations avec établissement et RNCP) ;
   - « Où l'exercer » ;
   - « Salaire », qui affiche « Aucune enquête publiée à ce jour » quand la valeur est `null`, plutôt que de masquer le bloc ;
   - « Sources consultées le … ».
2. **Une collection Astro `metiers`** : déplacer le YAML relu dans `src/data/metiers/<slug>.yaml` avec un schéma Zod. `metiers.ts` pourrait alors lire la collection au lieu de porter le texte en dur, et le compte « métiers » de l'accueil resterait automatique.
3. **Afficher la provenance** : une ligne sous l'accordéon, du type « Liste et descriptions d'après le référentiel des métiers du Réseau C.U.R.I.E. ; équivalences officielles REFERENS III et ROME ».
4. **Renvois croisés** : la fiche C.U.R.I.E. donne pour chaque métier des « passerelles professionnelles » vers d'autres métiers de la liste. Ces passerelles peuvent devenir des liens entre pages de métiers (« Évolutions possibles »). Elles ne sont pas encore extraites dans le YAML.

## 6. Non confirmé

- La date de publication du référentiel C.U.R.I.E. Seul le chemin du fichier (« 2025-10 ») l'indique, ce qui ne suffit pas comme preuve.
- Les pages France Travail (candidat.francetravail.fr/metierscope/…) répondent (HTTP 200) mais se chargent en JavaScript. Leur contenu a été lu dans l'export open data officiel du ROME 4.0 v61 (data.gouv.fr), cité dans les sources.
- Les pages REFERENS de l'ancien domaine `referens.enseignementsup-recherche.gouv.fr` ne répondent plus. Les liens utilisent `data.enseignementsup-recherche.gouv.fr/pages/fiche_emploi_type_referens_iii_itrf/`, qui répond. Le contenu a été lu dans le jeu de données officiel `fr-esr_referentiel_metier_referens_3`.
- Le code RNCP du master IDAI de Montpellier n'est pas confirmé, parce que sa page ne précise pas la mention nationale.

## 7. URL consultées

- https://www.curie.asso.fr/sites/default/files/2025-10/Re%CC%81fe%CC%81rentiel%20me%CC%81tier%20Re%CC%81seau%20C.U.R.I.E..pdf
- https://www.curie.asso.fr/reseau-curie/valorisation/les-metiers-de-la-valorisation
- https://data.enseignementsup-recherche.gouv.fr/api/explore/v2.1/catalog/datasets/fr-esr_referentiel_metier_referens_3/exports/json
- https://data.enseignementsup-recherche.gouv.fr/pages/fiche_emploi_type_referens_iii_itrf/?refine.referens_id=J2B43 (et J1B43, J2B44, J3B43, J2F53)
- https://www.data.gouv.fr/datasets/repertoire-operationnel-des-metiers-et-des-emplois-rome (export JSON ROME 4.0 v61)
- https://candidat.francetravail.fr/metierscope/fiche-metier/H1212 (et K1903, K1804, M1431, M1430, M1420, M1403, K1404, M1226, H1221, K2402)
- https://www.apec.fr/tous-nos-metiers.html?t=all
- https://www.apec.fr/tous-nos-metiers/services-techniques/ingenieur-brevets.html
- https://www.apec.fr/tous-nos-metiers/gestion-finance-et-administration/juriste.html
- https://www.apec.fr/tous-nos-metiers/etudes-recherche-et-developpement/charge-dintelligence-economique.html
- https://www.apec.fr/tous-nos-metiers/etudes-recherche-et-developpement/charge-detudes-marketing.html
- https://www.apec.fr/tous-nos-metiers/commercial-marketing/business-developer.html
- https://www.apec.fr/tous-nos-metiers/gestion-finance-et-administration/consultant-en-management-de-linnovation.html
- https://www.apec.fr/tous-nos-metiers/gestion-finance-et-administration/contract-manager.html
- https://www.apec.fr/tous-nos-metiers/gestion-finance-et-administration/conseiller-developpement-economique.html
- https://corporate.apec.fr/files/live/sites/corporate/files/Nos%20etudes/PDF/Les%20remunerations%20des%20cadres%20dans%20111%20familles%20de%20metiers%202025.pdf
- https://www.onisep.fr/ressources/univers-metier/metiers/charge-chargee-de-valorisation-de-la-recherche
- https://www.onisep.fr/ressources/univers-metier/metiers/ingenieur-ingenieure-brevets
- https://www.onisep.fr/ressources/univers-metier/metiers/juriste-en-propriete-intellectuelle
- https://www.onisep.fr/ressources/univers-metier/metiers/veilleur-veilleuse-strategique
- https://www.onisep.fr/ressources/univers-metier/metiers/charge-chargee-d-etudes-en-marketing
- https://www.universite-paris-saclay.fr/en/education/masters-degree/innovation-enterprise-and-society/m2-innovation-et-valorisation-de-la-recherche-ivr
- https://www.universite-paris-saclay.fr/en/education/masters-degree/innovation-enterprise-and-society/m2-innovation-et-valorisation-de-la-recherche-ivr-ead
- https://formations.unistra.fr/fr/formations/master-MAS/master-management-de-l-innovation-ME172.html
- https://formations.unistra.fr/fr/formations/master-MAS/master-management-de-l-innovation-ME172/strategie-de-la-propriete-intellectuelle-et-innovation-sp2i-sfc-PR860.html
- https://formations.unistra.fr/fr/formations/master-MAS/master-droit-de-la-propriete-intellectuelle-ME97/propriete-industrielle-m2-uniquement-formation-continue-PR597.html
- https://formations.unistra.fr/fr/formations/diplome-d-universite-du-diu-DU/du-ceipi-FH181/diplome-d-etudes-internationales-de-la-propriete-industrielle-option-brevets-d-invention-cycle-accelere-PR1151.html
- https://www.ieepi.org/actualites/master-propriete-intellectuelle-innovation/
- https://cde-montpellier.com/formations-master-droit/master-innovation-droits-et-accords-industriels/
- https://formations.univ-poitiers.fr/fr/index/master-XB/master-XB/master-droit-de-la-propriete-intellectuelle-KTYAWUG9/parcours-droit-de-la-recherche-et-valorisation-de-l-innovation-JRJ24X3H.html
- https://uniform.unicaen.fr/catalogue/formation/master/7124-master-innovation--entreprise-et-societe-p.-valorisation-des-innovations-biotechnologiques
- https://histoire.univ-nantes.fr/offre-de-formation/parcours-ingenierie-en-projets-europeens
- https://fc.univ-paris8.fr/-ingenierie-de-projets-et-financements-europeens-desu-
- https://www.francecompetences.fr/recherche/rncp/41077
- https://www.francecompetences.fr/recherche/rncp/38193/
- https://www.francecompetences.fr/recherche/rncp/42365/
- https://www.francecompetences.fr/recherche/rncp/39403/

## 8. Suite donnée le 2 octobre 2026 (pages métiers en ligne)

- **Le YAML est devenu une collection.** `src/data/metiers-recherche-2026-10-02.yaml` a été découpé en une fiche par métier dans `src/data/metiers/<slug>.yaml` (collection `metiers`, schéma Zod dans `src/content.config.ts`). Les commentaires de source sont conservés mot pour mot. Chaque métier a sa page `/carriere/metiers/<slug>`, et `/carriere/metiers-et-parcours` liste les familles. Le build échoue si la liste de `src/lib/metiers.ts` et les fiches ne concordent pas.
- **Passerelles extraites.** Chaque fiche porte `passerelles`, recopiées de la fiche C.U.R.I.E. (libellé exact et page). Une passerelle devient un lien quand le site a le métier, sinon elle reste en texte. Rapprochements faits : « Chargé·e de projets partenariaux industriels » vers Contrats partenariaux industriels ; « Chargé d'exploitation / Suivi des prises de parts au capital » vers Gestion des participations (appellation de cette fiche, p. 22) ; « Juriste PI » et « Juriste contrat-PI » vers Juriste contrat – PI ; « Conseil en PI » vers la nouvelle page CPI.
- **Libellés alignés sur C.U.R.I.E.** Titre « Chargé·e de transfert de technologie » (p. 15). Familles : « Détection et sensibilisation » (p. 2), « Protection et contractualisation » (p. 5), « Ingénierie de projet » (p. 9). Les trois autres étaient déjà identiques.
- **Ajout : Chargé·e de partenariat et de valorisation** (REFERENS J2B43), famille « Ingénierie de projet ». Mission : celle de l'emploi-type (« Proposer et réaliser des opérations de partenariat et de valorisation »). Activités, connaissances et prérequis lus le 2026-10-02 dans le jeu de données REFERENS (enregistrement J2B43). Rémunération : null.
- **Ajout : Conseil en propriété industrielle**, évolution de carrière de « Protection et contractualisation ». Sources : INPI (page profession, mise à jour le 28/04/2020 ; page qualification, mise à jour le 22/01/2025), CNCPI (présentation des CPI), Légifrance (CPI, art. R422-1 à R422-66), DU CEIPI de l'Université de Strasbourg. Pas de fiche ONISEP (404), ni ROME, ni REFERENS. Compétences : aucune liste publiée, donc laissées vides. Rémunération : aucune enquête propre aux CPI, null.
- Le compte des métiers de l'accueil (`NOMBRE_METIERS`) passe de 15 à 17. Le tiroir « Carrière » du menu affiche ce même compte.
