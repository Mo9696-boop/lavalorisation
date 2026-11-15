/**
 * Auto-hébergement des polices.
 *
 * Le brief l'exige : aucune requête vers un tiers au chargement d'une page.
 * Ce script récupère les fichiers WOFF2 une fois, les dépose dans
 * public/polices/, et génère src/styles/polices.css avec les @font-face
 * correspondants. Ensuite le site ne dépend plus d'aucun serveur externe.
 *
 * On ne garde que les sous-ensembles `latin` et `latin-ext` : le français a
 * besoin des deux (latin-ext porte notamment le œ et certaines capitales
 * accentuées). Les autres alphabets seraient du poids mort.
 *
 * Toutes les familles retenues sont sous licence SIL Open Font License 1.1,
 * qui autorise explicitement la redistribution et l'auto-hébergement.
 *
 * Lancer : npm run polices
 */
import { mkdir, writeFile } from 'node:fs/promises';

const UA =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';

const FAMILLES = [
  {
    // Titrage : grotesque technique, axe de graisse variable.
    nom: 'Archivo',
    requete: 'Archivo:wght@400..700',
    fichier: 'archivo',
  },
  {
    // Lecture : serif d'écran avec axe de taille optique — le texte long
    // s'ajuste tout seul entre 16 et 18px.
    nom: 'Source Serif 4',
    requete: 'Source+Serif+4:ital,opsz,wght@0,8..60,400..600;1,8..60,400',
    fichier: 'source-serif-4',
  },
  {
    // Donnée : identifiants, dates, montants, métadonnées de vérification.
    nom: 'IBM Plex Mono',
    requete: 'IBM+Plex+Mono:wght@400;500',
    fichier: 'ibm-plex-mono',
  },
];

const SOUS_ENSEMBLES = new Set(['latin', 'latin-ext']);

await mkdir(new URL('../public/polices/', import.meta.url), { recursive: true });

const blocs = [];
let total = 0;

for (const famille of FAMILLES) {
  const url = `https://fonts.googleapis.com/css2?family=${famille.requete}&display=swap`;
  const css = await fetch(url, { headers: { 'user-agent': UA } }).then((r) => {
    if (!r.ok) throw new Error(`${famille.nom} : CSS HTTP ${r.status}`);
    return r.text();
  });

  // Le CSS de Google précède chaque @font-face d'un commentaire nommant le
  // sous-ensemble : on s'en sert pour ne garder que ceux qui nous concernent.
  const morceaux = css.split('/* ').slice(1);
  let n = 0;

  for (const morceau of morceaux) {
    const sousEnsemble = morceau.slice(0, morceau.indexOf(' '));
    if (!SOUS_ENSEMBLES.has(sousEnsemble)) continue;

    const distant = morceau.match(/src:\s*url\((https:[^)]+\.woff2)\)/)?.[1];
    if (!distant) continue;

    const style = /font-style:\s*italic/.test(morceau) ? 'italic' : 'normal';
    const graisse = morceau.match(/font-weight:\s*([^;]+);/)?.[1].trim() ?? '400';
    const plage = morceau.match(/unicode-range:\s*([^;]+);/)?.[1].trim();

    n += 1;
    const nomLocal = `${famille.fichier}-${style}-${graisse.replace(/\s+/g, '-')}-${sousEnsemble}-${n}.woff2`;

    const octets = Buffer.from(
      await fetch(distant, { headers: { 'user-agent': UA } }).then((r) => {
        if (!r.ok) throw new Error(`${nomLocal} : HTTP ${r.status}`);
        return r.arrayBuffer();
      }),
    );
    await writeFile(new URL(`../public/polices/${nomLocal}`, import.meta.url), octets);
    total += octets.length;
    console.log(`${(octets.length / 1024).toFixed(1).padStart(7)} Ko  ${nomLocal}`);

    blocs.push(
      [
        `@font-face {`,
        `  font-family: '${famille.nom}';`,
        `  font-style: ${style};`,
        `  font-weight: ${graisse};`,
        `  font-display: swap;`,
        `  src: url('/polices/${nomLocal}') format('woff2');`,
        plage ? `  unicode-range: ${plage};` : null,
        `}`,
      ]
        .filter(Boolean)
        .join('\n'),
    );
  }
}

const entete = [
  '/* ================================================================',
  '   Polices auto-hébergées — GÉNÉRÉ par scripts/polices.mjs',
  '   Ne pas modifier à la main : relancer `npm run polices`.',
  '',
  '   Archivo, Source Serif 4, IBM Plex Mono — SIL Open Font License 1.1.',
  '   Sous-ensembles latin et latin-ext uniquement (le français a besoin',
  '   des deux). Aucune requête vers un tiers au chargement.',
  '   ================================================================ */',
  '',
].join('\n');

await writeFile(
  new URL('../src/styles/polices.css', import.meta.url),
  entete + blocs.join('\n\n') + '\n',
  'utf8',
);

console.log(`\n${blocs.length} fichiers, ${(total / 1024).toFixed(0)} Ko au total.`);
console.log('src/styles/polices.css écrit.');
