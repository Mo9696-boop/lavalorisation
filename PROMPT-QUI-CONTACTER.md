# Prompt — outil « Qui contacter ? » pour LaValorisation.com

*(Version améliorée du 19 octobre 2026. À coller tel quel dans une nouvelle conversation Claude Code ouverte dans le dossier `C:\Users\moham\Desktop\Claude\Claude code`.)*

---

Build « Qui contacter ? », a guided orientation tool for people navigating research valorisation in France, as a new section of the existing LaValorisation.com website.

## 0. Read first, and respect

The website already exists: `lavalorisation/` (Astro 5, static, French, data in YAML validated by Zod in `src/content.config.ts`). Before writing anything, read:
- `lavalorisation/PRODUCT.md` and `lavalorisation/DESIGN.md` (voice, design system, colours, motion rules);
- `lavalorisation/REPRISE-2026-10-18.md` (the owner's permanent rules and known technical traps);
- `src/lib/architecture.ts` (menus and categories), `src/data/organisations/` (435+ structures with sources and dates), `src/data/dispositifs/` (189 funding schemes), `src/lib/trouver.ts` + `/financement/trouver` (the existing funding finder), `/carriere` pages, `/ressources`, « Les bases » (glossary, `src/components/Bases.astro`).

**Build it inside this site, not as a separate app.** Same header, footer, fonts, colours and components; URL `/qui-contacter`. Reason: one design, one deployment, and the tool reuses the organisations already verified on the site instead of a second database to maintain.

The owner's rules apply to every line of code and copy:
- **Nothing invented.** Every organisation, link, or fact shown comes from data already in `src/data/` (which carries `sources` and `consulte_le`), or from an official page you actually open, with its reading date. If no reliable contact exists, show the national starting point and explain how to find one's own service. Never invent a name, e-mail, phone number, eligibility rule or responsibility.
- **No visible « à vérifier », « à mettre à jour », « en cours de vérification ».** Unverified information is not shown at all.
- **No hollow words** (incontournable, au cœur de, véritable, leader, « Choisissez-en une »…), no AI-sounding copy.
- **Red is only for the logo**, never for statuses or alerts.
- **Never delete data**; nothing is committed to git; the owner deploys the `dist` folder by hand on Netlify.
- Page intros say what the page offers and what the visitor can do there.

## 1. Product goal

Help a visitor work out which **type** of organisation or professional to contact next, why, what to prepare, and where to find the official contact. It is an orientation tool: it does not decide legal rights, patent ownership, funding eligibility, or the one correct route. The right contact depends on the person's employer, institution, partners and project; the tool says so plainly, once, not as a disclaimer on every screen.

## 2. Users

- Researchers or clinicians with a result or possible invention.
- Doctoral candidates and postdocs.
- Researchers who want to work with a company or a public body.
- Companies looking for expertise, a lab partner, or a technology.
- People exploring careers in valorisation.

Plain, welcoming French. Specialist terms (SATT, PUI, maturation, transfert de technologie, propriété intellectuelle, déclaration d'invention…) link to their definition in « Les bases » instead of re-explaining them.

## 3. Experience

Landing: « Quelle est votre situation ? » with six large choices:
1. J'ai un résultat de recherche ou une invention
2. Je veux collaborer avec un laboratoire
3. Je cherche une technologie ou une expertise scientifique
4. Je veux financer ou faire mûrir un projet
5. Je découvre les métiers de la valorisation
6. Je ne sais pas encore

Then 2 to 4 short questions (never more), one per screen, with progress, « Retour », and the ability to change any answer. **Always ask the region** when the answer depends on it (SATT and PUI are regional): use the regions already present in the organisation data.

No account, no collection of research details, and no free-text field except the optional institution name of the search helper in section 4 (never stored, never sent to the site). Answers live only in the URL (e.g. `/qui-contacter?situation=invention&statut=chercheur&region=occitanie`) so a result can be shared or bookmarked. No analytics, no cookies.

## 4. Result page

- **Votre prochain interlocuteur** : the type of contact (e.g. « le service de valorisation de votre établissement ») and, when the data allows, the matching real structures from `src/data/organisations` for the visitor's region (e.g. the SATT and PUI of Occitanie), each linking to its existing fiche on the site.
- **Pourquoi** : one or two sentences tied to the answers.
- **Ce qu'il peut faire pour vous** : likely support, with honest wording (« peut », « souvent »).
- **Avant de le contacter** : a short checklist (3 to 5 items).
- **Où trouver le contact** : links to official pages already sourced in the data (with « vérifié le … » shown as the site already does).
- **Autres pistes** : one or two alternatives when the route is uncertain.
- **Ce qui dépend de votre situation** : what changes with the employer, institution or partners. (Do NOT title it « À vérifier ».)

Buttons: « Recommencer », « Copier le lien du résultat ».

**Two search helpers, no server, nothing unverified shown on the site:**
- **« Chercher le service de valorisation de mon établissement »** : shown on results where the right contact is the visitor's own institution (path A, and B when relevant), and always when no verified structure matches. The visitor may type the name of their institution in a small optional field (never required, never stored, never sent to the site). The button opens a normal web search in a new tab, pre-filled with e.g. `service valorisation transfert de technologie "<établissement>"` (or without the name if the field is empty). Use a plain search URL (e.g. DuckDuckGo `https://duckduckgo.com/?q=…`, properly URL-encoded). The page says in one short line that these are external results, not checked by LaValorisation.com. Do not use or host SearXNG or any search server; do not display external results inside the site.
- **« Chercher dans LaValorisation.com »** : a search field on the tool's landing page and on every result page, using the site's existing Pagefind search (`/recherche`, see `src/pages/recherche.astro` and its `lienDe()` which strips `.html`). Pre-fill it with a relevant term from the answers (e.g. the region or « SATT ») so one click shows the matching verified pages. The search page already reads its query from the address: link to `/recherche?q=<terme>`.

## 5. Paths

**A. Résultat / invention / prototype / logiciel**
- **Questions** :
  - statut (chercheur, doctorant, clinicien, autre) ;
  - établissement type (université, organisme national de recherche, hôpital/CHU, autre) ;
  - région.
- **Résultat** : the institution's valorisation / transfer / partnership service first. Depending on the case, the regional SATT, the transfer office of the national research organisation (CNRS Innovation, Inserm Transfert…), or the hospital's research department. All of these must come from existing site data.
- **Reminder** : a calm note to talk to that service *before* publishing or presenting results that might be protectable, and to make a *déclaration d'invention* (link to the glossary). No legal advice, no claim of patentability.

**B. Collaborer avec un laboratoire**
- **Questions** :
  - type of need (commissioned study, co-development, access to equipment or expertise, long-term partnership) ;
  - sector ;
  - region.
- **Résultat** : the lab's partnership service, the Instituts Carnot, CRITT / CTI, IRT / ITE and pôles de compétitivité, filtered by region and sector when the data has it. Use the site's Écosystème categories.

**C. Chercher une technologie ou une expertise**
- **Questions** :
  - what (technology to license, research partner, expert team) ;
  - broad field.
- **Résultat** : SATT technology offers and research-organisation transfer offices from the data, plus the discovery tools already documented in `/ressources` (scanR, HAL, theses.fr…). Do not imply every technology is available for licensing.

**D. Financer ou faire mûrir un projet**
- **Question** : one only, the stage (the site's 6 stages).
- **Résultat** : send to the existing finder `/financement/trouver` pre-filled with that stage, plus the stage page. Do NOT rebuild a funding list.

**E. Métiers de la valorisation**
- **Question** : one only, which kind of work interests the visitor.
- **Résultat** : links to `/carriere/metiers-et-parcours` (the matching job family), `/carriere/cabinets-de-recrutement`, and the job boards already listed on the site.

**F. Je ne sais pas encore**
- No questionnaire. Show a simple map of the five routes above, each in one sentence, so the visitor can browse and pick one.

## 6. Data

- **Rules and texts** : put the question logic and the result texts in one data file (e.g. `src/data/qui-contacter.yaml`), validated by Zod. Each result references organisation types and ids that already exist; the build must fail if a referenced id or type does not exist.
- **New organisations** : add them only if strictly needed, as normal fiches in `src/data/organisations/`, with official sources and `consulte_le`, following the existing format.
- **Corrections** : the « Signaler une erreur » link is a `mailto:` to contact@lavalorisation.com (the owner's address, given by him on 2026-10-19), with the page URL in the subject. No form, no backend.

## 7. Design

- Use the site's design system exactly (DESIGN.md): same colours, fonts, buttons, focus styles. No new palette, no gradients, no stock images.
- A light « routes / signposts » drawing in the site's line style, at most one.
- Motion only to show progress between steps, and a static complete version when `prefers-reduced-motion: reduce` is on (the owner's computer has animations off).
- Add the tool to the menu where it fits best, and one entry point on the homepage only if the owner agrees: show him before / after screenshots first, he is attached to the current homepage.

## 8. Technical and accessibility

- Static Astro page plus one small script. Respect `build.format: 'file'` and the site's `cheminPropre()` for canonical URLs.
- Semantic HTML: one question = one `fieldset` with a `legend`; radio buttons; full keyboard use; visible focus; announce step changes to screen readers.
- Works on phone (360 px) to desktop (1440 px) with no horizontal scroll.
- Page title, description and share image like the other pages.
- Must work without JavaScript as a plain list of the six routes, each linking to its result for the most common case.

## 9. Done when

- Each of the six paths gives a sensible result for at least these test profiles:
  - a doctoral student in Normandie with a software result;
  - a CHU clinician in Île-de-France;
  - a company in Auvergne-Rhône-Alpes looking for a lab partner;
  - a researcher in Occitanie at the maturation stage;
  - a postdoc curious about tech-transfer jobs;
  - someone who « ne sait pas encore ».
- Every organisation and link shown exists in the site data with a source and a date, and no visible text contains forbidden wording.
- The « Chercher le service de mon établissement » button opens a correctly encoded web search in a new tab (tested with an accented institution name, e.g. « Université Côte d'Azur »), and the site search opens `/recherche` with the pre-filled term and returns results.
- `npx astro check` shows 0 errors, `npm run build` succeeds, and the site's control scripts show no new error.
- Screenshots of each path are shown to the owner at 1440 and 390 px. He validates before anything is presented as finished.

Report to the owner in simple French, with short sentences and screenshots.
