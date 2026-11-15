# Transfert appliqué : Carnot, IRT, ITE, CTI, CRITT (passe du 28-29 septembre 2026)

Point de départ : trois récapitulatifs produits par un autre outil (lot 1 = Carnot 1-20, lot 2 = Carnot 21-39, lots 3-5 = IRT, ITE, CTI, CRITT). Cet outil n'avait ouvert aucun site officiel ni aucun registre. Ses récapitulatifs ont donc servi de pistes, et chaque valeur reprise ici a été revérifiée à la source : fiche de la tête de réseau, site officiel ouvert, registre (recherche-entreprises.api.gouv.fr, annuaire-entreprises). Sources consultées le 2026-09-28 (`consulte_le: 2026-09-28`).

Contrôles : `npx astro check` donne 0 erreur et 0 avertissement ; `npm run build` passe. Les pages `/ecosysteme/transfert-applique/instituts-carnot` (39 fiches), `/irt-et-ite` (15) et `/critt-et-centres-techniques` (16) affichent les fiches.

## Règles appliquées

- **Pas de SIREN pour un Carnot.** Carnot est un label. Quand le label n'a qu'un seul établissement de rattachement, celui-ci est inscrit en `chef_de_file`. Le SIREN d'un éventuel porteur ne va qu'en `notes`.
- **Département vide partout.** Le déduire du code postal serait une inférence (règle déjà appliquée aux SATT).
- **Date de création vide pour les CTI.** Le registre affiche pour eux une date conventionnelle (1900-01-01) ou une date d'enregistrement, qui n'est pas la date de création du centre.
- **Chiffres clés des Carnot non repris** (ETP, doctorants, budget) : la page source ne donne pas leur année, alors que le schéma l'exige.
- **Aucune direction ni aucun e-mail nominatif repris.** Les contacts de la tête de réseau sont nominatifs et parfois datés.

## 1. Instituts Carnot (39 fiches mises à jour)

**Rempli pour chaque fiche :**
- `site_web` : site ouvert et fonctionnel ;
- `ville` : ville de l'adresse de contact de la tête de réseau ;
- `nature` : « Label Carnot (sans personnalité morale propre) » ;
- `ecosysteme` : établissements de rattachement tels que la tête de réseau les liste ;
- `domaines` : secteurs économiques principaux, sans la rubrique « Et aussi » ;
- `label` : Carnot 4, 2020 ;
- `sources` : fiche de l'institut, liste des 39, communiqué MESRI/ANR du 7 février 2020, page de l'appel Carnot 2026, site officiel ;
- `notes` ;
- `derniere_verification` = 2026-09-28.

**Label.** Le communiqué ANR/MESRI du 7 février 2020 (https://anr.fr/fileadmin/documents/2020/CP_-_annonce_Carnot_4.pdf) a été relu. Il labellise 37 instituts « pour 4 ans ». Inria et Eau & Environnement ont une période probatoire de 18 mois. L'issue de cette période n'a pas été trouvée, mais les deux restent listés par la tête de réseau. `label_valide_jusqu_a` reste null.

**Appel Carnot 2026.** Il est clos depuis le 9 avril 2026. L'ANR n'a publié que la liste des consortiums recevables (29 mai 2026), pas les résultats. **À reprendre sur les 39 fiches dès la publication.**

**Chef de file** (un seul établissement de rattachement) :
- AP-HP ;
- CEA-Leti et CEA-List (CEA) ;
- Cetim ;
- Clim'adapt (Cerema) ;
- les deux Carnot IFPEN (IFP Energies nouvelles) ;
- Ingénierie@Lyon (GIE Ingénierie@Lyon) ;
- Inria ;
- Institut du Cerveau ;
- Pasteur MS (Institut Pasteur) ;
- PolyNat (CNRS) ;
- Voir et Entendre (FCS Voir et Entendre).

Les autres Carnot ont plusieurs établissements de rattachement, que la source ne hiérarchise pas : `chef_de_file` reste null.

**Écarts entre le lien déclaré par la tête de réseau et le site retenu :**
| Fiche | Lien déclaré | Retenu |
|---|---|---|
| carnot-chimie-balard-cirimat | www.carnot-chimie-balard-cirimat.fr (404) | https://carnot-chimie-balard-cirimat.fr/ |
| carnot-mica | www.carnot-mica.com (page par défaut du serveur) | https://www.carnot-mica.fr/ (domaine de l'e-mail de contact) |
| carnot-curie-cancer | techtransfer.institut-curie.org (certificat expiré) | https://curie.fr/le-transfert-de-technologies-linstitut-curie |
| carnot-calym | experts-recherche-lymphome.org/calym/ | https://calym.org/ (cible de la redirection) |
| carnot-ifpen-transports-energie | ancienne arborescence IFPEN | page Carnot IFPEN Transports Energie (cible de la redirection) |
| carnot-institut-du-cerveau | institutducerveau-icm.org | https://institutducerveau.org/ (cible de la redirection) |

- **carnot-ap-hp** : un anti-robot bloque les requêtes automatiques ; le site a été ouvert dans un navigateur.
- **carnot-inria** : un anti-robot (Anubis) a renvoyé 403. L'adresse déclarée est conservée, domaine actif, mais **le contenu n'a pas été relu**.

**Points du lot 2 :**
- **carnot-ingenierie-lyon** : GIE Ingénierie@Lyon, SIREN 501122584, siège à Villeurbanne. Il est inscrit comme chef de file, avec son SIREN en `notes` (c'est le SIREN du porteur, pas celui du label).
- **carnot-imagine** : la fondation « Imagine Institut des maladies génétiques Necker Enfants malades » (SIREN 499166510) est citée en `notes` comme porteur candidat seulement. La source liste quatre établissements de rattachement sans désigner de porteur.
- **carnot-voir-et-entendre** : la FCS Voir et Entendre est introuvable au registre. Même adresse que la « Fondation Institut de la Vision » (SIREN 498340892), mais le site distingue les deux fondations : aucun rapprochement n'est fait.
- **ISIFoR** (865 contre « près de 800 » ETP), **TSN** (9 établissements listés, 11 annoncés) et **MICA** (écart de décompte) : aucun chiffre n'est publié, l'écart est noté.
- **OPALE** : sur la page de la tête de réseau, le lien du CHRU de Lille pointe vers cnrs.fr. C'est noté.
- **ESP et I2C** : la tête de réseau ne liste aucun établissement de rattachement. Leur `ecosysteme` reste null.

**Question ouverte.** Les établissements de rattachement reprennent des appellations anciennes (Université Paris Sud, Paris Descartes, Agrocampus Ouest…), telles que la tête de réseau les publie. Faut-il les moderniser ? Cela supposerait une source par fusion.

## 2. IRT (8) et ITE (7) : 15 fiches mises à jour

La liste de tête est la page FIT https://www.french-institutes-technology.fr/les-irt-ite/ : 8 IRT et 7 ITE. Elle mentionne aussi « L'appellation ITE a remplacé celle de l'IEED », ce qui est repris dans le label et les notes de chaque ITE. L'ancienne source citée (fit-instituts.fr) ne répond plus et a été remplacée.

Tous les sites officiels ont été ouverts (HTTP 200). Les pages de mentions légales ont été lues quand elles existent.

| Fiche | SIREN | Nature (registre) | Ville du siège | Commentaire |
|---|---|---|---|---|
| irt-b-com | 751468943 | Fondation | Cesson-Sévigné | |
| irt-bioaster | 751183526 | FCS | Lyon | Conflit FIT noté (voir plus bas) |
| irt-jules-verne | 750801771 | FCS | Bouguenais | |
| irt-m2p | 791209075 | Fondation | Metz | SIRET confirmé par les mentions légales |
| irt-nanoelec | — | pas d'entité propre | — | Site édité par le CEA « dans le cadre de l'IRT Nanoelec » ; chef de file CEA |
| irt-railenium | 790060024 | FCS | Famars | Les mentions légales donnent Valenciennes |
| irt-saint-exupery | 793007048 | FCS | Toulouse | |
| irt-systemx | 753408962 | FCS | Palaiseau | |
| ite-efficacity | 795233345 | SAS | Champs-sur-Marne | |
| ite-france-energies-marines | 845019231 | SAS | Plouzané | SIREN confirmé par les mentions légales |
| ite-ines-2s | — | porté par le CEA | — | Chef de file CEA. site_web devient la page INES.2S (ines-solaire.org/ines-2s/) |
| ite-ipvf | 539072793 | SAS | Palaiseau | Le site affiche un SIRET mal formé ; on retient le registre |
| ite-nobatek-inef4 | 451931208 | SCIC (5560) | Anglet | Rapprochement sur le nom et l'adresse du siège ; mentions légales du site non remplies |
| ite-supergrid-institute | 799482153 | SAS | Villeurbanne | SIRET confirmé par les mentions légales |
| ite-vedecom | 524979853 | Fondation « IEED VEDECOM » | Versailles | |

**Conflit BIOASTER.** Le lot 3 affirmait que la page FIT de l'IRT Jules Verne ne comptait que 7 IRT, sans BIOASTER. Cette affirmation n'est pas confirmée : la page FIT et la page FIT du site Jules Verne (irt-jules-verne.fr/en/fit/) listent toutes deux les 8 IRT, BIOASTER compris. C'est consigné dans `notes`.

**Laissés null :**
- `departement` (inférence) ;
- `mission`, `ecosysteme`, `effectif`, `chiffres`, `direction` : non recherchés dans cette passe ;
- SIREN, SIRET et adresse de Nanoelec et d'INES.2S, qui n'ont pas de personnalité morale propre identifiée ;
- ville de Nanoelec et d'INES.2S (pas de siège attesté).

## 3. Centres techniques industriels (CTI)

**Liste primaire.** La liste DGE « Les Centres techniques industriels (CTI) », publiée le 16 juillet 2024, compte 11 CTI liés à l'industrie. L'URL actuelle est https://www.entreprises.gouv.fr/secteurs-dactivite/industrie/les-centres-techniques-industriels-cti (l'URL donnée redirige). Source secondaire : l'annuaire du Réseau CTI.

**Type retenu : `critt`.** Le schéma n'a pas de type `cti`. La sous-catégorie `/ecosysteme/transfert-applique/critt-et-centres-techniques` (« CRITT et centres techniques industriels ») affiche le type `critt` : c'est donc le type qui range les CTI au bon endroit. Pour que la fiche ne mente pas, deux champs précisent la nature : `nature` = « Centre technique industriel (CTI) », et `label` = « Centre technique industriel (CTI) ».

**Modification de code (triviale).** Dans `src/lib/architecture.ts`, les libellés du type `critt` deviennent :
- fiche : « CRITT ou centre technique industriel » (avant : « Centre technique industriel », faux pour un vrai CRITT) ;
- compteurs : « CRITT ou CTI » / « CRITT et CTI ».

Un vrai type `cti` reste possible plus tard : ajout à l'enum, à la sous-catégorie et aux libellés. Ce n'est pas fait ici.

**Identifiants : préfixe `cti-`.** J'ai choisi `cti-`, et non le préfixe `organisme-` proposé par le lot 4, car `organisme-*` est déjà utilisé par le type `organisme` (réseaux nationaux).

**Créées (tier 2, statut `incomplet`).** SIREN, SIRET, adresse du siège, région et ville viennent du registre ; le nom complet vient de la liste DGE.

| Fiche | SIREN | Siège | Remarque |
|---|---|---|---|
| cti-cerib | 775682784 | Épernon | |
| cti-cetiat | 775686967 | Villeurbanne | |
| cti-ctmnc | 775697196 | Paris 15e | Catégorie juridique 8450, et non 8470 : à éclaircir |
| cti-ctp | 775594815 | Gières | L'annuaire du Réseau CTI donne Grenoble |
| cti-cticm | 775728785 | Massy | L'annuaire du Réseau CTI donne Saint-Aubin : à vérifier |
| cti-cetim | 775629074 | Senlis | Fiche distincte de carnot-cetim. Ne pas confondre avec CETIM-CTDEC (SIREN 776561045, Cluses) |
| cti-cttn-iren | 779712108 | Écully | Nom au registre : « Cen techn teinture nettoyage-IREN » |
| cti-iterg | 775664881 | Canéjan | |
| cti-ifth | 433430832 | Écully | La DGE inverse « habillement » et « textile » |
| cti-fcba | 775680903 | Champs-sur-Marne | |
| cti-ctcpa | 775691744 | Paris 14e | Hors liste DGE ; se présente lui-même comme CTI (page ctcpa.org) ; présent dans l'annuaire du Réseau CTI ; tutelle non vérifiée |

**IPC.** La fiche `critt-ctipc` est corrigée sur place, en gardant son id pour ne pas casser les liens :
- nom « IPC », nom complet « Centre technique industriel de la plasturgie et des composites » (registre) ;
- SIREN 353969348, siège à Bellignat ;
- site https://www.ct-ipc.com/ ;
- la source d'origine (PDF de synthèse) est conservée.

Pas de doublon. Le registre connaît aussi une filiale IPC Valorisation (SIREN 433702297).

**Non créés :**
- **CTIF (fonderie)** : absent de la liste DGE 2024 et de l'annuaire du Réseau CTI. Un arrêté de 2021 le cite encore, selon le lot 4 (non relu ici). Statut actuel à vérifier.
- **CPDE** (CTC, DEFI, Francéclat, CODIFAB) : aucune fiche, conformément à la consigne.
- **COREM** : membre associé du Réseau CTI, ce n'est pas un CTI.
- **CTIFL et autres CTI agricoles éventuels** : non traités, faute de liste officielle consultée.

## 4. CRITT

- **critt-agroalimentaire** : conservée en `a-verifier`. Sa seule source (le PDF de synthèse) ne permet pas de savoir quelle structure elle vise. Au moins trois structures actives portent ce nom au registre, et elles sont listées en `notes` : La Rochelle, Avignon et le « CRITT agro alimentaire d'Auch » (SIREN 393247093, non vérifié sur un site). **Décision à prendre** : supprimer cette fiche, ou la marquer `remplace_par` une fois l'intention du document établie.
- **critt-agroalimentaire-nouvelle-aquitaine** (créée) :
  - CRITT Agro-Alimentaire, La Rochelle ;
  - site crittiaa.com, mentions légales lues ;
  - association, SIREN 353771801, dénomination Poitou-Charentes au registre ;
  - date de création 1989-11-01 (registre).
- **critt-agroalimentaire-sud** (créée) :
  - CRITT Agroalimentaire Sud, Avignon ;
  - site critt-iaa-paca.com ;
  - association, SIREN 377631312 ;
  - date de création 1990-03-17 (registre).
- **critt-materiaux** : conservée en `a-verifier` (pas supprimée), avec des notes. Le nom est porté par plusieurs structures : une ancienne page Poitou-Charentes, et le CRITT Matériaux Innovation de Charleville-Mézières (critt-mi.com, non vérifié). Aucun rattachement n'est certain.

**Label CRT des deux nouveaux CRITT : non vérifié.** La liste ministérielle 2026 des CRT est un PDF scanné, illisible sans OCR.

**Pistes CRITT/CRT relevées parmi les rattachements du Carnot MICA** (pistes seulement, aucune fiche créée) : CRITT MDTS, AERIAL, Holo3, Irepa Laser, RITTMO, APESA. Il faudrait vérifier chacune sur son site officiel, et son statut CRT sur la liste ministérielle. Même remarque pour les CRT cités par 3BCAR : CATAR, CRT BioIndustrie, CRT GPTE.

## 5. Logos

Dix logos ajoutés dans `public/logos/`. Chacun vient du site officiel, a été regardé et est tracé dans `scripts/logos-provenance.json`.

| Fiches | Format |
|---|---|
| cti-cetiat, cti-cticm, cti-cttn-iren, cti-ctp | SVG |
| cti-iterg | WebP |
| cti-ifth | PNG |
| cti-ctmnc | JPG |
| critt-ctipc | JPG, 120 px seulement |
| critt-agroalimentaire-nouvelle-aquitaine | PNG, 255 px |
| critt-agroalimentaire-sud | JPG |

Écartés :
- **cti-cerib** : le logo d'en-tête est blanc, il donnerait une tuile vide ;
- **cti-ctcpa** : l'image « logo » de la page est le label RSE « Responsibility Europe », pas la marque du CTCPA ;
- **cti-cetim** et **cti-fcba** : aucune marque propre isolable dans l'en-tête statique.

Ces quatre fiches gardent leur monogramme.

## Questions ouvertes

1. Résultats de l'appel Carnot 2026 : à reporter sur les 39 fiches (label, échéance, entrées et sorties).
2. Issue des périodes probatoires d'Inria et d'Eau & Environnement (2021).
3. Faut-il créer un type `cti` distinct, ou garder `critt` avec la mention « CTI » en label et en nature ?
4. critt-agroalimentaire : la supprimer, ou la rediriger vers l'une des fiches précises ?
5. Statut actuel du CTIF ; tutelle et texte de création du CTCPA.
6. Sièges du CTICM (Massy ou Saint-Aubin) et du CTP (Gières ou Grenoble) ; catégorie juridique 8450 du CTMNC.
7. Porteur juridique éventuel de la FCS Voir et Entendre (SIREN introuvable).
