# LaValorisation.com

**A free, independent guide to turning French public research into innovation.**
Live site: **https://lavalorisation.com** (in French).

In France, what a researcher needs to commercialise a discovery is scattered
across dozens of official websites: ministries, Bpifrance, the 13 SATT
technology-transfer companies, national research organisations, the European
Union. LaValorisation.com brings it together in one place, free, without
sign-up, ads or cookies. Every fact links to its official source, with the
date it was checked.

## What the site offers

- **Funding**: 233 funding schemes sorted by project stage, a "find my funding"
  tool, and a calendar of deadlines that researchers can subscribe to from
  Google Calendar, Outlook or Apple Calendar.
- **Ecosystem**: 604 organisations described (tech-transfer offices, SATT,
  incubators, Carnot institutes, consultancies, recruiters).
- **Start-ups from public research**: a searchable directory and an interactive
  map of the 4,677 start-ups listed by the French Ministry of Higher Education
  and Research.
- **Resources**: 51 research tools explained step by step (patent databases,
  publications, market data), official contract templates, where to find a
  partner, key figures with interactive charts, and a simulator of what a
  public-sector inventor earns from an invention, based on the law in force.
- **Careers**: 17 career profiles in research valorisation, training options,
  and a section for PhD students who want to start a company.
- **"Qui contacter ?"**: a guided tool that tells a researcher whom to contact
  for their situation.

## How it is built and maintained

- **Stack**: [Astro](https://astro.build) static site, YAML records validated
  with Zod at build time (a malformed record fails the build), Pagefind search,
  hand-written SVG charts (no chart library), cookie-free audience measurement
  with GoatCounter, hosted on Netlify.
- **Built with Claude Code**: the author is a PhD in oncology, not a software
  engineer. The site, its data collection and verification, the charts and the
  tooling were built with [Claude Code](https://claude.com/claude-code).
- **Weekly update routine**: every Thursday, a scheduled Claude agent re-reads the
  official pages of the funding calls, updates deadlines, runs the checks
  (`outils-routine/`) and publishes. Its instructions are in
  `ROUTINE-EN-LIGNE.md`.
- **Zero-invention rule**: no value is ever guessed. `null` is always
  acceptable; every factual field is traced to an official source in
  `sources`.

## Repository layout

| Path | Content |
|---|---|
| `src/data/` | One YAML file per record: funding schemes, organisations, tools, careers |
| `src/content/` | Editorial pages (MDX) |
| `src/pages/`, `src/components/`, `src/layouts/` | Astro pages and components |
| `src/lib/` | Data logic (deadlines, funding, figures, site map) |
| `outils-routine/` | Checks and tools used by the weekly routine |
| `scripts/` | Build helpers and data checks |
| `public/donnees/` | Data files served to the browser (start-up directory) |

## Run it locally

```bash
npm install
npm run dev      # local preview
npm run build    # static build + search index, output in dist/
```

Other checks: `npm run check-liens` (dead links), `npm run verifier-sirene`
(company status via the official French register API), `npm run coverage`
(data completeness).

## License

- Code: [MIT](LICENSE).
- Editorial content and data written for the site: [CC BY-NC 4.0](LICENSE-CONTENT.md),
  with credit to LaValorisation.com.
- Logos, fonts and third-party data keep their own terms: see
  [LICENSE-CONTENT.md](LICENSE-CONTENT.md).

## Contact

contact@lavalorisation.com

---

### En français

LaValorisation.com est le guide gratuit et indépendant de la valorisation de la
recherche en France : financements, interlocuteurs, start-up issues de la
recherche, outils et métiers. Chaque information renvoie à sa source officielle,
avec sa date de vérification. Règle zéro : jamais de valeur inventée.
