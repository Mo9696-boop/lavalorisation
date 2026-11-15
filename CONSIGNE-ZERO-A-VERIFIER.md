# Consigne — zéro fiche « à vérifier » (2026-10-02)

Demande du propriétaire : « Je veux que rien ne soit à vérifier. Je veux que tout soit sûr. »

Le site affiche un badge « À vérifier » sur chaque fiche dont `statut_donnees` vaut
`a-verifier`, et il affiche aussi le champ `notes` tel quel. Objectif : plus AUCUNE fiche
`a-verifier`, et plus aucune incertitude visible. Mais la règle zéro (PRODUCT.md) reste
absolue : rendre une fiche « sûre » ne veut JAMAIS dire inventer ou deviner. Une fiche sûre
est une fiche qui ne montre que ce qui est prouvé.

## Pour chaque fiche de ton lot

1. **L'organisation existe-t-elle et est-elle active ?** Ouvre son site officiel (mentions
   légales) et consulte le registre (recherche-entreprises.api.gouv.fr /
   annuaire-entreprises.data.gouv.fr).
   - Active et prouvée → on garde.
   - Fermée, liquidée, absorbée (preuve à l'appui) → `statut: dissoute` ou `fusionnee`
     (+ `remplace_par` si la fiche successeur existe), avec la source.
   - Impossible de prouver qu'elle existe encore (site mort, aucune trace officielle
     récente) → retire la fiche : déplace le YAML (et son logo) dans
     `donnees-retirees/zero-a-verifier-2026-10-02/<ton-lot>/`, et inscris une redirection
     301 vers la page de sa catégorie dans ton fichier de redirections.
2. **Chaque valeur affichée doit être prouvée par une source ouverte aujourd'hui.**
   Tu revérifies site_web, nom, nom_complet, SIREN, SIRET, adresse, ville, région,
   département, date_creation, mission, chiffres, direction, etc.
   - Prouvée → garde, source datée (`consulte_le` = la date réelle de lecture).
   - Non prouvée, ou deux sources qui se contredisent → mets `null` (ou `[]`). On ne garde
     PAS une valeur douteuse.
   - Les valeurs issues uniquement de la cartographie interne
     (`cartographie_incubateurs_france_master_v2_2026.docx`) ou du tableur interne ne
     comptent PAS comme preuve : à confirmer sur une source publique, sinon `null`.
     EXCEPTION : ne retire jamais les titres de thème de la cartographie dans `domaines`
     (« 1. Incubateurs de la recherche publique / Allègre », « 12. Incubateurs privés… »,
     etc.) ni la source `document: cartographie_…docx` : la page d'accueil en a besoin pour
     ranger l'annuaire, et le build échoue sans eux.
3. **`notes` est affiché publiquement.** Il ne doit contenir que des faits sourcés et
   neutres (ex. « Ancien nom : X (source) »). Supprime toute formule de doute : « à
   vérifier », « à confirmer », « probablement », « semble », « non confirmé », « conflit
   entre sources ». Les doutes et conflits vont dans TON changelog, pas dans la fiche.
4. **Statut final** : `statut_donnees: complet` si tous les champs utiles sont prouvés,
   sinon `incomplet`. Jamais `a-verifier`. `derniere_verification` = date du jour.
5. Un champ obligatoire du schéma (src/content.config.ts) ne peut pas être vidé : vérifie
   le schéma. Pour la page d'accueil, les fiches qui citent la cartographie doivent garder
   une `region` reconnue par src/lib/incubateurs.ts (valeur prouvée, ou « National » pour
   un programme national) ; sinon retire la fiche selon le point 1.

## Fichiers partagés — ne pas les modifier directement
- Pas d'édition de `netlify.toml` ni de `scripts/logos-provenance.json`.
- Écris `scripts/redirections-zav-<lot>.txt` (lignes « from to 301 »).
- Écris `scripts/logos-provenance-zav-<lot>.json` (même format que logos-provenance.json),
  avec une liste `retires` des logos déplacés.
- Changelog en français : `TODO-DONNEES-zero-a-verifier-<lot>-2026-10-02.md` (par fiche :
  gardée / corrigée / retirée, valeurs mises à null et pourquoi, sources).
- Relis chaque fichier juste avant de l'écrire (d'autres lots tournent en parallèle).
- Lance `npx astro check` (PAS `npm run build`).
- Rapport final court : fiches gardées, corrigées, passées à null (champs), retirées (et
  pourquoi), dissoutes/fusionnées, et ce qui ne peut PAS devenir sûr.
