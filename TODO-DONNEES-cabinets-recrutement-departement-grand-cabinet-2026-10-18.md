# Cabinets de recrutement : famille `departement-grand-cabinet` (recherche du 2026-10-18)

Six fiches écrites dans `src/data/organisations/`. Toutes sont en `statut_donnees: incomplet`, parce que la raison sociale et la région du siège n'apparaissent sur aucune page lue.

## Retenus

| id | nom | offres_url | pages ouvertes |
|---|---|---|---|
| cabinet-recrutement-hays | Hays | https://www.hays.fr/offres/life-sciences/ | accueil, /offres/expertises, /offres/life-sciences/, /offres/industrie/, /offres/technologies/, /contacter/bureaux-pres-de-moi |
| cabinet-recrutement-michael-page | Michael Page | https://www.michaelpage.fr/jobs/ing%C3%A9nierie-industries | accueil, /recrutement/ingenierie-industries, /jobs/ingénierie-industries, /recrutement/technology, /jobs/healthcare-life-sciences, /contactez-nous |
| cabinet-recrutement-robert-half | Robert Half | https://www.roberthalf.com/fr/fr/offres-emploi?lobid=RHT | /fr/fr (accueil), /recrutement-informatique-it, /offres-emploi?lobid=RHT, /nos-bureaux |
| cabinet-recrutement-fed-group | FED Group | https://www.fed-group.fr/fed-engineering/offres | accueil, /fed-engineering, /fed-engineering/offres, /fed-it, /fed-medical, /bureaux-fed |
| cabinet-recrutement-morgan-philips | Morgan Philips | https://jobs2.morganphilips.com/fr-fr/?js=pharmaceutique-et-sante-263 | fr.morganphilips.com/fr, /life-sciences, /industrie-et-ingenierie, /nos-bureaux, jobs2…/fr-fr, jobs2…/?js=pharmaceutique-et-sante-263 |
| cabinet-recrutement-approach-people | Approach People Recruitment | https://www.approachpeople.com/fr/recherche-emploi?ajax_filter=true&lang=fr&sector_cat=life-sciences-fr | /fr (accueil), /fr/entreprises/recrutement-sante, /fr/recherche-emploi, recherche filtrée life-sciences-fr |

Points douteux sur les fiches retenues :
- **Hays** : la page Life sciences décrit bien pharma, biotech et R&D, mais le 2026-10-18 ses 3 annonces mises en avant portaient sur le froid et la CVC.
- **FED Group** et **Morgan Philips** font aussi de l'intérim, en plus du recrutement. Je les ai gardés comme cabinets de recrutement, à valider. FED Medical (soins) n'est pas compté comme sciences de la vie.
- **Approach People** : beaucoup d'offres du filtre Life sciences sont en orthopédie, cosmétique ou vente.
- **Robert Half** : il n'a qu'un département éligible, IT et data.
- **Michael Page** n'a pas de page d'expertise sciences de la vie. Il a seulement un secteur d'offres Healthcare & Life Sciences, surtout orienté soins.

## Écartés

| nom | raison |
|---|---|
| Adecco, Randstad, Manpower, Expectra, Synergie, Proman, Crit, Start People, Kelly | agences d'intérim / travail temporaire, exclues par la consigne |
| Experis | marque IT du groupe ManpowerGroup, donc rattachée à l'intérim, exclue |
| Lynx RH | réseau de franchises CDI/CDD/intérim. Sa page d'offres officielle est servie par la plateforme d'intérim Mistertemp' (titre lu le 2026-10-18) |
| Page Executive (PageGroup) | pas de département sciences de la vie / ingénierie / IT pour la France. Seulement 16 offres de dirigeants en France, sans filtre par fonction pertinent. Le groupe est déjà couvert par la fiche Michael Page |
| Altaïde | cabinet spécialisé digital/tech, pas généraliste : relève plutôt de la famille scientifique-rd (autre équipe) |
| Korn Ferry | la seule page d'emplois liée depuis le site français porte sur les postes internes du cabinet, pas d'offres clients vérifiables |
| FED Medical (marque de FED Group) | couvre sanitaire et médico-social (soins), pas les sciences de la vie |

## Introuvables / non vérifiables

| nom | ce qui a manqué |
|---|---|
| Robert Walters | Les pages expertise Santé, Ingénierie & Industrie et Informatique s'ouvrent. Mais les pages d'offres (/expertise/sante/offres-d-emploi.html, /offres-d-emploi.html) et la page Contact France sont bloquées par une protection anti-robots (PerimeterX, erreur 403), même dans le navigateur. URL d'offres et liste des bureaux non vérifiées, donc pas de fiche. À reprendre à la main |
| Walters People | site walterspeople.fr bloqué (403). De plus, c'est probablement la marque intérim de Robert Walters |
| Spring (groupe Adecco) | spring-france.com redirige vers Spring GDS (transport de colis, sans rapport) et spring.fr est un domaine à vendre. Aucun site officiel actif trouvé |
| Hudson | aucun site officiel Hudson France avec des offres trouvé (seulement Hudson Belgique) |
| Mercuri Urval | les pages secteur « Santé & Sciences de la vie », « Industrie » et « Technology » existent. Mais la page d'offres (/fr-fr/emplois-carrieres/) ne montre aucune annonce sans JavaScript, donc les offres ne sont pas vérifiables |
| Fed Scientifique | cette marque n'existe pas sur fed-group.fr (seulement FED Engineering, ex-Fed Ingénierie) |
