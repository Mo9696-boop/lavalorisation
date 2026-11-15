// Fusion des fiches « dispositifs » produites stade par stade (lots 1 à 6)
// en une seule collection sans doublon : src/data/dispositifs/<id>.yaml.
//
// node scripts/fusion-dispositifs.mjs <dossier des lots> [--ecrire]
//
// Règle zéro : quand deux lots donnent des valeurs différentes pour un même
// chiffre (montant, taux, durée), la valeur devient null et l'écart est
// journalisé — on ne choisit pas au hasard. Les listes (stades, sources,
// bénéficiaires…) sont réunies.
import fs from 'node:fs';
import path from 'node:path';
import yaml from 'js-yaml';

const [, , racine, drapeau] = process.argv;
const ECRIRE = drapeau === '--ecrire';

/* Mêmes dispositifs écrits sous deux ids par des lots différents. */
const ALIAS = {
  'dgfip-cir': 'dgfip-credit-impot-recherche',
  'dgfip-cii': 'dge-credit-impot-innovation',
  'region-ile-de-france-innov-up': 'region-ile-de-france-innovup',
  'initiative-france-pret-d-honneur': 'initiative-france-pret-honneur',
  'reseau-entreprendre-pret-d-honneur': 'reseau-entreprendre-pret-honneur',
  'bpifrance-aide-au-developpement-deeptech': 'bpifrance-aide-developpement-deeptech',
  'region-grand-est-projets-avenir-innovation': 'region-grand-est-projets-davenir-innovation',
};

const CHIFFRES = ['montant_min', 'montant_max', 'taux_financement', 'duree_mois'];
const LISTES = ['stades', 'beneficiaires', 'domaines', 'financeurs', '_financeurs_noms'];
const ORDRE_STADES = ['recherche', 'detection-protection', 'maturation', 'incubation', 'creation-amorcage', 'industrialisation'];

const groupes = new Map();
for (const lot of fs.readdirSync(racine).filter((d) => /^lot-[1-6]$/.test(d)).sort()) {
  const dossier = path.join(racine, lot, 'dispositifs');
  for (const f of fs.readdirSync(dossier).filter((f) => f.endsWith('.yaml'))) {
    const d = yaml.load(fs.readFileSync(path.join(dossier, f), 'utf8'));
    const id = ALIAS[d.id] ?? d.id;
    d.id = id;
    if (!groupes.has(id)) groupes.set(id, []);
    groupes.get(id).push({ lot, d });
  }
}

const journal = [];
const sortie = [];
for (const [id, membres] of groupes) {
  const base = structuredClone(membres[0].d);
  for (const { lot, d } of membres.slice(1)) {
    for (const k of LISTES) {
      base[k] = [...new Set([...(base[k] ?? []), ...(d[k] ?? [])])];
    }
    const urls = new Set((base.sources ?? []).map((s) => s.url));
    for (const s of d.sources ?? []) if (!urls.has(s.url)) base.sources.push(s);
    for (const k of CHIFFRES) {
      const a = base[k], b = d[k];
      if (a == null && b != null) base[k] = b;
      else if (a != null && b != null && a !== b) {
        journal.push(`${id} : ${k} ${a} (${membres[0].lot}) ≠ ${b} (${lot}) → null`);
        base[k] = null;
      }
    }
    for (const k of ['statut', 'categorie', 'niveau', 'operateur', 'page_officielle']) {
      if (base[k] == null && d[k] != null) base[k] = d[k];
      else if (d[k] != null && base[k] !== d[k]) journal.push(`${id} : ${k} « ${base[k]} » (${membres[0].lot}) vs « ${d[k]} » (${lot}) — premier gardé, à trancher`);
    }
    for (const k of ['nom', 'nom_complet', 'eligibilite', 'site_web', '_operateur_nom', '_resume', '_region']) {
      if (base[k] == null && d[k] != null) base[k] = d[k];
    }
    if (d.calendrier?.type && !base.calendrier?.type) base.calendrier = d.calendrier;
    if (d.statut_donnees === 'incomplet') base.statut_donnees = 'incomplet';
  }
  base.stades = ORDRE_STADES.filter((s) => base.stades.includes(s));
  /* Clés de travail → champs du schéma. */
  base.operateur_nom = base._operateur_nom ?? null;
  base.financeurs_noms = base._financeurs_noms ?? [];
  base.resume = base._resume ?? null;
  base.region = base._region ?? null;
  for (const k of Object.keys(base)) if (k.startsWith('_')) delete base[k];
  base.lots = membres.map((m) => m.lot);
  sortie.push(base);
}

console.log(`${sortie.length} dispositifs (sur ${[...groupes.values()].flat().length} fiches de lot)`);
console.log(`${journal.length} écarts :`);
for (const l of journal) console.log('  ' + l);
if (ECRIRE) {
  const cible = 'src/data/dispositifs';
  fs.mkdirSync(cible, { recursive: true });
  for (const d of sortie) {
    const lots = d.lots;
    delete d.lots;
    const tete = `# Fusion des lots ${lots.join(', ')} (financement, pages officielles lues le 2026-10-05).\n`;
    fs.writeFileSync(path.join(cible, `${d.id}.yaml`), tete + yaml.dump(d, { lineWidth: 120, noRefs: true }));
  }
  console.log(`écrit dans ${cible}`);
}
