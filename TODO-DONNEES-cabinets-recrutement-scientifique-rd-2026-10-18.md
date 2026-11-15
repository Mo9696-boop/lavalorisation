# Cabinets de recrutement — famille `scientifique-rd` (recherche du 2026-10-18)

12 fiches écrites dans `src/data/organisations/cabinet-recrutement-<slug>.yaml`. Chaque valeur vient d'une page officielle ouverte le 2026-10-18. `cible_docteurs` vaut `false` partout : aucune des pages lues ne parle des docteurs ou des PhD.

## Retenus

| id | nom | offres_url | pages ouvertes |
|---|---|---|---|
| cabinet-recrutement-proclinical | Proclinical | https://proclinical.com/france-life-science-jobs | page France des offres, /job-opportunities |
| cabinet-recrutement-harnham | Harnham | https://www.harnham.com/job-search/?_location=france | /france, recherche d'offres filtrée sur la France |
| cabinet-recrutement-acavi | ACAVI | https://www.acavi.fr/offres-emploi/offres/ | accueil, offres, mentions légales |
| cabinet-recrutement-pharmaxyom | Pharmaxyom | https://recrutement.pharmaxyom.com/front-offres.html?direct | accueil, offres, mentions légales |
| cabinet-recrutement-cdg-conseil | CDG Conseil | https://inrecruitingfr.intervieweb.it/cdgconseil/fr/career | accueil, page carrière liée depuis le site, mentions légales |
| cabinet-recrutement-mcg-life-sciences | MCG Life Sciences | https://www.mcg-lifesciences.fr/nos-offres-emploi/ | accueil, offres, mentions légales |
| cabinet-recrutement-pharma-recrutement | Pharma Recrutement | https://www.pharma-recrutement.fr/offres/ | accueil, offres, mentions légales |
| cabinet-recrutement-axeme-rh | Axeme RH | https://jobs.axemerh.fr/jobs | accueil, notre expertise, contact, mentions légales, offres |
| cabinet-recrutement-mcg-engineering | MCG Engineering | https://www.mcg-engineering.com/offres-emploi/ | accueil, offres, mentions légales |
| cabinet-recrutement-seyos | Seyos | https://www.seyos.fr/offres/ | accueil, offres, mentions légales |
| cabinet-recrutement-silkhom | Silkhom | https://www.silkhom.com/nos-offres-demploi/ | accueil, offres, mentions légales |
| cabinet-recrutement-factoriel | Factoriel | https://www.factoriel.fr/offre-demploi-informatique/ | accueil, offres (et leur flux), une offre |

Points à surveiller :
- **Harnham** : 1 seule offre en France le 2026-10-18, et aucun bureau en France.
- **MCG Life Sciences** : 2 offres en France, dont un poste interne au cabinet.
- **Proclinical** : aucun bureau en France indiqué, mentions légales non lues.
- **Factoriel** : les offres se chargent en JavaScript. Je les ai vérifiées par le flux du site (offres publiées en septembre et octobre 2026). Raison sociale non lue.
- **Axeme RH** : ni adresse ni raison sociale sur le site.
- **CDG Conseil** : une partie des offres concerne le médico-social (EHPAD).
- **Pharmaxyom** : certaines offres datent de 2025.
- **Pharma Recrutement** : la moitié de la 1re page est marquée « poste pourvu ».
- **Proclinical, Harnham, Silkhom, Factoriel** : ils font aussi du contrat ou du freelance, mais pas d'intérim.

## Écartés

| nom | raison |
|---|---|
| Science me Up (sciencemeup.com) | Aucune offre le 2026-10-18 : la page offres du site et le Teamtailor sont vides. Ses textes visent explicitement les docteurs, donc il irait plutôt dans `specialiste-docteurs`. Son site affiche aussi du texte publicitaire pour des casinos en ligne (site peut-être piraté). |
| Talents Santé | Fait de l'intérim et des CDD (c'est écrit sur l'accueil), et vise surtout le soin et le paramédical. |
| Panda International | Aucune offre en France sur la recherche lue, seulement aux Pays-Bas et en Suisse. |
| QTC Recruitment | Bureau seulement à Amsterdam. Aucune offre en France vue. |
| Elemed | Offres seulement en Suisse, en Allemagne et au Royaume-Uni (0 en France). |
| KiTalent | Chasse de têtes généraliste (8 secteurs), siège à Turin. Pas de page d'offres. |
| Vauban Executive Search | Chasse de têtes généraliste (immobilier, finance, luxe…). Pas de page d'offres. |
| NextGen RH | Cabinet généraliste (commerce, BTP, ESS…) : le scientifique n'est pas son cœur de métier. |
| Upward (Upward Data & IA) | Groupe de chasse de têtes généraliste qui a un pôle data. Je le laisse à l'équipe `departement-grand-cabinet`. Je n'ai pas ouvert sa page officielle. |
| EasyPartner | Surtout de l'assistance technique (ESN), le recrutement n'est qu'un service parmi d'autres. |
| Altaïde | Cœur de métier : digital, marketing et commerce, pas le scientifique. |
| Amalo Recrutement | Spécialiste logistique, supply chain et industrie, pas R&D. |
| Optima Industrie | Recrute pour l'industrie et la production, avec des missions freelance. Ses offres en France datent de 5 à 6 mois. |
| MedQuest | Un avis public signale des annonces frauduleuses ou périmées. Je n'ai pas trouvé de site officiel avec des offres. Écarté par prudence. |

## Introuvables / non vérifiables

| nom | ce qui a manqué |
|---|---|
| Pharmélis (pharmelis.com) | Ses offres (jobs.pharmelis.com) se chargent en JavaScript et la liste était vide. Impossible de vérifier qu'il y a des offres en France. |
| Mobiskill | Ses offres sont intégrées depuis hiresweet et n'apparaissent pas à la lecture. Pas de mentions légales claires. |
| Barrington James | La recherche d'offres ne montre aucune offre en France et aucun bureau n'est indiqué. |
| EPM Scientific (Phaidon International) | Le site bloque la lecture (erreur 429). |
| Stass Conseil | Domaine stass-conseil.com introuvable (DNS). Je ne l'ai vu que sur JobTeaser, qui ne compte pas comme source. |
| Couthon Conseil | Aucun site officiel trouvé, seulement des annuaires. |
| Infortive, Licorne Society, GetPro, Urban Linker | Pas vérifiés : manque de temps, et la page d'Urban Linker ne s'affiche qu'en « LOADING ». |
