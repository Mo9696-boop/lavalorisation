# Animation nationale, lot 1 : réseaux professionnels nationaux (passe du 2 octobre 2026)

Périmètre : les associations et réseaux nationaux qui animent le métier de la valorisation et du transfert en France (prompt `PROMPT-RECHERCHE-ANIMATION-ORIENTATION.md`, lot 1). Le lot 2 (portails, cartographies, orientation et carrière) est traité à part.

Méthode : pour chaque structure, site officiel ouvert (accueil, présentation, mentions légales), registre consulté (recherche-entreprises.api.gouv.fr, lien annuaire-entreprises en source), logo pris sur le site officiel et regardé. Toutes les sources : `consulte_le: 2026-10-02`, `derniere_verification: 2026-10-02`.

Contrôle : `npx astro check` donne 0 erreur et 0 avertissement (1 indice préexistant dans scripts/couleurs.mjs). Les fiches s'affichent sous `/ecosysteme/animation-nationale/reseaux-et-portails` (type `organisme`).

## Règles appliquées

- **Correspondance des champs du format A** (le schéma n'a pas de champ `public` ni `services`) : `public` va dans `perimetre`, préfixé « Public : » ou « Membres : » ; `services` va dans `voies_valorisation` ; `rubrique` n'est pas reprise (toutes ces fiches sont des réseaux professionnels).
- **SIREN** : repris seulement quand le site le publie, ou quand la dénomination ET l'adresse du registre concordent avec le site. Un rapprochement sur le seul nom reste en `notes` (cas de LES France).
- **Date de création** : la date du registre (inscription au répertoire SIRENE) quand rien ne la contredit ; la date du site quand il en donne une précise ; vide en cas de désaccord ou de date conventionnelle (1900-01-01).
- **Adresse** : siège au registre. Un écart avec les mentions légales est décrit en `notes`.
- **Chiffres** : aucun n'entre dans `chiffres` (le schéma exige une année et aucune page ne date les siens). Ils sont cités dans `ecosysteme` ou `notes`, avec la mention « non daté ».
- **Direction** : non reprise, comme pour les Carnot. Pas d'e-mail ni de téléphone nominatif.
- **Département** : vide partout (le déduire du code postal serait une inférence).

## 1. Fiches vérifiées et complétées (2)

| id | Ce qui change |
|---|---|
| organisme-reseau-curie | La fiche ne portait que le nom. Ajout de : nom complet, SIREN 393702956, SIRET, siège (28 rue Vignon), date SIRENE, nature, téléphone, LinkedIn, mission, écosystème, 10 services, 6 sources. Écart de siège (mentions légales : c/o AMUE, bd Saint-Michel) noté. |
| organisme-pepite-france | Revérifiée. Ajout de : public, mission reformulée sur le texte du site, écosystème, services, e-mail et téléphone de contact des mentions légales (éditeur : Fondation FNEGE). Pas de SIREN propre : la structure porteuse n'est pas indiquée. Le compte de 31 Pépite (vu le 29/09) n'apparaît plus dans le texte statique de l'accueil. |

## 2. Fiches créées (11)

| id | Nom | Pourquoi elle entre | SIREN | Statut |
|---|---|---|---|---|
| organisme-reseau-satt | Réseau SATT (Association des SATT) | Tête de réseau des 13 SATT | 804369304 | a-verifier |
| organisme-french-institutes-of-technology | FIT | Association des 8 IRT et 7 ITE | 818280927 | incomplet |
| organisme-association-des-instituts-carnot | AiCarnot (Le Réseau des Carnot) | Coordonne les 39 instituts Carnot | 494957020 | incomplet |
| organisme-reseau-cti | Réseau CTI | Tête de réseau des 12 CTI et 3 CPDE | 381131077 | incomplet |
| organisme-retis | RETIS | Réseau des technopoles, CEEI et incubateurs de la recherche publique | 429720204 | a-verifier |
| organisme-afcrt | AFCRT | Tête de réseau des CRT et CDT labellisés par le MESR | 817701923 | incomplet |
| organisme-afpc | AFPC | Tête de réseau des pôles de compétitivité | 802547125 | a-verifier |
| organisme-anrt | ANRT | Réseau public-privé de la recherche, gère la Cifre | 784668717 | incomplet |
| organisme-les-france | LES France | Association du licensing et du transfert de technologie (statuts, art. II) | vide (voir § 4) | a-verifier |
| organisme-aspie | ASPIE (ex-ASPI) | Spécialistes PI en entreprise et en organisme public de recherche | 912019577 | incomplet |
| organisme-astp | ASTP | Association européenne du transfert ; le Réseau C.U.R.I.E. et le Réseau SATT siègent à son comité des associations nationales | sans objet (Pays-Bas) | incomplet |

## 3. Écartées

| Candidat | Raison |
|---|---|
| France Clusters | Sa présentation porte sur les clusters industriels et l'« industrie circulaire », pas sur la recherche ni sur le transfert. |
| France Biotech | Association d'entrepreneurs HealthTech ; sa page d'accueil ne mentionne ni la valorisation de la recherche publique ni les structures de transfert. |
| CNCPI | Organisme représentatif des conseils en propriété industrielle (profession réglementée) ; son site ne mentionne ni la valorisation ni la recherche publique. |
| Udice, France Universités | Aucun réseau dédié à la valorisation trouvé. |
| Innovalo | Les registres ne montrent qu'une plateforme technologique de lycée (Chaumont) et une société informatique : pas de réseau national. |
| EARTO, EBN, IASP | Non traités séparément. EBN et IASP sont représentés en France par RETIS. EARTO (organismes de recherche technologique) est hors du métier de la valorisation. |

## 4. À confirmer

- **LES France, SIREN.** Le registre contient une association « LES FRANCE », SIREN 390125037, 76 rue de la Pompe, 75016 Paris, inscrite en 1976. Le site ne publie ni numéro ni adresse ; les statuts disent seulement « siège à Paris ». Le rapprochement repose sur le seul nom : à confirmer avant de le reprendre.
- **Réseau SATT.** La page « Le Réseau SATT » dit 13 SATT, l'accueil en liste 12. Siège : c/o Ouest Valorisation à Rennes dans les mentions légales, 94 rue Saint-Lazare à Paris au registre.
- **RETIS.** L'accueil dit 80 membres, « Qui sommes-nous » près de 100 structures. La date de création reste vide : « plus de 30 ans » selon le site, 2000 au registre.
- **AFPC.** Le site paraît en partie ancien et se contredit sur la présidence (Jean-Luc Beylat ou Christian Deleuze). Les mentions légales ne nomment pas l'éditeur.
- **AFCRT.** Création en 2002 selon le site, 2016 au registre (date d'inscription). Code postal 31030 sur le site, 31400 au registre.
- **FIT.** Adresse : 1 mail des 20 000 Lieues dans les mentions légales, allée du Chaffault au registre (même commune).
- **ANRT.** La date de création est conventionnelle au registre. Le volet Cifre recoupe peut-être le lot 2 (orientation-carrière) : une seule fiche à garder.
- **Pépite France.** La structure juridique porteuse n'est pas connue (le site est édité par la Fondation FNEGE).

## 5. Logos

Ajoutés dans `public/logos/` et décrits dans `scripts/logos-provenance.json` : organisme-reseau-satt.png, organisme-french-institutes-of-technology.png, organisme-association-des-instituts-carnot.jpg (149 px seulement), organisme-reseau-cti.svg, organisme-retis.png, organisme-afpc.png, organisme-anrt.png (150 px seulement), organisme-les-france.png, organisme-aspie.png.

Refusés (section `refuses`) : AFCRT (lettres blanches seulement) et ASTP (mot-symbole blanc). Les logos du Réseau C.U.R.I.E. et de Pépite France étaient déjà en place et n'ont pas été changés.

## 6. Pages consultées le 2026-10-02

- curie.asso.fr : accueil, /reseau-curie/qui-sommes-nous/nos-actions, /reseau-curie/les-membres/adherer-au-reseau-curie, /node/21 (mentions légales)
- pepite-france.fr : accueil, /mentions-legales-pepite-france/
- satt.fr : accueil, /le-reseau-satt/, /mentions-legales/
- french-institutes-technology.fr : accueil, /lassociation-fit, /mentions-legales, /les-irt-ite/
- lereseaudescarnot.fr (ancien instituts-carnot.eu) : accueil, /fr/le-reseau, /fr/mentions-legales-statuts
- reseau-cti.com : accueil, /le-reseau-cti/presentation-missions/, /mentions-legales/, /les-cti/annuaire-des-cti-et-cpde/
- retis-innovation.fr : accueil, /qui-sommes-nous/, /mentions-legales/, /annuaire/
- afcrt.com : accueil, /qui-sommes-nous/, /mentions-legales/
- afpc.eu : /fr, /fr/a-propos, /fr/la-gouvernance, /fr/pages/legales-mentions, /fr/les-poles
- anrt.asso.fr : accueil, /fr/qui-sommes-nous-85, /fr/mentions-legales-36805, /fr/le-dispositif-cifre-7844
- les-france.org : accueil, /les-france, /les-statuts, /mentions-legales, /contact
- aspie-pi.fr (et aspi-asso.fr) : accueil, /association/, /contact/, /mentions-legales/
- astp4kt.eu : accueil, /about, /about/contact, /about/naac
- cncpi.fr, france-biotech.fr, franceclusters.fr : accueil (pour les exclusions)
- recherche-entreprises.api.gouv.fr : 393702956, 804369304, 818280927, 494957020, 381131077, 429720204, 817701923, 802547125, 784668717, 912019577, 390125037 ; recherches par nom pour LES France, France Clusters, France Biotech, Innovalo
