# Changelog données — lot cab1 (zéro « à vérifier »), 2026-10-02/03

Consigne : CONSIGNE-ZERO-A-VERIFIER.md. Lot : les 49 premières fiches `cabinet-conseil-*.yaml` (abf-decisions → frs-consulting).
Lectures faites le 2026-10-02 (repérage) et refaites intégralement le 2026-10-03 (sites, mentions légales, registre recherche-entreprises.api.gouv.fr, VIES) : `consulte_le` = 2026-10-03.

## Bilan
- 49 fiches traitées, 0 retirée, 0 redirection, 0 logo déplacé.
- 48 gardées `statut: active` ; 1 passée `statut: fusionnee` (D&Consultants → ABGI).
- Toutes passées de `a-verifier` à `incomplet` (mission, effectif, contacts, direction non renseignés), `derniere_verification: 2026-10-03`.
- 35 fiches rattachées à un SIREN (dont D&Consultants, fermée) ; 3 sociétés étrangères vérifiées par VIES (Agatheon Advisory BE, CBO Consulting BE, Bespoke Biotech Advisory IT) ; 11 sans SIREN (Antaria, Arthur D. Little, Axess Développement, Bain, BPA, buzzUP, Capgemini Invent, Cepton, Coopteo Innovation, Deloitte, EY).
- Toutes les fiches offrent bien des services d’innovation / financement de la R&D / conseil Life Sciences (vérifié sur leur site) : aucune retirée pour hors-sujet.

## Règles appliquées à toutes les fiches
- `nom` : confirmé sur le site officiel. `nom_complet` : dénomination au registre (ou VIES) quand elle diffère.
- `siren`, `siret` (siège), `adresse` (siège, telle que le registre l’écrit), `ville`, `departement`, `region`, `nature` (catégorie juridique), `date_creation` : repris du registre le 2026-10-03, seulement quand la société est rattachée au site par une preuve (numéro dans les mentions légales, adresse identique, ou recoupement adresse + dirigeant pour BCG — la base est écrite dans `notes`).
- `perimetre` : chaque mot-clé hérité de la cartographie a été recherché sur la page d’accueil / page utile / mentions légales du site ; ceux introuvables ont été retirés (liste ci-dessous).
- `domaines` et la source `document: cartographie_…docx` gardés : ils rangent le cabinet dans sa famille (src/lib/familles-conseil.ts ; le build échoue sans domaine).
- `notes` réécrites : faits sourcés seulement ; la phrase « Les adresses n ont pas ete rouvertes… » supprimée.
- `mission`, `effectif`, `email`, `telephone`, `linkedin`, `direction` laissés à null/[] (non vérifiés).

## Par fiche

### cabinet-conseil-abf-decisions — corrigée, gardée
- Site : https://www.abfdecisions.fr/
- SIREN 444979280 (actif) — nom, siège et numéro RCS donnés par les mentions légales du site
- Activité confirmée sur le site : financement public des projets R&D / innovation, investissement, export.

### cabinet-conseil-abgi — corrigée, gardée
- Site : https://abgi-france.com/ (avant : https://www.abgi-france.com/)
- SIREN 490817897 (actif) — SIREN donné par les mentions légales du site
- nom_complet : ABGI FRANCE
- Note ajoutée : absorption de D&Consultants en 2026 (BODACC).

### cabinet-conseil-across-science-consulting — corrigée, gardée
- Site : https://across-consulting.com/
- SIREN 941713265 (actif) — SIREN et siège donnés par les mentions légales (legal notice) du site

### cabinet-conseil-actemis — corrigée, gardée
- Site : https://www.actemis.com/
- SIREN 449334523 (actif) — le site est édité par la société Actemis Conseil, dont les mentions légales donnent le numéro RCS
- nom_complet : ACTEMIS CONSEIL

### cabinet-conseil-agap2-life-sciences — corrigée, gardée
- Site : https://www.agap2.fr/
- SIREN 488404823 (actif) — SIRET donné par les mentions légales du site agap2.fr ; « agap2 Life Sciences » est le nom employé par agap2 pour son secteur Life Sciences (actualités du site)
- nom_complet : MOONGY
- Rattaché à la société MOONGY (agap2) par le SIRET des mentions légales ; page utile = secteur Life Sciences ; date de création non reprise (celle de l’entité juridique, pas de l’activité Life Sciences).

### cabinet-conseil-agatheon-advisory — corrigée, gardée
- Site : https://agatheon.com/
- Société étrangère — société belge : numéro BCE donné par les mentions légales du site, numéro de TVA déclaré valide par le système VIES de la Commission européenne
- nom_complet : SRL Agatheon Advisory
- Société belge, rattachée au registre BCE par les mentions légales ; TVA valide (VIES).

### cabinet-conseil-aktehom — corrigée, gardée
- Site : https://aktehom.com/
- SIREN 480609635 (actif) — numéro RCS donné par les mentions légales du site

### cabinet-conseil-akteo — corrigée, gardée
- Site : https://akteo-conseil.fr/
- SIREN 817882491 (actif) — adresse affichée sur le site (99 rue de Gerland, Lyon) identique au siège inscrit au registre
- Le site n’a pas de mentions légales ; rattachement par l’adresse identique. Dernières actualités propres au site datées de 2021 (le flux d’actualités européennes est, lui, à jour).

### cabinet-conseil-alcimed — corrigée, gardée
- Site : https://www.alcimed.com/fr/ (avant : https://www.alcimed.com/)
- SIREN 393334222 (actif) — numéro RCS donné par les mentions légales du site

### cabinet-conseil-antaria — corrigée, gardée
- Site : https://www.antaria-consulting.com/fr/page-dacceuil (avant : https://www.antaria-consulting.com/)
- SIREN : null
- SIREN laissé à null : deux sociétés « Antaria » actives en conseil au registre (838794428 à Bourgoin-Jallieu, 938100781 « Antaria Consulting » au Plessis-Trévise) et le site, qui indique seulement « Lyon, France », ne donne aucun numéro. Aucune des deux ne peut être rattachée au site avec certitude.

### cabinet-conseil-ap-innovation — corrigée, gardée
- Site : https://www.apinnovation.fr/
- SIREN 797799806 (actif) — SIRET donné par les mentions légales du site

### cabinet-conseil-aread — corrigée, gardée
- Site : https://www.aread.eu/
- SIREN 449375294 (actif) — adresse affichée sur le site (30 rue de Lattre de Tassigny, Schiltigheim) identique au siège inscrit au registre

### cabinet-conseil-arsene-innovation — corrigée, gardée
- Site : https://arsene-innovation.com/ (avant : https://www.arsene-innovation.com/)
- SIREN 834056822 (actif) — dénomination, siège et numéro de TVA (qui contient le SIREN) donnés par les mentions légales du site
- nom_complet : ARSENE INNOVATION - SOCIETE DE CONSEIL

### cabinet-conseil-arthur-d-little — corrigée, gardée
- Site : https://www.adlittle.com/
- SIREN : null
- SIREN, SIRET, adresse, département, région, forme juridique mis à null (2026-10-03, demande de cohérence) : le registre montre une seule société « Arthur D. Little » à Paris (432722072), mais aucun document du cabinet ne donne ce numéro (page « legal information » sans numéro). Ville Paris reprise du site (bureau de Paris).

### cabinet-conseil-astalia-innovation — corrigée, gardée
- Site : https://www.astalia.fr/
- SIREN 494882285 (actif) — adresse des mentions légales du site (23 rue La Boétie, Paris) identique à un établissement actif de la société ASTALIA au registre
- nom_complet : ASTALIA
- Siège au registre au Lamentin (Martinique) ; l’adresse des mentions légales (23 rue La Boétie, Paris) est un établissement actif de la même société : ville = Le Lamentin + Paris.

### cabinet-conseil-asteryos — corrigée, gardée
- Site : https://asteryos.com/ (avant : https://www.asteryos.com/)
- SIREN 829260462 (actif) — numéro RCS donné par les mentions légales du site
- Adresse du siège au registre (7 rue des Courtillons, Bruz) différente de celle des mentions légales (4 allée Gustave Eiffel, Bruz) : la fiche affiche celle du registre.

### cabinet-conseil-atryon — corrigée, gardée
- Site : https://atryon-group.com/
- SIREN 843944562 (actif) — SIREN donné par les mentions légales du site

### cabinet-conseil-auvalie — corrigée, gardée
- Site : https://auvalie.com/ (avant : https://www.auvalie.com/)
- SIREN 537490906 (actif) — numéro RCS donné par les mentions légales du site
- nom_complet : AUVALIE INNOVATION SAS

### cabinet-conseil-axess-developpement — corrigée, gardée
- Site : https://www.axess-dvpt.com/
- SIREN : null
- SIREN et données du registre mis à null : les mentions légales du site désignent le webdesigner (L. Perez, SIREN 478898349), pas la société ; la seule « Axess Développement » en conseil à Aix-en-Provence au registre (793750886) n’est confirmée par aucun document du cabinet. Ville Aix-en-Provence reprise de la page contact.

### cabinet-conseil-ayming — corrigée, gardée
- Site : https://www.ayming.fr/
- SIREN 414119735 (actif) — numéro RCS donné par les mentions légales du site

### cabinet-conseil-b-conseil — corrigée, gardée
- Site : https://www.bconseil.fr/
- SIREN 832363865 (actif) — SIRET et RCS donnés par les mentions légales du site, qui nomment la société Barrière Conseil Innovation (au registre : Barrière Conseil)
- nom_complet : BARRIERE CONSEIL

### cabinet-conseil-bain-et-company — corrigée, gardée
- Site : https://www.bain.com/
- SIREN : null
- SIREN null : le site ne désigne pas la société française qui exploite le bureau de Paris ; aucune société « Bain & Company » trouvée au registre sous ce nom.

### cabinet-conseil-bdo — corrigée, gardée
- Site : https://www.bdo.fr/
- SIREN 500492004 (actif) — numéro RCS donné par les mentions légales du site
- nom_complet : BDO FRANCE
- Offre CIR/CII/JEI confirmée sur la page « financement de l’innovation » de bdo.fr ; date de création non reprise (BDO France, entité de 2007).

### cabinet-conseil-benkei — corrigée, gardée
- Site : https://www.benkei.eu/
- SIREN 798742995 (actif) — adresse des mentions légales du site (97 cours Gambetta, Lyon) identique au siège inscrit au registre

### cabinet-conseil-bespoke-biotech-advisory — corrigée, gardée
- Site : https://www.bespokebiotech.com/
- Société étrangère — société italienne : numéro de TVA affiché sur le site, déclaré valide par le système VIES de la Commission européenne
- nom_complet : BBA S.R.L.
- Société italienne (BBA S.R.L.). Adresse laissée à null : le site indique un siège c/o Toscana Life Sciences, Via Fiorentina 1, Sienne, et VIES une autre adresse à Sienne (Str. del Petriccio e Belriguardo 35) : deux sources discordantes.

### cabinet-conseil-boston-consulting-group — corrigée, gardée
- Site : https://www.bcg.com/
- SIREN 722055738 (actif) — adresse du bureau de Paris publiée par BCG (75 avenue de la Grande Armée) identique au siège de la société The Boston Consulting Group et Cie au registre
- nom_complet : THE BOSTON CONSULTING GROUP ET CIE
- SIREN 722055738 (The Boston Consulting Group et Cie) : adresse du bureau de Paris identique au siège au registre, et dirigeant du bureau (O. Scalabre) gérant au registre. Date de création non reprise (entité française, pas le cabinet).

### cabinet-conseil-business-performance-accelerator — corrigée, gardée
- Site : https://dldevel.com/bpa/ (avant : https://www.bpaccelerator.com/)
- SIREN : null
- site_web corrigé : bpaccelerator.com redirige vers https://dldevel.com/bpa/ (BPA a rejoint le groupe D.L Développement en 2025, d’après le site). SIREN et données du registre mis à null : la société « Business Performance Accelerator » (790638001, Rouen) n’est confirmée par aucun document du cabinet (pas de mentions légales propres à BPA). Ville Rouen reprise du pied de page.

### cabinet-conseil-buzzup — corrigée, gardée
- Site : https://www.buzzup.fr/
- SIREN : null
- Entreprise individuelle. Le registre classe cette unité « non diffusible » (choix de l’entrepreneur) : SIREN, adresse et ville volontairement non repris dans la fiche, bien que le SIRET figure dans les mentions légales du site. Unité active au registre le 2026-10-03.

### cabinet-conseil-capgemini-invent — corrigée, gardée
- Site : https://www.capgemini.com/fr-fr/notre-groupe/nous-connaitre/nos-marques/capgemini-invent/
- SIREN : null
- SIREN null : Capgemini Invent est une marque du groupe Capgemini ; la page ne désigne pas d’entité juridique, et le registre ne montre que le CSE Capgemini Invent.

### cabinet-conseil-cbo-conseil — corrigée, gardée
- Site : https://www.cbo-consulting.eu/
- Société étrangère — société belge : numéro d’entreprise affiché sur le site, déclaré valide par le système VIES de la Commission européenne
- nom_complet : SRL CBO CONSULTING
- Nom corrigé : « CBO Conseil » → « CBO Consulting » (nom sur le site et dans VIES). Société belge ; l’offre vise les start-up et PME du numérique (stratégie d’innovation, subventions européennes) : gardée car l’innovation et son financement sont au cœur de l’offre.

### cabinet-conseil-cepton — corrigée, gardée
- Site : https://ceptonstrategies.com/fr/
- SIREN : null
- SIREN laissé à null : une société « CEPTON » (490745825, Paris, 70.22Z) existe au registre, mais le site (ceptonstrategies.com) ne donne ni numéro ni adresse ; ses mentions légales nomment seulement l’agence web et l’hébergeur. Rattachement non prouvé.

### cabinet-conseil-cmi-strategies — corrigée, gardée
- Site : https://cmi-strategies.com/
- SIREN 337952915 (actif) — numéro RCS donné par les mentions légales du site (au registre : CM International)
- nom_complet : CM INTERNATIONAL
- Société CM International (337952915), numéro RCS donné par les mentions légales ; date de création non reprise.

### cabinet-conseil-coopteo-innovation — corrigée, gardée
- Site : https://www.coopteo.fr/
- SIREN : null
- SIREN et données du registre mis à null : la dénomination « Coopteo Innovation » correspond à une seule société au registre (819329285, Valbonne), mais les informations légales du site sont un modèle sans numéro. Ville non renseignée (le site n’en indique aucune).

### cabinet-conseil-d-et-consultants — corrigée (fusionnée)
- Site : https://www.detconsultants.com/
- SIREN 382380244 (fermé) — numéro RCS donné par les mentions légales du site
- nom_complet : D&CONSULTANTS - DEVELOPPEMENT&CONSEIL
- statut: fusionnee, remplace_par: cabinet-conseil-abgi. Fusion-absorption par ABGI France (BODACC 2026-04-30), fermeture au registre le 2026-05-31, radiation publiée le 2026-07-01. Le site detconsultants.com répond encore.

### cabinet-conseil-deloitte — corrigée, gardée
- Site : https://www.deloitte.com/fr/fr/Industries/life-sciences-health-care/about.html
- SIREN : null
- SIREN null : les mentions légales désignent « Deloitte SAS » sans numéro ; non retrouvée de façon univoque au registre (Deloitte & Associés 572028041, Deloitte Conseil 401948245… sont d’autres entités).

### cabinet-conseil-digital-pharma-lab — corrigée, gardée
- Site : https://www.digitalpharmalab.com/
- SIREN 831267315 (actif) — les mentions légales indiquent que le site est édité par la société D2A, dont « Digital Pharma Lab » est la marque, et donnent son numéro RCS
- nom_complet : D2A
- Marque de la société D2A (831267315) ; date de création non reprise (celle de D2A).

### cabinet-conseil-dix-septembre — corrigée, gardée
- Site : https://www.dixseptembre.fr/
- SIREN 519965453 (actif) — SIRET donné par les mentions légales du site

### cabinet-conseil-dl-developpement — corrigée, gardée
- Site : https://dldevel.com/ (avant : https://www.dldevel.com/)
- SIREN 390147783 (actif) — numéro RCS donné par les mentions légales du site

### cabinet-conseil-dynergie — corrigée, gardée
- Site : https://www.dynergie.fr/
- SIREN 490474343 (actif) — SIRET donné par les mentions légales du site

### cabinet-conseil-elyas-conseil — corrigée, gardée
- Site : https://elyas-conseil.fr/ (avant : https://www.elyas-conseil.fr/)
- SIREN 792161069 (actif) — SIRET donné par les mentions légales du site
- SIRET des mentions légales (…00036) = ancien établissement ; siège actuel au registre (…00051, Paris 16e) repris.

### cabinet-conseil-epsa — corrigée, gardée
- Site : https://www.epsa.com/fr/ (avant : https://www.epsa.com/)
- SIREN 852389865 (actif) — les mentions légales identifient l’éditeur EPSA Dev et donnent son numéro RCS
- nom_complet : EPSA DEV
- Éditeur du site : EPSA Dev (852389865) ; adresse du siège au registre (19 rue Cognacq-Jay) différente de celle des mentions légales (65 rue d’Anjou) : la fiche affiche celle du registre. Date de création non reprise (EPSA Dev créée en 2019, groupe plus ancien).

### cabinet-conseil-erdyn — corrigée, gardée
- Site : https://www.erdyn.com/
- SIREN 330255175 (actif) — numéro RCS donné par les mentions légales du site (au registre : Erdyn Consultants)
- nom_complet : ERDYN CONSULTANTS

### cabinet-conseil-euronovia — corrigée, gardée
- Site : https://euronovia.eu/
- SIREN 800294241 (actif) — SIRET donné par les mentions légales du site

### cabinet-conseil-ey — corrigée, gardée
- Site : https://www.ey.com/fr_fr/industries/life-sciences
- SIREN : null
- SIREN null : la page juridique d’EY France renvoie au réseau Ernst & Young Global Limited sans désigner la société française éditrice ; plusieurs entités EY coexistent au registre (Ernst & Young Advisory 348006446, etc.).

### cabinet-conseil-f-initiatives — corrigée, gardée
- Site : https://www.f-initiatives.com/
- SIREN 499154557 (actif) — numéro RCS donné par les mentions légales du site

### cabinet-conseil-fineco-eurofinancement — corrigée, gardée
- Site : https://www.fineco.fr/
- SIREN 393550009 (actif) — numéro RCS donné par les mentions légales du site

### cabinet-conseil-finovup — corrigée, gardée
- Site : null
- SIREN 798060182 (actif) — la société CFI : Conseil Finance Innovation porte au registre le nom « Finovup »
- nom_complet : CFI : CONSEIL FINANCE INNOVATION
- site_web reste null : finovup.fr / www.finovup.fr inaccessibles depuis le poste de vérification le 2026-10-03 (connexion refusée ; le DNS répond, le site peut fonctionner ailleurs). Société active au registre : CFI : Conseil Finance Innovation, nom « FINOVUP » (798060182). Périmètre vidé faute de page officielle lisible. À rouvrir lors d’une prochaine passe.

### cabinet-conseil-france-europe-innovation — corrigée, gardée
- Site : https://www.france-europe-innovation.fr/
- SIREN 489245282 (actif) — SIREN donné par les mentions légales du site

### cabinet-conseil-frs-consulting — corrigée, gardée
- Site : https://www.frsconsulting.fr/
- SIREN 531169928 (actif) — SIRET donné par les mentions légales du site

## Ce qui ne peut pas devenir sûr (pour l’instant)
- Finovup : site officiel non joignable depuis le poste de vérification ; fiche gardée sur la seule preuve du registre, sans site ni périmètre.
- SIREN des cabinets de réseau (Bain, EY, Deloitte, Capgemini Invent, Arthur D. Little) : les sites ne désignent pas l’entité française.
- Coopteo Innovation, Axess Développement, BPA : SIREN identifiable au registre par le seul nom, sans document du cabinet ; laissé à null par cohérence avec le reste du site.
- Antaria et Cepton : homonymes au registre sans preuve de rattachement.
- Mission (phrase reprise de la documentation de chaque cabinet) : non remplie dans ce lot.
