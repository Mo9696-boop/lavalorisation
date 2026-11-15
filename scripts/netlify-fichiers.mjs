/**
 * Écrit dist/_redirects et dist/_headers à partir de netlify.toml.
 *
 * Un dossier déposé à la main sur Netlify (glisser-déposer) n'est pas
 * construit par Netlify : netlify.toml n'y est pas lu, et les redirections
 * 301 des pages retirées seraient perdues. Netlify lit en revanche toujours
 * _redirects et _headers posés dans le dossier publié. netlify.toml reste la
 * seule source : ce script en recopie les règles après chaque construction.
 *
 * Il vérifie aussi, avant tout dépôt, que chaque redirection mène à une page
 * qui existe et ne masque pas une page encore publiée. Une erreur arrête la
 * construction (code de sortie 1).
 *
 * usage : node scripts/netlify-fichiers.mjs   (lancé par `npm run build`)
 */
import fs from 'node:fs';
import path from 'node:path';

const racine = path.resolve(import.meta.dirname, '..');
const dist = path.join(racine, 'dist');
const lignes = fs.readFileSync(path.join(racine, 'netlify.toml'), 'utf8').split(/\r?\n/);

/* Lecture des seuls blocs [[redirects]] et [[headers]], tels qu'écrits dans
   netlify.toml (clé = "valeur" ou clé = nombre/booléen). */
const redirections = [];
const entetes = [];
let bloc = null;
for (const brute of lignes) {
  const l = brute.trim();
  if (!l || l.startsWith('#')) continue;
  if (l === '[[redirects]]') { bloc = {}; redirections.push(bloc); continue; }
  if (l === '[[headers]]') { bloc = { valeurs: {} }; entetes.push(bloc); continue; }
  if (l === '[headers.values]') continue;
  if (l.startsWith('[')) { bloc = null; continue; }
  if (!bloc) continue;
  const m = /^("?)([^"=]+?)\1\s*=\s*(.+)$/.exec(l);
  if (!m) throw new Error(`netlify.toml : ligne non comprise : ${l}`);
  const cle = m[2].trim();
  const valeur = m[3].trim().replace(/^"(.*)"$/, '$1');
  if ('valeurs' in bloc && cle !== 'for') bloc.valeurs[cle] = valeur;
  else bloc[cle] = valeur;
}

/* Contrôles avant dépôt. */
const existe = (url) => {
  const u = url.split(/[?#]/)[0].replace(/\/$/, '');
  return (
    fs.existsSync(path.join(dist, u, 'index.html')) ||
    fs.existsSync(path.join(dist, `${u}.html`)) ||
    fs.existsSync(path.join(dist, u)) && fs.statSync(path.join(dist, u)).isFile()
  );
};
const erreurs = [];
for (const r of redirections) {
  if (!r.from || !r.to) erreurs.push(`redirection incomplète : ${JSON.stringify(r)}`);
  else if (r.to.startsWith('/') && !existe(r.to)) erreurs.push(`${r.from} → ${r.to} : la page d'arrivée n'existe pas`);
  /* Une page encore fabriquée n'est masquée que par une règle forcée
     (force = true), voulue : D&T Consultants, absorbé, renvoie vers ABGI. */
  else if (!r.from.includes('*') && existe(r.from) && r.force !== 'true') erreurs.push(`${r.from} : cette page existe encore, la redirection (non forcée) ne s'appliquerait pas`);
}
if (!fs.existsSync(path.join(dist, '404.html'))) erreurs.push('dist/404.html manquant : Netlify afficherait sa propre page d’erreur');
if (!fs.existsSync(path.join(dist, 'pagefind'))) erreurs.push('dist/pagefind manquant : la recherche du site ne marcherait pas');
if (erreurs.length) {
  console.error('netlify-fichiers : ' + erreurs.length + ' erreur(s)\n  ' + erreurs.join('\n  '));
  process.exit(1);
}

/* Écriture. `!` = force = true (la règle s'applique même si un fichier
   existe à cette adresse). */
const red = redirections.map((r) => `${r.from}  ${r.to}  ${r.status ?? 301}${r.force === 'true' ? '!' : ''}`);
fs.writeFileSync(
  path.join(dist, '_redirects'),
  '# Écrit par scripts/netlify-fichiers.mjs depuis netlify.toml : ne pas modifier ici.\n' + red.join('\n') + '\n',
);
const ent = entetes.map((h) => [h.for, ...Object.entries(h.valeurs).map(([k, v]) => `  ${k}: ${v}`)].join('\n'));
fs.writeFileSync(
  path.join(dist, '_headers'),
  '# Écrit par scripts/netlify-fichiers.mjs depuis netlify.toml : ne pas modifier ici.\n' + ent.join('\n') + '\n',
);
console.log(`netlify-fichiers : ${red.length} redirections, ${ent.length} blocs d'en-têtes, dist prêt à déposer.`);
