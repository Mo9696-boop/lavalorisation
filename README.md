# LaValorisation.fr

Guide de référence de la valorisation de la recherche en France. Brief complet : `PROJECT_BRIEF.md`. Design : `DESIGN.md`.

## Architecture

- **Prose éditoriale** : `src/content/pages/**/*.mdx` — écrite par le propriétaire. Blocs 1–4 du gabarit dans le corps ; annuaire (bloc 5) et liens (bloc 6) déclarés en frontmatter.
- **Données structurées** : `src/data/{organisations,dispositifs,ressources}/**/*.yaml` — un fichier par record, validé par Zod (`src/content.config.ts`), le build échoue si un record est malformé.
- **Gabarit** : `src/layouts/SectionPage.astro`, utilisé partout.

## Commandes

- `npm run dev` / `npm run build` (build + index Pagefind) / `npm run preview`
- `npm run check-liens` — liens morts (hebdo, CI)
- `npm run verifier-sirene` — état administratif via recherche-entreprises.api.gouv.fr
- `npm run check-labels` — labels expirés (`label_valide_jusqu_a`)
- `npm run coverage` — complétude par tier → `TODO-DONNEES.md`

## Règle zéro

Jamais de valeur inventée. `null` toujours acceptable. Chaque champ factuel tracé dans `sources`.
