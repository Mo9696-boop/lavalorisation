# Incubateurs de la recherche publique — lot 3 (29 septembre – 1er octobre 2026)

Ce journal couvre la page « Incubateurs de la recherche publique » (type `incubateur`) : les fiches que le tri de phase 1 (`scripts/triage-incubateurs-2026-09-29.json`) classait en `recherche-publique`, ou en `supprimer` / `doublon` sans les confier à un autre lot. Chaque classement du tri a été revérifié sur pièces avant d'agir.

Règle zéro appliquée partout : rien n'est déduit, un champ sans source reste `null`, chaque valeur renvoie à une URL datée (`consulte_le`). Les sources lues le 29 septembre portent cette date, celles lues le 1er octobre portent la leur.

## Sources de référence

- Ministère (MESR), fiche « Les incubateurs de la recherche publique » : 21 incubateurs soutenus, dont deux abrités par une SATT (Pulsalys, Linksium).
- Ministère, liste PDF des coordonnées des incubateurs (2017) : https://www.enseignementsup-recherche.gouv.fr/sites/default/files/content_migration/document/LISTE_ET_COORDONNEES_INCUBATEURS_2017_870858.pdf
- RETIS, « 19 incubateurs de la recherche publique réunis » (15 septembre 2023) : la liste à jour la plus récente qui ait été trouvée.
- Registre : recherche-entreprises.api.gouv.fr / annuaire-entreprises.data.gouv.fr.

Le site du ministère bloque les robots (erreur 403). Il a été lu dans un vrai navigateur.

## Bilan chiffré

| Action | Nombre |
|---|---|
| Fiches vérifiées et réécrites (restent `incubateur`) | 32 |
| Fiches créées | 5 (dont 3 remplacent une fiche mal nommée) |
| Fiches reclassées dans un autre type (champ `type` seul) | 2 |
| Fiches retirées, avec redirection 301 | 48 |
| Fiches complétées par fusion (fiche d'un autre lot ou hors lot) | 2 (`cti-cetim`, `organisme-bpifrance`, note seulement) |
| Fiches fermées (`statut` dissoute ou fusionnée) | 0 |

Les fiches retirées ne sont pas effacées : elles sont déplacées dans `donnees-retirees/incubateurs-lot3-2026-09-29/`, leurs logos dans le sous-dossier `logos/`.

## Vérifiées et conservées (type `incubateur`)

Toutes ont été mises à jour avec `derniere_verification`, `statut_donnees: incomplet` et `tier: 2`.

**Inscrits sur les listes du ministère ou de RETIS.** Pour une personne morale, la fiche porte le SIREN, le SIRET du siège et l'adresse du registre :

- Agoranov
- IncubAlliance
- Paris Biotech Santé
- Atlanpole (GIP)
- Incubateur Belle de Mai (AGIM)
- Impulse (Marseille ; SIREN non retenu, voir les questions ouvertes)
- Incubateur Provence Côte d'Azur (anciennement PACA-Est)
- Inizià
- BUSI
- Bio-Incubateur Eurasanté
- DECA-BFC
- Emergys Bretagne (porté par 7 Technopoles Bretagne)
- Incubateur Lorrain
- Nubbo
- Quest for change et SEMIA (une seule personne morale, voir les questions ouvertes)
- Neoloji Technopole (anciennement Technopole Grand Poitiers)
- Technopole de La Réunion
- Normandie Incubation

**Incubateurs d'université ou d'école.** Ce ne sont pas des personnes morales : la fiche indique l'établissement porteur dans `chef_de_file`.

- Cnam Incubateur
- Enstartups (ENSTA, Brest)
- Incubateur Arts et Métiers
- 21st by CentraleSupélec
- PC'UP
- X-UP
- Incubateur Télécom Paris
- Créativ'Labz
- Cré'Innov
- Incubateur d'IMT Atlantique
- INITIUM
- TEAM (Mines Saint-Étienne)
- NSTART by N7

**Changements de nom** relevés sur les sites officiels :

- CentraleSupélec → 21st by CentraleSupélec.
- Télécom Paris : ParisTech Entrepreneurs (2009), puis Télécom Paris Novation Center (2019), aujourd'hui « Incubateur Télécom Paris ».
- PACA-Est → Incubateur Provence Côte d'Azur (2023).
- Technopole Grand Poitiers → Neoloji.
- ENSTA Bretagne → ENSTA.
- Les sites ont changé d'adresse pour Impulse (incubateur-impulse.fr), l'Incubateur Lorrain (incubateurlorrain.org), SEMIA (startup-semia.com) et Arts et Métiers (artsetmetiers.fr).

**BUSI.** Ses activités ont été transférées à Clermont Auvergne Innovation le 1er janvier 2021. RETIS le compte toujours comme incubateur de la recherche publique en 2023, sous le nom « BUSI by Clermont Auvergne Innovation ». La fiche reste donc `active`, avec Clermont Auvergne Innovation comme porteur. L'ancien domaine busi.fr ne lui appartient plus : son site a été retiré de la fiche.

**Note Impulse / PUI Impulse.** `incubateur-impulse` est l'incubateur interuniversitaire de Marseille (Château-Gombert). `pui-impulse` est le pôle universitaire d'innovation de Lyon Saint-Étienne, piloté par PULSALYS. Ce sont deux structures sans rapport. L'incubateur marseillais est membre d'un autre PUI, le PUI Provence. Cette distinction figure dans les notes de la fiche.

## Créées

| Fiche | Pourquoi |
|---|---|
| `incubateur-imt-starter` | Remplace `incubateur-telecom-paris-imt-starter`. IMT Starter est l'incubateur de Télécom SudParis, d'IMT Business School et de l'ENSIIE, à Évry. Il n'est pas rattaché à Télécom Paris. |
| `incubateur-ipeps` | Incubateur réel de l'Institut du Cerveau (iPEPS – The Healthtech Hub). Remplace la pseudo-fiche « incubation ecosystem ». |
| `incubateur-tech-forward` | Remplace `incubateur-eurecom-entrepreneurship`, un intitulé qui ne désignait aucune structure. Tech Forward est l'incubateur commun EDHEC, EURECOM et IMT, créé en 2023. |
| `incubateur-avrul` | Incubateur de la recherche publique du Limousin, présent sur les listes du ministère et de RETIS, mais absent de cette page : seule la fiche `filiale-avrul` existait. |
| `organisme-pepite-france` | Pépite France est un réseau national, pas un incubateur. Remplace `incubateur-pepite-france`. |

## Reclassées (champ `type` seul, à reprendre par le lot concerné)

- `incubateur-eurasante` → `agence-innovation` (lot 1). Le GIE Eurasanté (SIREN 409044203) se présente comme une agence de développement économique de la filière santé. L'incubateur, lui, est porté par la fiche `incubateur-bio-incubateur-eurasante`. Les autres champs de la fiche ne sont pas vérifiés.
- `incubateur-scal-e-nov` → `accelerateur` (lot 2). Scal'E-Nov est le programme régional d'accélération du Grand Est, porté par Grand Est Développement (SIREN 434049953). Le domaine scalenov.com est à vendre ; le site actuel est grandestdeveloppement.fr/accelerateur/. L'identifiant de la fiche et ses autres champs restent à reprendre.

**Laissées au lot 4 (Dauphine) :** `incubateur-incubateur-paris-dauphine-d-incubator` et `incubateur-dauphine-psl-entrepreneurial-center`. Constats pour le lot 4 :
- Le nom actuel est « Incubateur Paris Dauphine-PSL », porté par la House of Entrepreneurship de l'université.
- L'incubateur est réservé aux étudiants et diplômés, sans orientation recherche : il relève de `incubateur-autre`.
- « D-Incubator » est un ancien nom, et « Entrepreneurial Center » n'apparaît pas sur le site officiel.

## Retirées (48), avec la redirection 301 correspondante

La liste complète des redirections est dans `scripts/redirections-lot3.txt`.

**Pseudo-fiches « ecosystem » issues de la seule cartographie.** Aucune donnée vérifiée n'était à reprendre.
- Pôles de compétitivité, à recréer sous leur vrai nom et type par le lot 1 (redirection vers la page technopoles et pôles) : Aerospace Valley, Agri Sud-Ouest Innovation, Atlanpole Biotherapies, Capenergies, CARA, Digital League (cluster).
- Programmes d'entreprise (redirection vers la page accélérateurs) : Airbus BizLab, EDF Pulse, Start'inPost (La Poste).
- Fonds ou réseaux d'investisseurs (redirection vers /financement/operateurs) : Engie New Ventures, RATP Capital Innovation, 574 Invest (SNCF), Grenoble Angels.
- Sans organisation réelle derrière : French Tech Antilles, French Tech Guyane, French Tech Polynésie, French Tech Tremplin (programme de la Mission French Tech), Grand Lyon, Greentech Innovation (programme ministériel), Nokia Bell Labs, Schneider Electric. Paris-Saclay Innovation redirige vers `satt-paris-saclay`.
- Le Poool (French Tech Rennes Saint-Malo) : redirigé vers « autres incubateurs ». Piste de création pour le lot 4 : association French Tech, SIREN 331140624 selon le lot 2, qui porte un programme d'incubation.

**Fusions.**
- Cetim → `cti-cetim` : note seulement. La région de la pseudo-fiche contredisait le registre.
- i-PhD → `organisme-bpifrance` : ajout d'une source Bpifrance et d'une note sur le concours.
- Institut du Cerveau → `service-valorisation-institut-du-cerveau`, avec création d'`incubateur-ipeps`.

**Doublons et programmes d'une structure existante.**
- Nantes Tech (communauté French Tech) → Atlanpole.
- « 1024 Deeptech », programme d'incubation de Belle de Mai → Belle de Mai.
- Prémice, remplacé en 2017 par DECA-BFC → DECA-BFC.
- ParisTech Entrepreneurs, ancien nom → Incubateur Télécom Paris. Attention : le domaine paristech-entrepreneurs.fr héberge aujourd'hui un blog sans lien avec l'incubateur.
- TEAM Gardanne, l'un des trois sites de TEAM → TEAM.
- Linksium Health → SATT Linksium ; Pulsalys Life Sciences → SATT Pulsalys. Aucun programme distinct n'a été trouvé.
- ENSTA Paris : pas d'incubateur propre. L'ENSTA renvoie vers les incubateurs d'IP Paris et vers Enstartups → Enstartups.
- PSL Lab : espace de coworking de PSL-Pépite → `pepite-psl`.
- Incubateur Lyon 1 : aucun incubateur propre, l'incubation est assurée par Pulsalys → `satt-pulsalys`.
- Doublons vers des fiches d'autres lots, sans contenu propre à reprendre. Les fiches cibles n'ont pas été touchées :
  - BioIncubateur / CEEI BioMedical → `incubateur-bic-montpellier`
  - Climate House → `incubateur-paris-et-co`
  - KEDGE Business Nursery Bordeaux, programme d'incubation de KEDGE Entrepreneurship → `incubateur-kedge-entrepreneurship`
  - La Ruche Women → `incubateur-la-ruche`
  - SINGA France → `incubateur-singa`

**Structures introuvables ou disparues.** Redirection vers la page de la catégorie.
- Food'Inov : aucune existence trouvée.
- « Université incubateur Sorbonne Paris Cité » : aucun incubateur de ce nom aujourd'hui. Il s'agit peut-être d'une confusion avec Incub'SPN (Sorbonne Paris Nord), un incubateur généraliste à proposer au lot 4.
- Incubateur de l'Institut de la Vision : il n'est plus mentionné sur le site de l'institut. Le soutien aux start-up semble passer par le programme MGA, opéré par iPEPS.
- Mines Paris – PSL : pas d'incubateur sous ce nom.

## Comparaison avec la liste officielle (tâche 2)

Les 18 incubateurs du PDF de 2017 et les 19 de RETIS (2023) ont tous maintenant une fiche active de type `incubateur`. Le seul manquant, AVRUL, a été créé.

Historiques disparus : l'Incubateur régional de Picardie a été fermé au registre le 2013-12-20 (SIREN 513936104). Aucune fiche n'a été créée.

## Logos

Les logos de cette phase ont tous été pris sur le site officiel de chaque structure. Leur provenance est consignée dans `scripts/logos-provenance-lot3.json`.

- Logos ajoutés pour les fiches nouvelles : `incubateur-ipeps.svg`, `incubateur-avrul.png` (même fichier que `filiale-avrul`) et `organisme-pepite-france.svg` (repris de l'ancienne fiche).
- Pas de logo pour IMT Starter (aucun logo d'en-tête identifié avec certitude) ni pour Tech Forward (pas de site propre).
- 22 logos de fiches retirées ont été déplacés dans `donnees-retirees/…/logos/`. Leurs entrées sont listées sous `retires` dans le JSON, pour être retirées de `scripts/logos-provenance.json` lors de la fusion.

## Questions ouvertes

1. **Impulse.** Le registre compte, à l'adresse de l'incubateur, l'association « INCUBATEUR UNIVERSIT. ACADEMIE AIX MARSE » (SIREN 435102884). Aucune source ne la relie explicitement à Impulse : SIREN laissé vide.
2. **Quest for change / SEMIA.** Les deux partagent le même SIREN (478443898, nommé QUEST FOR CHANGE au registre). Le SIREN est porté par la fiche Quest for change, SEMIA garde la sienne comme incubateur. Faut-il fusionner les deux fiches ?
3. **Conflits d'adresse**, la fiche reprend celle du registre :
   - Atlanpole : code postal 44000 au registre, 44300 sur le site.
   - IPCA : Biot au registre, Valbonne sur le site.
   - Technopole de La Réunion : Saint-Denis au registre, Sainte-Clotilde sur le site.
4. **Fiches à la frontière avec les PEPITE ou les « autres incubateurs »** : Créativ'Labz, NSTART by N7, Cnam Incubateur, Tech Forward. Ils sont adossés à un établissement, mais ouverts à des projets qui ne viennent pas de la recherche.
5. **Atlanpole, Neoloji, Technopole de La Réunion** sont aussi des technopoles. Ils sont rangés ici pour leur incubateur de la recherche publique. À coordonner avec le lot 1 pour éviter un doublon de fiche.
6. **iPEPS** : son site dédié semble peu mis à jour, et le domaine ipeps-institutducerveau.org ne répondait pas.
7. **Belle de Mai** : son site bloque les robots, si bien que ses membres académiques actuels n'ont pas été relus.
8. **Pistes possibles**, hors listes officielles et non créées : l'incubateur de Chimie Paris-PSL (cité par PSL) et Incub'SPN.
9. **`filiale-avrul`** (hors lot) : le registre montre une SAS AVRUL (SIREN 939407615, créée en 2025) et l'ancienne association (SIREN 503371965). La fiche filiale ne porte encore aucun SIREN.
