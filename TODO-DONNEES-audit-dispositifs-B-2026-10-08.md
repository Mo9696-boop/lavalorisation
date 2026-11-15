# Audit des dispositifs — lot B (fiches 52 à 102) — 2026-10-08

Question du propriétaire : « Est-ce que toutes les données sont correctes ? »

Second passage indépendant sur les 51 dernières fiches de `src/data/dispositifs/` (ordre
alphabétique, de `etat-projet-initiative-jeune` à `reseau-entreprendre-pret-honneur`). Pour
chaque fiche, la page officielle et les sources ont été rouvertes le 2026-10-08 (curl avec un
navigateur déclaré, ou le panneau navigateur pour les sites qui bloquent les robots), et chaque
champ affiché a été comparé à la page.

Sur toutes les fiches : `derniere_verification` et `consulte_le` passent au 2026-10-08 (sauf une
source illisible ce jour, voir PIJ), et une ligne d'en-tête « Audit B » est ajoutée.
`npx astro check` : 0 erreur, 0 avertissement.

## Bilan

- Fiches vérifiées : 51
- Fiches corrigées : 16 (15 corrections de fond, 1 harmonisation de libellé)
- Fiches sans correction de fond : 35
- Statut (actif / suspendu / clos) modifié : aucun. Les 51 statuts concordent avec l'état des pages ce jour.

Corrections par type de champ (34 au total) :

| Champ | Nombre |
|---|---|
| eligibilite | 6 |
| calendrier (note ; type pour 1 fiche) | 6 (5 notes + 1 type) |
| operateur + operateur_nom | 6 (3 fiches × 2 champs) |
| financeurs_noms | 4 (2 ajouts FEDER, 2 harmonisations de libellé) |
| page_officielle | 2 |
| beneficiaires | 2 |
| site_web | 1 |
| taux_financement | 1 |
| stades | 1 |
| duree_mois | 1 |
| resume | 1 |
| sources (URL corrigée ou source ajoutée) | 6 (hors mise à jour des dates) |

## Fiches corrigées

### euipo-fonds-pme
- eligibilite : « …brevets, marques, dessins ou modèles. » → « …brevets, marques, dessins ou modèles et obtentions végétales. » (la page couvre aussi les obtentions végétales).
- calendrier.note : « …les chèques IP Scan et marques sont épuisés, le chèque brevets reste ouvert. » → « …les chèques IP Scan et marques-dessins sont épuisés, les chèques brevets et obtentions végétales restent ouverts. » La page indique que les chèques PI 3 (brevets) et PI 4 (obtentions végétales) restent ouverts.
- Source : https://www.euipo.europa.eu/fr/sme-corner/sme-fund/2026

### inria-startup-studio
- eligibilite : « Équipe incluant au moins un scientifique d'Inria ou d'un établissement partenaire… » → « Personnels d'Inria ou d'établissements partenaires, ou porteurs extérieurs avec une technologie ; l'équipe compte au moins un scientifique. Deux personnes financées un an, budget projet ≤ 10 000 €. » La page accepte aussi des porteurs extérieurs à Inria. L'ancienne formulation les excluait à tort.
- Source : page du PUI Grenoble Alpes. La page Inria (inria.fr/fr/inria-startup-studio) a une protection anti-robot (Anubis) et n'a pas été contournée.

### region-auvergne-rhone-alpes-preuves-de-concept
- calendrier.note : « Dépôt sur le Portail des aides jusqu'au 3 novembre 2026 à midi. » → « Dépôt sur le Portail des aides de la Région ; la date limite de la session en cours figure sur la page officielle. » La date était exacte (vue dans le navigateur ce jour), mais la règle interdit d'afficher une date limite comme un fait actuel.
- Autres champs : conformes (TRL 2 à 5, 125 000 € dans le cas général, 18 mois, 250 000 € en santé, entreprise de moins de 500 salariés).

### region-bourgogne-franche-comte-avance-remboursable-tpe-creation-reprise
- eligibilite : « …10 ETP au plus en création… » → « …10 ETP au plus (création) ou 20 ETP (reprise)… » (seuil de reprise absent avant).
- resume : « …d'une TPE qui démarre. » → « …d'une TPE créée ou reprise. »
- Source : https://www.bourgognefranchecomte.fr/node/337

### region-bretagne-bienvenue-plus
- calendrier.note : « Appels successifs ; le prochain appel est annoncé à l'ouverture le 1er décembre 2026. » → « Trois appels prévus (2025, 2026, 2027) ; dates d'ouverture et de clôture publiées sur la page officielle. » La date affichée a été retirée (règle des échéances). La page confirme 3 appels pour 75 projets.

### region-grand-est-france-2030-modernisation
- page_officielle : communiqué de presse (presse.economie.gouv.fr/?p=180907) → https://innovationavenir.grandest.fr/projets-de-modernisation/ (page officielle du dispositif, citée par le communiqué lui-même).
- site_web : null → https://innovationavenir.grandest.fr
- taux_financement : null → 30 (la page indique « jusqu'à 30 % de l'assiette éligible », versé en subvention).
- eligibilite : « …investissant dans des équipements, logiciels ou projets de modernisation. » → « TPE, PME et ETI industrielles (production manufacturière) du Grand Est ; dépenses d'au moins 100 000 € (PME) ou 300 000 € (ETI) en équipements et logiciels. »
- calendrier : type date-limite → vagues ; note « Plateforme ouverte du 1er octobre 2026 au 30 septembre 2027… » → « Dépôt au fil de l'eau sur la plateforme Bpifrance, avec des dates de relève périodiques… ». Les deux sources publient des clôtures différentes : 30/09/2027 pour la plateforme dans le communiqué, 31/12/2027 pour l'appel sur la page. Aucune date n'est donc gardée.
- Sources : URL du communiqué remplacée par son adresse définitive (la forme ?p= redirige), page du dispositif ajoutée.

### region-nouvelle-aquitaine-aap-recherche
- beneficiaires : [laboratoire, etablissement, doctorant] → [laboratoire, etablissement]. La fiche officielle réserve l'AAP aux organismes et établissements. Les allocations doctorales passent par eux, le doctorant ne dépose pas.
- Source : https://les-aides.nouvelle-aquitaine.fr/gda-fiche-pdf/4829

### region-nouvelle-aquitaine-projets-davenir-filieres
- operateur : financeur-region-nouvelle-aquitaine → organisme-bpifrance ; operateur_nom : « Région Nouvelle-Aquitaine » → « Bpifrance ». La page dit le dispositif « financé par l'État et la Nouvelle-Aquitaine et mis en œuvre par Bpifrance ».
- beneficiaires : laboratoire → etablissement. La page vise les « établissements ou organismes de recherche », pas les laboratoires.
- statut clos confirmé (appel ouvert du 19/06/2025 au 30/06/2026).

### region-occitanie-preuve-de-concept
- financeurs_noms : [Région Occitanie] → [Région Occitanie, Union européenne (FEDER)]. Selon la notice, les projets « pourront être financés soit sur fonds Région, soit sur fonds FEDER ».
- Source ajoutée : notice du dispositif (PDF, laregion.fr), qui prouve aussi `duree_mois: 18`, que la page web n'affiche pas.

### region-pays-de-la-loire-connect-talent
- page_officielle : newsletters.paysdelaloire.fr/… → https://www.paysdelaloire.fr/les-aides/appel-projets-connect-talent (même contenu sur le site principal de la Région).
- eligibilite : « Établissements d'enseignement supérieur et de recherche accueillant le chercheur… » → « Établissements ligériens d'enseignement supérieur et de recherche recrutant un chercheur d'au moins 8 ans d'expérience statutaire ; dépôt au moins six mois avant son arrivée. »
- Source ajoutée : page www.paysdelaloire.fr.

### region-pays-de-la-loire-infrastructures-de-recherche
- financeurs_noms : [Région Pays de la Loire] → [Région Pays de la Loire, Union européenne (FEDER)]. La page dit « le taux d'intervention de la Région et du FEDER pourra atteindre jusqu'à 60 % ».

### region-pays-de-la-loire-projets-innovation-france-2030
- stades : [detection-protection, maturation] → ajout de industrialisation. La page finance aussi la phase « développement et pré-industrialisation » (avances récupérables).
- duree_mois : null → 24 (« réalisés en 24 mois au plus, dans le cas général »).
- statut clos confirmé (appel ouvert jusqu'au 30/09/2026).

### region-reunion-france-2030-projets-innovation
- operateur : null → organisme-bpifrance ; operateur_nom : « État et Région Réunion (France 2030 régionalisé) » → « Bpifrance ». La page dit l'appel « mis en œuvre par Bpifrance, opérateur de ce volet ».
- calendrier.note : « …appel ouvert jusqu'au 30 septembre 2027 à 17 h. » → « Dépôt en ligne sur la plateforme Bpifrance ; la date de clôture de l'appel figure sur la page officielle. » (règle des échéances).
- financeurs_noms : libellé « État — France 2030 » → « État (France 2030) » (harmonisation).
- Page lue dans le navigateur (curl bloqué, 403).

### region-sud-france-2030-projets-innovation
- operateur : financeur-region-provence-alpes-cote-d-azur → organisme-bpifrance ; operateur_nom : « Région Sud » → « Bpifrance ». Les dossiers sont déposés et instruits sur la plateforme Bpifrance (page Région Sud et page innovationavenir-provencealpescotedazur.fr).

### region-provence-alpes-cote-d-azur-projets-innovation
- financeurs_noms : libellé « État — France 2030 » → « État (France 2030) » (harmonisation seulement).

### reseau-entreprendre-pret-honneur
- eligibilite : « Entrepreneurs lauréats d'une association Réseau Entreprendre ; montants et conditions fixés localement. » → « Personnes qui créent, reprennent ou développent une entreprise, devenues lauréates après le comité d'engagement d'une association Réseau Entreprendre. » Aucune page ouverte ce jour ne prouve « montants et conditions fixés localement ». Le reste vient de la page nationale.

## Doublon à arbitrer (non corrigé, hors de mon mandat)

`region-provence-alpes-cote-d-azur-projets-innovation` et `region-sud-france-2030-projets-innovation`
décrivent le même appel (France 2030 régionalisé, Projets d'innovation, Provence-Alpes-Côte d'Azur) :
mêmes montants, même taux, même date limite. Les deux pages officielles (innovationavenir et
maregionsud.fr) décrivent bien le même dispositif. Les deux fiches s'accordent désormais sur
l'opérateur (Bpifrance), mais leurs `stades` et `beneficiaires` diffèrent. Il faut décider laquelle
garder et rediriger l'autre. Je n'ai supprimé aucune fiche.

## Fiches vérifiées sans correction de fond (35)

Pour chacune, seules les dates (`consulte_le`, `derniere_verification`) et l'en-tête ont changé.

- etat-projet-initiative-jeune : OK. La page travail-emploi.gouv.fr bloque les robots (y compris le navigateur intégré), donc sa date de consultation reste au 2026-10-05. Les faits (18-30 ans, DOM + Saint-Barthélemy, Saint-Martin, Saint-Pierre-et-Miquelon, 9 378 € max, demande préalable) sont confirmés sur la fiche ministérielle reprise par code.travail.gouv.fr, ajoutée en source.
- france-2030-maturation-prematuration : OK (275 M€, 17 consortia ; CNRS Innovation et PULSALYS).
- frm-maturation-de-projets : OK (édition 2026 close le 30/04/2026 ; TRL 4 à 6 ; réservé aux projets déjà soutenus par la FRM).
- initiative-auvergne-rhone-alpes-start-up-go-creation : OK (52 000 €, 5 ans, cofinancement bancaire).
- initiative-auvergne-rhone-alpes-start-up-go-emergence : OK (80 %, 11 000 € TTC).
- initiative-france-pret-honneur : OK (3 000 à 50 000 €, comité d'agrément, taux zéro sans garantie).
- inpi-alliance-pi, inpi-pass-pi (50 %, 3 000 € par prestation, 5 000 € cumulés), inpi-prediagnostic-pi, inpi-programme-start-up : OK.
- mesr-incubateurs-recherche-publique : OK (accompagnement moyen de 24 mois, avance remboursable, comité de sélection). Page lue dans le navigateur.
- mesr-statut-national-etudiant-entrepreneur : OK (baccalauréat ; D2E obligatoire pour les diplômés). Page lue dans le navigateur.
- region-bourgogne-franche-comte-fri : OK.
- region-bourgogne-franche-comte-itineraire-chercheurs-entrepreneurs : OK (thèse 36 mois / 117 000 €, post-doc 12 mois ; campagne annuelle). Source ajoutée : page du Collège doctoral UBFC.
- region-bourgogne-franche-comte-transfert-technologie-incubation : OK.
- region-bretagne-phar : OK.
- region-centre-val-de-loire-apr-recherche-innovation : OK. Statut clos maintenu : la campagne 2026 est en sélection (liste des présélectionnés publiée) et aucune campagne 2027 n'apparaît dans la liste des appels de la Région.
- region-grand-est-projets-davenir-innovation : OK. Statut clos confirmé (clôture au 30/09/2026).
- region-grand-est-start-up-bourse : OK.
- region-grand-est-start-up-premiers-developpements : OK. Toujours suspendu depuis le 22/05/2026.
- region-hauts-de-france-start-airr, region-hauts-de-france-start-up : OK.
- region-ile-de-france-innovup, region-ile-de-france-pret-amorcage, region-ile-de-france-sesame : OK (SESAME : dépôt fermé depuis le 03/06/2026, prochaine session annoncée à partir de mars 2027).
- region-normandie-impulsion-innovation, region-normandie-maturation : OK (pages lues dans le navigateur ; maturation : 80 000 à 150 000 €, 18-24 mois, TRL 4 à 6, cofinancement FEDER).
- region-nouvelle-aquitaine-pass-start-up : OK.
- region-occitanie-france-2030-projets-innovation : OK.
- region-occitanie-startup-industrie-de-demain : OK. Bpifrance Création (source déjà citée) mentionne 50 % et 200 000 € au maximum, mais la page de la Région ne publie aucun montant et la fiche HubEntreprendre ne s'affiche pas. Ces champs restent à null.
- region-pays-de-la-loire-acces-recherche, region-pays-de-la-loire-i-demo-regionalise, region-pays-de-la-loire-theses-tandem : OK.
- region-reunion-aide-fonds-propres-jeunes-entreprises-innovantes, region-reunion-pre-poc : OK (AMI 2026 lu dans le navigateur ; dernière relève le 9 juillet 2026, d'où le statut clos ; cadres d'intervention : 30 000 € forfaitaires / 35 000 € à 70 % pour une TPE).

## Ce qui reste invérifiable ce jour

- travail-emploi.gouv.fr (PIJ) et inria.fr (Inria Startup Studio) bloquent tout accès automatisé. Les faits sont prouvés par d'autres pages officielles.
- hubentreprendre.laregion.fr (fiches détaillées Occitanie) ne s'affiche pas. Aucun champ n'en dépend.
