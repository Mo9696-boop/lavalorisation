# Structures hospitalières et CHU : vérification et saisie du 2026-09-28

Page concernée : `/ecosysteme/sante-et-biotechnologies/structures-hospitalieres` (type `chu`).
Avant : 4 fiches. Après : **41 fiches** affichées sur la page (build vérifié dans `dist`).

- 1 fiche existante complétée et vérifiée : `chu-girci-auvergne-rhone-alpes`
- 6 GIRCI ajoutés
- 31 établissements du Réseau des CHU ajoutés
- 3 fiches existantes non modifiées : `service-valorisation-ap-hp-ddrci`, `service-valorisation-hcl-innovation`, `service-valorisation-gustave-roussy-transfert`

Contrôles : `npx astro check` : 0 erreur, 0 avertissement. `npm run build` : réussi, schéma validé.

---

## 1. Listes de référence employées

| Liste | Source | État constaté |
|---|---|---|
| Les 7 GIRCI | Page DGOS « Groupements interrégionaux pour la recherche clinique et l'innovation – GIRCI », sante.gouv.fr, **mise à jour 12.05.25** | Ouverte en navigateur (les robots reçoivent une page de vérification). Donne pour chacun le site internet et un courriel de contact. |
| Les CHU | Réseau des CHU : `reseau-chu.org` redirige (301) vers `chu-media.info/33-chru/` (« Rechercher un CHU ») | **33 établissements** listés, dont 32 avec une fiche. Le CHU Guyane est nommé sans fiche. Le CHR Metz-Thionville figure dans la liste. |
| SIREN | Registre public via `recherche-entreprises.api.gouv.fr`, filtré sur la catégorie juridique 7364 (établissement d'hospitalisation) | Un SIREN n'est retenu que si le libellé au registre correspond à l'établissement et que l'entité est active. |

Les 7 GIRCI officiels sont : Est, Nord-Ouest, Grand Ouest, Île-de-France, Auvergne-Rhône-Alpes, Méditerranée, Sud-Ouest Outre-Mer (SOHO). La liste donnée au départ était juste.

---

## 2. GIRCI (7 fiches)

Sources communes : page DGOS ci-dessus, plus le site de chaque GIRCI (présentation et mentions légales). Toutes les fiches ont `derniere_verification: 2026-09-28`, `statut_donnees: incomplet`, `tier: 1` et `stades: [recherche]` (la DGOS décrit les GIRCI comme des structures d'appui à la recherche appliquée en santé).

| Fiche | Site | SIREN | Porteur / nature | Laissés vides |
|---|---|---|---|---|
| `chu-girci-auvergne-rhone-alpes` (**mise à jour**) | girci-aura.fr | null | Site édité par les Hospices Civils de Lyon ; aucune entité propre trouvée au registre | siren, departement |
| `chu-girci-est` | girci-est.fr | null | Fonctionne au sein du GCS GGEST (`chef_de_file`). Le GCS est introuvable au registre sous ce nom | siren, region (interrégion), departement |
| `chu-girci-nord-ouest` | girci-no.fr | null | Guichet au CHU de Lille ; aucune entité propre trouvée | nom_complet, siren, date_creation, region |
| `chu-girci-grand-ouest` | chu-hugo.fr (girci-go.org y redirige) | null | Porté par le GCS HUGO (`chef_de_file` ; le SIREN du GCS, 130018328, est cité en source mais n'est pas celui du GIRCI) | siren, region, adresse, ville, telephone |
| `chu-girci-ile-de-france` | girci-idf.fr | null | Aucune entité ni siège indiqués | nom_complet, siren, date_creation, adresse, ville |
| `chu-girci-mediterranee` | gircimediterranee.fr | **834391070** | GCS selon son site ; catégorie 9970 au registre, même adresse (Nice) | date_creation (voir question 5) |
| `chu-girci-sud-ouest-outre-mer` | girci-soho.fr | **130023559** (GCS SOHO) | GCS de droit public selon son site ; siège au CHU de Bordeaux, Talence | date_creation, region (interrégion), telephone |

Ce qui a changé dans la fiche GIRCI AURA : `nom_complet`, `sigle`, `region`, `ville`, `adresse`, `date_creation` (« depuis l'année 2012 » selon son site), `page_utile`, `email` (DGOS), `telephone`, `perimetre`, `ecosysteme` (liste des 6 membres), `stades`, sources et notes. La source ajoutée par un autre agent (site officiel, consulté le 2026-09-28) est conservée, tout comme la source documentaire d'origine. Le statut passe de `a-verifier` à `incomplet`.

---

## 3. CHU (31 fiches)

Chaque fiche cite trois ou quatre sources, toutes consultées le 2026-09-28 :

1. la fiche de l'établissement sur le Réseau des CHU (`chu-media.info/33-chru/<slug>/`) ;
2. le site officiel, ouvert et confirmé (HTTP 200, titre de page conforme) ;
3. la page recherche ou DRCI/DRI (`page_utile`), ouverte et confirmée ;
4. l'Annuaire des Entreprises pour le SIREN.

Champs remplis depuis le registre : `nom_complet` (libellé exact du registre, en majuscules), `sigle`, `siren`, `siret` (siège), `adresse`, `departement` (code du registre) et `region` (code région du registre, traduit en nom). `nature` vaut « Établissement d'hospitalisation (catégorie juridique 7364 au répertoire SIRENE) ». `nom` reprend le libellé du Réseau des CHU.

Réglages communs : `stades: [recherche]` quand une page recherche a été ouverte, `derniere_verification: 2026-09-28`, `tier: 1`.

| Fiche | SIREN | page_utile | Statut |
|---|---|---|---|
| chu-amiens-picardie | 268000148 | DRCI | incomplet |
| chu-angers | 264900036 | Recherche et innovation santé | incomplet |
| chu-besancon | 262501760 | La recherche | incomplet |
| chu-bordeaux | 263305823 | Recherche clinique et Innovation | incomplet |
| chu-brest | 200023059 | La recherche clinique | incomplet |
| chu-caen-normandie | 261400931 | Recherche et innovation | incomplet |
| chu-clermont-ferrand | 266307461 | DRCI | incomplet |
| chu-dijon-bourgogne | 262100076 | Recherche clinique et innovation | incomplet |
| chu-grenoble-alpes | 263800302 | La recherche au CHUGA | incomplet |
| chu-guadeloupe | 269710414 | **null** (aucune page recherche repérée) | incomplet |
| chu-guyane | **null** | Nos recherches | **a-verifier** |
| chu-la-reunion | 200030013 | La recherche | incomplet |
| chu-lille | 265906719 | Recherche & innovation | incomplet |
| chu-limoges | 268708518 | DRCI | incomplet |
| chu-ap-hm | 261300081 | Recherche clinique et innovation | incomplet |
| chu-martinique | 200034528 | Recherche | incomplet |
| chu-chr-metz-thionville | 265702803 | Recherche clinique | incomplet |
| chu-montpellier | 263400160 | Recherche et innovation | incomplet |
| chu-nancy | 200042166 | Recherche et innovation | incomplet |
| chu-nantes | 264400136 | Organisation (Direction de la Recherche et de l'Innovation) | incomplet |
| chu-nice | **null** | DRCI, nos missions | **a-verifier** |
| chu-nimes | 263000036 | Recherche et innovation | incomplet |
| chu-orleans | 264500091 | La DRCI | incomplet |
| chu-poitiers | 200055358 | DRI | incomplet |
| chu-reims | 265100057 | Organisation de la recherche | incomplet |
| chu-rennes | 263500076 | Recherche & innovation | incomplet |
| chu-rouen | 267601680 | recherche.chu-rouen.fr | incomplet |
| chu-saint-etienne | 264200304 | Recherche clinique (DRCI) | incomplet |
| chu-strasbourg | 266700574 (HUS) | Recherche et Innovation | incomplet |
| chu-toulouse | 263100125 | DRI | incomplet |
| chu-tours | 263700189 | Recherche et innovation | incomplet |

### Champs laissés vides, et pourquoi

- **`date_creation`** (les 31 CHU) : le registre donne des dates d'immatriculation administratives (1901-01-01, 1978-01-01, etc.), pas des dates de fondation.
- **`email`, `telephone`, `linkedin`, `perimetre`, `mission`, `ecosysteme`, `voies_valorisation`** : non relevés. Pas de source consultée pour ces champs, et le texte descriptif d'autres sites n'est pas recopié.
- **`chu-nice`** : `siren`, `siret`, `adresse`, `nature`, `departement` et `region` restent vides. Le seul candidat au registre (260600705, « Centre hospitalier régional », 4 avenue Reine Victoria, Nice) porte un libellé qui ne correspond pas, et le site ne publie aucun numéro.
- **`chu-guyane`** : `siren` et les champs qui en dépendent restent vides, car les sources se contredisent (voir question 3). `region: Guyane` et `ville: Cayenne` viennent des mentions légales du site.
- **`chu-guadeloupe`** : `page_utile` et `stades` vides. Aucune page recherche n'est repérée depuis l'accueil.

---

## 4. Questions ouvertes pour le propriétaire

1. **AP-HP et HCL** : aucune fiche CHU n'a été créée pour eux. Les fiches `service-valorisation-ap-hp-ddrci` et `service-valorisation-hcl-innovation` ont déjà le type `chu` et apparaissent sur cette page, mais ce sont des fiches tier 3, `a-verifier`, sans site ni SIREN, issues d'un tableur. Faut-il les enrichir comme les autres CHU (site, SIREN, DRCI), ou créer des fiches établissement `chu-ap-hp` et `chu-hcl` et garder les premières pour la direction de la recherche ?
2. **Gustave Roussy** (`service-valorisation-gustave-roussy-transfert`) est un centre de lutte contre le cancer, pas un CHU, mais il porte le type `chu` et apparaît sur cette page. Faut-il le garder ici ?
3. **CHU de Guyane** : ses mentions légales citent le numéro 269 733 028 00 113 (au registre : « Centre hospitalier de Cayenne », avenue des Flamboyants). Le registre répertorie pourtant, à l'adresse du site, un « Centre hospitalier régional de Guyane » (931700595) créé en 2024. Lequel retenir ? Il faut sans doute un contact direct avec l'établissement.
4. **CHU de Nice** : faut-il confirmer que le SIREN 260600705 (« Centre hospitalier régional », Nice) est bien celui du CHU ?
5. **CHR Metz-Thionville** : il fait partie des 33 établissements du Réseau des CHU mais n'est pas universitaire. Il a été ajouté avec une note. Faut-il le garder sur cette page ?
6. **Dates de création des GIRCI** : la fiche porte l'année que donne le site du GIRCI (2011 ou 2012). Pour Méditerranée et SOHO, le registre date le GCS de 2017, et `date_creation` a donc été laissé vide. Laquelle des deux dates voulez-vous afficher ?
7. **GIRCI Grand Ouest** : `site_web` pointe vers chu-hugo.fr, puisque le site girci-go.org indiqué par la DGOS y redirige. Ce choix vous convient-il ?
8. **`nom_complet` des CHU** : c'est le libellé brut du registre, en majuscules et parfois abrégé (par exemple « CTRE HOSPITALIER UNIVERS PONTCHAILLOU »). Préférez-vous le laisser vide ?
9. **`departement`** : il est renseigné par le code du registre (« 80 », « 974 »…). Ce champ était vide dans toutes les autres fiches du site. Faut-il harmoniser ?
10. **Liste des GIRCI dans SOURCES.md** : la page DGOS et le Réseau des CHU pourraient y être ajoutés comme sources primaires pour cette catégorie. Ce fichier n'a pas été modifié.
