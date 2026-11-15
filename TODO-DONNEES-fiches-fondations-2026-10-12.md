# Fiches des six fondations — compte rendu du 2026-10-12

Six fiches créées dans `src/data/organisations/`, sur le modèle de `financeur-frm.yaml` :
`type: financeur`, `section: financement`, `statut: active`, `tier: 1`, `statut_donnees: incomplet`,
`derniere_verification: '2026-10-12'`. Toutes les sources ont été lues le 2026-10-12.

Règle suivie : une valeur n'est écrite que si elle a été lue sur le site officiel de la fondation
ou au registre `recherche-entreprises.api.gouv.fr`. Deux sources qui divergent : `null`, avec une
explication dans `notes`. Les champs non cités ci-dessous (email, téléphone, LinkedIn, effectif,
label, chiffres, direction, département, voies de valorisation…) sont vides : aucune source
consultée ne les donnait, ou ils ne s'appliquent pas.

`region: National` et `stades: [recherche]` suivent le modèle des fiches FRM et Fondation ARC
(financeurs nationaux de la recherche).

---

## 1. Fondation Vaincre Alzheimer — `financeur-fondation-vaincre-alzheimer`

| Champ | Valeur | Source |
|---|---|---|
| nom, nom_complet | Fondation Vaincre Alzheimer | site, mentions légales |
| site_web | https://www.vaincrealzheimer.org/ | site |
| page_utile | https://www.vaincrealzheimer.org/appel-candidature/ | site |
| siren | 483041315 | site (début du SIRET en pied de page) + registre |
| adresse, ville | 164 rue de Vaugirard, 75015 Paris | site (pied de page, mentions légales) + registre |
| date_creation | 2005 | site (« Créée en 2005 ») ; registre : 2005-03-23 |
| perimetre | six financements de l'appel à candidature | https://www.vaincrealzheimer.org/appel-candidature/ |
| ecosysteme | AFI, Alzheimer Nederland, BrightFocus Foundation, France Alzheimer | même page |
| mission | rédigée à partir de la page d'appel à candidature | même page |

**Laissés vides :**
- `siret` : les sources divergent. Le site affiche 483 041 315 00043 ; le registre donne
  48304131500050 pour le siège.
- `nature` : les sources divergent. Le site se dit « Fondation Reconnue d'Utilité Publique », mais ses
  mentions légales affichent « Catégorie juridique : 9220 – Association déclarée ». Le registre, lui,
  indique 9300.

Sources : https://www.vaincrealzheimer.org/appel-candidature/ ·
https://www.vaincrealzheimer.org/mentions/ ·
https://recherche-entreprises.api.gouv.fr/search?q=483041315 (toutes lues le 2026-10-12)

## 2. Fondation de France — `financeur-fondation-de-france`

| Champ | Valeur | Source |
|---|---|---|
| nom, nom_complet | Fondation de France | site |
| site_web | https://www.fondationdefrance.org/fr | site |
| page_utile | https://www.fondationdefrance.org/fr/appels-a-projets | site |
| siren / siret | 784314908 / 78431490800020 (siège) | registre (le site ne les publie pas) |
| adresse, ville | 40 avenue Hoche, 75008 Paris | mentions légales + registre |
| nature | Fondation reconnue d'utilité publique ; catégorie 9300 | site (mentions légales, qui sommes-nous) + registre |
| perimetre, mission | appels à projets ; recherche médicale dans cinq domaines ; fondations abritées | page « Soutenir la recherche médicale… », page « maladies cardiovasculaires » |

**Laissé vide :** `date_creation`. Le site dit seulement « depuis plus de 50 ans », et le
registre affiche 1900-01-01, une valeur par défaut.
**Remarque :** le registre contient une autre unité appelée FONDATION DE FRANCE (SIREN 405408279,
Lyon), inscrite comme cessée. Elle n'a pas été retenue.

Sources : https://www.fondationdefrance.org/fr/mentions-legales ·
https://www.fondationdefrance.org/fr/qui-sommes-nous ·
https://www.fondationdefrance.org/fr/cat-recherche-medicale-sante/soutenir-la-recherche-medicale-pour-repondre-aux-grands-enjeux-de-sante ·
https://www.fondationdefrance.org/fr/appels-a-projets/recherche-sur-les-maladies-cardiovasculaires ·
https://recherche-entreprises.api.gouv.fr/search?q=784314908 (toutes lues le 2026-10-12)

## 3. Fondation Bettencourt Schueller — `financeur-fondation-bettencourt-schueller`

**Difficulté :** le 2026-10-12, toutes les pages HTML de fondationbs.org affichaient une page
« Maintenance » (HTTP 503), y compris l'accueil, les mentions légales et la page Impulscience.
Seul un communiqué PDF hébergé sur le site a pu être lu (25 mars 2022, lancement d'Impulscience).

| Champ | Valeur | Source |
|---|---|---|
| nom, nom_complet | Fondation Bettencourt Schueller | communiqué + registre |
| site_web | https://www.fondationbs.org/ | adresse indiquée dans le communiqué |
| siren / siret | 431979327 / 43197932700019 | registre |
| adresse, ville | 16 place Vendôme, 75001 Paris | registre (seulement) |
| nature | Fondation reconnue d'utilité publique ; catégorie 9300 | communiqué (« À propos ») + registre |
| perimetre, mission, ecosysteme | sciences de la vie, arts, solidarité ; Impulscience® (7 chercheurs par an, sélection liée à l'ERC) | communiqué |

**Laissés vides :**
- `page_utile` : le site était en maintenance.
- `date_creation` : les sources divergent (communiqué : 1987 ; registre : 1999-07-01).

**À reprendre** quand le site sera rétabli : page_utile (page Impulscience) et confirmation de
l'adresse sur les mentions légales.

Sources : https://www.fondationbs.org/sites/default/files/documents/import/cp_appel_a_candidatures_impulscience.pdf ·
https://recherche-entreprises.api.gouv.fr/search?q=431979327 (lues le 2026-10-12)

## 4. Fondation L'Oréal — `financeur-fondation-loreal`

| Champ | Valeur | Source |
|---|---|---|
| nom | Fondation L'Oréal | site |
| nom_complet | Fondation d'entreprise L'Oréal | CGU du site |
| site_web | https://www.fondationloreal.com/fr | site |
| page_utile | page Prix Jeunes Talents nationaux et régionaux | site |
| siren / siret | 509859849 / 50985984900010 | registre (le site ne les publie pas) |
| adresse, ville | 14 rue Royale, 75008 Paris | CGU + registre |
| date_creation | 2007 | page « Notre histoire » ; registre : 2007-10-01 |
| rattachement | Groupe L'Oréal | page « Notre histoire » |
| perimetre, mission, ecosysteme | Pour les Femmes et la Science (avec l'UNESCO), Jeunes Talents France | page Jeunes Talents, « Notre histoire » |

**Laissé vide :** `nature`. Les sources divergent : les CGU parlent d'une « fondation d'entreprise
régie par la loi n° 87-571 du 23 juillet 1987 » et le registre la classe en catégorie juridique
9220 (association déclarée).

Sources : https://www.fondationloreal.com/fr/cgu ·
https://www.fondationloreal.com/fr/fondation-loreal/notre-histoire ·
https://www.fondationloreal.com/fr/nos-programmes-pour-les-femmes-et-la-science/prix-jeunes-talents-nationaux-et-regionaux ·
https://recherche-entreprises.api.gouv.fr/search?q=509859849 (toutes lues le 2026-10-12)

## 5. Fondation Recherche Alzheimer — `financeur-fondation-recherche-alzheimer`

| Champ | Valeur | Source |
|---|---|---|
| nom | Fondation Recherche Alzheimer | site |
| nom_complet | Fondation pour la Recherche sur Alzheimer | mentions légales + registre |
| site_web / page_utile | https://alzheimer-recherche.org/ · …/appel-a-projets/ | site |
| siren / siret | 828743807 / 82874380700012 (siège) | registre |
| adresse, ville | Groupe Hospitalier de la Pitié-Salpêtrière, 83 boulevard de l'Hôpital, 75013 Paris | mentions légales + registre |
| nature | Fondation reconnue d'utilité publique ; catégorie 9300 | site + registre |
| perimetre, mission | appel à projets annuel (recherche clinique, fondamentale, translationnelle) | page appel à projets |

**Laissés vides :** `date_creation` (absente du site) et `ecosysteme`.

Sources : https://alzheimer-recherche.org/appel-a-projets/ ·
https://alzheimer-recherche.org/mentions-legales/ ·
https://recherche-entreprises.api.gouv.fr/search?q=828743807 (toutes lues le 2026-10-12)

## 6. Fondation pour la Recherche sur le Cerveau — `financeur-fondation-recherche-cerveau`

| Champ | Valeur | Source |
|---|---|---|
| nom, nom_complet | Fondation pour la Recherche sur le Cerveau | titre du site, mentions légales, registre |
| sigle | FRC | site + registre |
| site_web / page_utile | https://www.frcneurodon.org/ · page « Fonctionnement & calendrier » | site |
| siren / siret | 430031542 / 43003154200052 | registre |
| adresse, ville | 30 rue Pasquier, 75008 Paris | mentions légales + registre |
| nature | Catégorie juridique 9220 au répertoire SIRENE | registre (le site n'indique aucun statut) |
| perimetre, mission | appel transversal annuel ; appel « plateforme technologique » | page « Fonctionnement & calendrier » |
| ecosysteme | huit associations membres ; Rotariens français | même page (menu et texte) |

**Laissé vide :** `date_creation`.
**Remarque :** dans les mentions légales, l'éditeur apparaît sous le nom « Fédération pour la
recherche sur le cerveau ». Le titre du site, le reste de ces mentions et le registre disent
« Fondation pour la Recherche sur le Cerveau » : c'est ce nom qui a été retenu.

Sources : https://www.frcneurodon.org/informer-sur-la-recherche/appels-a-projet-en-cours/fonctionnement-calendrier/ ·
https://www.frcneurodon.org/mentions-legales/ ·
https://recherche-entreprises.api.gouv.fr/search?q=430031542 (toutes lues le 2026-10-12)

---

## Dispositifs reliés (`src/data/dispositifs/`)

Dans chacune de ces fiches, `operateur: null` est devenu l'id de la fondation, et
`financeurs: []` est devenu `[<id>]`. `operateur_nom` et `financeurs_noms` n'ont pas été modifiés.

| Fichier | Id ajouté |
|---|---|
| fondation-vaincre-alzheimer-allocation-doctorale.yaml | financeur-fondation-vaincre-alzheimer |
| fondation-vaincre-alzheimer-fin-de-these.yaml | financeur-fondation-vaincre-alzheimer |
| fondation-vaincre-alzheimer-jeunes-chercheurs.yaml | financeur-fondation-vaincre-alzheimer |
| fondation-vaincre-alzheimer-subvention-recherche.yaml | financeur-fondation-vaincre-alzheimer |
| fondation-de-france-maladies-cardiovasculaires.yaml | financeur-fondation-de-france |
| fondation-bettencourt-schueller-impulscience.yaml | financeur-fondation-bettencourt-schueller |
| fondation-loreal-pour-les-femmes-et-la-science-jeunes-talents-france.yaml | financeur-fondation-loreal |
| fondation-recherche-alzheimer-appel-a-projets.yaml | financeur-fondation-recherche-alzheimer |
| fondation-pour-la-recherche-sur-le-cerveau-appel-a-projets.yaml | financeur-fondation-recherche-cerveau |

Aucune autre fiche ne cite ces six noms, ni dans `operateur_nom` ni dans `financeurs_noms`.

## Vérifications
- `npx astro check` : 0 erreur, 0 avertissement.
- `/organisation/<id>` répond 200 pour les six fiches (serveur d'aperçu, port 3700).
- `src/data/operateurs/page.yaml` n'a pas été modifié. Les six noms y figurent encore dans `noms:`
  et pas dans `ids:`. Tant que ce fichier n'est pas mis à jour, le bouton de la page
  /financement/operateurs reste gris.
