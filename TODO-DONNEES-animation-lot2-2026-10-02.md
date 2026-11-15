# Données : animation, lot 2 (portails, annuaires, cartographies, orientation et carrière), vérification du 2 octobre 2026

Ce lot applique `PROMPT-RECHERCHE-ANIMATION-ORIENTATION.md` au périmètre « portails et cartographies » et « orientation et carrière des docteurs ». Les fiches sont de type `organisme` et apparaissent sur `/ecosysteme/animation-nationale/reseaux-et-portails`. Le lot 1 (réseaux professionnels) est traité en parallèle par une autre passe : aucune de ses fiches n'a été touchée.

Toutes les sources ont été lues le 2026-10-02 ; c'est la date portée par `consulte_le` et `derniere_verification`.

Méthode :
- ouvrir le site officiel et ses mentions légales (dans un navigateur quand le site renvoie une erreur 403 aux requêtes automatisées : data.inpi.fr, apec.fr, bpifrance.fr) ;
- interroger le registre (recherche-entreprises.api.gouv.fr) pour les personnes morales ;
- un portail sans personnalité juridique n'a pas de SIREN : son porteur est indiqué dans `chef_de_file` ;
- les clés propres au prompt sont rangées dans les champs existants du schéma, sans en ajouter : `rubrique` et `public` dans `perimetre` (« Public : … »), `services` dans `voies_valorisation`, le contexte dans `ecosysteme`, la justification d'inclusion et la rubrique dans `notes`.

## 1. Bilan

| | Nombre |
|---|---|
| Fiches existantes vérifiées et complétées | 2 (Plug in labs, Bpifrance) |
| Fiches créées | 5 |
| dont portails et cartographies | 3 (scanR, plateforme open data ESR, DATA INPI) |
| dont orientation et carrière | 2 (ABG, Apec) |
| Logos ajoutés | 3 (Plug in labs, ABG, Apec) |
| Logos refusés | 3 (scanR, open data ESR, DATA INPI) |

## 2. Fiches

| id | nom | site_web | champs restés vides |
|---|---|---|---|
| organisme-plug-in-labs | Plug in labs | https://www.pluginlabs.fr/ | siren (pas de personnalité juridique), date_creation, chiffres, direction, e-mail, téléphone |
| organisme-bpifrance | Bpifrance | https://www.bpifrance.fr/ | date_creation, ecosysteme, effectif, chiffres, direction |
| organisme-scanr | scanR | https://scanr.enseignementsup-recherche.gouv.fr/ | siren (service du ministère), date_creation, chiffres |
| organisme-open-data-esr | Plateforme open data de l'ESR | https://data.enseignementsup-recherche.gouv.fr/ | siren (plateforme du ministère), adresse, date_creation |
| organisme-data-inpi | DATA INPI | https://data.inpi.fr/ | siren propre (porteur : INPI, SIREN 180080012), ecosysteme, chiffres |
| organisme-association-bernard-gregory | ABG | https://www.abg.asso.fr/fr/ | e-mail (publié masqué), effectif, chiffres |
| organisme-apec | Apec | https://www.apec.fr/ | date_creation |

### Ce qui a changé sur les fiches existantes

- **Plug in labs** : l'ancienne fiche ne reposait que sur un document de synthèse et le logo avait été refusé (« identité non confirmée »). Le site national pluginlabs.fr est édité par l'agence Bretagne Next (SIREN 532239472, confirmé au registre), qui porte la solution : renseignée en `chef_de_file`. Mission, historique (Technosciences en 2009, Plug in labs Ouest en 2014) et quatre déclinaisons territoriales repris de la page « à propos ». Logo ajouté.
- **Bpifrance** (conservée) : l'éditeur du site est la société anonyme Bpifrance, RCS Créteil 320 252 489 ; SIREN, SIRET du siège et adresse confirmés au registre. Ne pas confondre avec l'EPIC Bpifrance (SIREN 483790069). Mission reprise de la page d'accueil. Les informations i-PhD du 29 septembre sont gardées.

## 3. Nouvelles fiches et justification

- **scanR** : moteur public du ministère qui recense structures, auteurs, financements, publications, brevets et essais cliniques ; utile pour repérer un laboratoire ou un titulaire de brevet.
- **Plateforme open data de l'ESR** : seule cartographie officielle des structures de transfert trouvée, et source ouverte du RNSR, des brevets, des lauréats i-PhD et i-Lab et de l'enquête d'insertion des docteurs.
- **DATA INPI** : base publique et gratuite des brevets français (depuis 1902), européens et PCT (depuis 1978) ; outil de base des métiers de la PI. La fiche décrit le portail ; l'INPI est indiqué comme porteur.
- **ABG (Association Bernard Gregory)** : opérateur national de l'insertion professionnelle des docteurs (offres, CVthèque, formations, référentiel DocPro).
- **Apec** : opérateur généraliste de l'emploi des cadres, retenu pour son atelier dédié aux docteurs et pour Cap Docteurs, co-organisé avec le ministère et les écoles doctorales. Ce n'est pas un acteur spécialisé de la valorisation ; à retirer si la page doit rester strictement « valorisation ».

## 4. Pistes examinées et non retenues

- **Adoc Talent Management** : se présente comme un « cabinet de recrutement spécialisé » sur les docteurs. C'est une entreprise privée de conseil, pas un opérateur public d'orientation. Si on la reprend, ce serait sous le type `firme-transition-docteurs`, à vérifier dans une autre passe.
- **CIFRE** : le ministère a confié à l'ANRT la mise en œuvre du dispositif, qui vise à « favoriser le développement de la recherche partenariale publique-privée » (https://www.anrt.asso.fr/fr/le-dispositif-cifre-7844, lu le 2026-10-02). Il s'agit d'un service, pas d'une structure, et l'ANRT relève du lot 1 (fiche `organisme-anrt` créée par le lot 1) : à mentionner dans cette fiche. La collection `dispositifs` est vide, mais CIFRE y aurait sa place plus tard.
- **Formations du Réseau C.U.R.I.E.** : le catalogue de formation des professionnels de la valorisation relève de la fiche `organisme-reseau-curie` (lot 1). Pas de fiche séparée.
- **DocPro** : référentiel de compétences des docteurs, porté par l'ABG, France Universités et le Medef. C'est un outil, il est cité dans la fiche ABG.
- **Hub Apec des Docteurs, Cap Docteurs** : services de l'Apec, cités dans sa fiche.
- **RNSR (Répertoire national des structures de recherche)** : c'est un référentiel, exposé par scanR et publié sur la plateforme open data. Il est cité dans ces deux fiches, sans fiche propre.
- **data.gouv.fr** : le jeu « Structures de transfert et de valorisation » y est republié ; la source primaire est la plateforme du ministère. Cité en source, sans fiche.
- **EURAXESS France** : portail de mobilité internationale des chercheurs, relais France Universités. Il sort du périmètre « valorisation » et n'a pas été ouvert en détail. À reconsidérer si la page s'élargit aux carrières de la recherche en général.
- **Enterprise Europe Network (offres et demandes de technologies)** : piste pertinente mais pas vérifiée dans ce lot. C'est un réseau européen qui a des points de contact en France, donc plutôt du ressort du lot 1.
- **HAL, Baromètre de la science ouverte, CurieXplore** : outils publics de la recherche, mais pas des outils de valorisation ni de transfert.
- **Feuille de route des infrastructures de recherche** : jeux de données de 2018 sur la plateforme open data, un peu anciens. Ils ne justifient pas une fiche.

## 5. Ce qui n'a pas pu être confirmé

- **Carte des structures de transfert (open data ESR)** : le jeu recense les structures « en activité au 1er janvier 2014 » et a été modifié pour la dernière fois le 2017-06-01 (263 enregistrements, d'après l'API). La carte est donc historique. Il faut la signaler comme telle si elle est mise en avant. Un résultat de moteur annonçait une mise à jour en décembre 2025 : les métadonnées officielles ne le confirment pas.
- **Plug in labs** : aucun nombre de laboratoires ou de plateformes n'a été lu sur le site national. Un chiffre vu dans un résultat de moteur (« 1 100 plateformes, 670 laboratoires ») n'a pas été repris. Les sites régionaux n'ont pas été ouverts.
- **scanR** : site en JavaScript, la FAQ ne s'est pas affichée. Aucun chiffre, date de lancement inconnue.
- **DATA INPI** : la page « à propos » renvoyait une erreur 500 et le chiffre de « plus de 60 millions de données » n'a pas été lu sur une page ouverte.
- **ABG** : les chiffres clés sont dans une infographie PDF qui n'a pas été ouverte. La présidence n'est pas nommée sur les pages lues, et l'intitulé exact de « Direction » (page « L'équipe ») n'est pas précisé.
- **Bpifrance** : la page « qui sommes-nous » renvoie 403, même dans un navigateur. Date de création non confirmée.
- **Apec** : date de création non publiée sur le site (celle du registre est conventionnelle).

## 6. Logos

Ajoutés (provenance dans `scripts/logos-provenance.json`, entrée `logos`) :
- `organisme-plug-in-labs.png` : logo d'en-tête de pluginlabs.fr (la variante blanche est illisible). Cette fiche est retirée de `refuses`.
- `organisme-association-bernard-gregory.png` : logo d'en-tête d'abg.asso.fr.
- `organisme-apec.svg` : logo horizontal bleu d'apec.fr (les logos de corporate.apec.fr ont un texte blanc).

Refusés (entrée `refuses`) : scanR (seule l'icône Marianne existe), open data ESR (bloc-marque du ministère), DATA INPI (les mentions légales encadrent la reproduction des logos de l'INPI).

## 7. Proposition : faut-il découper la sous-page « Réseaux et portails nationaux » ?

Après les deux lots, le type `organisme` compte 20 fiches au moment de la rédaction (le lot 1 peut encore en ajouter) (13 relèvent du lot 1 ou des fiches d'origine, 7 de ce lot). Elles mêlent trois choses différentes pour un lecteur :
- des **réseaux professionnels** (Réseau C.U.R.I.E., Pépite France, réseaux SATT, CTI, Carnot, FIT, ASTP, LES France, etc.) : environ 13 fiches ;
- des **portails et sources de données** (Plug in labs, scanR, open data ESR, DATA INPI) : 4 fiches ;
- des **opérateurs d'orientation et de carrière** (ABG, Apec) : 2 fiches.
- **Bpifrance** n'entre dans aucun de ces trois groupes. Elle serait mieux rangée sous le type `financeur` (section financement), ce qui la retirerait de la page.

Recommandation : **oui, découper en deux sous-pages tout de suite, et en trois plus tard.**
1. « Réseaux professionnels » ;
2. « Portails, données et orientation » (6 fiches). Une sous-page « Orientation et carrière » avec seulement deux fiches serait trop mince. On la détachera quand elle aura 4 à 5 fiches, par exemple avec Adoc, EURAXESS ou les services emploi des réseaux.

Point technique à trancher avant d'écrire le code : `architecture.ts` filtre les sous-pages par `types`, et toutes ces fiches ont le même type `organisme`. Le découpage demande donc :
- soit un nouveau critère de tri (un champ `rubrique` dans le schéma, avec les valeurs `reseau-professionnel | portail-cartographie | orientation-carriere` du prompt) ;
- soit de nouveaux types (`portail`, `orientation-carriere`).

Ce lot n'a modifié ni le schéma ni l'architecture. La rubrique de chaque fiche est notée en clair dans `notes` et dans la première entrée de `perimetre`, ce qui permettra de la reprendre mécaniquement.
