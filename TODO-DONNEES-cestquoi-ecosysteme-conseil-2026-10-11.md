# Blocs « C’est quoi ? » — Écosystème et Conseil (11 octobre 2026)

Contenus : `src/lib/explications-ecosysteme.ts`. Branchement : `src/pages/[...chemin].astro`.
Toutes les pages ci-dessous ont été lues le 11 octobre 2026 (`consulte_le: '2026-10-11'`).

## /ecosysteme

| Phrase publiée | Source |
|---|---|
| Valoriser la recherche publique, c’est rendre ses résultats utilisables ou commercialisables : par une start-up, une licence accordée à une entreprise, une collaboration avec l’industrie. | curie.asso.fr, « Qu’est-ce que la valorisation ? » (définition reprise du CNESER) |
| Des structures font ce travail à côté des laboratoires. Une SATT, par exemple, détecte les inventions, les évalue, les protège et les conduit jusqu’au marché. | satt.fr/societe-acceleration-transfert-technologies |
| Cette rubrique range ces structures en six familles. | structure du site (src/lib/architecture.ts) |

Schéma (composant Chemin) : Le laboratoire → Détecter (repérer, évaluer) → Protéger (brevet, propriété intellectuelle) → Le marché (licence, start-up, collaboration). Mots tirés de satt.fr (les deux pages) et de curie.asso.fr.

## Catégories (texte seul, sans schéma)

**Acteurs régionaux et d’établissement**
- Une SATT, société d’accélération du transfert de technologies, protège les inventions de la recherche publique et les conduit jusqu’au marché. Il y en a 13. — satt.fr/societe-acceleration-transfert-technologies (« Les 13 SATT »)
- Pour un chercheur, elle peut financer un prototype ou une preuve de concept, et guider le projet jusqu’à la création d’une start-up. — satt.fr/chercheurs
- Un pôle universitaire d’innovation (PUI) organise, autour d’une université, la valorisation, le transfert de technologies et la création de start-up deeptech. — curie.asso.fr, page « L’accompagnement des PUI »

**Organismes nationaux de recherche** (/ecosysteme/organismes-nationaux)
- Les grands organismes de recherche ont leurs propres structures de transfert. — illustrée par les deux sources suivantes
- Inserm Transfert, par exemple, est la filiale privée de l’Inserm : elle accompagne les chercheurs de l’Inserm pour valoriser leurs travaux. — inserm-transfert.fr (accueil)
- CNRS Innovation protège des inventions, accompagne des projets innovants et aide à créer des start-up. — cnrsinnovation.com (accueil, description de sa certification)

**Santé et biotechnologies**
- Un institut hospitalo-universitaire (IHU) associe une université, un établissement de santé et un ou plusieurs organismes de recherche. — anr.fr, appel à projets IHU 2022
- Il mène à la fois recherche, soin, prévention, formation et transfert de technologies. — même page
- Un biocluster regroupe des laboratoires, des centres de recherche, des centres de soins et des entreprises de la santé. — info.gouv.fr, communiqué du 5 décembre 2022 (Paris Saclay Cancer Cluster), lu dans le navigateur

**Transfert appliqué et partenariat industriel**
- Ici, laboratoires publics et entreprises travaillent ensemble. Le programme Carnot aide les laboratoires à signer plus de contrats de recherche avec les entreprises. — anr.fr, appel à candidatures Carnot 2026
- Les IRT et les ITE reposent sur un partenariat public-privé entre établissements académiques et entreprises. Ils mènent leurs projets sur place. — entreprises.gouv.fr, « L’articulation avec les partenaires des écosystèmes d’innovation » (« in situ »)
- Un pôle de compétitivité rassemble, sur un territoire et un thème, des entreprises, des laboratoires et des établissements de formation, autour de projets de R&D en commun. — entreprises.gouv.fr, présentation des pôles de compétitivité

**Incubateurs deeptech et accélérateurs**
- Un incubateur aide à transformer une idée innovante en entreprise. Il intervient tôt, quand le projet émerge. — bpifrance-creation.fr, « Les incubateurs »
- Les incubateurs de la recherche publique sont nés de la loi sur la recherche et l’innovation de juillet 1999. Leur mission : faire passer les technologies des laboratoires publics vers l’économie, en créant des entreprises innovantes. — enseignementsup-recherche.gouv.fr, fiche « Les incubateurs de la recherche publique » (lue dans le navigateur)
- Un accélérateur vient ensuite : il s’adresse à des entreprises déjà créées ou proches de leur mise sur le marché. — bpifrance-creation.fr, « Les incubateurs »

**Animation, cartographie et orientation**
- Le Réseau C.U.R.I.E. est l’association française des professionnels de la valorisation de la recherche publique. — curie.asso.fr (accueil)
- Il propose des formations aux métiers de la valorisation et organise un congrès. — curie.asso.fr, « Nos actions »

## /conseil

| Phrase publiée | Source |
|---|---|
| Ce site range les cabinets en sept familles, d’après le métier qu’ils exercent. | données du site (src/lib/familles-conseil.ts) |
| Certains montent des dossiers d’aide : crédit d’impôt recherche, projets européens. D’autres protègent et transfèrent des inventions, ou préparent les dossiers d’un produit de santé. | données du site : intitulés et descriptions des familles (familles-conseil.ts) |
| Pour les brevets et les marques, le titre de conseil en propriété industrielle est réservé : seuls les professionnels inscrits sur une liste tenue par l’INPI le portent. | inpi.fr, « Conseil en propriété industrielle » |

Schéma (Chemin en carte, liens vers les familles de la liste) : Un dossier d’aide (CIR, CII, JEI) · Un projet européen (Horizon Europe) · Une invention (brevets, licences) · Un produit de santé (qualité, réglementaire). Mots tirés des descriptions de familles du site. Le chapô déjà en place sur /conseil (entreprise privée, différence avec une SATT, neutralité) n’a pas été modifié.

## Non sourcé, donc non écrit

- Pages du ministère sur les SATT et les PUI : le site affichait une vérification anti-robot (non contournée). Les SATT et les PUI sont donc sourcés par satt.fr et curie.asso.fr.
- info.gouv.fr (IRT et ITE) refusait la lecture : remplacé par entreprises.gouv.fr.
- Définition officielle du label Carnot et de la « recherche partenariale » : pas trouvée sur les pages ouvertes (lereseaudescarnot.fr n’en donne pas) ; seule la phrase sur les contrats est publiée.
- Filiales et services de valorisation d’établissement, CHU, CRITT, centres techniques industriels, portails : pas de phrase (trois phrases au plus par bloc). La page entreprises.gouv.fr sur les CTI a été lue mais non utilisée.
- CNRS Innovation : aucune page lue ne dit qu’elle est une filiale du CNRS ; le mot n’est pas écrit.
- Conseil : aucune source officielle ne définit le métier de cabinet de conseil en innovation ; aucun tarif, aucun nombre de cabinets externe. Chiffres repérés mais non publiés : fonds SATT (856 M€), 24 PUI lauréats, nombre de pôles (52 ou 53 selon les versions de la page).
- Les fichiers PDF (fiche SATT du ministère, synthèse IHU de l’ANR) n’étaient pas lisibles : non cités.
