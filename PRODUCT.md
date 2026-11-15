# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro 5, static output, TypeScript. MDX for editorial prose, YAML for structured data (strictly separate). Content collections with Zod schemas (build fails on malformed data). Tailwind CSS v4. Pagefind for site-wide search. No database, no auth, no CMS, no server runtime. Deploy target: Cloudflare Pages or Netlify.

## Users

Anyone in France doing a master's, PhD, or postdoc, or working in research valorisation / technology transfer — landing with little to no prior knowledge of the system (may never have heard of a SATT or a PUI). Large share reads on mobile between experiments. No login/accounts — content is free, linkable, and forwardable to anyone who reaches it via search or a direct link.

## Product Purpose

The reference site in French for navigating the research valorisation and tech-transfer ecosystem: what the structures are, how funding works, where incubators fit, how to move from academia to industry, how to build a career in the field. Today this information is scattered across a hundred institutional sites written for people who already understand the system. Success = someone with zero background arrives, understands the landscape, and can act on it (find the right structure, funding route, or next career step).

## Positioning

A guide with directories attached, not a database with intro paragraphs — editorial explanation is first-class and is the reason people stay; the organisation/funding lists are used only once the reader understands what they're looking at. Differentiator versus every existing directory: rule-zero data accuracy (never invent a value — null over guess), visible freshness per record (`derniere_verification`, tiered maintenance), and CV/career content grounded in what French valorisation employers actually ask for (chargé de valorisation, ingénieur brevets, SATT business developer, TTO, R&D/consulting roles for PhDs) rather than generic CV advice.

## Operating Context

- Seven content sections + `/outils`, grouped in nav as "ecosystem" (`valorisation`, `innovation`, `financement`, `incubateurs`) and "career" (`academie-industrie`, `cvlab`, `newsletters`), all independently linkable.
- Three data collections: `organisations`, `dispositifs`, `ressources` — each field traces to a sourced entry; conflicting sources → null + `a-verifier`, never picked.
- Maintenance tiers drive verification cadence: Tier 1 quarterly (SATT, PUI, Carnot, pôles de compétitivité, bioclusters, national/European funding, national funders), Tier 2 annually (IRT/ITE/IHU, PEPITE, public incubators, university TTOs, regional instruments), Tier 3 best-effort (private incubators, accelerators, consultancies, investors, career firms).
- Maintenance scripts (`scripts/`): `check-liens.mjs` (dead-link sweep, weekly CI), `verifier-sirene.mjs` (SIREN registry check via `recherche-entreprises.api.gouv.fr`), `check-labels.mjs` (expired `label_valide_jusqu_a`), `coverage.mjs` (per-tier completeness → `TODO-DONNEES.md`).
- `/newsletters` links out to the site owner's existing newsletter platform — do not rebuild a newsletter system.
- `/outils/whats-my-path`: existing tool, currently a standalone HTML file — integrate/adapt it, don't rebuild from scratch.
- Site owner writes/edits MDX explainers directly; unwritten explainers render a visible "À rédiger" state and are tracked in `TODO-CONTENU.md`, never filled with placeholder AI-sounding prose.

## Capabilities and Constraints

- Rule zero: never write a factual value not seen on a citable source — no inferred/guessed emails, phone numbers, names, amounts, eligibility rules, or deadlines. `null` always acceptable; a guess never is.
- Deadlines: never show a call-for-proposals deadline as current fact — describe the rhythm in prose and link to the official page.
- `label_valide_jusqu_a` (e.g. pôles de compétitivité label phases, current one ends 2026) must be build-checked; expired label → show "labellisation en cours de renouvellement," not stale-as-current data.
- No accounts/login/email gate; no arrival modal or visitor-type interstitial (a homepage may route by choice, remembered in `localStorage`, never required).
- No scraping of Dealroom/Crunchbase/commercial DBs; no deal/funding-round database; no rankings/ratings/quality judgments of listed organisations — factual and neutral only; no copying descriptive text from other sites, original prose only.
- No English version yet, but `lang` attributes must be correct so it stays cheap to add later.
- No map.
- Non-technical site owner (per [[user_profile]] memory) — relies on Claude Code for implementation; French-first throughout.

## Brand Commitments

None yet fixed — design plan (palette, typeface, layout concept) is proposed and checked against the brief before building, per the brief's own "Design direction" section. Independent brand from the user's hotel-app work (see repo-root [[PRODUCT.md]]).

## Evidence on Hand

- 263 real `organisations` records loaded, each source-cited per rule zero: cabinets de conseil 71, Instituts Carnot 39, PEPITE 33, PUI 29, incubateurs 24, SATT 13, IRT 8, ITE 7, ONR 6, accélérateurs 6, bioclusters 5, services de valorisation 4, IHU 4, technopôles 3, organismes 3, CRITT 3, CHU 3, filiales de valorisation 2. `dispositifs` and `ressources` collections remain empty — no funding-instrument or resource records loaded yet.
- Roughly half of the 263 records (SATT, Instituts Carnot, IRT, ITE, PEPITE, most PUI, national organismes) now carry a verified `site_web` or `page_utile`, each traced to a named source in the record's `sources` list. The rest, and most cabinets de conseil, remain link-less. No record is `statut_donnees: complet` yet — every one is `incomplet` or `a-verifier`; `derniere_verification` is null wherever no direct check has been made.
- 14 organisation logos loaded to `public/logos/`, fetched from each organisation's own site and eyeballed one by one after two scripted false positives (a réseau/partner logo mistaken for the organisation's own). The remaining ~250 records render the generated two-letter monogram fallback.
- `TODO-DONNEES.md` (per-tier missing-field tracker) and `TODO-CONTENU.md` (unwritten MDX explainers) are live, regenerated files, not proposals — `npm run coverage` rewrites the former.
- "What's My Path" is integrated: a real, linked external tool on its own domain, not embedded — the homepage and `/outils` link out to it, description pulled from its own MDX page, not restated by hand.
- Official source lists have been used for the loaded categories (Réseau SATT, Réseau des Carnot, Pépite France, per-institute pages for IRT/ITE) and are cited per record; pôles de compétitivité, dispositifs, and ressources still need their source lists identified before any data is fetched for them.

## Product Principles

1. Rule zero overrides everything: accuracy and honest gaps beat completeness. A record 40% filled with verified data beats one 100% filled with plausible data.
2. Editorial explanation is first-class, not decoration around a data table — build the architecture so prose and directory are structurally distinct, not visually blurred.
3. Freshness is a budget, not a claim — every record's tier and `derniere_verification` shown openly, never buried.
4. Prose/data separation (MDX vs YAML) is load-bearing: it lets the owner edit content directly and lets data publish as an open dataset independently of the site.
5. Reference-work register, not startup-landing-page register: dense and scannable over spacious; avoid generic AI-site visual tells (identical rounded cards, soft grey shadows everywhere, gradient decoration, all-caps eyebrows, arrow-suffixed links, cream+serif+terracotta combo).

## Accessibility & Inclusion

Responsive/mobile-first (large share of audience reads on phone), visible keyboard focus, reduced motion respected, accessible contrast, real per-page `<title>` + meta description, JSON-LD `Organization` markup on organisation pages, sitemap, clean French URLs. Correct `lang` attributes to keep future English version cheap.
