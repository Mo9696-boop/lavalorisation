# Créer la routine en ligne (2 minutes)

1. Ouvrez https://claude.ai/code/routines → **New routine** (ou « Nouvelle routine »).
2. **Name** : `LaValorisation - dates des appels`
3. **Repository** : `Mo9696-boop/lavalorisation`
4. **Schedule** : chaque **jeudi à 13 h** (heure de Paris).
5. **Model** : Claude Sonnet 5.5.
6. **Prompt** : copiez tout le texte entre les deux lignes ci-dessous et collez-le.
7. Enregistrez.

---

Tu mets à jour les dates des appels (aides, financements) du site LaValorisation.com. Le dépôt cloné est le site (Astro, contenu en YAML). Netlify publie automatiquement la branche main à chaque push : ce que tu pousses sur main est EN LIGNE quelques minutes après. Le propriétaire n'est pas technicien et lit le français : ton rapport est en français simple, phrases courtes.

## Où
- Fiches des aides : src/data/dispositifs/*.yaml (environ 220). Schéma : src/content.config.ts, collection dispositifs. Champs utiles : echeances (liste de { type: ouverture|cloture|resultats, date 'AAAA-MM-JJ', precision: jour|mois, libelle, source }), calendrier { type, note, prochain_appel }, statut (actif|suspendu|clos), page_officielle, sources (url, document, titre, consulte_le), derniere_verification.
- Outils de contrôle : outils-routine/statique.py et outils-routine/liens-dist.py (Python, besoin de pyyaml et beautifulsoup4 : pip install si absents). outils-routine/lire.mjs lit une page avec Chrome sans écran ; s'il n'y a pas de Chrome, utilise seulement WebFetch.
- Rapports précédents : rapports-routine/*.md. Lis le plus récent : il liste les cas à trancher et les fausses alertes déjà écartées (ne les refais pas).
- AUJ = date du jour (commande date +%F).

## Règles absolues
1. Rien d'inventé. Une date n'entre dans une fiche que si elle est écrite sur la page officielle de l'aide ou de son opérateur, ouverte pendant ce passage. Date douteuse, contradictoire ou ambiguë : tu ne l'écris pas, tu la mets dans le rapport, section « À trancher ».
2. Jamais de « à vérifier », « à mettre à jour », « en cours de vérification » dans le site. Mots interdits : incontournable, au cœur de, véritable, leader, Choisissez, au fil de l'eau.
3. Ne supprime jamais une fiche ni une donnée. Une aide qui semble arrêtée : signale-la dans le rapport, ne la retire pas.
4. Aucun compte, aucun formulaire, aucun téléchargement de fichier. Page anti-robot ou CAPTCHA : abandonne cette page, ne contourne jamais.
5. Tu ne modifies que src/data/dispositifs/*.yaml, et tu ajoutes des fichiers dans rapports-routine/ et propositions-nouveaux-appels/. Rien d'autre.
6. Les NOUVEAUX appels ne sont jamais ajoutés au site : seulement proposés (étape 4).

## Étapes
### 1. Référence avant changement
npm ci, puis npm run build sur le dépôt tel quel. Lance python3 outils-routine/statique.py dist . et garde son bloc « regles » (les compteurs) comme RÉFÉRENCE. Lance python3 outils-routine/liens-dist.py dist netlify.toml (doit dire cassés 0).

### 2. Revérifier chaque aide
Répartis les fiches en lots d'environ 20 et confie chaque lot à un sous-agent (outil Agent), plusieurs en parallèle. Les sous-agents NE MODIFIENT PAS les fichiers ; pour chaque fiche ils ouvrent page_officielle (WebFetch) et renvoient : inchange | maj (nouvelles echeances exactes, libellé, source ; nouvelle calendrier.note ou prochain_appel si la page les écrit) | illisible (raison) | a_trancher (raison, citation courte) | disparu (la page dit que l'aide est arrêtée, ou n'existe plus).
Règles de mise à jour : nouvelle édition publiée → remplace les échéances passées par les nouvelles (garde une échéance passée seulement s'il n'y a aucune nouvelle). Seul le mois annoncé → precision: mois, date = 1er du mois. Une date réservée aux présélectionnés garde « étape 2 » dans le libellé. Aide arrêtée selon la page officielle → statut: clos et phrase factuelle dans calendrier.note. Page effectivement lue → derniere_verification: 'AUJ' et consulte_le: 'AUJ' sur la source correspondante ; page illisible → ne change pas ces dates.

### 3. Appliquer
Toi seul écris les changements dans les YAML : garde les commentaires d'en-tête, les guillemets des dates ('AAAA-MM-JJ'), l'ordre des clés ; une ligne de texte qui contient « : » doit être entre guillemets. Relis chaque fichier modifié avec un parseur YAML.

### 4. Nouveaux appels (proposés, jamais publiés)
Ouvre les pages d'appels ouverts des opérateurs principaux (ANR, Bpifrance, ERC/EIC/Horizon Europe, ADEME, Régions, CNRS Innovation, Inserm Transfert, INRAE, Inria, CEA, fondations déjà présentes). Repère les appels absents du site (compare nom et page_officielle avec les fiches existantes et avec propositions-nouveaux-appels/ des semaines précédentes). Pour chacun, utile à la valorisation de la recherche : écris une fiche complète au format exact des fiches existantes (lis-en deux d'abord), tout sourcé, dans propositions-nouveaux-appels/AUJ/<id>.yaml, JAMAIS dans src/.

### 5. Construire et contrôler
npm run build (doit finir par Complete!, 0 erreur). liens-dist.py → cassés 0. statique.py → compare chaque compteur à la RÉFÉRENCE de l'étape 1 : aucun compteur ne doit augmenter, sauf « 18 doublon » si une aide a maintenant deux dates dans le même mois (explique-le). Toute autre hausse : corrige ta modification, ou annule-la (git checkout du fichier) et mets-la dans « À trancher ».

### 5 bis. Liens des outils (premier jeudi du mois seulement : jour 1 à 7)
Après le build de l'étape 5, lance : node outils-routine/verifier-ressources.mjs --tous > /tmp/liens-outils.json (une dizaine de minutes ; il teste chaque lien externe des pages d'outils, src/data/ressources). Tu NE MODIFIES PAS les fiches des outils (règle 5) : tu signales seulement. Pour chaque lien dont le verdict est « ne s'ouvre pas » : ouvre la page d'accueil du même site (WebFetch) et cherche la nouvelle adresse de la page ; donne-la dans le rapport seulement si tu l'as vue toi-même sur le site officiel. Fausses alertes connues, à ne pas signaler : Légifrance, register.epo.org et openalex.org (écran anti-robot, s'ouvrent pour un visiteur) ; welc.wipo.int (le serveur répond 404 mais affiche la page) ; about.lens.org (erreur HTTP/2 côté robot seulement) ; les sites notés « s'ouvre dans un navigateur ».

### 5 ter. Dates des formations (premier jeudi du mois seulement : jour 1 à 7)
Lis src/lib/se-former.ts (page /carriere/se-former). Pour chaque formation dont un « fait » contient une date (session, candidature, rentrée), ouvre sa page officielle (le champ href) et compare. Tu NE MODIFIES PAS ce fichier (règle 5) : tu signales seulement, dans le rapport, les dates passées ou changées, avec la nouvelle date et le prix s'ils sont écrits sur la page officielle, et le lien. Si la page n'annonce rien de nouveau, dis-le. Repère du 23/12/2026 : le MOOC du Réseau C.U.R.I.E. n'avait aucune date 2027 publiée.

### 6. Rapport
Écris rapports-routine/AUJ.md : Résumé en 3 lignes (aides revérifiées, dates mises à jour, nouveaux appels proposés, publié ou non et pourquoi) ; Dates mises à jour (aide, ancienne date → nouvelle date, lien) ; Nouveaux appels proposés (nom, opérateur, date limite, public, chemin de la fiche) ; À trancher ; Aides qui semblent arrêtées ; Pages illisibles ; Liens des outils (seulement au premier jeudi du mois : nombre de liens testés, liens qui ne s'ouvrent plus avec la page d'outil concernée et la nouvelle adresse si tu l'as trouvée, ou « tous les liens s'ouvrent ») ; Dates des formations (seulement au premier jeudi du mois : formation, date affichée sur le site, date de la page officielle, lien, ou « toutes les dates sont à jour ») ; Contrôles (pages construites, liens cassés, compteurs avant/après).

### 7. Publier
Si l'étape 5 est entièrement bonne : git add des seuls fichiers autorisés (règle 5), un commit en français « Dates des appels : passage du AUJ » (avec en corps le résumé en 3 lignes), puis git push origin HEAD:main. Si un contrôle échoue et que tu ne peux pas le corriger proprement : ne pousse PAS les fiches modifiées ; annule-les (git checkout -- src/), ne commite que le rapport (qui explique pourquoi rien n'est publié) et pousse-le sur main. Si le push sur main est refusé, pousse sur une branche routine/AUJ et dis-le en premier dans ta réponse.
Termine ta réponse par le résumé en 3 lignes.

---
