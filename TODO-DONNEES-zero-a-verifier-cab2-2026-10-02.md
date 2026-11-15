# Changelog données — lot cab2 (zéro « à vérifier »), 2026-10-02/03

Consigne : CONSIGNE-ZERO-A-VERIFIER.md. Lot : les 49 dernières fiches `cabinet-conseil-*.yaml` (fv-conseil-innovation → zs).
Repérage le 2026-10-02 ; toutes les lectures refaites le 2026-10-03 (sites officiels, mentions légales, registre recherche-entreprises.api.gouv.fr, Companies House, registre suisse) : `consulte_le` = 2026-10-03, `derniere_verification` = 2026-10-03.

## Bilan
- 49 fiches : 47 gardées (`statut: active`), 2 retirées (Whyn, Vaucher-Tisseront), 0 dissoute, 0 fusionnée.
- 33 `complet`, 14 `incomplet`, 0 `a-verifier`.
- 34 fiches rattachées à un SIREN actif ; 2 sociétés étrangères vérifiées à leur registre national (Lifescience Dynamics Limited, Royaume-Uni ; Zaz Ventures AG, Suisse) ; 11 sans SIREN ni registre.
- Les 49 sites officiels s’ouvrent (HTTP 200 le 2026-10-03).
- `npx astro check` : 0 erreur, 0 avertissement (1 indice préexistant dans scripts/couleurs.mjs).

## Règles appliquées
- **SIREN** (et avec lui `siret`, `adresse`, `departement`, `region`, `nature`, `date_creation`, `nom_complet` tirés du registre) : repris seulement quand le site publie le numéro (mentions légales, pied de page, n° de TVA), ou quand la dénomination ET l’adresse postale publiée par le site concordent avec le registre. Un rapprochement sur le seul nom ou la seule ville est laissé vide (règle du coordinateur, 2026-10-03) : Huron, In Extenso Innovation Croissance, McKinsey, Neovia Innovation, Noulin BioConsulting, TRUST Life Sciences.
- **Adresse** : siège au registre. Un écart avec les mentions légales est décrit en `notes` (fait sourcé). Sans SIREN, adresse reprise du site seulement quand le site la donne (IQVIA, McKinsey, Syneos).
- **Date de création** : date du registre ; réduite à l’année quand le registre donne un 1er janvier (1995, 1999, 2001) ; vide si date conventionnelle (KPMG 1900-01-01, Gi Services France 1977-01-01) ou si le site la contredit (Neovia : « depuis 2013 » contre 2012 au registre).
- **Département** : code du département du siège tel que le registre le donne (champ explicite, pas déduit du code postal), comme le lot cab1.
- **Entreprises individuelles** (PG Consulting) : pas d’adresse postale (domicile d’une personne), ville seulement.
- **`perimetre`** : réécrit entièrement. Chaque libellé a été retrouvé, mot pour mot ou presque, sur une page du site officiel (contrôle automatique par expression sur le texte téléchargé, puis relu). Les libellés de la cartographie absents du site ont été retirés.
- **`domaines`** et la source `document: cartographie_…docx` gardés : ils rangent le cabinet dans sa famille (src/lib/familles-conseil.ts, Conseil.astro échoue sans domaine).
- **`notes`** : faits sourcés seulement ; la phrase « Les adresses n ont pas ete rouvertes… » est supprimée partout.
- `mission`, `effectif`, `email`, `telephone`, `linkedin`, `direction` : laissés vides (non vérifiés).
- `page_utile` : fiche Annuaire des Entreprises quand il y a un SIREN, sinon page secteur du site quand elle existe.

## Retirées (2)

### cabinet-conseil-whyn — retirée (hors champ)
- Société active (SIREN 842434987, Lyon ; site https://whyn.fr/ ouvert le 2026-10-03).
- Le site présente un cabinet de conseil en stratégie industrielle et en performance d’usine ; ni innovation, ni R&D, ni valorisation de la recherche n’y figurent. Hors du champ de l’annuaire.
- YAML et logo déplacés dans donnees-retirees/zero-a-verifier-2026-10-02/cab2/ ; redirection 301 vers /conseil/cabinets/tous-les-cabinets.

### cabinet-conseil-vaucher-tisseront — retirée (n’exerce plus sous son nom)
- Le site officiel (https://www.vaucher-tisseront.com/, ouvert le 2026-10-03) annonce le départ à la retraite de François Tisseront ; les activités se poursuivent chez le cabinet Infinite Value (SIREN 914039656, Grenoble, actif), qui utilise sous licence exclusive les savoir-faire, méthodes et marques Vaucher-Tisseront.
- Pas de fiche Infinite Value dans l’annuaire : `statut: fusionnee` impossible (le schéma exige `remplace_par`). Fiche retirée ; une fiche Infinite Value pourrait être créée plus tard.
- YAML et logo déplacés ; redirection 301 vers /conseil/cabinets/tous-les-cabinets.

## Ce qui ne peut pas devenir « sûr » aujourd’hui
- **SIREN introuvable de façon certaine** : IQVIA et Syneos Health (plusieurs sociétés actives à la même adresse, le site ne dit pas laquelle porte le conseil) ; PwC France (site édité par une association, conseil réparti entre sociétés du réseau) ; ZS (le site ne publie aucune adresse en France ; le registre connaît ZS ASSOCIATES INTERNATIONAL INC, SIREN 412462509, établissement actif 16 cours Albert-Ier, Paris — dénomination différente de celle du site, « ZS Associates, Inc. ») ; Scineo (deux structures « Scineo » au registre : SARL 942330952 à Aussillon et l’entreprise individuelle de Nicolas Monjotin 901489773 à Castres ; le site dit seulement « RCS Castres »).
- **Candidats écartés par la règle « nom seul »** (à reprendre si le site publie un jour son numéro) : Huron Consulting Services France SAS 991161647 (Paris 8e, 2025) ; IN EXTENSO INNOVATION CROISSANCE 439690991 (Biot, 2001) ; MC KINSEY & COMPANY INC FRANCE 344738976 ; NEOVIA INNOVATION 754058667 (18 rue Drouot, Paris) ; NICOLAS NOULIN, nom commercial NOULIN BIOCONSULTING, 990289407 (La Ciotat, 2025) ; TRUST LIFE SCIENCES 922359062 (34 rue Pierre Guérin, Paris 16e — le site dit « Trocadéro »).
- **Rapprochements par adresse** (dénomination + adresse publiée par le site, sans numéro sur le site) : IXEO-Conseil, OL&DI Consulting, NETO Innovation, Vauban 128, Larka, LGI Sustainable Innovation, L.E.K. Consulting, PNO Innovation, TGS France Consultants (site édité par Groupe TGS France, SIREN 523742468, à la même adresse). Gardés selon la règle « dénomination + adresse ».
- **Pertinence limite, gardées** : KLI Consulting (conseil industriel pharma/biotech, dont « stratégie d’innovation ») ; Gi Group Consulting Life Sciences (entité d’un groupe d’intérim) ; LabOxy (plateforme logicielle plutôt que cabinet) ; Lifescience Dynamics (études de marché et accès au marché, sans bureau en France) ; Zaz Ventures (société suisse). Tous offrent un service lié à la R&D, à son financement ou aux sciences de la vie.
- **Écarts d’adresse site / registre** (registre retenu, écart écrit en `notes`) : Optimal Gestion (67 rue de Richelieu sur le site), Toplink Innovation (837 bis allée de Paris sur le site). R4INNOV (23 boulevard Poissonnière sur le site, 20 boulevard Montmartre au registre) ; FV Conseil Innovation : les mentions légales citent aussi Puteaux.

## Fichiers livrés
- scripts/redirections-zav-cab2.txt (2 redirections)
- scripts/logos-provenance-zav-cab2.json (aucun logo ajouté ; 2 logos retirés, à enlever de logos-provenance.json à la fusion)
- donnees-retirees/zero-a-verifier-2026-10-02/cab2/ (2 YAML + logos/)

## Par fiche (47 gardées)

### cabinet-conseil-fv-conseil-innovation — gardée, corrigée
- Site : https://www.fvconseilinnovation.fr/ ; nom : « FV Conseil Innovation » (avant : « FV CONSEIL Innovation »)
- SIREN 403219892 (actif au registre le 2026-10-03) ; nom_complet : FV Conseil Innovation ; adresse : 55 avenue de Colmar, 92500 Rueil-Malmaison
- Périmètre (relu sur le site) : CIR, CII, JEI ; IP Box ; Subventions françaises ; Projets européens — avant : CIR/CII, R&D
- Ancien nom : FV Marketing (site officiel, accueil ; le registre porte « FV Marketing » en nom commercial). Les mentions légales citent le siège de Rueil-Malmaison, et aussi une adresse à Puteaux (100 terrasse Boieldieu).

### cabinet-conseil-gac-group — gardée, corrigée
- Site : https://group-gac.com/ (avant : https://www.group-gac.com/) ; nom : « G.A.C. Group » (avant : « GAC GROUP »)
- SIREN 509820502 (actif au registre le 2026-10-03) ; nom_complet : G.A.C. Group ; adresse : 11-13 rue René Jacques, 92130 Issy-les-Moulineaux
- Périmètre (relu sur le site) : CIR, CII, CICo, JEI ; IP Box ; Aides et subventions ; Stratégie d’innovation ; Projets européens — avant : CIR/CII, stratégie, R&D
- Dénomination au registre : GAC. Nom « G.A.C. Group » repris des mentions légales du site.

### cabinet-conseil-gi-group-consulting-life-sciences — gardée, corrigée
- Site : https://fr.gigroup.com/solutions-entreprises/consulting-life-sciences/
- SIREN 311305650 (actif au registre le 2026-10-03) ; nom_complet : Gi Services France ; adresse : 7 allée de l'Arche, 92400 Courbevoie
- Périmètre (relu sur le site) : Conseil scientifique et technique ; Projets R&D et industrie ; Life Sciences — avant : R&D, clinique, industriel, consultants scientifiques
- Laissés vides : date_creation
- Gi Group Consulting se présente comme l’entité de Gi Life Sciences dédiée au conseil scientifique et technique (site officiel). « Gi Life Sciences » est un nom commercial de Gi Services France au registre ; le pied de page du site cite Gi Services France, RCS Nanterre 311 305 650. Date de création non reprise : le registre affiche une date conventionnelle (1er janvier 1977).

### cabinet-conseil-huron-consulting-group — gardée, corrigée
- Site : https://www.huronconsultinggroup.com/en (avant : https://www.huronconsultinggroup.com/)
- Pas de SIREN
- Périmètre (relu sur le site) : Life Sciences et Medtech ; Recherche ; Santé — avant : Transformation, santé, stratégie
- Laissés vides : siren, adresse, date_creation, region, ville
- Groupe international. Le site du groupe ne publie ni adresse ni numéro d’immatriculation en France.

### cabinet-conseil-in-extenso-innovation-croissance — gardée, corrigée
- Site : https://www.inextenso-innovation.fr/ ; nom : « In Extenso Innovation Croissance » (avant : « IN EXTENSO Innovation Croissance »)
- Pas de SIREN
- Périmètre (relu sur le site) : Stratégie d’innovation ; Management de l’innovation et transfert de technologies ; Aides et subventions à l’innovation ; Fiscalité de l’innovation et crédits d’impôt — avant : Stratégie, financement, valorisation
- Laissés vides : siren, adresse, date_creation, region, ville
- Le site est édité par In Extenso Opérationnel (RCS Lyon 792 354 268), société du groupe In Extenso. Le site date de 2001 la création d’« Aprim consultants – innovation croissance », origine du cabinet.

### cabinet-conseil-inneance — gardée, corrigée
- Site : https://www.inneance.fr/ ; nom : « Inneance » (avant : « INNEANCE »)
- SIREN 793900010 (actif au registre le 2026-10-03) ; nom_complet : Inneance ; adresse : 77 rue La Boétie, 75008 Paris
- Périmètre (relu sur le site) : CIR, CII ; IP Box ; JEI ; Subventions nationales et européennes ; Due diligence scientifique — avant : CIR/CII, aides, valorisation

### cabinet-conseil-iqvia — gardée, corrigée
- Site : https://www.iqvia.com/
- Pas de SIREN ; adresse : Tour D2, 17 bis place des Reflets, 92400 Courbevoie
- Périmètre (relu sur le site) : Essais cliniques ; R&D ; Données et technologie pour les sciences de la vie — avant : R&D, essais cliniques, data, stratégie
- Laissés vides : siren, date_creation, region
- Adresse d’IQVIA France reprise de la page France du site officiel. Plusieurs sociétés IQVIA actives sont inscrites au registre à cette adresse ; le site ne dit pas laquelle porte l’activité de conseil, d’où l’absence de SIREN.

### cabinet-conseil-istrium — gardée, corrigée
- Site : https://istrium.fr/ (avant : https://www.istrium.fr/) ; nom : « Istrium » (avant : « ISTRIUM »)
- SIREN 750599565 (actif au registre le 2026-10-03) ; nom_complet : Istrium ; adresse : 116 rue de Silly, 92100 Boulogne-Billancourt
- Périmètre (relu sur le site) : Crédit d’impôt recherche ; Crédit d’impôt innovation ; Jeune entreprise innovante ; Financements publics — avant : CIR/CII, financement

### cabinet-conseil-ixeo-conseil — gardée, corrigée
- Site : https://www.ixeo-conseil.com/ ; nom : « IXEO-Conseil » (avant : « IXEO Conseil »)
- SIREN 539285775 (actif au registre le 2026-10-03) ; nom_complet : IXEO-Conseil ; adresse : 388 boulevard Jean-Jacques Bosc, 33130 Bègles
- Périmètre (relu sur le site) : CIR, CII ; JEI ; EIC Accelerator ; I-Nov, i-Lab — avant : CIR/CII, innovation
- Le site publie l’adresse (388 boulevard Jean-Jacques Bosc, Bègles) mais pas le numéro SIREN ; le SIREN est celui de la société IXEO-CONSEIL inscrite au registre à cette adresse. Le SIREN 423 093 459 cité dans les mentions légales est celui de l’hébergeur (Gandi).

### cabinet-conseil-kli-consulting — gardée, corrigée
- Site : https://kli-consulting.com/
- SIREN 983707084 (actif au registre le 2026-10-03) ; nom_complet : KLI Consulting ; adresse : Bâtiment C, 16 rue du Château, 69240 Thizy-les-Bourgs
- Périmètre (relu sur le site) : Stratégie d’innovation ; Pilotage de projets industriels ; Qualification GMP / BPF ; Pharma, biotech, industrie — avant : Conseil industriel, pharmaceutique, biotech

### cabinet-conseil-kpmg — gardée, corrigée
- Site : https://kpmg.com/fr/fr/secteurs/sante.html
- SIREN 775726417 (actif au registre le 2026-10-03) ; nom_complet : KPMG S.A. ; adresse : Tour Eqho, 2 avenue Gambetta, 92400 Courbevoie
- Périmètre (relu sur le site) : Santé ; Sciences de la vie — avant : Santé, biotech, pharma, transfert
- Laissés vides : date_creation
- Date de création non reprise : le registre affiche une date conventionnelle (1900-01-01).

### cabinet-conseil-l-e-k-consulting — gardée, corrigée
- Site : https://www.lek.com/
- SIREN 405369539 (actif au registre le 2026-10-03) ; nom_complet : LEK Consulting ; adresse : 2-4-6 rue Paul Cézanne, 75008 Paris
- Périmètre (relu sur le site) : Life sciences et pharma ; Biotech ; Prix et accès au marché pharmaceutique — avant : Biopharma, biotech, stratégie, due diligence
- Groupe international. SIREN et date : ceux de la société française LEK CONSULTING, inscrite au registre au 2-4-6 rue Paul Cézanne, adresse du bureau de Paris sur le site.

### cabinet-conseil-laboxy — gardée, corrigée
- Site : https://www.laboxy.fr/ ; nom : « LabOxy » (avant : « LABOXY »)
- SIREN 802250951 (actif au registre le 2026-10-03) ; nom_complet : LabOxy ; adresse : 184 rue Philippe Maupas, 30000 Nîmes
- Périmètre (relu sur le site) : Plateforme en ligne R&D et financement ; CIR, CII — avant : CIR/CII, R&D
- Plateforme en ligne (logiciel) consacrée à la R&D et à son financement, selon le site.

### cabinet-conseil-larka — gardée, corrigée
- Site : https://www.larka.com/
- SIREN 391982188 (actif au registre le 2026-10-03) ; nom_complet : Larka ; adresse : 49 rue de Ponthieu, 75008 Paris
- Périmètre (relu sur le site) : Stratégie, finance, fusions-acquisitions ; Due diligence ; Innovation ; Pharma, biotech, medtech — avant : Pharma, biotech, medtech, innovation, M&A
- Bureau de Paris au 49 rue de Ponthieu (site officiel, contact), adresse du siège au registre.

### cabinet-conseil-leyton — gardée, corrigée
- Site : https://leyton.com/fr/ (avant : https://www.leyton.fr/) ; nom : « Leyton » (avant : « LEYTON »)
- SIREN 504868399 (actif au registre le 2026-10-03) ; nom_complet : Leyton France ; adresse : 16 boulevard Garibaldi, 92130 Issy-les-Moulineaux
- Périmètre (relu sur le site) : CIR, CII ; JEI ; Financement de l’innovation — avant : CIR/CII, aides, R&D

### cabinet-conseil-lgi-sustainable-innovation — gardée, corrigée
- Site : https://www.lgi.earth/
- SIREN 485241368 (actif au registre le 2026-10-03) ; nom_complet : LGI Sustainable Innovation ; adresse : 6 cité de l'Ameublement, 75011 Paris
- Périmètre (relu sur le site) : Projets européens ; Stratégie d’innovation ; Financement de l’innovation et gestion de projets — avant : Innovation, projets européens

### cabinet-conseil-lifescience-dynamics — gardée, corrigée
- Site : https://www.lifesciencedynamics.com/
- Pas de SIREN ; nom_complet : Lifescience Dynamics Limited
- Périmètre (relu sur le site) : Études de marché ; Veille concurrentielle ; Accès au marché ; Biopharma — avant : Pharma, biotech, medtech, analytics
- Laissés vides : siren, adresse, region, ville
- Société britannique, sans entité inscrite au registre français. Bureaux listés sur le site : Londres, Toronto, Vancouver, Boston, New York, San Francisco, Cracovie. Date de création : date d’immatriculation à Companies House.

### cabinet-conseil-lila-consulting — gardée, corrigée
- Site : https://www.lilacg.com/ ; nom : « LILA Consulting » (avant : « LILA CONSULTING »)
- SIREN 527470645 (actif au registre le 2026-10-03) ; nom_complet : LILA Consulting ; adresse : 5 rue de Conflans, 94220 Charenton-le-Pont
- Périmètre (relu sur le site) : Crédits d’impôts ; Subventions ; Statut JEI — avant : Financement, innovation

### cabinet-conseil-mckinsey-et-company — gardée, corrigée
- Site : https://www.mckinsey.com/fr
- Pas de SIREN ; adresse : 35 boulevard des Invalides, 75007 Paris
- Périmètre (relu sur le site) : Stratégie et innovation — avant : Pharma, biotech, R&D, innovation
- Laissés vides : siren, date_creation, region
- Adresse : bureau de Paris (site officiel, contacts). Le site ne publie pas de numéro d’immatriculation en France.

### cabinet-conseil-myriagone-conseil — gardée, corrigée
- Site : https://www.myriagone-conseil.fr/ ; nom : « Myriagone Conseil » (avant : « MYRIAGONE Conseil »)
- SIREN 814236758 (actif au registre le 2026-10-03) ; nom_complet : Myriagone Conseil ; adresse : 447 rue du Rajol, 34130 Mauguio
- Périmètre (relu sur le site) : Stratégie ; Innovation ; Financement ; Santé, biotech et cosmétique — avant : Stratégie innovation, CIR/CII

### cabinet-conseil-neovia-innovation — gardée, corrigée
- Site : https://neovia-innovation.eu/ (avant : https://www.neovia-innovation.eu/) ; nom : « Neovia Innovation » (avant : « NEOVIA Innovation »)
- Pas de SIREN
- Périmètre (relu sur le site) : Projets de recherche français et européens ; Calcul scientifique, HPC, IA ; Rédaction et coordination de projets — avant : R&D, innovation
- Laissés vides : siren, adresse, date_creation, region, ville
- Active depuis 2013 selon le site officiel. Le site ne publie ni adresse ni numéro d’immatriculation.

### cabinet-conseil-neto-innovation — gardée, corrigée
- Site : https://www.neto-innovation.com/
- SIREN 905313235 (actif au registre le 2026-10-03) ; nom_complet : NETO Innovation ; adresse : 116 chemin de la Bagasse, 13530 Trets
- Périmètre (relu sur le site) : Horizon Europe ; EIC (Pathfinder, Transition, Accelerator) ; Financements Bpifrance et ADEME ; Gestion de projets de R&D — avant : CIR/CII, R&D

### cabinet-conseil-neva — gardée, corrigée
- Site : https://www.neva-net.com/
- SIREN 402284376 (actif au registre le 2026-10-03) ; nom_complet : NEVA ; adresse : 20 boulevard Montmartre, 75009 Paris
- Périmètre (relu sur le site) : Crédit d’impôt recherche ; CII ; JEI — avant : CIR/CII, projets innovation

### cabinet-conseil-nextep-health — gardée, corrigée
- Site : https://nextep-health.com/
- SIREN 421468018 (actif au registre le 2026-10-03) ; nom_complet : Nextep ; adresse : 18-20 place de la Madeleine, 75008 Paris
- Périmètre (relu sur le site) : Stratégie et transformation ; Accès au marché ; Affaires publiques ; Pharma, medtech, biotech, e-santé — avant : Pharma, medtech, e-santé, stratégie
- Nextep Health est un nom commercial de la société Nextep au registre.

### cabinet-conseil-noulin-bioconsulting — gardée, corrigée
- Site : https://noulinbioconsulting.com/fr
- Pas de SIREN
- Périmètre (relu sur le site) : Essais de challenge humain ; Développement vaccinal et antiviral ; Stratégie de développement clinique ; Conseil biotech et CRO — avant : Biotech, pharma, vaccins, stratégie scientifique
- Laissés vides : siren, adresse, date_creation, region, ville
- Cabinet de conseil de Nicolas Noulin, PhD (site officiel). Le site ne publie ni adresse ni numéro d’immatriculation.

### cabinet-conseil-odalia-conseil — gardée, corrigée
- Site : https://www.odaliaconseil.com/ ; nom : « Odalia Conseil » (avant : « ODALIA Conseil »)
- SIREN 908420441 (actif au registre le 2026-10-03) ; nom_complet : Odalia Conseil ; adresse : 4 avenue Robert, 93330 Neuilly-sur-Marne
- Périmètre (relu sur le site) : Financement de l’innovation ; Aides régionales, nationales et européennes ; Projets de recherche et d’innovation — avant : CIR/CII, R&D

### cabinet-conseil-ol-et-di-consulting — gardée, corrigée
- Site : https://oldiconsulting.fr/
- SIREN 799889951 (actif au registre le 2026-10-03) ; nom_complet : OL & DI Consulting ; adresse : 21 boulevard Haussmann, 75009 Paris
- Périmètre (relu sur le site) : CIR ; CII ; C3IV ; JEI ; Subventions — avant : CIR/CII, C3IV, JEI, aides
- Le site publie l’adresse (21 boulevard Haussmann) mais pas de numéro SIREN ; le SIREN est celui de la société OL & DI CONSULTING inscrite à cette adresse au registre. Une autre société, OL&DI CONSULTING SAS (SIREN 931910103, 7 rue Meyerbeer, Paris), est aussi inscrite.

### cabinet-conseil-optimal-gestion — gardée, corrigée
- Site : https://www.optimal-gestion.com/
- SIREN 804576163 (actif au registre le 2026-10-03) ; nom_complet : Optimal Gestion ; adresse : 22 avenue de la Grande Armée, 75017 Paris
- Périmètre (relu sur le site) : CIR ; JEI ; Financement de l’innovation — avant : CIR/CII, JEI, aides publiques, R&D
- Siège au registre : 22 avenue de la Grande Armée. Les mentions légales du site indiquent le 67 rue de Richelieu, 75002 Paris.

### cabinet-conseil-pg-consulting — gardée, corrigée
- Site : https://www.pgconsultingpharma.com/
- SIREN 852881242 (actif au registre le 2026-10-03)
- Périmètre (relu sur le site) : Conseil scientifique et stratégique ; Valorisation d’innovations scientifiques ; Pharma et biotech — avant : Analyse, développement et valorisation d’innovations scientifiques
- Laissés vides : adresse
- Consultant indépendant (entreprise individuelle de Philippe Gentine), SIRET publié dans les mentions légales.

### cabinet-conseil-piv-one — gardée, corrigée
- Site : https://piv-one.com/
- SIREN 991606716 (actif au registre le 2026-10-03) ; nom_complet : PIV ONE ; adresse : 61 rue de Lyon, 75012 Paris
- Périmètre (relu sur le site) : Financement de la R&D ; Propriété intellectuelle ; Biotech, deeptech — avant : R&D, PI, biotech, deeptech

### cabinet-conseil-pno-innovation — gardée, corrigée
- Site : https://www.pnoinnovation.com/fr/ (avant : https://www.pnoconsultants.com/)
- SIREN 344112396 (actif au registre le 2026-10-03) ; nom_complet : PNO Innovation ; adresse : 39 rue des Mathurins, 75008 Paris
- Périmètre (relu sur le site) : Financement européen ; Financement national ; Incitations fiscales ; Conseil en innovation — avant : Financement public, Europe
- Bureaux en France listés sur le site : Paris (39 rue des Mathurins) et Lyon (35 rue de Marseille).

### cabinet-conseil-pwc-france — gardée, corrigée
- Site : https://www.pwc.fr/
- Pas de SIREN
- Périmètre (relu sur le site) : Industrie pharmaceutique ; Stratégie (Strategy&) — avant : Stratégie, transformation, transactions
- Laissés vides : siren, adresse, date_creation, region, ville
- Le site est édité par l’Association PricewaterhouseCoopers France et Maghreb (63 rue de Villiers, Neuilly-sur-Seine). Les activités sont portées par plusieurs sociétés du réseau ; aucune n’est désignée pour le conseil en santé, d’où l’absence de SIREN.

### cabinet-conseil-r4innov — gardée, corrigée
- Site : https://www.r4innov.com/
- SIREN 844191809 (actif au registre le 2026-10-03) ; nom_complet : R4INNOV ; adresse : 20 boulevard Montmartre, 75009 Paris
- Périmètre (relu sur le site) : CIR, CII ; JEI ; Financement de l’innovation — avant : CIR/CII, France 2030, Europe
- Siège au registre : 20 boulevard Montmartre. Les mentions légales du site indiquent le 23 boulevard Poissonnière, 75002 Paris.

### cabinet-conseil-reucirs — gardée, corrigée
- Site : https://www.reucirs.fr/
- SIREN 508956844 (actif au registre le 2026-10-03) ; nom_complet : Reucirs ; adresse : 27 rue Maurice Flandin, 69003 Lyon
- Périmètre (relu sur le site) : CIR, CII, CIC, JEI ; Conseil stratégique ; Expertise scientifique ; Propriété industrielle — avant : CIR/CII, financement R&D

### cabinet-conseil-scineo — gardée, corrigée
- Site : https://www.scineo-consulting.com/
- Pas de SIREN
- Périmètre (relu sur le site) : Valorisation scientifique des produits de santé ; Compléments alimentaires et nutraceutiques ; Démonstration d’efficacité — avant : Valorisation scientifique, santé, nutrition
- Laissés vides : siren, adresse, date_creation, region
- Siège à Castres (mentions légales du site, immatriculation au RCS de Castres). Le registre porte deux structures au nom de Scineo (une SARL à Aussillon et une entreprise individuelle à Castres) ; le site ne publie pas de numéro, d’où l’absence de SIREN.

### cabinet-conseil-sia-partners — gardée, corrigée
- Site : https://www.sia-partners.com/fr (avant : https://www.sia-partners.com/fr/)
- SIREN 423507730 (actif au registre le 2026-10-03) ; nom_complet : Sia Partners ; adresse : 21 rue de Berri, 75008 Paris
- Périmètre (relu sur le site) : Life Sciences (de la R&D à la mise sur le marché) ; Pharma et biotech ; Santé — avant : Transformation, stratégie, santé

### cabinet-conseil-simon-kucher — gardée, corrigée
- Site : https://www.simon-kucher.com/fr/industries/sante-et-industrie-pharmaceutique
- SIREN 428668313 (actif au registre le 2026-10-03) ; nom_complet : Simon-Kucher & Partners ; adresse : 3 square Édouard VII, 75009 Paris
- Périmètre (relu sur le site) : Santé et industrie pharmaceutique ; Accès au marché ; Pricing — avant : Pharma, biotech, medtech, pricing, market access
- Groupe international. SIREN de la société française SIMON-KUCHER & PARTNERS S.A.S.U., cité par son numéro de TVA (FR00428668313) dans les mentions légales du site.

### cabinet-conseil-syneos-health-consulting — gardée, corrigée
- Site : https://www.syneoshealth.com/solutions/consulting
- Pas de SIREN ; adresse : 25 boulevard Romain Rolland, 75014 Paris
- Périmètre (relu sur le site) : Conseil en sciences de la vie ; Stratégie R&D et clinique ; Biopharma — avant : Biopharma, R&D strategy, clinical/commercial consulting
- Laissés vides : siren, date_creation, region
- Adresse du bureau de Paris reprise de la page des implantations du site. Trois sociétés Syneos Health actives sont inscrites au registre à cette adresse ; le site ne dit pas laquelle porte l’activité de conseil, d’où l’absence de SIREN.

### cabinet-conseil-talas-partners — gardée, corrigée
- Site : https://www.talaspartners.fr/
- SIREN 822077814 (actif au registre le 2026-10-03) ; nom_complet : Talas Partners ; adresse : 1 rue d'Anjou, 92600 Asnières-sur-Seine
- Périmètre (relu sur le site) : CIR ; JEI ; Financements Bpifrance — avant : CIR/CII, JEI, subventions

### cabinet-conseil-tgs-france-consultants — gardée, corrigée
- Site : https://www.tgs-france.fr/
- SIREN 399802677 (actif au registre le 2026-10-03) ; nom_complet : TGS France Consultants ; adresse : Parc d'activités Angers-Beaucouzé, 1 rue du Tertre, 49070 Beaucouzé
- Périmètre (relu sur le site) : Financement de projets innovants ; Crédit d’impôt recherche ; Innovation en santé — avant : CIR/CII, aides, stratégie
- Le site est édité par Groupe TGS France (même adresse, Beaucouzé). Le SIREN est celui de la société TGS FRANCE CONSULTANTS inscrite au registre à cette adresse.

### cabinet-conseil-toplink-innovation — gardée, corrigée
- Site : https://www.toplink-innovation.fr/fr
- SIREN 482021466 (actif au registre le 2026-10-03) ; nom_complet : Toplink Innovation ; adresse : 134 allée de Paris, 83500 La Seyne-sur-Mer
- Périmètre (relu sur le site) : Développement stratégique ; Management de l’innovation ; Valorisation industrielle — avant : Valorisation, plans d’exploitation, innovation
- Siège au registre : 134 allée de Paris. Les mentions légales du site indiquent le 837 bis allée de Paris (même commune).

### cabinet-conseil-trust-life-sciences — gardée, corrigée
- Site : https://www.trust-ls.fr/
- Pas de SIREN
- Périmètre (relu sur le site) : Affaires réglementaires ; Opérations cliniques ; Pharmacovigilance ; Assurance qualité ; Recrutement — avant : Réglementaire, clinique, pharmacovigilance, qualité
- Laissés vides : siren, adresse, date_creation, region
- Cabinet de conseil et de recrutement situé à Paris, au Trocadéro (site officiel). Le site ne publie pas de numéro d’immatriculation.

### cabinet-conseil-valmy-conseil — gardée, corrigée
- Site : https://www.valmyconseil.fr/ ; nom : « Valmy Conseil » (avant : « VALMY Conseil »)
- SIREN 504289984 (actif au registre le 2026-10-03) ; nom_complet : Valmy Conseil ; adresse : 30 rue de Liège, 75008 Paris
- Périmètre (relu sur le site) : Financement de l’innovation ; Conseil en innovation ; Stratégie et valorisation de l’innovation — avant : Financement R&D, innovation
- Le site présente ensemble les sociétés Valmy Conseil et Valmy Innovation.

### cabinet-conseil-vauban-128 — gardée, corrigée
- Site : https://www.vauban128.fr/
- SIREN 951252444 (actif au registre le 2026-10-03) ; nom_complet : Vauban 128 ; adresse : 58 route de l'Empereur, 92500 Rueil-Malmaison
- Périmètre (relu sur le site) : Innovation ouverte ; Intelligence technologique ; Valorisation d’actifs — avant : Intelligence technologique, valorisation scientifique, biotech

### cabinet-conseil-zabala-conseil-en-innovation — gardée, corrigée
- Site : https://www.zabala.fr/ ; nom : « Zabala Innovation » (avant : « ZABALA Conseil en Innovation »)
- SIREN 818995649 (actif au registre le 2026-10-03) ; nom_complet : GBA Zabala Conseil en Innovation ; adresse : 128 rue La Boétie, 75008 Paris
- Périmètre (relu sur le site) : Financement public national et régional ; Financement européen ; Crédit d’impôt recherche ; France 2030 — avant : Financement public, Europe
- Filiale française du groupe espagnol Zabala Innovation. SIREN, siège et date : ceux de la société française (avis juridique du site et registre).

### cabinet-conseil-zaz-ventures — gardée, corrigée
- Site : https://www.zazventures.com/ ; nom : « Zaz Ventures » (avant : « ZAZ VENTURES »)
- Pas de SIREN ; nom_complet : Zaz Ventures AG
- Périmètre (relu sur le site) : EIC Accelerator, Transition, Pathfinder ; Horizon Europe ; Deeptech ; Santé et biotech — avant : Innovation, investissement
- Laissés vides : siren, adresse, date_creation, region, ville
- Société suisse, sans entité inscrite au registre français.

### cabinet-conseil-zs — gardée, corrigée
- Site : https://www.zs.com/
- Pas de SIREN
- Périmètre (relu sur le site) : Conseil en management et technologie ; R&D en sciences de la vie — avant : Strategy, analytics, market access, pharma
- Laissés vides : siren, adresse, date_creation, region, ville
- Groupe international (ZS Associates, Inc.). Le site ne publie pas d’adresse en France.

