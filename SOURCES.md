# Sources officielles par liste

Contrepartie de la règle zéro au niveau des *listes* : avant de créer un seul record,
on établit **d'où vient la liste** et **à quel point elle est fraîche**.

Statuts employés ci-dessous :

- **VÉRIFIÉ** — page ouverte et constatée le 2026-09-01.
- **À CONFIRMER** — URL issue d'une recherche, pas ouverte directement.
- **PÉRIMÉ** — la source existe mais ses données sont datées ; pas une autorité.
- **MORT** — la source de référence historique ne répond plus.

---

## Constat général, et il change la stratégie

Les annuaires officiels de l'écosystème français sont **largement périmés ou déplacés**.
Trois constats vérifiés le 2026-09-01 :

1. Le jeu de données ministériel `fr-esr-structures-de-transfert-et-de-valorisation`,
   qui couvre SATT, IRT, Carnot, PEPITE, incubateurs et CRT/CDT/PFT en un seul fichier,
   est **gelé** : dernière modification déclarée **2017-06-01**, dernier traitement
   **2019-09-09**, 263 enregistrements, Licence Ouverte. C'est la source qui *paraît*
   idéale et qui ne doit surtout pas servir d'autorité.
2. `competitivite.gouv.fr`, site historique des pôles de compétitivité, **ne répond plus**
   (échec de connexion, avec et sans `www`). La liste vit désormais ailleurs.
3. La fiche ministérielle sur les incubateurs de la recherche publique emploie encore le
   sigle « MESRI » et des statistiques arrêtées **fin 2017**.

C'est exactement le vide que ce site comble. Cela impose une règle de méthode :
**la source primaire est le site vivant du réseau concerné, ou le jeu de données
effectivement à jour — jamais l'annuaire ministériel par défaut.**

---

## /valorisation

### SATT

- **Primaire — VÉRIFIÉ** : <https://www.satt.fr/societe-acceleration-transfert-technologies/>
  (HTTP 200). La page nomme **13 SATT** : AST, AxLR, Conectus, Erganeo, Linksium,
  Ouest Valorisation, Pulsalys, SATT Lutech, SATT Paris-Saclay, SATT Nord, SATT Sud,
  Sayens, Toulouse Tech Transfer. Chaque entrée pointe vers le site de la SATT.
  **Aucune date de mise à jour affichée** — à retenir : nous datons notre vérification,
  la source ne date pas la sienne.
- **Recoupement** : le site propre de chaque SATT, pour le `page_utile` (page chercheur
  ou formulaire de déclaration d'invention) et le SIREN.
- **Ne pas utiliser** : le jeu MESR (18 lignes SATT, sites secondaires inclus, données 2017).

### Pôles de compétitivité

- **Primaire — VÉRIFIÉ** : jeu de données « Pôles de compétitivité » sur data.gouv.fr,
  publié par les services du Premier ministre, ressource XLS « Liste des pôles de
  compétitivité », **mise à jour le 2026-06-10**.
  <https://www.data.gouv.fr/datasets/poles-de-competitivite-30382874>
  Seule liste officielle réellement fraîche trouvée sur ce périmètre.
- **Recoupement — VÉRIFIÉ (200)** : annuaire de la Direction générale des Entreprises,
  <https://www.entreprises.gouv.fr/espace-entreprises/etre-accompagne/annuaire-poles-competitivite> (paginé).
- **MORT** : `competitivite.gouv.fr` — ne plus le citer comme source.
- **`label_valide_jusqu_a`** : la phase de labellisation en cours porte sur 2023-2026
  (à confirmer sur la source primaire). La fenêtre se referme — `check-labels` existe pour ça.

### Instituts Carnot

- **Primaire — VÉRIFIÉ (200)** : <https://www.lereseaudescarnot.fr/>
  Migration constatée : `instituts-carnot.eu` redirige en **301** vers ce domaine, et
  l'ancienne URL de liste renvoie **404**. Retrouver l'URL exacte de l'annuaire sur le
  nouveau site avant saisie.
- **Ne pas utiliser** : le jeu MESR (34 lignes Carnot, données 2017).

### PEPITE

- **Primaire — VÉRIFIÉ (200)** : <https://www.pepite-france.fr/>
- **À CONFIRMER** : jeu de données ministériel « Institutions partenaires des PEPITE » —
  vérifier sa date de mise à jour avant usage, au vu du constat général.

### PUI — Pôles Universitaires d'Innovation

- **À CONFIRMER** : page ministérielle annonçant les lauréats,
  <https://www.enseignementsup-recherche.gouv.fr/fr/poles-universitaires-d-innovation-24-projets-laureats-et-5-projets-complementaires-finances-pour-une-91733>
  Le site ministériel renvoie **403** aux robots : à ouvrir en navigateur.
- **Réserve de méthode** : une annonce de lauréats est un instantané, pas un annuaire.
  Il faudra une source de suivi, pas seulement le communiqué de sélection.

### Bioclusters

- **À CONFIRMER** : l'ANR opère l'AMI « Bioclusters » dans France 2030 —
  <https://anr.fr/fr/france-2030/france-2030/> (200 vérifié). Chercher la page de suivi
  des lauréats plutôt qu'un communiqué daté.

### IRT / ITE / IHU

- **À CONFIRMER** : fiche ministérielle IRT (page 46411) et association **FIT**
  (French Institutes of Technology), qui fédère IRT et ITE. Les IHU relèvent du volet
  santé de France 2030, opéré par l'ANR — source distincte.
- **Réserve** : trois familles réunies sur une même page du site, mais **trois sources
  différentes**. Ne pas les fusionner à la saisie.

### Services de valorisation (TTO d'établissements)

- **Aucune liste officielle exhaustive identifiée.** Trou réel, pas un oubli : il n'existe
  pas d'annuaire tenu à jour des directions de la valorisation d'universités et d'organismes.
- **Méthode proposée** : partir de la liste des établissements (source ministérielle), puis
  vérifier un par un l'existence et l'URL de la direction concernée. Coûteux — et c'est
  précisément la liste que personne d'autre ne tient, donc le meilleur candidat au
  caractère indispensable du site. À traiter en dernier dans l'Étape 3.

---

## /incubateurs

- **PÉRIMÉ mais utile — VÉRIFIÉ** : fiche ministérielle « Les incubateurs de la recherche
  publique » (page 47687). Mentionne **21 incubateurs** soutenus, emploie le sigle
  « MESRI », statistiques arrêtées **fin 2017**, PDF de coordonnées joint. Point de départ
  historique, chaque entrée étant revérifiée sur le site de l'incubateur.
- **Incubateurs privés, accélérateurs** : aucune liste officielle, par nature.
  Tier 3 assumé, marqué « vérification au fil de l'eau » dans l'interface.

## /academie-industrie

- **CIFRE — VÉRIFIÉ (200)** : <https://www.anrt.asso.fr/fr/le-dispositif-cifre-7844>
  L'ANRT opère le dispositif pour le ministère. Les conditions d'octroi sont publiées en
  PDF daté sur le même site : c'est la source pour `eligibilite`, jamais un résumé tiers.

## /financement

- **Portails à évaluer (200 vérifiés)** : <https://les-aides.fr/>,
  <https://aides-entreprises.fr/>, portail européen Funding & Tenders.
- **Bpifrance** : <https://www.bpifrance.fr/> renvoie **403** aux robots — le site est
  vivant, c'est un blocage anti-robot. À consulter en navigateur ; ne jamais le classer
  « lien mort » automatiquement (`check-liens` distingue désormais les deux cas).
- **Principe** : pour chaque dispositif, la source est la page officielle de l'opérateur
  (ANR, Bpifrance, ADEME, Commission européenne, conseil régional), pas un agrégateur.
  Les agrégateurs servent à *découvrir* les dispositifs, jamais à en citer les règles.

## /innovation

- **Aucune liste officielle**, par nature : ce sont des entreprises privées.
  Tier 3, construction au fil de l'eau, aucun classement ni jugement de qualité.

---

## À faire avant de saisir (Étape 2 et suivantes)

1. Ouvrir en navigateur les pages ministérielles renvoyant 403 (PUI, IRT).
2. Retrouver l'URL exacte de l'annuaire Carnot sur `lereseaudescarnot.fr`.
3. Confirmer la fenêtre de labellisation en cours des pôles sur la source primaire.
4. Pour chaque SATT : SIREN, `page_utile`, et la date de notre propre vérification.
