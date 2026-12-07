/**
 * Prépare la carte des start-up de la recherche (2026-12-07).
 *
 * Entrées (téléchargées avec l'accord du propriétaire, sources officielles) :
 *  - contours des régions et des départements, Etalab « contours
 *    administratifs » 2025, généralisés à 1 000 m ;
 *  - centres des communes, geo.api.gouv.fr ;
 *  - export du jeu « fr-esr-startup-esr-france » avec `commune_code`.
 *
 * Usage : node outils-routine/carte.mjs <regions.geojson> <departements.geojson> <communes.json> <startups.json>
 * Écrit src/data/carte-startups.json : les tracés SVG déjà projetés (Lambert
 * conique conforme, parallèles 44° et 49°, comme Lambert-93) et une bulle par
 * commune. Paris, Lyon et Marseille regroupent leurs arrondissements.
 * Rien n'est estimé : une start-up sans code commune n'a pas de bulle, et le
 * fichier dit combien.
 */
import { readFileSync, writeFileSync } from 'node:fs';

const [fRegions, fDeps, fCommunes, fStartups] = process.argv.slice(2);
if (!fStartups) {
  console.error('Usage : node outils-routine/carte.mjs <regions.geojson> <departements.geojson> <communes.json> <startups.json>');
  process.exit(1);
}
const lire = (f) => JSON.parse(readFileSync(f, 'utf8'));
const regions = lire(fRegions);
const deps = lire(fDeps);
const communes = lire(fCommunes);
const startups = lire(fStartups);

/* Les 13 régions métropolitaines ; l'outre-mer est compté à part. */
const METRO = new Set(['11', '24', '27', '28', '32', '44', '52', '53', '75', '76', '84', '93', '94']);
const OUTRE_MER = { has: (c) => !METRO.has(c) };
const DEP_OUTRE_MER = (c) => !/^(\d{2}|2[AB])$/.test(c);

/* --- Lambert conique conforme (sphère), parallèles 44° et 49°, origine 46.5° N, 3° E --- */
const rad = Math.PI / 180;
const p1 = 44 * rad, p2 = 49 * rad, p0 = 46.5 * rad, l0 = 3 * rad;
const n = Math.log(Math.cos(p1) / Math.cos(p2)) / Math.log(Math.tan(Math.PI / 4 + p2 / 2) / Math.tan(Math.PI / 4 + p1 / 2));
const F = (Math.cos(p1) * Math.pow(Math.tan(Math.PI / 4 + p1 / 2), n)) / n;
const rho0 = F / Math.pow(Math.tan(Math.PI / 4 + p0 / 2), n);
function lambert([lon, lat]) {
  const rho = F / Math.pow(Math.tan(Math.PI / 4 + (lat * rad) / 2), n);
  const t = n * (lon * rad - l0);
  return [rho * Math.sin(t), rho0 - rho * Math.cos(t)];
}

/* Cadre : l'emprise des régions métropolitaines. */
const metro = regions.features.filter((f) => !OUTRE_MER.has(f.properties.code));
const anneaux = (g) => (g.type === 'Polygon' ? [g.coordinates] : g.coordinates).flat();
let [x0, y0, x1, y1] = [Infinity, Infinity, -Infinity, -Infinity];
for (const f of metro) for (const r of anneaux(f.geometry)) for (const pt of r) {
  const [x, y] = lambert(pt);
  x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
}
const LARGEUR = 1000;
const MARGE = 12;
const k = (LARGEUR - 2 * MARGE) / (x1 - x0);
const HAUTEUR = Math.round((y1 - y0) * k + 2 * MARGE);
const ecran = (pt) => {
  const [x, y] = lambert(pt);
  return [MARGE + (x - x0) * k, MARGE + (y1 - y) * k];
};
const r1 = (v) => Math.round(v * 10) / 10;

function trace(geom) {
  let d = '';
  for (const anneau of anneaux(geom)) {
    let prec = null;
    anneau.forEach((pt, i) => {
      /* Au pixel près (cadre de 1 000) : invisible à l'œil, deux fois plus léger. */
      const [x, y] = ecran(pt).map(Math.round);
      if (prec && prec[0] === x && prec[1] === y) return;
      d += `${i === 0 ? 'M' : 'L'}${x} ${y}`;
      prec = [x, y];
    });
    d += 'Z';
  }
  return d;
}

/* --- Communes : centre de chaque code ; arrondissements regroupés --- */
const centre = new Map(communes.filter((c) => c.centre).map((c) => [c.code, { nom: c.nom, pt: c.centre.coordinates }]));
const VILLE_MERE = (code) =>
  /^751(0[1-9]|1\d|20)$/.test(code) ? '75056' : /^6938[1-9]$/.test(code) ? '69123' : /^132(0[1-9]|1[0-6])$/.test(code) ? '13055' : code;

const parCommune = new Map();
let sansCode = 0;
let horsCarte = 0;
const outreMer = new Map();
for (const s of startups) {
  if (!s.raison_sociale_startup) continue;
  const code = typeof s.commune_code === 'string' ? s.commune_code.trim() : '';
  if (!code) { sansCode++; continue; }
  if (/^9[78]/.test(code)) {
    const r = s.region_startup || 'Outre-mer';
    outreMer.set(r, (outreMer.get(r) ?? 0) + 1);
    continue;
  }
  const c = VILLE_MERE(code);
  if (!centre.has(c)) { horsCarte++; continue; }
  const v = parCommune.get(c) ?? { n: 0, actives: 0, fermees: 0, spin: 0, region: s.region_startup || '' };
  v.n++;
  if (s.statut_startup === 'Actif') v.actives++;
  if (s.statut_startup === 'Cessé') v.fermees++;
  if (s.actifs) v.spin++;
  parCommune.set(c, v);
}

const villes = [...parCommune]
  .map(([code, v]) => {
    const { nom, pt } = centre.get(code);
    const [x, y] = ecran(pt).map(r1);
    return { code, nom, x, y, ...v };
  })
  .sort((a, b) => b.n - a.n);

const sortie = {
  largeur: LARGEUR,
  hauteur: HAUTEUR,
  regions: metro.map((f) => ({ code: f.properties.code, nom: f.properties.nom, d: trace(f.geometry) })),
  departements: deps.features.filter((f) => !DEP_OUTRE_MER(f.properties.code)).map((f) => trace(f.geometry)),
  villes,
  outreMer: [...outreMer].map(([region, n]) => ({ region, n })).sort((a, b) => b.n - a.n),
  sansCode,
  horsCarte,
};
writeFileSync('src/data/carte-startups.json', JSON.stringify(sortie));
console.log(`${villes.length} communes, ${villes.reduce((s, v) => s + v.n, 0)} start-up placées ; outre-mer ${[...outreMer.values()].reduce((a, b) => a + b, 0)} ; sans code ${sansCode} ; code inconnu ${horsCarte} ; ${(JSON.stringify(sortie).length / 1024).toFixed(0)} Ko`);
