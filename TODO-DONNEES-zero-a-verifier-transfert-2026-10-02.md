# Données : lot « transfert », consigne zéro « à vérifier » (vérification des 2 et 3 octobre 2026)

Le lot compte 69 fiches : 13 SATT, 29 PUI, 19 filiales et 8 services de valorisation, plus 3 services déjà vérifiés le 2026-09-28. Pour ces trois derniers, seules les notes ont été nettoyées.

Résultat : **69 fiches gardées, 0 retirée, 0 dissoute ou fusionnée.** Toutes sont en `statut_donnees: incomplet`, avec `derniere_verification: 2026-10-03`. Aucune n'est passée en `complet`, parce que contacts, direction et effectifs restent vides partout. Aucune n'est en `a-verifier`. Les sources ont été lues le 2026-10-02 (registre, Réseau SATT, premières SATT) ou le 2026-10-03 (tout le reste). `scripts/redirections-zav-transfert.txt` est vide, puisqu'aucune fiche n'a été retirée.

Règles suivies :
- **Adresse et SIRET** : on retient ceux du siège au registre (recherche-entreprises.api.gouv.fr / annuaire-entreprises). Le schéma définit `adresse` comme « le siège tel qu'un registre l'écrit ». Quand le site officiel affiche une autre adresse, l'écart est noté ci-dessous, pas dans la fiche.
- **Date de création** : on garde la date du registre, sauf si le site officiel en donne une autre. Dans ce cas, la date passe à `null`.
- **Valeurs tirées du seul tableur interne** (« French Life Science Innovation Ecosystem 2025.xlsx ») : retirées si aucune page publique ne les confirme. Cela concerne surtout les `domaines` en anglais.
- **Cartographie** : les titres de thème dans `domaines` et la source `cartographie_…docx` sont conservés (satt-linksium, satt-pulsalys, filiale-avrul). Les régions de ces fiches restent reconnues par `src/lib/incubateurs.ts`.

## 1. SATT (13) : gardées et corrigées

La liste vient du site du Réseau SATT (satt.fr), qui annonce 13 SATT. Les 13 fiches y correspondent. Au registre, toutes sont actives, et le SIREN, le SIRET du siège, l'adresse et la date concordent.

Partout : `departement` est renseigné à partir du registre (code du siège), les sources sont redatées et la note de doute est supprimée.

| Fiche | Corrections |
|---|---|
| satt-ast | Écosystème réécrit d'après la page Gouvernance (5 actionnaires académiques et Bpifrance, plus 7 établissements valorisés). Note « Cedex » retirée. |
| satt-axlr | Écosystème réécrit d'après la page Gouvernance. « Montpellier SupAgro » devient « Institut Agro », UPVM et Unîmes sont ajoutées. Note « août 2012 » retirée (non retrouvée sur le site). |
| satt-conectus | Écosystème : 85 laboratoires alsaciens, « première SATT créée en France en 2012 » (site). |
| satt-erganeo | Mission et voies réécrites d'après l'accueil du site. « Maturation jusqu'au Proof of Concept » n'y figure pas. Note retirée. **Écart** : les mentions légales affichent l'ancien SIRET 539 868 224 00038, le registre donne le siège actuel en …00046. Le registre est retenu. |
| satt-linksium | Écosystème : actionnaires lus sur la page « Notre écosystème » (Bpifrance, CEA, CNRS, Grenoble INP-UGA, Inria, UGA, USMB). |
| satt-lutech | Mission réécrite. Retiré, faute de source : « Sorbonne Université confie à Lutech la gestion de sa PI et la négociation des contrats ». Actionnaires lus sur la page Gouvernance. |
| satt-nord | `page_utile` passe de Pappers à l'annuaire officiel. Note retirée. **Écart** : les mentions légales du site donnent pour siège le 25 avenue Charles Saint-Venant et le SIRET …00024. Le registre donne le 16 rue de Tournai, SIRET …00057, établissement ouvert le 2016-05-01. Le registre est retenu. |
| satt-ouest-valorisation | Écosystème : intégrée aux 4 PUI de son territoire (site). |
| satt-paris-saclay | Rien à corriger (actionnaires et « acteur commun » confirmés). |
| satt-pulsalys | Note reformulée avec sa source : siège au 10 avenue Jean Capelle Ouest depuis le 2025-09-01 (date d'ouverture de l'établissement au registre). |
| satt-sayens | **`date_creation` passe de 2013-11 à 2007-12-21**, date d'immatriculation de la personne morale au registre. La date d'activité de SATT (novembre 2013) reste dans la note. Écosystème complété avec la liste des actionnaires. |
| satt-sud | Écosystème complété (actionnaires, antenne de Sophia Antipolis confirmée par la page Contact). Note limitée aux faits du registre. |
| satt-toulouse-tech-transfer | Retiré, faute de source : « environ 140 laboratoires ». Écosystème limité aux actionnaires (Bpifrance, CNRS, Université de Toulouse) et aux cofinanceurs (Région, Métropole). |

## 2. PUI (29) : gardées et corrigées

La liste vient de l'annexe officielle du MESR de juillet 2023 (PDF lu le 2026-10-03), qui compte 24 lauréats et 5 projets en phase d'amorçage. Les 29 fiches y correspondent, avec les mêmes chefs de file et les mêmes montants.

La page d'annonce du MESR renvoie une erreur 403 aux lecteurs automatiques (Cloudflare). Elle est citée par sa copie archivée sur web.archive.org. Les cinq sites pilotes de 2021 sont confirmés par la page du MESR du 7 décembre 2022 (copie archivée) : Clermont Auvergne, Normandie Université, Sorbonne Université, Strasbourg et Montpellier.

Partout :
- l'indicateur s'appelle désormais « Financement maximum alloué (France 2030) », le terme de l'annexe ;
- mission, écosystème et périmètre sont réécrits d'après la page officielle du PUI, lue le 2026-10-03 ;
- `ville` = ville du siège du chef de file au registre, ou ville indiquée par le site du PUI.

| Fiche | Corrections notables |
|---|---|
| pui-a | `site_web` : page du PUI-A sur unistra.fr, au lieu de l'accueil de l'université. Périmètre « Grand Est » retiré. |
| pui-bfc | **`chef_de_file` passe à « Université Marie et Louis Pasteur »**, qui porte le PUI selon sa page officielle. L'annexe de 2023 disait « U. Bourgogne Franche-Comté » : l'écart est expliqué dans la note. `site_web` : umlp.fr/pui-bfc. Ville : Besançon (Dijon retiré). Le budget du site (2 415 000 €) diffère du maximum de l'annexe (2,5 M€) : seul le maximum de l'annexe est affiché, avec son libellé exact. |
| pui-bordeaux | Ville : Talence retiré. |
| pui-fitinnove | `site_web` : site du PUI Grenoble Alpes. Ville : Saint-Martin-d'Hères (siège de l'UGA). |
| pui-impulse | `chef_de_file` : « ComUE Université de Lyon » (annexe). Note réduite. Le SIRET de PULSALYS, cité dans un titre de source, en est retiré. |
| pui-innovation-alliance | Ville : Gif-sur-Yvette (siège de l'Université Paris-Saclay), au lieu d'Orsay. `site_web` inchangé (accueil de l'université) : aucune page dédiée au PUI n'a été trouvée. |
| pui-ip3 | `site_web` : page IP³ sur ip-paris.fr. |
| pui-l-vorteks | Écosystème d'après Eurasanté (membre fondateur). `site_web` inchangé (accueil de l'université de Lille) : aucune page dédiée n'a été trouvée sur univ-lille.fr. |
| pui-montpellier | Chiffre « cumul annoncé 9 M€ » retiré (non retrouvé). Seuls les 6,5 M€ de l'annexe restent. |
| pui-nantes-universite | Périmètre : Loire-Atlantique et Vendée (site). |
| pui-normandie | `site_web` : page P.U.I. Normandie. Ville : Caen (siège de la ComUE). Rouen retiré. |
| pui-polaris | `nom_complet` : « Unys, le Pôle universitaire d'innovation lorrain », nom d'usage actuel sur le site de l'Université de Lorraine. |
| pui-predict | `site_web` : page PUI PREDICT du Mans Université. |
| pui-universite-toulouse-innovation | `site_web` : page « UT Innovation » (Lab Connect). Nom d'usage ajouté en note. |
| pui-valo-cite | `site_web` : page ValoCité. `nom_complet` : ValoCité. |
| autres PUI | Missions et écosystèmes resserrés sur ce que dit la page officielle. Valeurs retirées faute de source, notamment l'ancien « Alsace / Grand Est » et la formule « Coordination… » de l'ancien document. |

## 3. Filiales (19) : gardées et corrigées

Le communiqué fondateur de RENAFI (21 avril 2022, PDF lu le 2026-10-03) confirme 15 des 19 structures : ADERA, ADRINORD, AMVALOR, ARMINES, AVRUL, CAPACITÉS, Centrale Innovation, EZUS Lyon, Floralis, FX-Conseil, INPG Entreprise, INSAVALOR, Protisvalor, UTEAM et VALUTEC.

**Source retirée** : le rapport IGÉSR–IGF de janvier 2025 n'est plus en ligne (404, aucune copie archivée). La phrase des notes qui s'appuyait sur lui est supprimée.

Partout, le SIREN, le SIRET du siège, l'adresse, la date, la région et le département viennent du registre, sauf exceptions ci-dessous. Toutes les filiales sont actives au registre.

| Fiche | SIREN retenu | Points d'attention |
|---|---|---|
| filiale-adera | 403280308 | Ville : Pessac (registre et mentions légales), au lieu de Bordeaux. **`date_creation` = null** : le registre donne 1996-01-01, le site parle d'une association de 1967 devenue SAS en juillet 2020. |
| filiale-adrinord | 775624380 (association) | **Ville corrigée de Valenciennes à Lille**, siège au registre et sur le site. **`rattachement` passe à null** : le lien avec l'UPHF n'apparaît nulle part. `date_creation` = null : le registre donne 1985, le site parle de « racines depuis plus de 50 ans ». |
| filiale-agroparistech-innovation | 944581586 (SAS créée le 2025-05-14) | L'association historique (312097280) est **fermée au registre depuis le 2025-09-22**. La page d'AgroParisTech confirme le passage en SAS en 2025, d'où la note. `site_web` : page AgroParisTech Innovation. |
| filiale-amvalor | 820003093 | **amvalor.fr ne répond plus** (le nom de domaine ne se résout pas). `site_web` : page AMVALOR sur artsetmetiers.fr. |
| filiale-armines | 775664113 (association) | `rattachement` : « écoles partenaires, dont Mines Paris – PSL et IMT Nord Europe », les deux noms cités sur l'accueil du site. |
| filiale-avrul | **939407615 (AVRUL SAS, 2025-01-08)** | **Décision** : le site officiel est « le site officiel de l'AVRUL SAS » (mentions légales), présidée par le président de l'université de Limoges. La SAS est donc retenue. L'association A.V.R.U.L (503371965, 2008) reste active au registre, à la même adresse ; elle n'est pas affichée sur la fiche. Périmètre issu de la cartographie (« Deeptech, ingénierie, numérique ») remplacé par « Limousin ». |
| filiale-capacites | 483434247 | |
| filiale-centrale-innovation | 389743469 | Ville : Écully (registre), au lieu de Lyon. `rattachement` : écoles Centrale de Lyon, Nantes et Méditerranée (site). `date_creation` : « 1993 », l'année seule, parce que le registre donne un 1er janvier. |
| filiale-clermont-auvergne-innovation | 793372525 | **SIRET corrigé** : …00014 (ancien, encore affiché sur les mentions légales) devient …00055 (siège actuel au registre). `date_creation` = null : le registre donne 2013-05-15, le site parle d'une filiale depuis fin 2019. Source societe.com remplacée par l'annuaire officiel. |
| filiale-ezus-lyon | 378266845 | `site_web` : ezuslyon.fr (redirection). |
| filiale-floralis | 452135452 | Dénomination au registre : **UGA FILIALE** (`nom_complet`). Le site dit « Floralis UGA Filiale ». Ville : Gières (siège). |
| filiale-fx-conseil | 389870858 | Dénomination au registre : **POLYTECHNIQUE SOLUTIONS** (`nom_complet`), après un changement de dénomination enregistré en 2025. L'École polytechnique présente toujours sa filiale sous le nom FX-Conseil. `site_web` : portail.polytechnique.edu/fxconseil. Date « 1993 » : registre et site concordent. |
| filiale-grenoble-inp-entreprise | **382060325 (INPG ENTREPRISE)** | L'entité « GRENOBLE INP ENTREPRISE » (804698025) est **fermée depuis 2017** et n'a pas été retenue. Retenue à la place : INPG ENTREPRISE, nommée dans le communiqué RENAFI et dont le siège (Minatec, 3 parvis Louis Néel) est l'adresse de contact du site. |
| filiale-insavalor | 345038244 | |
| filiale-lyon-3-valorisation | 442646998 | **Site mort**, et l'université ne la mentionne plus sur ses pages actuelles. Gardée pour deux raisons : le registre la donne active (mise à jour RNE du 2026-09-23, président en fonction), et le PAP 2020 officiel de Lyon 3 la désigne comme sa « filiale de valorisation (L3V) ». `site_web` = null. **Fragile** : à retirer si elle disparaît du registre. |
| filiale-protisvalor | 441801651 | Dénomination au registre : PROTISVALOR MEDITERRANEE. **Écart** : les mentions légales donnent le 5-9 boulevard Maurice Bourdet (13001), le registre donne pour siège le Jardin du Pharo (13007). Le registre est retenu. |
| filiale-telovalor | 984588376 | Filiale commune de l'Université de Toulon et de TVT Innovation (page de TVT). `site_web` = null : l'accueil de l'université n'est pas le site de la filiale. `page_utile` : page de TVT. Le rapport d'activité de l'université cité auparavant renvoie une 404 et a été retiré. |
| filiale-uteam | 342300241 | |
| filiale-valutec | 421721382 | **Site et logo étaient faux** : valutec.com est le site de Valu Tec, Inc. (Fort Wayne, Indiana, États-Unis). Le vrai site est valutec.fr (mentions légales : VALUTEC SA, RCS Valenciennes 421 721 382). Le logo est remplacé, l'ancien est déplacé dans `donnees-retirees/zero-a-verifier-2026-10-02/transfert/` (voir `scripts/logos-provenance-zav-transfert.json`). Ville : Aulnoy-lez-Valenciennes (siège). `date_creation` = null : le registre donne 1999-01-04, l'UPHF parle de « 25 ans en 2023 ». |

## 4. Services de valorisation

### Revérifiés (8)

| Fiche | Corrections |
|---|---|
| service-valorisation-cea-tech | Supprimés, faute d'avoir été revus sur une source actuelle : la liste des plateformes régionales (Toulouse, Lille, Metz, Nantes, Bordeaux, Cadarache, document de 2016), l'appartenance aux Carnot, les « laboratoires communs », les licences et la note sur la Direction de la valorisation. Il reste ce que disent le site CEA Tech et sa plaquette : 3 instituts, brevets, plateformes, start-up. Ville : Grenoble et Paris-Saclay. Domaine « Deeptech / Medtech » (tableur) retiré. |
| service-valorisation-ihu-ican | Note de conflit réécrite : seules les deux dénominations, celle du registre et celle de l'institut, sont gardées. L'écart « Institut de Cardiométabolisme » contre « Cardiologie-Métabolisme » (ANR) et l'écart sur la fin de financement (2024 ou 2028) vont ici. Le chiffre ANR (54 521 490 €, fin du projet en décembre 2028) est revérifié. Consortium MEDITWIN retiré (non retrouvé). `departement` : 75. |
| service-valorisation-ihu-strasbourg | **`date_creation` passe de 2011-11-25 à « 2011-11 »** : le registre dit le 25, le site le 28 novembre. Le mois est commun aux deux sources. MEDITWIN retiré. Chiffre ANR revérifié. `departement` : 67. |
| service-valorisation-imagine-institute | Mission réécrite d'après la page du département. Retirés : détection, brevets, licences et « structures de valorisation des membres fondateurs depuis 2016 » (non retrouvés). France Biotech (2018) confirmé. Rattachement réduit à ce qui est vérifiable. Domaine passé en français. |
| service-valorisation-inria | **`nom_complet` = null, et `nom` devient descriptif** : deux offres d'emploi officielles se contredisent. L'une (2025) parle de « Direction générale déléguée à l'innovation (DGDI) », l'autre (2026, archivée) de « Direction générale déléguée au transfert et aux partenariats industriels (DGD-I) ». Supprimés : la mention EPST (Légifrance renvoie une 403), l'historique d'Inria-Transfert (presse), InriaTech, les licences, les Innovation Labs, l'essaimage, la liste des centres et le domaine du tableur. **inria.fr affiche une page anti-robot** : la page `site_web` n'a pas pu être lue, mais l'URL du domaine officiel est conservée. |
| service-valorisation-institut-curie-valo | Note de doute retirée (« certains articles tiers… », « tantôt »). « Tech Transfer Advisory Committee » devient « Comité Tech Transfer », terme du site. Sources Wikipédia et tableur retirées. Chiffre « 22 professionnels » confirmé (article du 5 novembre 2024). |
| service-valorisation-institut-du-cerveau | Note réduite aux faits. Phrase interne « au sens strict de la commande » retirée. Wikipédia retiré. |
| service-valorisation-institut-pasteur-innovation | `site_web` : nouvelle URL après redirection. Retirés : « ne couvre pas nécessairement… » (doute) et le réseau des 32 instituts (non retrouvé). « Fonds d'investissement » est retiré des voies. Domaine du tableur retiré. |

### Notes seulement (3, vérifiés le 2026-09-28)

- service-valorisation-ap-hp-ddrci : retrait de « nom d'origine dans le tableur », de « le sigle DDRCI n'y apparaît pas » et de la phrase sur la page anti-robot.
- service-valorisation-hcl-innovation : retrait de « nom d'origine dans le tableur ».
- service-valorisation-gustave-roussy-transfert : l'écart sur la forme juridique sort de la note. La page anglaise dit « limited liability company », le registre dit « SA à conseil d'administration » ; la note ne garde que la forme du registre.

## 5. Ce qui ne peut pas devenir « sûr »

- **Lyon 3 Valorisation** : son existence légale est prouvée (registre actif). Son activité actuelle ne l'est pas : site mort, absente des pages actuelles de l'université.
- **Inria** : le nom exact de la direction du transfert reste incertain (deux sources officielles se contredisent), et la page du site ne se lit pas automatiquement.
- **Pages MESR des PUI** : protégées par Cloudflare, elles ne sont lisibles qu'en copie archivée.
- **Grenoble INP Entreprise** : le SIREN est identifié par le nom au registre (INPG ENTREPRISE), l'adresse et RENAFI. Aucune mention légale du site ne le cite directement.
- **Adresses** : pour SATT Nord, Erganeo, Protisvalor et Clermont Auvergne Innovation, le site et le registre ne donnent pas la même adresse ou le même SIRET (voir plus haut). Le registre est retenu.
- **Contacts, direction, effectifs** : toujours vides. Ils n'ont pas été recherchés dans ce passage, d'où `incomplet` partout.
