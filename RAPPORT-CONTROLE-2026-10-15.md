# Contrôle complet du site — 15 octobre 2026

Contrôle de la logique du site, sans attendre les signalements.

Méthode :
- 26 promesses faites au visiteur, validées par le propriétaire ;
- vérifiées sur les 901 pages fabriquées, dans un vrai navigateur ;
- à la date du jour, puis à J+1 mois et J+6 mois (horloge simulée) ;
- puis une relecture par un second vérificateur indépendant, qui n'avait que la liste des règles.

## Résultat final (dernier passage, site refabriqué)

| Règle | Pages contrôlées | Erreurs réelles trouvées | Après correction |
|---|---|---|---|
| 1-6 Dates et statuts (aujourd'hui) | 232 | ERC Starting Grant affiché ouvert (clos le 14/10) ; 3 appels n'ayant plus qu'une date « étape 2 » comptés ouverts ; 5 appels « par vagues » sans date affichés ouverts (dont CNES PDOC+) ; ADEME DECARB IND « Clôture le 20 mai 2027 » alors que l'appel est clos | 0 |
| 1-6 Dates et statuts (J+1 mois) | 232 | 8 appels resteraient « ouverts » après leur dernière date ; étiquettes « Clôture le … » passées restées visibles ; compteurs figés au jour de mise en ligne | 0 |
| 1-6 Dates et statuts (J+6 mois) | 232 | 23 appels resteraient « ouverts » ; notes de calendrier au présent devenues fausses | 0 |
| 3 « Bientôt » toujours avec une date | 901 | Groupe « Bientôt » pour un appel à 7 mois ; message « Liens bientôt » | 0 |
| 7-9 Nombres | 901 | « 38 financeurs » pour 48 nommés ; calendrier « 41 » en haut, « 81 » en bas ; « CHU 40 » sur l'accueil (ce sont 40 structures hospitalières) ; « CRITT » (inclut les centres techniques) | 0 |
| 10 Accords | 901 | « dont 0 ouvert » (texte caché et lecteurs d'écran) | 0 |
| 12 Liens internes | 901 | aucun lien cassé | 0 |
| 13 Noms qui ont leur fiche | 901 | financeurs des fiches, opérateurs du calendrier, organisme des ressources, STATION F, Réseau C.U.R.I.E., Inserm Transfert… sans lien | 0 (liens ajoutés, chacun relu) |
| 17 Contradictions entre pages | 901 | les fiches d'organisation affichaient le mot brut « clos » de la donnée (AFM-Téléthon, ERC, ADEME…) au lieu du statut calculé | 0 |
| 20 Mentions interdites | 901 | « Prochaine édition pas encore annoncée » (152 fois), « Vérification au fil de l'eau » (221 fiches), « Région non renseignée » | 0 |
| 22 Typographie | 901 | adresse Aktehom « 89 à 91 89 avenue », Clubster sans accents, « BiodivFuture » écrit deux fois | 0 |
| 23 Rouge | 901 | logo seul | 0 |
| 24 Affichage 1 440 / 390 px | 901 × 2 | 14 pages débordaient sur téléphone ; tuiles sans financeur sur téléphone | 0 |
| 25 Animations | accueil + 10 pages | l'aiguille de la boussole oscillait sans fin | 0 |
| Retour arrière | 3 parcours | retour coincé sur « Trouver mon financement » si on touchait la molette pendant le chargement | 0 |

Ce qui reste signalé par le contrôle automatique est vérifié à la main et juste :
- un fait historique sourcé, comme la date de résultats d'une date limite passée ;
- des titres anglais (« Academia to Industry: How to Win ») ;
- des citations exactes de sites officiels ;
- « au fil de l'eau », qui décrit un dépôt continu.

## Ce qui a été corrigé à la racine

- **La règle « ouvert »** (lib/echeances.ts) est la même partout. Un appel n'est pas ouvert dans ces cas :
  - toutes ses dates limites sont passées ;
  - il ne lui reste qu'une date d'étape 2 ;
  - il fonctionne « par vagues » sans date publiée.
- **Le site ne reste plus figé** au jour de sa mise en ligne. Ces éléments se recalculent à la date du visiteur :
  - les tuiles ;
  - les compteurs « dont N ouverts » ;
  - les statuts des fiches de dispositif et d'organisation ;
  - les prochaines dates limites ;
  - les notes de calendrier (« Dernier appel connu : … »).
- **Un élément masqué l'est toujours** : une règle générale pour tout le site.
- **Une seule façon d'écrire un délai** (« dans 2 mois »), sur les fiches comme au calendrier.

## Décisions du propriétaire (15 octobre)

- « Prochain appel : date limite le … » : phrase gardée.
- Page Incubation, prêts d'honneur : liens retirés.
- Toujours écrire la date. « Bientôt » n'est permis qu'avec la date.

## Reste à décider

- Rangement de trois incubateurs dans « Autres incubateurs (écoles, économie sociale et solidaire) » :
  - Kpsul (incubateur de la CCI, à Vernon) ;
  - Grand Nancy Innovation (SPL, incubateur, accélérateur et technopole) ;
  - Créativ'Labz (incubateur de l'université de Reims).
  Aucun des trois n'est une école ni une structure de l'économie sociale et solidaire.
- 32 dispositifs actifs n'ont pas de type de calendrier renseigné. Ils restent affichés ouverts : aucune source ne dit le contraire. Une vérification de leurs pages officielles permettrait de le confirmer.

## Échantillon de 20 fiches comparées à leur page officielle (second vérificateur)

- **15 sur 20 exactes.**
- **4 défauts.** Trois sont corrigés : l'adresse d'Aktehom, l'adresse de Clubster NSL et les statuts AFM-Téléthon. Le quatrième, STATION F sans lien, est corrigé aussi.
- **1 source inaccessible** : la page de la CCI pour Kpsul, protégée contre les robots.
- **Une remarque mineure** : Bpifrance Garantie Création, « Montant non publié ». La source dit « pas de montant minimum ni maximum ».

## Dix vérifications à faire soi-même (5 minutes)

1. Financement → un stade → « Ouverts maintenant » : aucune tuile grise.
2. Cliquer une pastille de « Qui finance » : la liste se réduit à cette famille.
3. Fiche ERC Starting Grant : « Aucun appel n'est ouvert aujourd'hui ».
4. Calendrier : le nombre « ouverts sans date limite publiée » est le même en haut et en bas.
5. Opérateurs et financeurs : des phrases avec un verbe, pas de carrés.
6. Depuis Financement, ouvrir « Opérateurs et financeurs », puis revenir : vous revenez à « Parcours types ».
7. Ressources → « Mon invention existe-t-elle déjà ? » → Google Patents : la même question en titre.
8. Une fiche d'organisation (AFM-Téléthon) : « Ouvre le 14 décembre 2026 » sous chaque dispositif.
9. Sur téléphone, Financer une thèse : chaque ligne montre le financeur.
10. Entrepreneuriat étudiant : le même espace entre toutes les lignes du texte.
