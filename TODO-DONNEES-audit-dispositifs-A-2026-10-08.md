# Audit des dispositifs — lot A (2026-10-08)

Deuxième passage indépendant sur les 51 premières fiches de `src/data/dispositifs/` (ordre alphabétique,
de `ademe-decarb-ind` à `erc-synergy-grant`). Question du propriétaire : « Est-ce que toutes les données sont
correctes ? »

Méthode : chaque `page_officielle` et chaque source a été rouverte le 2026-10-08 (curl avec un user-agent de
navigateur ; pages ADEME bloquées en curl, lues dans le navigateur). L'état des appels européens a été recoupé
avec la recherche du portail Funding & Tenders. Chaque champ affiché a été comparé à la page. Toutes les fiches
portent désormais `derniere_verification: 2026-10-08`, chaque source `consulte_le: 2026-10-08`, et une ligne
d'en-tête « Audit A du 2026-10-08 ».

Règle appliquée pour `statut` : `actif` = on peut déposer aujourd'hui (offre permanente ou appel ouvert) ;
`clos` = aucun appel ouvert à la date de vérification (la prochaine ouverture, si elle est annoncée, est
décrite dans `calendrier.note`).

## Bilan

- Fiches vérifiées : 51
- Fiches corrigées (au moins un champ affiché modifié) : 30
- Fiches OK (champs affichés inchangés ; dates de vérification et de consultation mises à jour, source
  remplacée pour `anr-aapg`) : 21
- Corrections par champ : statut 8 · eligibilite 9 · calendrier.note 9 · stades 4 · financeurs_noms 5 ·
  financeurs 1 · beneficiaires 3 · page_officielle 4 · sources (URL remplacée ou ajoutée) 5 · montant_max 2 ·
  montant_min 1 · resume 2 — 53 corrections au total
- Statut modifié (actif → clos) : 8 — `anrt-cifre-defense`, `bpifrance-french-tech-tremplin`,
  `bpifrance-i-phd`, `commission-europeenne-fonds-innovation`, `eic-transition`, `erc-advanced-grant`,
  `erc-proof-of-concept`, `erc-synergy-grant`

## Par fiche

### ademe-decarb-ind — corrigée
- page_officielle : communiqué presse.economie.gouv.fr → page ADEME de l'appel
  (agirpourlatransition.ademe.fr/…/decarbonation-de-lindustrie-decarb-ind-25-2-releve), source ajoutée.
- calendrier.note : « La relève annoncée en juin 2026 s'est close le 7 septembre 2026. » → « La 2e relève de
  2026 s'est close le 7 septembre 2026 ; l'ADEME annonce une 3e relève pour le 20 mai 2027. » (la page ADEME
  annonce une 3e relève).
- Statut `clos` confirmé (« Appel à projet clos »). Montant (30 M€), seuils (3 M€, 1 000 tCO2) confirmés.

### ademe-grands-projets-industriels-decarbonation — corrigée
- page_officielle : communiqué → page ADEME « Appel d'offres GPID 2026 », source ajoutée.
- eligibilite : « … ayant participé à l'AMI de 2025 ou au premier appel d'offres » → « Réservé aux entreprises
  ayant répondu à la consultation publique de 2025 ou candidates non retenues du premier appel d'offres. »
  (texte de l'ADEME, plus précis que le communiqué).
- beneficiaires : [eti, grande-entreprise] → [pme, eti, grande-entreprise] — aucune page ne limite la taille des
  entreprises ; la restriction aux ETI/GE n'était pas sourcée.
- Statut `clos` confirmé.

### anr-aapg — OK
- Source AAPG 2026 remplacée par la page AAPG 2027 (ouvert du 16 juillet au 13 octobre 2026, étape 1).
  Statut `actif` confirmé. Instruments JCJC, PRME, PRC, PRCE, PRCI confirmés.

### anr-pepr — OK
- TRL 1 à 4, pilotes désignés par l'État, appels PEPR ouverts sur la frise ANR : confirmés.

### anrt-cifre-defense — corrigée
- statut : actif → clos. La page AID « Thèses AID Cifre-Défense 2026 » publie les résultats (mise à jour du
  7 juillet 2026) ; aucun appel 2027 en ligne (URL 2027 en 404).
- calendrier.note complétée : « … ; l'édition 2026 est close (résultats publiés en juillet 2026). »
- Éligibilité (UE, Royaume-Uni, Suisse) conforme à la page AID 2026 et au PDF ANRT de mars 2026. La page ANRT
  « node/7952 » cite encore « UE ou Suisse » (modalités de 2009) : la page de l'appel en cours fait foi.

### anrt-cifre — corrigée
- eligibilite : « Structure établie en France recrutant un titulaire du grade de master ; thèse encadrée par un
  laboratoire académique. » → « Employeur de droit français recrutant un diplômé de niveau master ; thèse encadrée
  par un laboratoire rattaché à une école doctorale. » (ANRT : « L'entreprise doit être de droit français »,
  « Le laboratoire … doit être rattaché à une école doctorale »).
- 14 000 €/an, 36 mois, comité mensuel, instruction toute l'année : confirmés.

### bei-venture-debt — corrigée
- montant_max : 50 000 000 → null. La BEI écrit « typically between €10 million and €50 million » et ajoute
  que des montants supérieurs sont possibles pour les scale-ups valorisées plus de 500 M€ : 50 M€ n'est pas un
  plafond.
- resume : « Dette à risque de 10 à 50 M€ … » → « Dette à risque, généralement de 10 à 50 M€, pour les
  entreprises innovantes déjà financées en capital-risque. »

### bpifrance-aide-developpement-deeptech — corrigée
- stades : [creation-amorcage, industrialisation] → [creation-amorcage]. La page finance la R&D « avant leur
  lancement industriel ou commercial » : le stade industrialisation n'est pas soutenu.
- Montant 2 M€, 36 mois, PME/ETI < 2 000 ETP : confirmés.

### bpifrance-assurance-prospection — corrigée
- beneficiaires : grande-entreprise retiré (la page limite aux entreprises de moins de 500 M€ de CA).
- financeurs / financeurs_noms : Bpifrance → État. La page précise « Bpifrance Assurance Export agissant au nom,
  pour le compte et sous le contrôle de l'État ».
- Couverture 50/65 %, durée 7 ou 9 ans (108 mois), avance remboursable : confirmés.

### bpifrance-bourse-french-tech-emergence — corrigée
- financeurs_noms : doublon supprimé (deux formulations du même financeur) → « État (PIA4 ou Fonds pour
  l'innovation et l'industrie) ».
- 90 000 €, 70 %, 12 à 18 mois, moins d'un an : confirmés.

### bpifrance-bourse-french-tech-lab — OK
- 20 à 60 k€ (40 k€ chercheur seul), 100 %, 12 mois, ORDC membres d'un comité PUI : confirmés.

### bpifrance-bourse-french-tech — OK
- 30 000 €, 70 %, 24 mois, PME : confirmés (page Bpifrance et Bpifrance Création).

### bpifrance-definvest — corrigée
- beneficiaires : [pme] → [startup, pme, eti] ; eligibilite : « PME stratégiques de la BITD … » → « Start-up,
  PME et ETI françaises du secteur de la défense, en co-investissement en fonds propres et quasi-fonds
  propres. » ; resume : « … PME stratégiques de la défense … » → « Co-investit de 500 000 € à 10 M€ au capital
  d'entreprises françaises de la défense. »
  Source : Caisse des Dépôts (« soutenir le développement des start-up, PME et ETI françaises du secteur de la
  défense … entre 500 000 € et 10 M€ »). La page AID, plus ancienne, parle de « PME stratégiques de la BITD ».
- Financeur (ministère des Armées, dotation de 100 M€) confirmé.

### bpifrance-diag-strategie-pi — corrigée
- montant_min / montant_max : null → 1 500 / 5 000. La page indique une prestation de 3 000 à 10 000 € HT
  subventionnée à 50 % par Bpifrance (reste à charge 1 500 à 5 000 €) : l'aide va donc de 1 500 à 5 000 €.
- Date de consultation au format horodaté corrigée.

### bpifrance-fonds-innovation-defense — corrigée
- eligibilite : mention « fonds créé en 2020 par le ministère des Armées » retirée → « Entreprises innovantes
  dont les technologies duales intéressent la défense ; investissements en fonds propres et quasi-fonds
  propres. » Conflit : l'AID écrit « Créé en 2020 », la Caisse des Dépôts « Lancé en 2021 ».

### bpifrance-fonds-spi — OK
- Investissement minoritaire, ticket minimum 10 M€, souscripteurs PIA et BEI : confirmés. (Ticket maximum :
  140 M€ sur la page française, 160 M€ sur la page anglaise ; `montant_max` reste null.)

### bpifrance-french-tech-tremplin — corrigée
- statut : actif → clos. La 5e promotion a été annoncée le 19 juin 2026 et la page n'affiche aucun appel ouvert.
- calendrier.note complétée en ce sens.
- Montant 15 000 € confirmé sur la page de la Mission French Tech. Bpifrance Création cite « jusqu'à 22 900 € »
  sans date : la page de l'opérateur, à jour de la promotion 2026, fait foi. Opérateur Bpifrance et financeurs
  (État, Banque des Territoires) confirmés sur la page.

### bpifrance-garantie-innovation — OK
- TPE/PME, prêts d'au moins 2 ans, quotité de 60 % : confirmés. Note : l'énumération `categorie` n'a pas de
  valeur « garantie » ; `prestation` est conservé faute de mieux.

### bpifrance-i-demo — corrigée
- eligibilite : « PME ou ETI seule, … ; dépenses supérieures à 4 M€. » → « PME seule, ou consortium d'au plus
  six partenaires industriels et de recherche comptant au moins une PME ou ETI. »
  Source : page DGE de la dernière vague (2024-2025) : « Les PME seules (les ETI et grandes entreprises ne
  peuvent pas porter de projets individuels) ». Le seuil de 4 M€ ne figure que dans l'édition n°3 (2024).
- Statut `clos` confirmé (dernière relève le 15 juillet 2025, absente de la liste des appels ouverts Bpifrance).

### bpifrance-i-lab — corrigée
- financeurs_noms : doublon supprimé → « État (France 2030) ».
- Statut `clos` confirmé (28e édition close le 3 février 2026, pas d'édition ouverte).

### bpifrance-i-nov — corrigée
- stades : [creation-amorcage, industrialisation] → [creation-amorcage]. La page finance des projets de RDI ; rien
  ne relève de l'industrialisation.
- Statut `clos` confirmé (vague 14, close le 1er octobre 2024).

### bpifrance-i-phd — corrigée
- statut : actif → clos. Candidatures 2026 closes le 30 avril 2026 ; i-PhD absent de la liste des appels ouverts.

### bpifrance-large-venture — OK
- Ticket minimum 10 M€, tours de plus de 20 M€, secteurs tech/bio/écotech : confirmés.

### bpifrance-oc-french-tech-seed — OK
- 50 000 à 500 000 €, 5 ans, ratio 2 € d'OC pour 1 € d'equity, moins de 3 ans, PIA 3 : confirmés.

### bpifrance-piiec-semiconducteurs-ast — corrigée
- financeurs_noms : « Union européenne » retiré. La page ne fait état d'aucun financement européen (le PIIEC est
  une aide d'État notifiée à la Commission).
- eligibilite reformulée : « Participants directs (entreprises, dépenses indicatives d'au moins 150 M€) ou
  partenaires associés de tout type (au moins 40 M€), sans aide publique préalable. » (les partenaires associés
  peuvent être des organismes de recherche).
- Statut `clos` confirmé (appel du 15 juillet au 1er septembre 2026).

### bpifrance-premiere-usine — corrigée
- calendrier.note : « … la prochaine est indiquée sur la page officielle. » → « Appel ouvert jusqu'au 6 avril
  2027, avec des relèves intermédiaires datées sur la page officielle. » (les deux relèves 2026 publiées sont
  passées ; seule la clôture du 6 avril 2027 reste).
- Statut `actif` confirmé (appel ouvert jusqu'au 6 avril 2027).

### bpifrance-pret-amorcage-invest-eu — OK
- 50 000 à 100 000 €, 300 000 € avec garantie régionale, 8 ans, PME de moins de 5 ans : confirmés.

### bpifrance-pret-amorcage-investissement-invest-eu — OK
- 100 000 € à 1 M€, 8 ans, moins de 8 ans, levée de 200 000 € minimum : confirmés.

### bpifrance-pret-croissance — OK
- 50 000 € à 5 M€, 3 à 7 ans (10 ans industrie et BTP), partenariat 1 pour 1 : confirmés.

### bpifrance-pret-nouvelle-industrie — OK
- 3 à 15 M€, 10 à 15 ans, PME/ETI, France 2030 : confirmés.

### bpifrance-pret-vert — OK
- 50 k€ à 5 M€, 2 à 10 ans, plus de 3 ans d'existence, 1 pour 1 : confirmés.

### bpifrance-subvention-innovation — OK
- 50 000 €, 70 %, 24 mois, PME : confirmés.

### cnrs-prematuration — corrigée
- eligibilite : « Projets de recherche issus d'unités sous tutelle du CNRS, … » → « Projets de recherche du
  CNRS, détectés puis sélectionnés par un comité d'experts externes. » (la page ne mentionne pas les unités sous
  tutelle).

### commission-europeenne-european-ip-helpdesk — OK
- Service gratuit, réponse sous trois jours ouvrés, PME et participants aux projets UE : confirmés. Date de
  consultation au format horodaté corrigée.

### commission-europeenne-fonds-europeen-defense — corrigée
- page_officielle et source : l'ancienne URL redirige → nouvelle URL officielle
  (…/european-defence-fund-edf-official-webpage-european-commission_en).
- eligibilite : « Consortiums d'au moins trois entités de trois États membres … » → « Consortiums d'entités d'au
  moins trois États membres ou pays associés (deux pour les technologies de rupture), établies et dirigées dans
  l'UE. »
- Subvention jusqu'à 100 % confirmée ; des sujets sont ouverts sur Funding & Tenders : `actif` confirmé.

### commission-europeenne-fonds-innovation — corrigée
- page_officielle et source : ancienne URL redirigée → …/areas-action/eu-funding-climate-action/innovation-fund_en.
- statut : actif → clos. Page « Calls for proposals » : « There are currently no open Innovation Fund calls »
  (source ajoutée).
- calendrier.note : « Financement par appels à propositions … » → « Appels annuels, ouverts en général en fin
  d'année ; aucun appel ouvert au 8 octobre 2026, cinq appels annoncés pour décembre 2026. »

### commission-europeenne-msca — OK
- Appel Doctoral Networks 2026 ouvert (Funding & Tenders) : `actif` confirmé.

### crealia-occitanie-pret-d-honneur-innovation — OK
- 20 000 à 100 000 €, taux zéro, 60 mois, moins de 3 ans (5 ans deeptech), Occitanie : confirmés.

### dge-credit-impot-innovation — OK
- 20 %, plafond 400 000 €, dépenses jusqu'au 31 décembre 2027, JEI éligibles, DGFiP : confirmés.

### dgfip-credit-impot-recherche — corrigée
- stades : [recherche, creation-amorcage, industrialisation] → [recherche, creation-amorcage]. Le CIR porte sur les
  dépenses de recherche ; aucune source ne le rattache à l'industrialisation.
- 30 % jusqu'à 100 M€ (5 % au-delà), subventions déduites : confirmés (impots.gouv, BOFiP, service-public).

### dgfip-jei — corrigée
- stades : [creation-amorcage, industrialisation] → [creation-amorcage]. Le statut vise les jeunes PME de R&D ;
  rien ne le rattache à l'industrialisation.
- Moins de 8 ans, 20 % de R&D, 50 % du capital : confirmés (page vérifiée le 1er juin 2026).

### eic-accelerator — corrigée
- financeurs_noms : doublon supprimé → « Union européenne (Horizon Europe) ».
- Subvention sous 2,5 M€, investissement jusqu'à 10 M€, TRL 6-8, 24 mois : confirmés. Appel 2026 ouvert.

### eic-pathfinder — corrigée
- calendrier.note : les dates précises (12 mai, 28 octobre) sont remplacées par une description du rythme,
  conformément à la règle « jamais une date limite affichée comme actuelle » : « Dates limites annuelles,
  distinctes pour les volets Open et Challenges, publiées sur la page de l'EIC. »
- Statut `actif` confirmé (Challenges 2026 ouvert).

### eic-step-scale-up — OK
- 10 à 30 M€, PME et petites mid-caps (moins de 500 salariés), tour de 50 à 150 M€, 20 % pré-engagés, dépôt à
  tout moment : confirmés.

### eic-transition — corrigée
- statut : actif → clos. Date limite 2026 (16/09) passée ; aucun appel Transition ouvert sur Funding & Tenders.

### emergys-bretagne-incubation — corrigée
- eligibilite : « Porteur d'un projet innovant ou entreprise de moins d'un an, issu ou lié à la recherche
  publique, suivi par une technopole bretonne. » → « Porteur d'un projet de création d'entreprise innovante,
  notamment issu de la recherche publique, ou entreprise innovante de moins d'un an, suivi par une technopole. »
  La page ouvre l'aide à tout porteur de projet innovant, pas seulement à ceux issus de la recherche publique.
- Plafond 25 000 € (10 000 € en comité local), 2 ans, Région Bretagne et MESR : confirmés.

### erc-advanced-grant — corrigée
- statut : actif → clos. Page ERC : « Upcoming call — Advanced Grant 2027, opening 27 May 2027 ».
- calendrier.note : « … l'édition 2026 est close et l'ERC annonce l'ouverture de l'appel 2027 en mai 2027. »

### erc-consolidator-grant — OK
- 2 M€, 5 ans, 5 à 15 ans après la thèse ; appel 2027 ouvert (24 septembre 2026 – 12 janvier 2027) : `actif`.

### erc-proof-of-concept — corrigée
- statut : actif → clos. La page ne montre qu'une évaluation PoC 2026 en cours, et aucun appel PoC n'est ouvert
  sur Funding & Tenders.
- calendrier.note : « … aucun appel ouvert au 8 octobre 2026, le suivant sera publié par l'ERC. »
- 150 000 € forfaitaires, 18 mois : confirmés. Date de consultation au format horodaté corrigée.

### erc-starting-grant — OK
- 1,5 M€, 5 ans, 0 à 10 ans après la thèse ; appel 2027 ouvert (22 juillet – 14 octobre 2026) : `actif`.

### erc-synergy-grant — corrigée
- statut : actif → clos. Page ERC : « Upcoming call — Synergy Grant 2027, opening 17 February 2027 ».
- calendrier.note : « … l'édition 2026 est close et l'ERC annonce l'ouverture de l'appel 2027 en février 2027. »

## Points laissés en l'état (pas d'erreur prouvée)

- Montants ERC : `montant_max` garde le plafond de base (1,5 / 2 / 2,5 / 10 M€) ; les pages ajoutent des
  compléments possibles (1 M€, ou 4 M€ pour Synergy) pour des coûts spécifiques.
- `categorie` : l'énumération du schéma n'a ni « garantie » (Garantie Innovation, laissée en `prestation`) ni
  « quasi-fonds propres » (OC French Tech Seed, laissée en `equity`). Les aides mixtes (ADD, Première Usine,
  i-Nov) gardent leur catégorie actuelle ; le résumé précise la forme mixte.
