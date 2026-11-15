# Familles de financement manquantes (2026-10-08)

Objectif : ajouter les familles absentes de l'annuaire. Il s'agit des financements privés et quasi-fonds propres, des garanties, des programmes européens hors ERC, EIC et MSCA, des fondations hors santé et de la Bretagne.

Chaque fiche a été écrite après lecture de sa page officielle le 2026-10-08, avec curl. Une valeur n'est remplie que si la page l'écrit. Aucune fiche existante n'a été réécrite : seule la ligne `categorie` de deux fiches a changé (voir plus bas).

`npx astro check` : 0 erreur. Le build n'a pas été lancé, car d'autres agents travaillent en parallèle.

## Deux nouvelles catégories

- `garantie` (libellé « Garantie », icône bouclier) : Bpifrance garantit un prêt ou un investissement, sans rien verser.
- `quasi-fonds-propres` (libellé « Quasi-fonds propres », icône part de capital en pointillé) : par exemple les obligations convertibles.

Fichiers modifiés :
- l'enum de `src/content.config.ts` ;
- `CATEGORIES` dans `src/lib/financement.ts` ;
- deux tracés dans `src/lib/icones.ts`.

Deux fiches existantes ont changé de catégorie (seule la ligne `categorie` a été modifiée, avec un commentaire sur la ligne) :
- `bpifrance-garantie-innovation` : `prestation` devient `garantie`. La page décrit une garantie de prêts bancaires.
- `bpifrance-oc-french-tech-seed` : `equity` devient `quasi-fonds-propres`. Ce sont des obligations convertibles, que Bpifrance range elle-même en quasi-fonds propres (pages FIEE et FAST du catalogue).

## Ajouts : 24 dispositifs

### Bpifrance : prêts, avances et garanties pour l'innovation (13)
| id | catégorie | montants lus |
|---|---|---|
| bpifrance-avance-innovation | avance récupérable | jusqu'à 3 M€, 70 %, 36 mois |
| bpifrance-pret-innovation-rd | prêt | jusqu'à 3 M€ |
| bpifrance-pret-taux-zero-innovation | prêt | jusqu'à 3 M€ (4 Régions partenaires) |
| bpifrance-pret-amorcage-vert-invest-eu | prêt | 50 000 à 300 000 €, 8 ans |
| bpifrance-pret-amorcage-investissement-vert-invest-eu | prêt | 100 000 à 1 M€, 8 ans |
| bpifrance-pret-amorcage-bei | prêt | 50 000 à 300 000 €, 8 ans |
| bpifrance-pret-innovation-relance-invest-eu | prêt | 50 000 à 2 M€, 7 ans |
| bpifrance-pret-recherche-developpement-ue | prêt | 50 000 à 2 M€, 8 ans |
| bpifrance-avance-cir | prêt | à partir de 100 000 €, 80 % de la créance |
| bpifrance-garantie-creation | garantie | quotité 60 % |
| bpifrance-garantie-fonds-propres | garantie | 3 M€ par opération, 10 ans |
| bpifrance-garantie-caution-bailleur-sui | garantie | 50 000 à 500 000 €, quotité 80 % |
| bpifrance-qualification-entreprise-innovante-fcpi | label | valable 3 ans |

### Investissement privé : cadre officiel (3)
- `dgfip-reduction-impot-ir-pme` : réduction « Madelin », lue sur la fiche Entreprendre Service Public F37091.
  - Taux : 18 % pour une PME, 30 % pour une JEI, 40 % pour une JEII, 50 % pour une JEIR.
  - Rangée en `credit-impot`, la catégorie la plus proche. Le résumé dit bien « réduction d'impôt ».
- `france-angels-business-angels` : démarche de dépôt auprès d'un réseau membre. Délai de réponse publié : 3 semaines (`delai_decision`).
- `amf-financement-participatif-psfp` : cadre européen des plateformes agréées par l'AMF. Plafond de 5 M€ sur 12 mois par porteur. Aucune plateforme commerciale n'est citée.

### Europe (6)
- `commission-europeenne-horizon-europe-pilier-2` : projets collaboratifs des six clusters.
- `commission-europeenne-life-close-to-market` : **clos** (appel 2026 terminé le 22 septembre 2026, appel annuel).
- `eit-urban-mobility-soutien-startups` : jusqu'à 2,5 M€ en co-investissement, prochaine date de relève le 16 novembre 2026.
- `eit-rawmaterials-kava-upscaling` : 500 000 à 2,5 M€, clôture le 16 octobre 2026.
- `eit-health-tto-beyond-the-lab` : appel aux bureaux de transfert, clôture le 2 novembre 2026.
- `eic-eit-prix-femmes-innovatrices` : 20 000 à 100 000 €, clôture le 1er décembre 2026.

### ANR : aide au montage de projets européens (2)
- `anr-j-mrsei` : 36 000 € sur 24 mois, dépôt jusqu'au 31 décembre 2026.
- `anr-srsei` : 17 000 € sur 12 mois, en continu jusqu'au 31 décembre 2026.

Les nouvelles fiches remplissent `echeances` quand la page publie des dates. `taux_reussite` est laissé à `null` : aucune page lue ne le publie.

## Écartés, et pourquoi
- **Bretagne (ARED, aides à l'innovation)** : bretagne.bzh affiche toujours une vérification anti-robot, y compris dans le navigateur intégré. Elle n'a pas été contournée et l'onglet a été fermé. Rien n'a été lu.
- **Interreg** :
  - North-West Europe : tous les appels 2021-2027 sont clos (dernier le 28 mai 2026) et aucun nouvel appel n'est annoncé.
  - Sudoe : le 4e appel est ouvert, mais il vise des politiques publiques (incendies, vieillissement), portées par des autorités publiques.
  - Interreg Europe : échanges entre pouvoirs publics, pas de financement de la recherche ou de l'innovation.
  - Aucune fiche.
- **Digital Europe** : le programme finance le déploiement du numérique (calcul, IA, cybersécurité, pôles EDIH), pas la valorisation de la recherche. Aucun appel ciblé n'a été trouvé.
- **EIT Food (Seedbed Venture Catalyst)** : seuls les projets de sept partenaires nommés peuvent candidater.
- **EIT Health, appel aux incubateurs universitaires (« Beyond the Idea »)** : il ressemble à l'appel aux bureaux de transfert. Une fiche pourra être ajoutée plus tard.
- **Bpifrance, prêt d'amorçage stratégique BEI** : il reprend le prêt d'amorçage BEI, mais la page n'affiche pas de montant.
- **Fonds Bpifrance FAST, FIT2 et FIEE** : ils visent le tourisme ou des entreprises rentables de plus de 2 M€ de chiffre d'affaires, pas l'innovation issue de la recherche.
- **Bpifrance Horizon Europe** : c'est un accompagnement au montage. Il est cité comme source de la fiche du pilier 2, sans fiche à part.
- **Fondation de France, hors cardiologie** : biodiversité, santé-environnement et prix Jean Valade 2027 sont tous **clos**. La fondation écrit qu'elle revoit sa stratégie. C'est la même règle que dans le lot précédent.
- **Fondation MAIF** : elle finance la recherche sur les risques, mais aucun appel en cours n'est publié sur son site.
- **Fondation pour la recherche sur la biodiversité** : le seul appel en cours est une relecture de rapport de l'IPBES, pas un financement.
- **Fondation Carasso et Institut de France** : les appels ouverts portent sur l'alimentation, l'art ou la solidarité internationale, pas sur la recherche.
- **Plateformes de financement participatif ou réseaux de business angels pris un par un** : ce sont des acteurs commerciaux ou associatifs, et la consigne l'exclut. Seuls les cadres officiels sont retenus.

## Organisations
Aucune fiche d'organisation créée. Les opérateurs sans fiche sont nommés dans `operateur_nom` :
- France Angels ;
- AMF ;
- EIT Urban Mobility, EIT RawMaterials, EIT Health ;
- CINEA.

Pistes pour une fiche `financeur-eit` plus tard : https://www.eit.europa.eu.

## Pistes pour un prochain passage
- Bretagne : à lire depuis un navigateur humain.
- EIT : les autres communautés (InnoEnergy, Climate-KIC, Manufacturing) quand elles ouvrent un appel.
- Horizon Europe : une fiche par cluster ou par mission si le propriétaire le souhaite.
