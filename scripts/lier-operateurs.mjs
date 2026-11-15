// Relie les dispositifs à leurs opérateurs et financeurs de l'annuaire :
// `operateur_nom` / `financeurs_noms` → ids, d'après un index {id, nom, aliases}.
// node scripts/lier-operateurs.mjs <index.json> [--ecrire]
import fs from 'node:fs';
import yaml from 'js-yaml';
const [, , fichierIndex, drapeau] = process.argv;
const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’']/g, ' ').replace(/[^a-z0-9]+/g, ' ').trim();
const index = new Map();
for (const e of JSON.parse(fs.readFileSync(fichierIndex, 'utf8'))) {
  if (!fs.existsSync(`src/data/organisations/${e.id}.yaml`)) continue;
  for (const n of [e.nom, ...(e.aliases ?? [])]) index.set(norm(n), e.id);
}
/* Formes rencontrées dans les fiches, absentes de l'index. */
for (const [n, id] of [
  ['Conseil européen de la recherche (ERC)', 'financeur-erc'],
  ["Conseil européen de l'innovation (EIC)", 'financeur-eic'],
  ["Conseil européen de l'innovation (EIC) / EISMEA", 'financeur-eic'],
  ['Agence nationale de la recherche (ANR)', 'financeur-anr'],
  ['Commission européenne (DG DEFIS)', 'financeur-commission-europeenne'],
  ['Commission européenne (DG Clima)', 'financeur-commission-europeenne'],
  ['Région Bretagne', null],
]) if (id && fs.existsSync(`src/data/organisations/${id}.yaml`)) index.set(norm(n), id);
const trouver = (nom) => (nom ? index.get(norm(nom)) ?? null : null);
const dir = 'src/data/dispositifs/';
let lies = 0, fin = 0; const restes = new Map();
for (const f of fs.readdirSync(dir).filter((f) => f.endsWith('.yaml'))) {
  const brut = fs.readFileSync(dir + f, 'utf8');
  const tete = brut.match(/^(#.*\n)*/)[0];
  const d = yaml.load(brut);
  if (!d) continue;
  if (!d.operateur && d.operateur_nom) {
    const id = trouver(d.operateur_nom);
    if (id) { d.operateur = id; lies++; } else restes.set(d.operateur_nom, (restes.get(d.operateur_nom) ?? 0) + 1);
  }
  for (const n of d.financeurs_noms ?? []) {
    const id = trouver(n);
    if (id && !d.financeurs.includes(id)) { d.financeurs.push(id); fin++; }
  }
  if (drapeau === '--ecrire') fs.writeFileSync(dir + f, tete + yaml.dump(d, { lineWidth: 120, noRefs: true }));
}
console.log(`opérateurs liés : ${lies}, financeurs liés : ${fin}`);
console.log('noms d’opérateurs sans fiche :', [...restes].sort((a, b) => b[1] - a[1]).map(([n, c]) => `${n} (${c})`).join(' · '));
