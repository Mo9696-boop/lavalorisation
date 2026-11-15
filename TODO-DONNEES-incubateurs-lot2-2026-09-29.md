# Accélérateurs (lot 2) : vérification du 2026-09-29

Page concernée : `/ecosysteme/incubateurs-deeptech/accelerateurs` (type `accelerateur`).
Sources consultées le 2026-09-29 (fiches) et le 2026-10-01 (pistes Airbus BizLab, EDF Pulse, Start'inPost, Le Poool).

Bilan :

- **20 fiches vérifiées et réécrites** : 17 restent en `accelerateur`, 3 sont en `incubateur-autre` (Station F, Matrice, Lyon Start Up).
- **0 fiche créée** : aucune des trois pistes Airbus BizLab, EDF Pulse et Start'inPost n'a pu être confirmée comme accélérateur actif sur une page officielle (voir section 4).
- **1 fiche retypée** : `incubateur-lyon-startup-lyon-start-up`, de `incubateur` à `incubateur-autre`. Les 16 autres retypages en `accelerateur` faits en phase 1 sont confirmés.
- **4 fusions** : 50 Partners Santé, Matrice, Station F (Health) et Village by CA Besançon.
- **5 suppressions sans successeur** : Bouygues Construction Innovation, Bouygues Telecom Initiatives, Entrepreneur First Paris, Founders Future et The Family.
- **4 logos supprimés.** Aucun logo ajouté.

Livrables : `scripts/redirections-lot2.txt` (9 redirections), `scripts/logos-provenance-lot2.json`.

Méthode commune : site officiel ouvert (HTTP 200 ; Chrome headless pour les pages rendues en JavaScript), mentions légales lues, SIREN, SIRET et siège repris du registre (`recherche-entreprises.api.gouv.fr`, lien Annuaire des Entreprises en source). `departement` et `region` reprennent les codes du registre (comme dans les fiches CHU). `date_creation` reste toujours null, car la date du registre est une immatriculation et non une fondation. Les catégories numérotées de la cartographie (« 12. Incubateurs privés… ») et les positionnements en anglais du tableur ont été retirés de `perimetre` et `domaines` : ils ne venaient pas d'une source primaire. Les sources documentaires d'origine (cartographie, tableur) sont conservées. Quand un programme n'a pas d'entité propre, `siren` reste null et le porteur est indiqué dans `chef_de_file` et dans les notes. `derniere_verification: 2026-09-29`.

---

## 1. Fiches vérifiées et conservées

| Fiche | Type | SIREN | Ce qui a changé | Laissés vides, et pourquoi |
|---|---|---|---|---|
| `incubateur-50-partners` | accelerateur | 508000700 (50 Partners Gestion, éditrice selon les mentions légales) | Siège, nature (société de gestion agréée AMF), mission, page santé ; fusion du programme santé (section 2) | date_creation |
| `accelerateur-future4care` | accelerateur | 893086272 (mentions légales) | Site officiel trouvé (future4care.com), siège, mission. La mention « Sanofi/Capgemini » du tableur est retirée (non vérifiée) | — |
| `accelerateur-h7` | accelerateur | 844791418 | Les mentions légales donnent nom et adresse sans numéro. Le rapprochement se fait par le nom et l'adresse au registre | — |
| `accelerateur-wilco` | accelerateur | 441202348 (SIRET dans les mentions légales) | Association, siège à Massy (et non Paris), mission WILCO One | — |
| `incubateur-antler-france` | accelerateur, **a-verifier** | null | L'ancienne page France redirige vers « Continental Europe » : résidence à Berlin et Amsterdam, sans implantation française citée | siren (la SAS « Antler Innovation France » 909263816 n'est reliée par aucune mention légale), adresse, ville, mission (site en anglais) |
| `incubateur-b3-village-by-ca-vierzon` | accelerateur | 948238134 (SCIC, mentions légales) | Site propre b3villagebyca.fr, nom « B³ Le Village by CA Vierzon » | — |
| `incubateur-bivwak-by-bnp-paribas` | accelerateur | null | Porteur : BNP Paribas SA (éditeur, 662042449). Programmes B! UP à Station F | siren et adresse (pas d'entité propre), mission (page en anglais) |
| `incubateur-le-village-by-ca` | accelerateur | null | Mentions légales : éditeur « Le Village by CA, 48 rue La Boétie » sans numéro. Mission, page réseau ; fusion de Besançon | siren, adresse (aucune entité rattachable sans inférence) |
| `incubateur-le-village-by-ca-champagne-bourgogne` | accelerateur | 833973001 (« VILLAGE BY CA CB ») | Mentions légales sans numéro : rapprochement par le nom et l'adresse (16 rue de l'Hôpital, Dijon) | — |
| `incubateur-le-village-by-ca-martinique` | accelerateur | 834085391 | Le site n'a pas de mentions légales : rapprochement par le nom seul. Nom « Martinique-Guyane » | — |
| `incubateur-le-village-by-ca-paris` | accelerateur | 799022900 (mentions légales) | Site propre paris.levillagebyca.com, mission, stade creation-amorcage (« seed à série B ou C ») | — |
| `incubateur-le-village-by-ca-reunion` | accelerateur | 824259238 (mentions légales) | Siège du registre (Parc Technor). Les mentions légales gardent une ancienne adresse | — |
| `incubateur-village-by-ca-atlantique` | accelerateur | 824515076 | Nom « Atlantique-Vendée », site propre. Les mentions légales attribuent ce numéro à la Caisse régionale, mais au registre il appartient à la SAS Village (la Caisse a le SIREN 440242469) | — |
| `incubateur-village-by-ca-chateauroux` | accelerateur | 853149987 (mentions légales) | Site propre, mission ; porté par le Crédit Agricole Centre Ouest | — |
| `incubateur-orange-fab-france` | accelerateur | null | Site du programme orangefabfrance.fr (au lieu de hellofuture.orange.com, dont la page Orange Fab est en 404). Porteur : Orange SA (380129866) | siren, region, ville (le site ne cite qu'un Demo Day à Paris) |
| `incubateur-station-f-founders-program` | accelerateur | null | Programme in-house de STATION F (3 à 18 mois, early stage) ; page_utile | siren (porteur STATION F 794493841 indiqué en chef_de_file), adresse, mission (anglais) |
| `incubateur-vinci-leonard` | accelerateur | null | Nom « Leonard ». Site propriété de VINCI SA (552037806). Mission | siren, region, ville (ancienne valeur « National » non confirmée) |
| `incubateur-station-f` | incubateur-autre | 794493841 (mentions légales) | Siège, programmes santé du campus intégrés (fusion) | mission (anglais) |
| `incubateur-matris-matrice` | incubateur-autre | 822827515 (MATRICE ASSOCIATION) | Nom corrigé en « Matrice ». Siège du registre (14-16 rue Soleillet), qui diffère de l'adresse des mentions légales (15 square Vergennes). Incubateur Cube | — |
| `incubateur-lyon-startup-lyon-start-up` | **incubateur-autre** (retypé) | null | Porteur : association Lyon French Tech (812655330), et non l'Université de Lyon. Programme ante-création (120 h de formation) | siren (programme sans entité), stades |

**Lyon Start Up.** La fiche est retypée en `incubateur-autre` plutôt qu'en `accelerateur`. Le programme s'adresse à des projets dont la société n'est pas encore immatriculée : il se situe donc en amont de l'incubation, alors que la page Accélérateurs couvre l'aval. Il n'a aucun lien universitaire : rien n'est à transmettre au lot « recherche publique ».

---

## 2. Fusions (fiche absorbée supprimée, redirection 301)

| Ancienne fiche | Fiche gardée | Raison et contenu repris |
|---|---|---|
| `accelerateur-50-partners-sante` | `incubateur-50-partners` | Confirmé : « 50 Partners Santé est l'accélérateur 50 Partners dédié… » (page /programmes/sante). Repris dans `ecosysteme` et `page_utile` ; source tableur conservée. La SAS « 50 PARTNERS SANTE » (901262808) est un véhicule à la même adresse : elle n'est pas retenue comme opérateur |
| `accelerateur-matrice` | `incubateur-matris-matrice` | Même structure (Matrice, Paris). Le type reste `incubateur-autre` : l'offre startups de Matrice est un incubateur (Cube), pas un accélérateur. Source tableur conservée |
| `accelerateur-station-f-health` | `incubateur-station-f` | Les programmes santé (Care Forward, Sanofi…) sont des programmes du campus et non une organisation distincte. Type `incubateur-autre` maintenu. Source tableur conservée |
| `incubateur-le-village-by-ca-besancon` | `incubateur-le-village-by-ca` | Pas de page officielle propre : la page réseau ne renvoie qu'à LinkedIn. L'association « VILLAGE BY CA FRANCHE-COMTE » (823604921, Besançon) est mentionnée dans les notes |

---

## 3. Suppressions sans successeur (redirection vers la page Accélérateurs)

| Fiche | Raison (preuve) |
|---|---|
| `incubateur-bouygues-construction-innovation` | Le site officiel ne présente aucun programme d'accélération de ce nom. L'innovation passe par Scale One®, un « tiers-lieu d'expérimentation » à Chilly-Mazarin (page Expérimentation, 2026-09-29), et par des appels à projets ponctuels |
| `incubateur-bouygues-telecom-initiatives` | Bouygues Telecom la présente comme « BTI, notre fonds d'investissement » (corporate.bouyguestelecom.fr/profil-start-up/). btinitiatives.fr redirige vers une page 404. C'est un **investisseur**, hors périmètre |
| `incubateur-entrepreneur-first-paris` | joinef.com ne cite que les bureaux de Londres, Bangalore et San Francisco. Les pages /paris/ et /fr/ renvoient une erreur 404, et /locations/paris/ redirige vers une page générale |
| `incubateur-founders-future` | Le site se présente comme une « Plateforme d'investissement Tech & IA » (fonds early stage et growth). C'est un **investisseur**, hors périmètre |
| `incubateur-the-family` | La filiale française a été placée en liquidation judiciaire le 30 août 2022, selon la presse (Usine Digitale, Siècle Digital). Le site ne présente plus qu'un programme à distance, sans date. Le registre affiche encore « THEFAMILY (PARIS) » 790749337 comme active, ce qui est à surveiller |

Logos supprimés : `incubateur-bouygues-construction-innovation.png`, `incubateur-bouygues-telecom-initiatives.svg`, `incubateur-entrepreneur-first-paris.png` et `incubateur-the-family.png`. Leurs entrées dans `scripts/logos-provenance.json` sont à retirer lors de la fusion, ainsi que les entrées « sans logo » de `accelerateur-50-partners-sante`, `incubateur-founders-future` et `incubateur-le-village-by-ca-besancon`.

---

## 4. Pseudo-fiches « ecosystem » (déjà supprimées par le lot 3)

À mon passage, les 8 pseudo-fiches avaient déjà été supprimées par le lot 3, avec leurs logos et leurs redirections (`scripts/redirections-lot3.txt`). Je ne les ai donc pas dupliquées dans mes redirections. Voici le résultat de la vérification des organisations réelles :

| Pseudo-fiche | Organisation réelle | Décision |
|---|---|---|
| Airbus BizLab | Accélérateur aéronautique d'Airbus | **Non créée.** airbus-bizlab.com refuse la connexion. L'ancienne adresse redirige vers airbus.com/innovation/innovation-ecosystem/airbus-bizlab.html, protégée par une page anti-robot (Incapsula) et donc illisible. Fiche à créer seulement après lecture de la page officielle |
| EDF Pulse | Dispositif d'innovation d'EDF (edf.fr/pulse) | **Non créée.** EDF Pulse regroupe un concours (EDF Pulse Awards, prix de 15 000 €), un fonds (EDF Pulse Ventures) et un programme d'intrapreneuriat. Ce n'est pas un programme court et sélectif d'accélération pour start-up |
| Start'inPost (La Poste) | Ancien accélérateur corporate | **Non créée.** Les domaines startinpost.com et en.startinpost.com ne résolvent plus. Le dossier de presse VivaTech 2026 de La Poste ne mentionne pas Start'inPost. Le relais semble passer par La Poste Ventures (investisseur) |
| Le Poool (French Tech Rennes Saint-Malo) | Association loi 1901 (SIREN 331140624, 2 rue de la Mabilais, Rennes) | **Hors accélérateurs.** C'est une communauté French Tech qui porte un programme d'incubation (9e promotion annoncée le 29/09/2026). Elle relève de la page « autres incubateurs ». Piste transmise. Le lot 3 a redirigé l'ancienne adresse vers la page recherche publique, ce qui est à corriger si une fiche `incubateur-autre` est créée |

**Investisseurs, hors périmètre : pistes à transmettre au lot financement.** Aucune fiche n'a été créée pour eux :
- Engie New Ventures (fonds corporate d'Engie)
- RATP Capital Innovation (fonds corporate du groupe RATP)
- 574 Invest (fonds corporate de SNCF)
- Grenoble Angels (réseau de business angels)
- Bouygues Telecom Initiatives (fonds de Bouygues Telecom)
- Founders Future (plateforme d'investissement)
- La Poste Ventures (fonds corporate de La Poste)
- EDF Pulse Ventures (fonds d'EDF)

---

## 5. Questions ouvertes

1. **Antler France** : faut-il garder la fiche (statut `a-verifier`) alors que la résidence se tient désormais à Berlin et Amsterdam ? Si non, la supprimer et la rediriger vers la page Accélérateurs.
2. **Rapprochements SIREN sans numéro dans les mentions légales** : H7, Champagne-Bourgogne (« VILLAGE BY CA CB ») et Martinique-Guyane (pas de mentions légales du tout). Ils sont à confirmer si l'on dispose d'un document de l'éditeur.
3. **Village by CA (réseau)** : l'entité éditrice (« Le Village by CA », 48 rue La Boétie) n'a pas de numéro publié, donc pas de SIREN.
4. **Autres Villages** à site propre listés sur la page réseau mais absents de l'annuaire : Aquitaine, Brie Picardie, Centre Est, Centre France, Charente-Maritime Deux-Sèvres, Chartres, Châteaudun, Contres, Côtes d'Armor, Des Savoie, Finistère, Guadeloupe, Lille, Loire Haute-Loire, Lorraine, Normandie, Provence Côte d'Azur, Rouen, etc. Ce sont des pistes de création.
5. **Airbus BizLab** : à créer en `accelerateur-airbus-bizlab` si quelqu'un peut lire la page officielle d'Airbus (protégée contre les robots).
6. **Redirection lot 3 de Le Poool** : elle pointe vers la page recherche publique. Le Poool n'est pas un incubateur de la recherche publique.
7. **Bouygues Construction / Scale One®** : tiers-lieu d'expérimentation, pas un accélérateur. Faut-il le suivre ailleurs (type `autre`) ?
