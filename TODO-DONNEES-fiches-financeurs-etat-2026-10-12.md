# Fiches financeurs INPI, ANRS MIE, DGFiP — compte rendu (2026-10-12)

Trois fiches créées dans `src/data/organisations/`, sur le modèle de `financeur-inca.yaml`
(`type: financeur`, `section: financement`, `statut: active`, `tier: 1`,
`statut_donnees: incomplet`, `derniere_verification: 2026-10-12`). Toutes les pages ont
été lues le 2026-10-12. Rien n'a été téléchargé, aucun formulaire rempli.

## 1. `financeur-inpi` — INPI (Institut national de la propriété industrielle)

| Champ | Valeur | Source (consultée le 2026-10-12) |
|---|---|---|
| nom, nom_complet, sigle | INPI / Institut national de la propriété industrielle | inpi.fr, mentions légales |
| siren | 180080012 | registre recherche-entreprises (actif) |
| siret | 18008001200248 (siège) | registre ; même adresse que les mentions légales |
| adresse | 15 rue des Minimes, CS 50001, 92677 Courbevoie Cedex | https://www.inpi.fr/mentions-legales |
| ville | Courbevoie | mentions légales |
| telephone | +33 1 56 65 89 98 | mentions légales |
| nature | Établissement public autofinancé ; catégorie juridique 7382 | page Missions & stratégie ; registre |
| rattachement | Ministère chargé de la propriété industrielle (tutelle) | https://www.inpi.fr/decouvrir-inpi/missions-et-strategie/missions-et-strategie |
| site_web | https://www.inpi.fr/ | — |
| page_utile | page « Les solutions de financement de la propriété intellectuelle » | https://www.inpi.fr/nos-solutions/financer-sa-propriete-intellectuelle/solutions-de-financement-de-propriete-intellectuelle |
| perimetre | titres de PI ; Pass PI (50 %, jusqu'à 3 000 €) ; prédiagnostic gratuit ; accompagnement start-up/PME | pages Missions et Solutions de financement |
| mission | rédigée (2 phrases) | d'après la page Missions & stratégie |
| direction | Jean-Marc Le Parco, directeur général par intérim, directeur général délégué | https://www.inpi.fr/decouvrir-inpi/notre-organisation/gouvernance (organigramme au 1er octobre 2026) |
| stades | detection-protection, incubation, creation-amorcage | stades des 4 dispositifs INPI de l'annuaire |
| domaines | propriété intellectuelle | — |

Laissés vides : `date_creation` (le site dit « depuis plus de 70 ans », le registre date
l'unité de 1983 : pas une date de naissance fiable) ; `effectif` (« plus de 800 », pas un
nombre exact) ; `email`, `linkedin`, `departement`, `ecosysteme`, `chiffres` (non publiés
sous une forme exploitable sur les pages lues).

## 2. `financeur-anrs-mie` — ANRS Maladies infectieuses émergentes

| Champ | Valeur | Source (consultée le 2026-10-12) |
|---|---|---|
| nom, nom_complet, sigle | ANRS MIE / ANRS Maladies infectieuses émergentes | https://anrs.fr/mentions-legales/ |
| adresse | PariSanté Campus, 2 rue d'Oradour-sur-Glane, 75015 Paris | mentions légales |
| ville | Paris | mentions légales |
| date_creation | 2021 | https://anrs.fr/qui-sommes-nous/lagence-en-bref/ (« née en 2021 » de la fusion ANRS + REACting) |
| nature | Agence autonome de l'Inserm | https://anrs.fr/qui-sommes-nous/organisation-gouvernance/ |
| rattachement | Inserm ; tutelle des ministères chargés de la Recherche et de la Santé | page Organisation et gouvernance |
| site_web / page_utile | https://anrs.fr/ / https://anrs.fr/financements/ | — |
| perimetre | projets et contrats d'initiation ; infrastructures, chaires ; jeunes chercheurs ; colloques et publications | https://anrs.fr/financements/ |
| mission | rédigée (2 phrases) | pages Financements et L'agence en bref |
| effectif | 146 (collaborateurs, chiffres clés 2025) | L'agence en bref |
| chiffres (2025) | 49 M€ issus de la subvention d'État ; 34,4 M€ investis dans 67 projets financés par AAP | L'agence en bref |
| direction | Yazdan Yazdanpanah (directeur) ; Hervé Raoul (directeur adjoint) | Organisation et gouvernance |
| stades | recherche | dispositifs ANRS MIE de l'annuaire |
| domaines | maladies infectieuses, VIH/sida, hépatites virales, tuberculose | L'agence en bref |

Laissés vides : `siren` et `siret` — le registre ne contient aucune unité active au nom de
l'ANRS MIE (c'est une agence autonome de l'Inserm, SIREN Inserm 180036048) et l'ancienne
Agence nationale de recherches sur le sida (SIREN 180089385) y figure comme cessée ;
`telephone`, `email`, `linkedin`, `departement`, `ecosysteme` (non trouvés).
Remarque : la page d'accueil anrs.fr a une fois renvoyé un contrôle anti-robot ; il n'a pas
été contourné, les pages internes se sont ouvertes normalement.

## 3. `financeur-dgfip` — DGFiP (Direction générale des Finances publiques)

| Champ | Valeur | Source (consultée le 2026-10-12) |
|---|---|---|
| nom, nom_complet, sigle | DGFiP / Direction générale des Finances publiques | https://www.impots.gouv.fr/mentions-legales |
| siren / siret | 130004955 / 13000495500014 | mentions légales impots.gouv.fr, annuaire de l'administration et registre : identiques |
| adresse | Bâtiment Colbert, 139 rue de Bercy, 75012 Paris | annuaire de l'administration (« Lieu ») et registre |
| telephone | 01 40 04 04 04 | mentions légales et annuaire de l'administration |
| rattachement | Ministère de l'Action et des Comptes publics | https://lannuaire.service-public.gouv.fr/gouvernement/80515340-0ad9-4293-9348-35d7eb005fc7 |
| nature | Direction d'administration centrale ; catégorie juridique 7120 | annuaire ; registre |
| site_web | https://www.impots.gouv.fr/ (site géré par la DGFiP) | mentions légales |
| page_utile | « Puis-je prétendre au crédit impôt recherche ? » | https://www.impots.gouv.fr/professionnel/questions/puis-je-pretendre-au-credit-impot-recherche |
| perimetre | CIR (formulaire 2069-A-SD) ; CII des PME ; législation, gestion et contrôle fiscal | page CIR ; organigramme de l'annuaire |
| mission | rédigée (2 phrases) | annuaire (organisation) et page CIR |
| direction | Amélie Verdier, directrice générale | annuaire de l'administration |
| stades | recherche, creation-amorcage, industrialisation | stades des dispositifs CIR et CII |

Laissés vides : `date_creation` (le registre date l'unité du 3 avril 2008, mais le décret sur
Légifrance et la page economie.gouv.fr/dgfip — site indiqué par l'annuaire — ont répondu
« 403 » et n'ont pas pu être lus : pas de seconde source) ; `email`, `linkedin`,
`departement`, `domaines`, `effectif`, `chiffres`, `ecosysteme`.
Adresse : les adresses postales Cedex diffèrent selon le service (75574 dans les mentions
légales, 75572 dans l'annuaire) ; c'est l'adresse du lieu, commune à l'annuaire et au
registre, qui a été retenue.

## Dispositifs reliés (`src/data/dispositifs/`)

Seules les lignes `operateur` et `financeurs` ont changé ; `operateur_nom` et
`financeurs_noms` sont restés tels quels.

| Fichier | operateur | financeurs ajouté |
|---|---|---|
| inpi-alliance-pi.yaml | financeur-inpi | financeur-inpi |
| inpi-pass-pi.yaml | financeur-inpi | financeur-inpi |
| inpi-prediagnostic-pi.yaml | financeur-inpi | financeur-inpi |
| inpi-programme-start-up.yaml | financeur-inpi | financeur-inpi |
| anrs-mie-aap-generique-vih-ist-hepatites-tuberculose.yaml | financeur-anrs-mie | financeur-anrs-mie |
| anrs-mie-allocations-maladies-infectieuses-emergentes.yaml | financeur-anrs-mie | financeur-anrs-mie |
| dgfip-credit-impot-recherche.yaml | financeur-dgfip | — (financeurs_noms = « État ») |
| dge-credit-impot-innovation.yaml | financeur-dgfip | — (financeurs_noms = « État ») |

Non reliés (operateur_nom différent) : `dgfip-jei.yaml` (« Administration fiscale et
Urssaf ») et `dgfip-reduction-impot-ir-pme.yaml` (« Administration fiscale »).

## Vérifications

- `npx astro check` : 0 erreur, 0 avertissement.
- `/organisation/financeur-inpi`, `/organisation/financeur-anrs-mie`,
  `/organisation/financeur-dgfip` : 200 sur le serveur d'aperçu (port 3700). Les pages
  dispositifs reliées répondent aussi 200 et affichent le lien vers la fiche.
- `src/data/operateurs/page.yaml` non modifié : sur /financement/operateurs, les tuiles
  INPI et ANRS et la mention DGFiP ne deviennent cliquables qu'une fois ce fichier mis à jour.
