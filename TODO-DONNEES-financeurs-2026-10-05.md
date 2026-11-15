# Changelog données — opérateurs et financeurs (lot 7 financement), 2026-10-05

Consignes : PRODUCT.md (règle zéro) et CONSIGNE-ZERO-A-VERIFIER.md. Point de départ : dossier documentaire « Financement — opérateurs et financeurs » (piste, pas preuve). Chaque valeur des fiches a été relue le 2026-10-05 sur le site officiel de l'organisation (accueil, pages de financement, mentions légales) et, pour les personnes morales françaises, au registre (recherche-entreprises.api.gouv.fr). `consulte_le` = 2026-10-05 partout.

## Bilan
- 31 fiches créées : 28 `financeur`, 3 `investisseur`. Toutes `tier: 1`, `section: financement`, `derniere_verification: 2026-10-05`.
- 25 `statut_donnees: complet`, 6 `incomplet` : AID et Mayotte (sans SIREN), Corse, Martinique et Mayotte (sans mission), FEI et EIC Fund (sans ville publiée). Aucune fiche `a-verifier`.
- Fiches existantes gardées telles quelles (non modifiées) : `organisme-bpifrance`, `organisme-reseau-satt`.
- 24 logos ajoutés dans `public/logos/`, provenance dans `scripts/logos-provenance-financeurs.json` (avec la liste des logos non récupérés).
- Index de rattachement pour les dispositifs : `scratchpad/financement/lot-7/operateurs-index.json` (33 entrées : les 31 fiches + Bpifrance + Réseau SATT).
- `npx astro check` : 0 erreur.

## Règles appliquées
- SIREN / SIRET (siège) / adresse : renseignés seulement si (a) le numéro figure dans un document de l'organisation (mentions légales) ou (b) la dénomination ET l'adresse publiées par le site sont identiques à celles du registre. Sinon `null`.
- `region` : « National » pour les opérateurs nationaux et les investisseurs nationaux ; nom de la région pour les Régions et AD Normandie ; `null` pour les organismes de l'Union européenne (note « Union européenne. »).
- `mission` : 1 ou 2 phrases neutres reformulées d'après le site de l'organisation ; `null` quand le site ne décrit aucune aide à l'innovation ou à la recherche.
- `stades` : seulement quand les pages de l'organisation nomment l'étape ; sinon `[]`.
- `date_creation` : seulement quand le site la donne sans contradiction avec le registre.
- `notes` : faits sourcés seulement ; aucun doute affiché.

## Fiches créées

### Opérateurs nationaux (5)
- `financeur-sgpi` — complet. SIREN 130019201 : dénomination + adresse (Hôtel de Cassini, 32 rue de Babylone) identiques entre info.gouv.fr et le registre. Pas de site propre : `site_web` = sa page info.gouv.fr. Pas de logo propre.
- `financeur-anr` — complet. SIREN 130002504 : adresse 86 rue Regnault identique (mentions légales / registre). `date_creation` mise à null : le site dit 2005 (GIP), le registre date l'EPA de 2006 → conflit. Chiffres 2025 : budget d'intervention 1,2 Md€, préciput 236,2 M€.
- `financeur-ademe` — complet. SIREN 385 290 309 cité dans les mentions légales. Site bloquant curl (403) : pages lues dans le navigateur. Logo non récupéré (téléchargement bloqué). Chiffres non retenus en `chiffres` (8,4 Md€ France 2030, 801 M€ Fonds chaleur, 400 M€ ADEME Investissement) : aucune année publiée ; 8,4 Md€ cité dans `notes`.
- `financeur-caisse-des-depots` — complet. SIREN 180020026 : adresse 56 rue de Lille identique (mentions légales / registre). La Banque des Territoires n'a PAS de fiche séparée : c'est « l'un des cinq métiers de la Caisse des Dépôts » (même personne morale, même SIREN) ; elle figure en alias dans l'index.
- `financeur-aid` — incomplet. Service du ministère des Armées, aucune unité légale propre trouvée au registre → SIREN/SIRET/adresse null. Date de création 2018-09-01 (page de présentation). Écart de libellé : l'AID se dit « organisation du ministère à compétence nationale », l'ANR la décrit comme « service à compétence nationale rattaché à la DGA » ; la fiche reprend le libellé de l'AID. Le dossier disait ASTRID Maturation « financé par l'AID » : la page ANR dit « en partenariat avec l'AID » → c'est cette formule qui est reprise. Pas de logo propre (logo du ministère).

### Union européenne (5) — region null, note « Union européenne. »
- `financeur-commission-europeenne` — complet.
- `financeur-eic` — complet. Chiffres du programme de travail 2026 : Pathfinder 262 M€, Transition 100 M€, Accelerator 634 M€, STEP Scale Up 300 M€.
- `financeur-erc` — complet. Créé en 2007.
- `financeur-bei` — complet. Créée en 1958, à Luxembourg depuis 1968. Les montants de juin 2026 du dossier (7,9 Md€) n'ont pas été repris (communiqué non rouvert).
- `financeur-fei` — incomplet (ville non publiée sur les pages lues). Logo : seule une version blanche existe sur eif.org → non retenu.

### Investisseurs (3)
- `investisseur-ademe-investissement` — complet. SIREN 844 684 183 cité dans les mentions légales (RCS Nanterre). Date de création = date d'immatriculation du registre (2018-12-17).
- `investisseur-eic-fund` — incomplet. Fonds de droit privé, Commission européenne actionnaire. Pas de logo distinct.
- `investisseur-france-angels` — complet. SIREN 440670719 : adresse 16 rue de Turbigo identique. Chiffres 2025 (page « La Fédération ») : 67,2 M€ investis, 439 opérations, 50 réseaux.

### Agence régionale (1)
- `financeur-ad-normandie` — complet. SIRET 200 006 500 00025 cité dans les mentions légales. Rôle financier prouvé (« Financer vos projets grâce aux soutiens financiers Impulsions »). `date_creation` null : le site dit 2016, le registre 2006 → conflit.
- Aucune autre agence régionale ajoutée : le dossier n'en documentait pas d'autre. Les agences déjà présentes (Grand E-Nov, Dev'Up, ADIM, Eurasanté, type `agence-innovation`) n'ont pas été touchées.

### Régions et collectivités (17)
SIREN/SIRET via le registre, preuve par numéro ou par adresse identique :
- Île-de-France 237500079 (adresse), Auvergne-Rhône-Alpes 200053767 (adresse), Bourgogne-Franche-Comté 200053726 (adresse), Centre-Val de Loire 234500023 (adresse), Collectivité de Corse 200076958 (adresse), Grand Est 200052264 (adresse), Hauts-de-France 200053742 (adresse), Normandie 200053403 (numéro dans les mentions légales), Nouvelle-Aquitaine 200053759 (numéro dans les mentions légales), Occitanie 200053791 (adresse), Pays de la Loire 234400034 (adresse), Provence-Alpes-Côte d'Azur 231300021 (adresse), Guadeloupe 239710015 (adresse ; registre « Conseil régional de la Guadeloupe »), Martinique 200055507 (adresse), Guyane 200052678 (adresse ; le SIRET imprimé dans les mentions légales du site a 13 chiffres, le SIRET retenu est celui du registre), La Réunion 239740012 (adresse).
- `financeur-region-mayotte` — incomplet. SIREN mis à null : la dénomination « Département-Région de Mayotte » est identique au registre (229850003), mais l'adresse publiée (Hôtel du Département, 97645 Mamoudzou Cedex) ne correspond pas à celle du registre (Immeuble Sana, rue du Commerce) → règle non remplie.
- Missions mises à null (aucune page d'aide à l'innovation/recherche trouvée sur le site officiel) : Collectivité de Corse, Collectivité Territoriale de Martinique, Mayotte.
- Stades renseignés seulement là où la page les nomme : Île-de-France (amorçage, industrialisation : Fonds Île-de-France Réindustrialisation), Centre-Val de Loire (recherche), Hauts-de-France (maturation : Start-AiRR), Nouvelle-Aquitaine (création-amorçage), Occitanie (recherche), Guyane (recherche).
- Chiffre retenu : Innov'up, capacité d'intervention 40 M€ en 2026 (communiqué Région du 9 avril 2026). Non retenus faute d'année ou de précision : Pays de la Loire « 300 M€ d'ici 2028 », France 2030 Pays de la Loire 17,6 M€ (cité en `ecosysteme`).

## Exclus (pas de fiche)
- **Région Bretagne** : site bretagne.bzh protégé par une vérification anti-robots (Cloudflare) qui n'a pas pu être passée, ni en lecture automatique ni dans le navigateur ; aucune page officielle lisible → pas de site, pas d'adresse publiée pour confirmer le SIREN (le registre donne REGION BRETAGNE, 233500016, 283 avenue du Général Patton, Rennes). À créer dès que le site sera lisible.
- **INPI** : le dossier lui-même ne confirme aucun rôle de financeur ; hors périmètre.
- **Banque des Territoires** : pas de fiche séparée (métier de la Caisse des Dépôts, même personne morale) → alias de `financeur-caisse-des-depots`.
- **Fonds gérés par Bpifrance** (French Tech Seed, Deep Tech 2030, Bpifrance Amorçage Industriel, InnoBio 3) : ce sont des véhicules ou dispositifs de Bpifrance, pas des organisations distinctes → à traiter comme dispositifs avec `operateur: organisme-bpifrance`.
- **Fonds et dispositifs régionaux** (Breizh Up, Fonds Île-de-France Réindustrialisation, Sud Investissement) : dispositifs de Région, cités dans le `perimetre` des Régions concernées (sauf Breizh Up, Bretagne exclue).
- **Join Capital Fund III** : fonds privé étranger, simple bénéficiaire d'un engagement du FEI ; hors annuaire.
- **Bpifrance, Réseau SATT** : fiches existantes, non dupliquées, non modifiées.

## Logos
- Retenus (24) : voir `scripts/logos-provenance-financeurs.json`. Planche de contrôle regardée à l'œil : versions blanches écartées (FEI, Occitanie, Île-de-France standard, pied de page Corse) ; variantes événementielles Hauts-de-France (10 ans, rev3) écartées au profit du logo standard ; Île-de-France : seul le logo d'en-tete « 50 ans » est lisible sur fond clair, c'est celui-ci qui est retenu.
- Non récupérés (monogramme) : ADEME et Région Normandie (téléchargement bloqué, 403), Occitanie (texte blanc), FEI (version blanche seule), SGPI, AID, EIC Fund (pas de logo propre).

## Ce qui ne peut pas devenir sûr pour l'instant
- Région Bretagne (site illisible), SIREN de Mayotte (adresse divergente), SIREN de l'AID (pas d'unité légale propre), missions de Corse, Martinique et Mayotte (aucune page d'aide à l'innovation sur leur site).
