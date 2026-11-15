# Échéances, taux de réussite et délais de décision : lot A (8 octobre 2026)

Périmètre : les 79 premières fiches de `src/data/dispositifs/` par ordre alphabétique, de `ademe-decarb-ind` à `fondation-de-france-maladies-cardiovasculaires`. J'ai figé la liste au début du travail.

Règle appliquée : chaque valeur vient d'une page officielle ou d'un document officiel que j'ai ouvert le 8 octobre 2026. Les échéances retenues tombent toutes le 8 octobre 2026 ou après. Quand la source n'annonce qu'un mois, la date est le 1er de ce mois, avec `precision: mois`. Les taux de réussite sont arrondis à l'entier. Les trois champs sont insérés juste après le bloc `calendrier:`. Sur les fiches modifiées, `derniere_verification` passe au 2026-10-08. Aucun autre champ n'a été touché.

## Bilan

- 27 fiches modifiées.
- 22 fiches avec des échéances.
- 6 fiches avec un taux de réussite.
- 16 fiches avec un délai de décision.
- Aucune correction de `statut` ou de `calendrier` n'a été nécessaire : les pages consultées confirment les statuts en place.

## Détail par fiche

### ademe-decarb-ind
- Échéance : clôture le 2027-05-20 (3e relève de DECARB IND 25). La page écrit « Une troisième relève est prévue le 20 mai 2027 ».
- Remarque : la consigne demandait une entrée « ouverture » pour `prochain_appel`. Or une relève est une date limite de dépôt : la 2e relève courait du 7 mai au 7 septembre 2026. L'entrée est donc de type `cloture`. La date d'ouverture de la 3e relève n'est pas publiée.
- Source : https://agirpourlatransition.ademe.fr/entreprises/aides-financieres/catalogue/aap/decarbonation-de-lindustrie-decarb-ind-25-2-releve

### afm-telethon-bourse-doctorale
- Échéances : ouverture le 2027-02-02, clôture le 2027-03-09, décision en juillet 2027 (précision : mois ; la source dit « mi-juillet 2027 »).
- Délai de décision : 4 mois, de la clôture (9 mars) à la décision (mi-juillet).
- Source : calendrier officiel 2026-2027 (PDF), https://www.afm-telethon.fr/sites/default/files/media/documents/Calendar-for-AFM-Telethon-Calls-for-Proposals-2026-2027.pdf

### afm-telethon-bourse-postdoctorale, afm-telethon-subvention-de-recherche, afm-telethon-trampoline
- Échéances (appel 2027, nouvelles demandes) : ouverture le 2026-12-14, clôture le 2027-01-19, décision en juillet 2027 (précision : mois ; la source dit « mi-juillet »).
- Délai de décision : 6 mois, de la clôture (19 janvier) à la décision (mi-juillet).
- Source : le même calendrier PDF de l'AFM-Téléthon.

### aid-theses-idees
- Délai de décision : 3 mois. Pour l'édition 2026, la date limite était le 30 mars et les résultats étaient annoncés pour le 19 juin, soit un peu moins de 3 mois.
- Aucune échéance : l'édition 2027 n'est pas annoncée.
- Source : note d'appel à projets IDEES 2026 (PDF), https://www.defense.gouv.fr/sites/default/files/aid/Note%20AAP%20the%CC%80ses%20IDEES%202026-V3.pdf

### anr-aapg
- Échéances : clôture de l'étape 1 le 2026-10-13 à 17 h ; résultats de l'étape 1 en février 2027 (mois) ; clôture de l'étape 2 en mars 2027 (mois) ; projets sélectionnés publiés en juillet 2027 (mois).
- Taux de réussite : 23 %. Résultats définitifs de l'AAPG 2025 : 1 737 projets sélectionnés sur 7 665 propositions éligibles. Source : https://anr.fr/fr/resultats-de-laapg/aapg-2025/
- Délai de décision : 9 mois, de la clôture de l'étape 1 (octobre 2026) à la publication des projets retenus (juillet 2027).
- Source des échéances et du délai : https://anr.fr/fr/detail/call/aapg-appel-a-projets-generique-2027/

### anr-pepr
- Échéances, toutes des clôtures d'appels PEPR ouverts : PROPSY le 2026-11-10, GFM le 2026-11-17, Climat TRACCS le 2026-12-15, MOBIDEC le 2026-12-15.
- Source : https://anr.fr/fr/frise-appels-a-projets/

### anrs-mie-aap-generique-vih-ist-hepatites-tuberculose
- Échéance : résultats de la session 2027-1 en décembre 2026 (mois).
- Délai de décision : 3 mois, de la clôture (15 septembre 2026) à décembre 2026.
- Source : https://anrs.fr/financements/tous-les-appels-a-projets/appel-a-projets-generique-2027-1/

### bpifrance-i-lab
- Taux de réussite : 12 %. 28e édition (2026) : 69 lauréats parmi 569 candidatures.
- Source : https://www.enseignementsup-recherche.gouv.fr/fr/concours-d-innovation-2026-une-edition-marquante-pour-les-hauts-de-france-104314

### bpifrance-premiere-usine
- Échéance : fin de l'appel à projets le 2027-04-06.
- Source : https://www.bpifrance.fr/nos-appels-a-projets-concours/france-2030-appel-a-projets-premiere-usine

### commission-europeenne-fonds-innovation
- Échéance : ouverture de 5 appels en décembre 2026 (mois). Cela correspond au champ `prochain_appel`.
- Source : https://climate.ec.europa.eu/areas-action/eu-funding-climate-action/innovation-fund/calls-proposals_en

### commission-europeenne-msca
- Échéances :
  - Réseaux doctoraux 2026 : clôture le 2026-11-24.
  - COFUND 2027 : ouverture le 2026-12-08, clôture le 2027-04-06.
  - Échanges de personnel 2027 : ouverture le 2026-12-15, clôture le 2027-04-15.
  - Bourses postdoctorales 2027 : ouverture le 2027-04-07, clôture le 2027-09-08.
- Sources : fiches « topic » du portail Funding & Tenders, que j'ai lues dans les données JSON publiées par le portail.
  - HORIZON-MSCA-2026-DN-01-01
  - HORIZON-MSCA-2027-COFUND-01-01
  - HORIZON-MSCA-2027-SE-01-01
  - HORIZON-MSCA-2027-PF-01-01

### eic-accelerator
- Échéance : clôture le 2026-11-04, dernière date de relève 2026 des propositions complètes.
- Source : https://eic.ec.europa.eu/eic-funding-opportunities/eic-accelerator_en

### eic-pathfinder
- Échéance : clôture des Pathfinder Challenges 2026 le 2026-10-28. La date est confirmée par le portail Funding & Tenders.
- Source : https://eic.ec.europa.eu/eic-funding-opportunities/eic-pathfinder_en

### erc-advanced-grant
- Échéances :
  - Résultats finaux de l'appel 2026 : juin 2027 (mois ; la source dit « mi-juin »). Source : https://erc.europa.eu/timeframe-advanced-grant-2026-evaluation
  - Appel 2027 : ouverture le 2027-05-27, clôture le 2027-08-26. Cela correspond au champ `prochain_appel`. Source : https://erc.europa.eu/apply-grant/advanced-grant
- Taux de réussite : 10 %. Appel 2025 : 319 projets sur 3 329 ; l'ERC publie « environ 9,6 % ». Source : https://erc.europa.eu/system/files/2026-06/erc-2025-adg-statistics.pdf

### erc-consolidator-grant
- Échéances :
  - Résultats de l'appel 2026 : décembre 2026 (mois).
  - Clôture de l'appel 2027 : le 2027-01-12.
  - Résultats de l'appel 2027 : décembre 2027 (mois).
  - Sources : https://erc.europa.eu/apply-grant/consolidator-grant et les pages « timeframe » 2026 et 2027.
- Taux de réussite : 11 %. Appel 2025 : 349 projets sur 3 121, soit environ 11,2 %. Source : https://erc.europa.eu/system/files/2025-12/erc-2025-cog-statistics.pdf
- Délai de décision : 11 mois, de janvier 2027 à décembre 2027. Source : https://erc.europa.eu/timeframe-consolidator-grant-2027-evaluation

### erc-proof-of-concept
- Échéance : retour aux candidats de la 2e date limite 2026 le 2027-01-14. Source : https://erc.europa.eu/apply-grant/timeframe-advanced-proof-concept-2026-evaluation
- Taux de réussite : 33 %. 1re date limite 2026 : 182 projets sur 554 propositions ; l'ERC écrit « un sur trois ». Source : https://erc.europa.eu/news-events/news/proof-of-concept-grants-2026
- Délai de décision : 4 mois, du 17 septembre 2026 au 14 janvier 2027. Pour la 1re date limite, il était d'environ 3 mois.

### erc-starting-grant
- Échéances :
  - Clôture de l'appel 2027 : le 2026-10-14. Source : https://erc.europa.eu/apply-grant/starting-grant
  - Résultats finaux : août 2027 (mois). Source : https://erc.europa.eu/timeframe-starting-grant-2027-evaluation
- Taux de réussite : 9 %. Appel 2026 : 421 projets sur 4 807, soit environ 8,8 %. Source : https://erc.europa.eu/system/files/2026-09/erc-2026-stg-statistics.pdf
- Délai de décision : 10 mois, d'octobre 2026 à août 2027.

### erc-synergy-grant
- Échéances :
  - Résultats finaux de l'appel 2026 : le 2026-10-27 au plus tard. Source : https://erc.europa.eu/timeframe-synergy-grant-2026-evaluation
  - Appel 2027 : ouverture le 2027-02-17, clôture le 2027-05-11. Cela correspond au champ `prochain_appel`. Source : https://erc.europa.eu/apply-grant/synergy-grant

### euipo-fonds-pme
- Échéance : fin du Fonds pour les PME 2026 le 2026-12-04.
- Source : https://www.euipo.europa.eu/fr/sme-corner/sme-fund/2026

### eureka-eurostars
- Échéances : appel 12, ouverture le 2026-12-17 et clôture le 2027-03-04.
- Source : https://www.eurekanetwork.org/programmes-and-calls/eurostars/eurostars-call-12-for-projects-deadline-march-2027/

### fondation-arc-leaders-in-oncology
- Échéance : résultats en décembre 2026 (mois).
- Délai de décision : 4 mois, de la clôture (27 août) à décembre.
- Source : https://www.fondation-arc.org/appels-a-projets/recruiting-international-leaders-in-oncology-2026/

### fondation-arc-prix-de-these-oberling-haguenau
- Échéances : clôture le 2026-10-26 à midi, résultats en décembre 2026 (mois).
- Délai de décision : 2 mois.
- Source : https://www.fondation-arc.org/appels-a-projets/4e-prix-de-these-oberling-haguenau-fondation-arc/

### fondation-arc-programmes-labellises
- Délai de décision : 5 mois. Les dossiers d'intention ont clos le 8 décembre 2025 ; la sélection finale a eu lieu mi-mai 2026.
- Source : https://www.fondation-arc.org/appels-a-projets/page-internet-programmes-labellises-2026-pga/

### fondation-arc-projets
- Échéance : résultats en décembre 2026 (mois ; la source dit « mi-décembre »).
- Délai de décision : 3 mois, de la clôture (9 septembre) à mi-décembre.
- Source : https://www.fondation-arc.org/appels-a-projets/projets-fondation-arc/

### fondation-de-france-maladies-cardiovasculaires
- Échéance : décisions en octobre 2026 (mois ; la source dit « fin octobre »).
- Délai de décision : 3 mois, de la clôture (29 juillet) à fin octobre.
- Source : appel à projets 2026 (PDF), https://fondationdefrance.org/images/pdf/2026/Cardio26.pdf

## Fiches vérifiées, laissées vides

Pour ces fiches, rien de certain n'est publié : pas de date future, pas de taux, pas de délai.

- **fondation-arc-signit** : la page affiche deux informations contradictoires. L'encadré annonce des résultats « fin octobre 2026 », le calendrier annonce une notification « fin juin 2026 ».
- **eic-step-scale-up** : dépôt possible à tout moment. Le portail indique une date au 8 octobre 2026, mais la page EIC dit « apply anytime ».
- **commission-europeenne-fonds-europeen-defense** : la page officielle ne montre qu'un appel en cascade porté par un projet, BattleVerse, et non l'appel FED lui-même.
- **anr-astrid, anr-astrid-maturation, anr-labcom** : aucune édition 2027 n'est en ligne.
- **aid-theses-classiques, anrs-mie-allocations, anrt-cifre-defense, ademe-grands-projets-industriels-decarbonation, ademe-theses** : aucune édition suivante n'est annoncée.
- **bpifrance-i-phd, bpifrance-i-nov, bpifrance-i-demo, bpifrance-french-tech-tremplin, bpifrance-piiec-semiconducteurs-ast** : aucune nouvelle vague n'est publiée. Pour i-PhD, le nombre de candidatures n'est pas publié, donc pas de taux.
- **cnes-pdoc-plus** : la page indique seulement « premier trimestre », sans date.
- **cnrs-prematuration** : aucune date n'est publiée.
- **eic-transition** : aucune date 2027 n'est publiée.
- **fondation-arc** (aides doctorales, fin de thèse ARC-FRM, Passerelle, post-doctorants) **et fondation-bettencourt-schueller-impulscience** : les éditions 2026 sont closes et aucune date de résultats n'est publiée.
- **Offres permanentes ou dispositifs sans appel daté** (Bpifrance, BEI, crédits d'impôt, JEI, PIJ, Créalia, Emergys, IP Helpdesk, ANRT CIFRE, AID RAPID) : rien à ajouter.
