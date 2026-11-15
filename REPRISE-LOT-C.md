Tu reprends le travail sur le site LaValorisation.com (projet Astro 5 dans `C:\Users\moham\Desktop\Claude\Claude code\lavalorisation`). Je suis le propriétaire : non technique, francophone. Réponds-moi en français simple, phrases courtes, avec des captures d'écran comme preuve.

## Règles permanentes (à respecter strictement)
- Rien d'inventé : chaque fait vient d'une page officielle réellement ouverte, avec sa date (`consulte_le`). Un chiffre douteux ou contradictoire est retiré, jamais deviné.
- Jamais affichés : « à vérifier », « à mettre à jour », « en cours de vérification ». Mots interdits : incontournable, au cœur de, véritable, leader, « Choisissez… », « au fil de l'eau », « arrivent. ».
- Pas de noms de personnes (dirigeants, consultants). Le rouge est réservé au logo.
- Ne jamais supprimer de données : une fiche retirée devient une redirection 301 (netlify.toml).
- Ne crée aucun compte, ne remplis aucun formulaire, ne télécharge rien, ne contourne aucun CAPTCHA.
- Aucun commit git et aucune mise en ligne. Je dépose moi-même le dossier `dist` sur Netlify.
- Zéro erreur, rien qui n'ait pas de sens à l'écran. Pas de refonte que je n'ai pas demandée.
- Aperçu : serveur de développement « lavalorisation », port 3700 (`.claude/launch.json`). Une construction isolée le perturbe : relance-le ensuite.

## Ce qui est fini (lots A, B, D, E, et le bloc « Cette semaine » replié en une ligne)
Rien de tout cela n'est encore en ligne.

## Travail en cours : lot C (Conseil), voir `PLAN-RETOURS-2026-10-22.md` § Lot C

### Déjà fait dans le code
- `src/content.config.ts` : nouveaux types d'organisation `acteur-public-ie` et `cabinet-ie`.
- `src/lib/architecture.ts`, menu Conseil :
  - nouvelle 2ᵉ catégorie `intelligence-economique` (« Intelligence économique et veille ») ;
  - elle contient une sous-liste `acteurs-et-cabinets`, de types [acteur-public-ie, cabinet-ie] ;
  - libellés ajoutés dans `LIBELLES_TYPE`.
  - Conséquence : `/conseil` devient une page à deux entrées, et la liste des cabinets passe à `/conseil/cabinets`.
- `src/pages/[...chemin].astro` :
  - la liste d'intelligence économique est groupée par type (services publics d'abord) ;
  - le bloc « C'est quoi » de Conseil ne s'affiche que pour la liste des cabinets.
- `netlify.toml` :
  - la redirection `/conseil/cabinets` → `/conseil` est retirée ;
  - `/conseil/cabinets/tous-les-cabinets` → `/conseil/cabinets` ;
  - les fiches retirées redirigent vers `/conseil/cabinets`.
- `src/lib/bases.ts` : ajout des termes « Veille technologique » et « Intelligence économique ». La liberté d'exploitation existait déjà.

### Fiches préparées, pas encore intégrées
Elles sont dans le dossier `C:\Users\moham\AppData\Local\Temp\claude\C--Users-moham-Desktop-Claude-Claude-code\86812543-a842-4795-829d-25a8672c14bd\scratchpad\lotc\`. La consigne de recherche est dans `CONSIGNE.md`, dans ce même dossier.
- **Grands cabinets (4 écrits) :** `cabinet-conseil-wavestone`, `-forvis-mazars`, `-oliver-wyman`, `-accenture`.
  - Roland Berger et Kearney sont écartés : ils n'ont pas d'offre santé ou innovation publiée pour la France.
  - Avant de copier ces fiches dans `src/data/organisations/`, relis-les. Points à contrôler : SIREN, domaine pris exactement dans `src/lib/familles-conseil.ts`, aucun nom de personne, aucun mot interdit.
- **Inachevé :** deux agents se sont arrêtés.
  - (a) Acteurs publics de l'IE, type `acteur-public-ie`, domaine « Intelligence économique / public ». Pistes : SISSE, INPI (veille, antériorité), protection du potentiel scientifique (PPST), DGSI et DRSD (sécurité économique), CCI, agences régionales.
  - (b) Cabinets privés d'IE et de veille brevets, type `cabinet-ie`, domaine « Intelligence économique / veille », 10 à 15 cabinets. Pistes : Questel, KnowMade, ADIT. Exclure ceux déjà présents, par exemple Alcimed.
  - Regarde dans le dossier `lotc` les fichiers `.yaml` déjà écrits. Termine les deux listes, une page officielle et un SIREN (annuaire-entreprises.data.gouv.fr) pour chaque fiche, en suivant `CONSIGNE.md` et le modèle `src/data/organisations/cabinet-conseil-abf-decisions.yaml`.
  - Si un site exige JavaScript, lis-le avec le lecteur Chrome sans écran : `node "…\scratchpad\lote\lire.mjs" "<url>" [attente_ms] [max_car]`. Le chemin complet commence comme le dossier `lotc` ci-dessus. Si une page anti-robot apparaît, abandonne ce site.

### Reste à faire ensuite
1. Copier les fiches validées dans `src/data/organisations/`.
2. Dans `src/data/qui-contacter.yaml`, ajouter 2 situations, sur le modèle des situations existantes (action, message, pourquoi, groupes…) :
   - « Avant de breveter, vérifier ce qui existe déjà » : recherche d'antériorité. Elle oriente vers le service de valorisation, l'INPI et les ressources espacenet, google-patents et data-inpi.
   - « Qui travaille déjà sur ce marché ? » : ressources annuaire-entreprises, pappers, infogreffe, plus les acteurs publics de l'IE de la région.
   - Le build vérifie chaque identifiant : n'utilise que des identifiants qui existent.
3. Construire et contrôler :
   - construction isolée : `npx astro build --config <scratchpad>\qc-audit\astro.qc.mjs`, depuis le dossier `lavalorisation`, avec le scratchpad de l'ancienne session ci-dessus ;
   - contrôleur de textes : `statique.py`, dans le dossier `scratchpad\controle` d'une session dont le nom commence par `e76d` ;
   - liens cassés : `scratchpad\carte\liens-dist.py <site> netlify.toml`.
   - Attendu : 0 lien cassé, et les compteurs du contrôleur inchangés : accord 1, nom sans lien 635, source sans date 34, doublon 4, post-doc 2, espace 62, trois points 23, nombre 14.
4. Vérifier dans l'aperçu :
   - `/conseil` montre les deux entrées ;
   - `/conseil/cabinets` montre les 7 familles ;
   - `/conseil/intelligence-economique` montre les services publics puis les cabinets ;
   - le menu du haut est correct ;
   - les deux nouveaux mots sont dans « Les bases ».
   Envoie-moi des captures.
5. Me faire un compte rendu en français simple. Puis me proposer de refaire `dist` avec `npm run build`, suivi des contrôles.

Plus tard, seulement si je le demande :
- les 11 modes d'emploi d'outils restés bloqués (je fournirai des captures) ;
- l'entrée « par question » dans Ressources ;
- les alertes de veille d'Espacenet, de Scholar et de PubMed ;
- la vérification du menu au clavier.
