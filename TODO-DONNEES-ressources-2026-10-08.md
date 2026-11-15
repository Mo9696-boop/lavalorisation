# Section « Ressources » : journal des données (8 et 9 octobre 2026)

Ce fichier dresse le bilan des fiches de `src/data/ressources/` : ce qui est retenu, ce qui est écarté, et ce qui a été corrigé, que ce soit dans l'article du propriétaire ou dans mes propres premières versions.

Méthode : chaque fiche a été vérifiée sur le site officiel de l'outil. Chaque étape des modes d'emploi (`etapes`) a été rejouée dans un navigateur Chrome piloté : saisie réelle dans les champs, clics réels, lecture de l'écran obtenu. Les libellés sont recopiés caractère pour caractère. Une étape impossible à rejouer a été retirée, et un outil impossible à utiliser a été écarté. Les champs `resultat` ne contiennent aucun compteur en direct, puisque ces nombres changent d'un jour à l'autre. Les chiffres publiés par les outils figurent dans `chiffres`, avec leur date.

## Fiches retenues (27)

| Famille | Fiches |
|---|---|
| Brevets et PI (5) | data-inpi, google-patents, registre-europeen-brevets, tmview, ip-helpdesk |
| Publications et données (3) | hal, theses-fr, scanr |
| Financement (5) | aides-entreprises, portail-financement-ue, horizon-europe-pcn, cordis, conseillers-entreprises |
| Réglementation (2) | legifrance, ansm |
| Santé et clinique (2) | clinicaltrials-gov, ctis-essais-cliniques-ue |
| Entreprises et marchés (3) | annuaire-entreprises, bpifrance-creation, bpifrance-le-lab |
| Réseaux et communautés (5) | reseau-satt, france-biotech, valodeck, euraxess, les-deeptech-tandem |
| Formation (2) | reseau-curie (référentiel des métiers), academie-ompi |

Sur les 10 ressources de l'article, 8 sont retenues. Espacenet et Lens sont écartés (voir ci-dessous).

## Ressources écartées, et pourquoi

- **Espacenet** (article) : la charte de l'OEB interdit les accès automatisés (« will deny access to any robots »), et le site présente une vérification anti-robot. Le mode d'emploi n'a donc pas pu être rejoué. Une première version s'appuyait sur le guide de poche de l'OEB ; elle a été retirée, car rien n'y avait été vérifié en direct. Le brouillon est conservé hors du site, dans `scratchpad/retires/`. Cette fiche serait à refaire à la main par le propriétaire.
- **Lens.org** (article) : les pages de résultats imposent un CAPTCHA, qu'il est interdit de contourner. La fiche est retirée pour la même raison.
- **Tech-365.fr** (citée avec le Réseau SATT dans l'article) : il s'agit d'une place de marché sur abonnement, destinée aux entreprises. Elle n'est pas gratuite.
- **PATENTSCOPE (OMPI)** : CAPTCHA (« sélectionner l'image avec des arbres ») sur les résultats.
- **OpenAlex** : vérification Cloudflare sur les résultats. Par ailleurs, l'API est désormais payante au-delà d'un budget quotidien gratuit.
- **Software Heritage** : connexion refusée lors de la recherche.
- **France 2030 (info.gouv.fr)** : la liste des appels affichait « Nous rencontrons momentanément quelques difficultés » le jour du test.
- **ANR, projets financés** : le formulaire de recherche n'a pas pu être identifié. Les financements ANR sont de toute façon consultables dans scanR.
- **les-aides.fr (CCI)** : doublon d'aides-entreprises.fr pour notre usage.
- **Zenodo** : intérêt trop faible pour la valorisation, comparé aux autres ressources.

## Affirmations de l'article corrigées ou non reprises

- **Espacenet** : « 150 M+ documents depuis 1782, mis à jour quotidiennement » est confirmé sur epo.org. La fiche est néanmoins écartée (voir ci-dessus). L'exemple « procédé ARNI » n'est pas repris.
- **Lens.org** : l'éditeur n'est pas « la fondation Cambia ». Les conditions d'utilisation nomment The Lens (The Lens PTY LTD), une entreprise sociale à but non lucratif. Le chiffre de « 200 M+ articles » est confirmé (« over 200 million scholarly records »). Celui de « 136 M+ brevets » n'a pas été vu. L'export de 1 000 notices sans compte est confirmé, mais il est réservé à l'usage non commercial. La fiche est écartée.
- **ClinicalTrials.gov** : « 420 000 essais, 220 pays (juin 2022) » est dépassé. Le chiffre du jour est de 606 387 études dans 226 pays et territoires (8 octobre 2026).
- **DATA INPI** : les brevets français depuis 1902 sont confirmés (FAQ), de même que les brevets européens et internationaux depuis 1978. L'export est possible sans compte, mais limité aux 500 premiers résultats. Les alertes et les favoris demandent un compte.
- **aides-entreprises.fr** : l'article donne « 2 300 dispositifs » ; le site affiche 2 445 aides (9 octobre 2026). Le site est piloté par CMA France. La recherche par SIRET existe bien.
- **France Biotech** : c'est bien une association, fondée en 1997. Le « Panorama France HealthTech » est publié sous forme de vidéo, dont la lecture exige d'accepter des cookies marketing. Il n'est pas repris.
- **Réseau SATT** : les 13 SATT sont confirmées. Les chiffres « 2 596 dépôts fin 2018 » et « 370 start-up depuis 2019 » sont périmés et ne sont pas repris. Les chiffres publiés au 1er janvier 2026 les remplacent : 4 650 brevets prioritaires, 2 357 licences, 987 start-up deeptech.
- **Réseau C.U.R.I.E.** : « plus de 30 ans » et 210 membres sont confirmés. Le programme Les Innopreneurs relève bien du Réseau, tout comme le CAPI (webinaire « Le CAPI évolue en 2026 »). Les « fiches PBR » sont introuvables sur le site et ne sont pas reprises. Le « guide pratique » n'est en ligne que sous forme de sommaire, et la page « qui fait quoi ? » affiche « À venir ». La fiche porte donc sur le référentiel des métiers, consultable en entier.

## Corrections apportées à mes propres fiches lors de la revue du 9 octobre

- **Toutes les fiches** : les compteurs en direct sont retirés des champs `resultat`. Chaque étape est rejouée dans le navigateur, sauf pour data-inpi, réécrite par le coordinateur et non modifiée.
- **legifrance** : le filtre « Afficher uniquement les contenus en vigueur » change l'ordre des résultats. En le suivant, on ouvrait l'article L531-1 du Code du patrimoine (fouilles archéologiques). Ce filtre est donc retiré du mode d'emploi, qui passe désormais par « Codes » puis par le premier « Article L531-1 », celui du Code de la recherche. Une limite ajoutée signale que plusieurs codes ont un article L531-1.
- **clinicaltrials-gov** : le parcours a été rejoué dans l'interface (choix de « France » dans les suggestions, « Search », case « Recruiting », « Apply Filters »). La fiche d'étude citée en exemple est désormais NCT06001281. L'export propose CSV, JSON ou RIS.
- **aides-entreprises** : le parcours réel passe par « Recherche avancée », puis « Projet », « Innovation » et « Protéger ses innovations ». L'étape de filtre par « Niveau » est retirée (le clic n'a pas d'effet), tout comme l'étape d'export (elle déclenche un téléchargement). « Créer une alerte » ouvre une fenêtre « Sauvegarder votre filtre » (nom et e-mail).
- **bpifrance-le-lab** : la recherche « innovation » est remplacée par le parcours « Nos publications », puis « Baromètres », puis la page du baromètre et son PDF.
- **bpifrance-creation** : l'« Aide au choix d'un statut juridique » affiche « en cours de refonte ». L'étape est retirée et la limite est signalée. L'outil « Comment financer mon projet… » la remplace, et le résumé, la question et les forces sont corrigés en conséquence.
- **france-biotech** : l'étape « Voir la fiche » est retirée, car le lien renvoyait à la liste des adhérents. La question est recentrée sur les start-up partenaires.
- **reseau-satt** : l'étape « Accédez à la carte » est retirée (le lien mène à l'accueil). Elle est remplacée par la lecture du carrousel « Découvrez les SATT en régions ».
- **valodeck** : la recherche « brevets » a été rejouée par une saisie réelle. Les étapes de filtre (Famille Métier, Type de contrat) sont retirées, faute de pouvoir les rejouer. La limite non vérifiée « Seules les structures du réseau publient » est retirée.
- **google-patents** : la requête est rejouée dans la barre unique (`sodium ion battery country:FR assignee:CNRS`). Le premier résultat est copropriété du CNRS et du CEA, et une limite le signale. Les étapes non rejouées sont retirées (case Google Scholar, Download). La limite non vérifiée « Pas d'alerte de veille intégrée » est retirée.
- **hal** : la recherche est rejouée dans l'interface ; ma première version se fondait sur l'API. Un filtre « Type de document : Brevet » et l'ouverture de la notice sont ajoutés.
- **theses-fr** : le filtre « Établissements » est retiré (non rejoué). L'ouverture d'une fiche de thèse est ajoutée.
- **scanr** : l'étape d'export est retirée. Le libellé exact du champ de recherche est désormais le texte d'exemple qu'il affiche.
- **cordis** : la recherche est rejouée dans le champ du site. Sans filtre, les résultats mêlent programmes et projets. Le parcours mène à une fiche projet (Sodium_Ion_Batteries, coordonné par TIAMAT). Le « mode expert » est retiré.
- **portail-financement-ue** : le parcours réel consiste à décocher Forthcoming et Closed, puis à cliquer « View results ». Les étapes « Quick search » et « battery » sont retirées. L'ouverture d'un sujet d'appel et la page « Partner search » sont ajoutées.
- **horizon-europe-pcn** : le lien « Contact » mène au formulaire « Contactez les PCN ». La lecture d'un pilier, non rejouée, est retirée.
- **euraxess** : le parcours passe par « Search for jobs », puis par le pays France via « Apply filters ». « Save Search » exige un compte. L'étape « Funding » est retirée.
- **ctis-essais-cliniques-ue** : le filtre pays, non rejoué, est retiré. « S'abonner à la recherche » fournit un flux RSS des essais ajoutés ou modifiés sur 7 jours.
- **ansm** : les démarches d'essais cliniques figurent sous « Essais cliniques », et non sous « Demander une autorisation » (qui concerne les micro-organismes, les stupéfiants et les OGM). Le dépôt au Guichet innovation passe par demarche.numerique.gouv.fr (FranceConnect ou compte). Aucun formulaire n'a été envoyé.
- **annuaire-entreprises** : les étapes « Situation administrative » et « Export Sirene », non rejouées, sont retirées. L'ouverture de la fiche TREEFROG THERAPEUTICS et la lecture de ses onglets sont ajoutées.
- **tmview** : le bouton « CHERCHER » ne réagissait pas au clic automatisé ; la recherche a été validée par Entrée. Le filtre « Enregistrée » et « Alertes » sont retirés, faute de pouvoir les rejouer.
- **registre-europeen-brevets** : l'étape d'export est retirée. « Afficher l'historique » est remplacé par l'onglet réel « EP Historique des événements ». La « Veille du Registre » demande une connexion.
- **academie-ompi** : le bouton réellement cliqué s'intitule « Catalogue des Cours ».
- **conseillers-entreprises** : le parcours s'arrête à l'écran « Vos coordonnées », première étape du formulaire, sans envoi.
- **les-deeptech-tandem** : les compteurs ont été retirés du mode d'emploi.

## Point à signaler

- `data-inpi.yaml` (fiche réécrite par le coordinateur) pointe encore vers `espacenet` dans `liens`, alors que cette fiche est retirée. Je n'y ai pas touché, comme demandé ; ce lien est à remplacer, par exemple par `google-patents` ou `registre-europeen-brevets`.
- Les logos sont désormais pris en charge par un autre agent. Je n'ai écrit ni dans `public/logos/` ni dans `scripts/logos-provenance.json`.
