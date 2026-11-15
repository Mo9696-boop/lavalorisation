# Claude Code prompt — LaValorisation.fr

Paste into Claude Code in an empty directory. Keep it as `PROJECT_BRIEF.md`. This replaces any earlier brief.

## What we're building

LaValorisation.fr — the reference site for anyone in France doing a master's, a PhD, or a postdoc, or working in research valorisation and technology transfer.

The goal is that someone lands here and finds everything they need to navigate this world: what the structures are, how funding works, where incubators fit, how to move from academia to industry, and how to build a career in the field. Today that information is scattered across a hundred institutional websites, each written for people who already understand the system.

The site is in French.

The most important thing to understand about this project: this is a guide with directories attached, not a database with intro paragraphs. Someone arriving may never have heard of a SATT or a PUI. The explanation comes first and is the reason they stay. The list of organisations is what they use once they understand what they're looking at. Build the architecture so the editorial layer is first-class, not decoration around a data table.

## Rule zero: never invent a value

The value of this site is being accurate when nothing else is both accurate and comprehensible. One fabricated email, fund name, or funding amount destroys that permanently.

* Never write a factual value you have not seen on a citable source. Not inferred, not "typically," not pattern-matched from similar records.
* `null` is always acceptable. A guess never is. A record 40% filled with verified data beats one 100% filled with plausible data.
* Never guess email addresses, phone numbers, addresses, staff names, amounts, eligibility rules, or deadlines. These are the fields most tempting to infer and most damaging when wrong.
* Every factual field traces to an entry in that record's `sources` array.
* If two sources disagree, set `null`, mark `statut_donnees: a-verifier`, note the conflict. Don't pick one.
* Maintain `TODO-DONNEES.md` listing every unfilled field grouped by record, with the URL to check.

On deadlines specifically: never display a call-for-proposals deadline as current fact. Describe the rhythm in prose ("appel annuel, généralement au printemps") and link to the official page. A stale deadline shown as live is the fastest way to lose trust.

## Stack

* Astro 5, static output, TypeScript
* MDX for all editorial prose, YAML for all structured data — kept strictly separate
* Content collections with Zod schemas, so the build fails on malformed data
* Tailwind CSS v4
* Pagefind for site-wide search
* No database, no authentication, no CMS, no server runtime
* Deploy: Cloudflare Pages or Netlify. Include the config.

The prose/data split matters. The site owner writes and edits the explanatory content directly in MDX. Data lives in YAML, is diffable in git, and can be published as an open dataset independently of the site.

## Sections

Seven sections, plus tools. Each is a top-level route.

```
/valorisation        La valorisation de la recherche
/innovation          Conseil en innovation
/financement         Financement de l'innovation
/incubateurs         Incubateurs et accélérateurs
/academie-industrie  De l'académie à l'industrie
/cvlab               CVLab
/newsletters         Les newsletters
/outils              Outils
```

In the navigation, group these visually into two families — the ecosystem (`valorisation`, `innovation`, `financement`, `incubateurs`) and the career (`academie-industrie`, `cvlab`, `newsletters`) — while keeping all seven as real, independently linkable sections.

### 1. `/valorisation`

The French public research valorisation system. Subsections, each with its own explainer and directory:

* `/valorisation/satt` — the SATTs
* `/valorisation/pui` — Pôles Universitaires d'Innovation
* `/valorisation/services-de-valorisation` — university and organisation TTOs
* `/valorisation/poles-de-competitivite` — Pôles de compétitivité
* `/valorisation/bioclusters` — Bioclusters
* `/valorisation/instituts-carnot` — Instituts Carnot
* `/valorisation/irt-ihu` — IRT, ITE, IHU

### 2. `/innovation`

Consulting firms serving innovation and research: innovation consultancies, life-science and healthcare consultancies, IP and patent firms, public-funding advisory firms. Explain what each kind of firm actually does, who hires them, and — relevant to our audience — that these are significant employers of PhDs.

### 3. `/financement`

Every funding route, each on its own page explaining how it works before linking out to the official source. This is likely the most-visited section on the site.

Organise by stage rather than by funder, because that's how someone actually looks for money:

```
1. recherche              Recherche amont, résultat de laboratoire
2. detection-protection   Déclaration d'invention, brevet
3. maturation             Preuve de concept
4. incubation             Structuration du projet, pré-création
5. creation-amorcage      Création de société, premier tour
6. industrialisation      Passage à l'échelle
```

Every funding instrument carries a `stades` array. Offer filtering by stage, by level (regional / national / European), and by who's eligible.

### 4. `/incubateurs`

What an incubator actually is, how it differs from an accelerator and from a pépinière, what "incubation" means in practice, what it costs and what it takes in return. Then the directory: public incubators, university incubators, private incubators, accelerators, PEPITE.

### 5. `/academie-industrie`

The transition from research to industry. Organisations specialising in placing and supporting PhDs, doctoral career services, relevant schemes such as CIFRE, and practical guidance on the move.

### 6. `/cvlab`

Career materials: CV, cover letter, interview preparation, and the vocabulary problem of translating research experience into terms an industry or TTO recruiter recognises.

Write this for these specific roles — chargé de valorisation, ingénieur brevets, business developer in a SATT, technology transfer officer, R&D and consulting roles for PhDs. Generic CV advice is the most commoditised content on the internet and will neither rank nor be believed. Advice grounded in what French valorisation employers actually ask for is defensible and nobody else has it.

### 7. `/newsletters`

The site owner's existing newsletters. Link out to the platform where they're published, with an archive index and a subscribe path. Do not rebuild a newsletter system.

### 8. `/outils`

Hosts "What's My Path," an existing tool built by the site owner. Scaffold `/outils` as a section and `/outils/whats-my-path` as a page with a clearly marked integration stub. Ask the owner for the tool's current form — separate app, standalone HTML, or code to port — before implementing. Do not guess at what it does or build a replacement.

## The section template

Every section and subsection page follows the same shape. Build it once as a layout, use it everywhere. Consistency is what makes a site this size feel navigable.

1. Ce que c'est — plain definition, no jargon, assumes zero prior knowledge
2. Comment ça marche — the actual mechanics
3. À qui ça s'adresse — who this is relevant to, and at what stage
4. Ce qu'il faut savoir — practical realities, common misunderstandings, what people get wrong
5. La liste — the directory of organisations or instruments
6. Pour aller plus loin — official sources, reports, related sections

Sections 1 to 4 and 6 live in MDX and are written by the site owner. Section 5 is generated from YAML.

Do not write placeholder editorial prose. For any explainer not yet written, render a visible `À rédiger` state and list it in `TODO-CONTENU.md`. Filler text that reads as generic AI explainer content is worse than an honest gap — it's the failure mode that would make this site indistinguishable from every other directory.

## Data model

Three collections.

### `organisations`

```yaml
id: exemple-satt                # stable slug, becomes the URL, never changes
nom: null
nom_complet: null
sigle: null

type: satt
# satt | pui | service-valorisation | pole-competitivite | biocluster | carnot
# | irt | ite | ihu | pepite | incubateur | accelerateur | cabinet-conseil
# | firme-transition-docteurs | financeur | investisseur | organisme | autre
sous_type: null                 # incubateur: public | universitaire | prive
                                # cabinet-conseil: innovation | life-science | pi | financement-public
section: valorisation           # which site section this belongs to

statut: active                  # active | dissoute | fusionnee
siren: null                     # for French legal entities — powers the freshness check
date_creation: null             # partial dates allowed: "2012" or "2012-03"
remplace_par: null

region: null
departement: null
ville: null

site_web: null
page_utile: null                # deep link to the page that actually helps our audience —
                                # the researcher page, the disclosure form, the careers page.
                                # More valuable than the homepage. Prioritise finding these.
email: null
telephone: null
linkedin: null

perimetre: []                   # for structures serving specific établissements
stades: []                      # which stages of the ladder this organisation serves
domaines: []
effectif: null

label: null                     # e.g. "Pôle de compétitivité phase V"
label_valide_jusqu_a: null      # several state labels expire — model it explicitly

chiffres: []                    # { indicateur, valeur, annee, unite, source }
direction: []                   # { nom, fonction, source } — public leadership only

sources: []                     # { url, titre, consulte_le }
derniere_verification: null
statut_donnees: incomplet       # complet | incomplet | a-verifier
tier: 1                         # maintenance tier
notes: null
```

`chiffres` is a dated, sourced array rather than flat fields, because budgets and counts change annually and an undated number is worthless within a year.

`label_valide_jusqu_a` matters more than it looks. The pôles de compétitivité are labelled in multi-year phases, and the current one ends in 2026. When a label window closes, the site should say "labellisation en cours de renouvellement" rather than presenting expired information as current. Write a build check that flags these.

### `dispositifs`

```yaml
id: exemple-dispositif
nom: null
nom_complet: null

categorie: subvention
# subvention | avance-recuperable | pret | equity | credit-impot | bourse
# | prestation | label | accompagnement
niveau: national                # regional | national | europeen
operateur: null                 # id of the organisation running it
financeurs: []

stades: []                      # primary filter — how people actually search
beneficiaires: []               # doctorant | chercheur | laboratoire | etablissement
                                # | startup | pme | eti | grande-entreprise
domaines: []

montant_min: null
montant_max: null
taux_financement: null
duree_mois: null
eligibilite: null               # short original prose, sourced

calendrier:
  type: null                    # continu | vagues | date-limite
  note: null                    # prose describing the rhythm, never a hardcoded date

site_web: null
page_officielle: null           # always link out rather than reproduce the rules

statut: actif                   # actif | suspendu | clos
sources: []
derniere_verification: null
statut_donnees: incomplet
tier: 1
```

Each dispositif also has an MDX body — the "how it works" explainer the owner writes.

### `ressources`

Reports, guides, legal texts, official datasets, training, tools worth knowing about. Light schema: `id`, `titre`, `type`, `organisme`, `date_publication`, `url`, `langue`, `resume` (original prose, under 40 words), `section`, `stades`, `sources`, `derniere_verification`.

## Maintenance tiers

Freshness is the whole promise, and freshness is a budget. Every record gets a tier, shown honestly in the interface.

* Tier 1, verify quarterly — SATT, PUI, Carnot, pôles de compétitivité, bioclusters, national and European funding instruments, national funders. Small, official, high-traffic, most damaging to get wrong.
* Tier 2, verify annually — IRT, ITE, IHU, PEPITE, public incubators, university valorisation offices, regional instruments.
* Tier 3, best effort — private incubators, accelerators, consultancies, investors, career firms. Display with a visible "vérification au fil de l'eau" marker.

Show `derniere_verification` on every record page, not buried in a footer. Being openly dated is what separates this from the abandoned official directories, and it's a promise you can only make if you keep it.

## Scripts

In `scripts/`, runnable via `npm run`:

* `check-liens.mjs` — HEAD-request every URL, report dead links with their owning record. Run weekly in CI.
* `verifier-sirene.mjs` — for records with a `siren`, query the public `recherche-entreprises.api.gouv.fr` API and flag anything no longer administratively active. Catches dissolutions and mergers automatically. Company registry data is authoritative and machine-readable; press releases are neither.
* `check-labels.mjs` — flag records whose `label_valide_jusqu_a` has passed.
* `coverage.mjs` — per-tier field completeness and freshness, written to `TODO-DONNEES.md`.

## Design direction

Before writing component code, propose a design plan — palette as named hex values, typeface pairing, layout concept, and the principles specific to this site. Check it against this brief, revise anything that reads as a default you'd produce for any site, then build.

The subject is French public research and innovation. This should read as a reliable reference work — closer to a well-made almanac or an official register than to a startup landing page. Dense is acceptable. Scannable matters more than spacious. Mobile matters: a large share of the audience will read this on a phone between experiments.

Avoid the generic patterns: identical rounded cards for every content type, soft grey shadows on everything, gradient washes as decoration, all-caps eyebrow labels above headings, arrows appended to link text. Also avoid the cream-background-with-serif-display-and-terracotta-accent combination, which currently reads as machine-generated.

Explanatory prose and directory listings should look clearly different from each other. A reader should always know whether they're being taught something or given a list.

Missing data should be visibly missing, not silently omitted. "Information non vérifiée" is honest; hiding the field implies it doesn't exist.

Quality floor, unannounced: responsive to mobile, visible keyboard focus, reduced motion respected, accessible contrast, real per-page `<title>` and meta description, JSON-LD `Organization` markup on organisation pages, sitemap, clean French URLs.

## Build order

Do not start a step before the previous one builds cleanly.

Étape 1 — foundation. Scaffold Astro, the three Zod schemas, the section layout template, the design system, the navigation shell. No content yet.

Étape 2 — one section, complete. Build `/valorisation/satt` end to end: the explainer structure in MDX with `À rédiger` states, the 13 SATT records with real sourced data, the list view, the detail pages. This proves the pattern before it gets replicated seven times.

Stop here and show the result before continuing.

Étape 3 — the rest of `/valorisation`. PUI, pôles de compétitivité, bioclusters, Instituts Carnot, IRT/IHU, services de valorisation. Build each list from its official source, never from memory.

Étape 4 — `/financement`. The stage ladder, then national and European instruments before regional ones.

Étape 5 — `/incubateurs`, then `/innovation`, then `/academie-industrie`.

Étape 6 — `/cvlab`, `/newsletters`, `/outils`.

## Not in scope

* No accounts, no login, no email gate. Everything free and forwardable. The site's reach depends on being linkable and indexable.
* No arrival modal or interstitial asking who the visitor is. Most traffic lands on deep pages from search; a gate interrupts them and costs search visibility. Let the homepage route people, and remember the choice in `localStorage` without ever requiring it.
* No scraping of Dealroom, Crunchbase, or commercial databases.
* No deal or funding-round database.
* No rankings, ratings, or quality judgments of any listed organisation. Factual and neutral, always.
* No copying of descriptive text from other sites. Original prose only.
* No English version yet. Correct `lang` attributes so it stays cheap to add.
* No map.

## Start here

1. Étape 1 only.
2. Show me the three schemas, the section layout template, and the design plan.
3. Then propose the full list of subsections per section, with your source for each official list, before fetching any data.

We'll settle the structure once, properly, while it's still cheap to change.
