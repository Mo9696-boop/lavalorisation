/**
 * Les images de partage (Open Graph, 1200 × 630) de la section Ressources.
 *
 * Dessinées en SVG avec les mêmes jetons que le site (papier, encre, bronze,
 * ombre dure), puis converties en PNG au build par `sharp` — déjà présent :
 * c’est le moteur d’images d’Astro, aucune dépendance ajoutée. Les polices
 * sont celles du système qui construit (Arial, Helvetica ou DejaVu) : une
 * image de partage doit sortir même sans les fichiers de police du site.
 *
 * Aucun fait n’y est ajouté : la question, le nom et les gestes viennent de
 * la fiche.
 */
import { GESTES, fr, type Ressource } from './ressources';
import { couperALaLargeur, largeurGras } from './largeur-texte';
import { sigleSvg } from './sigle';

const PAPIER = '#f3ede2';
const ENCRE = '#17130c';
const BRONZE = '#6d4204';
const BLANC = '#fcf9f2';
const POLICE = "Archivo, 'Segoe UI', Arial, Helvetica, 'DejaVu Sans', sans-serif";
const MONO = "'IBM Plex Mono', Consolas, 'DejaVu Sans Mono', monospace";

const echapper = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Coupe un texte en lignes d’au plus `max` caractères ; « … » si ça déborde. */
export function couper(texte: string, max: number, lignesMax: number): string[] {
  /* Espaces ordinaires seulement : l’insécable (« déjà ? ») ne coupe pas. */
  const mots = texte.split(/[ \t\n]+/).filter(Boolean);
  const lignes: string[] = [];
  let ligne = '';
  for (const m of mots) {
    const essai = ligne ? `${ligne} ${m}` : m;
    if (essai.length <= max || !ligne) ligne = essai;
    else {
      lignes.push(ligne);
      ligne = m;
    }
  }
  if (ligne) lignes.push(ligne);
  if (lignes.length > lignesMax) {
    const gardees = lignes.slice(0, lignesMax);
    gardees[lignesMax - 1] = `${gardees[lignesMax - 1].replace(/[\s,;:.!?]+$/, '')}…`;
    return gardees;
  }
  return lignes;
}

const trame = `
  <defs>
    <pattern id="p" width="32" height="32" patternUnits="userSpaceOnUse">
      <circle cx="1.5" cy="1.5" r="1.5" fill="#a69d8e"/>
    </pattern>
  </defs>
  <rect width="1200" height="630" fill="${PAPIER}"/>
  <rect width="1200" height="630" fill="url(#p)" opacity="0.55"/>`;

const marque = (y = 70) => `
  ${sigleSvg(64, y - 36, 50)}
  <text x="130" y="${y}" font-family="${MONO}" font-size="22" letter-spacing="1.5" fill="${ENCRE}">LAVALORISATION.COM · RESSOURCES</text>`;

/** L’image d’une fiche : la question, l’outil, ses gestes. */
export function svgRessource(r: Ressource): string {
  const question = fr(r.question ?? `Comment utiliser ${r.titre}`);
  /* La plus grande taille où la question tient : deux lignes, sinon trois. */
  const tient = ([t, n]: readonly [number, number]) => couperALaLargeur(question, t, 1072, -1.5).length <= n;
  const [taille] = ([[80, 2], [62, 3], [54, 3], [46, 3]] as const).find(tient) ?? [46];
  const lignes = couperALaLargeur(question, taille, 1072, -1.5).slice(0, 3);
  const yQ = 196;
  const q = lignes
    .map(
      (l, i) =>
        `<text x="64" y="${yQ + (i + 1) * taille * 1.05}" font-family="${POLICE}" font-weight="800" font-size="${taille}" letter-spacing="-1.5" fill="${ENCRE}">${echapper(l)}</text>`,
    )
    .join('');

  /* Le nom de l’outil, en pastille à ombre dure, au-dessus de la question. */
  const nom = r.titre.length > 40 ? `${r.titre.slice(0, 39)}…` : r.titre;
  const largeurNom = Math.min(1072, 48 + largeurGras(nom, 28));
  const yNom = 104;
  const outil = `
    <rect x="70" y="${yNom + 6}" width="${largeurNom}" height="54" rx="7" fill="${ENCRE}"/>
    <rect x="64" y="${yNom}" width="${largeurNom}" height="54" rx="7" fill="${BLANC}" stroke="${ENCRE}" stroke-width="3"/>
    <text x="88" y="${yNom + 37}" font-family="${POLICE}" font-weight="800" font-size="28" fill="${ENCRE}">${echapper(nom)}</text>`;

  const etapes = r.etapes.slice(0, 5);
  let bande = '';
  if (etapes.length > 0) {
    const y0 = 470;
    const larg = (1200 - 128) / etapes.length;
    const cols = etapes
      .map((e, i) => {
        const x = 64 + i * larg;
        const titre = couper(e.titre, Math.max(10, Math.floor((larg - 96) / 11)), 3)
          .map(
            (l, j) =>
              `<text x="${x + 62}" y="${y0 + 62 + j * 28}" font-family="${POLICE}" font-weight="700" font-size="21" fill="${BLANC}">${echapper(l)}</text>`,
          )
          .join('');
        const fleche =
          i < etapes.length - 1
            ? `<path d="M${x + larg - 26} ${y0 + 54}h14m-5-6 6 6-6 6" stroke="${BLANC}" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity="0.6"/>`
            : '';
        return `
          <circle cx="${x + 22}" cy="${y0 + 54}" r="21" fill="${BRONZE}"/>
          <text x="${x + 22}" y="${y0 + 63}" text-anchor="middle" font-family="${POLICE}" font-weight="800" font-size="24" fill="${BLANC}">${i + 1}</text>
          <g transform="translate(${x + 62} ${y0 + 4}) scale(1.05)" fill="none" stroke="${BLANC}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" opacity="0.8"><path d="${GESTES[e.geste].icone}"/></g>
          ${titre}${fleche}`;
      })
      .join('');
    bande = `<rect x="0" y="${y0 - 10}" width="1200" height="${630 - y0 + 10}" fill="${ENCRE}"/>${cols}`;
  }
  const accroche =
    r.etapes.length > 0
      ? `<text x="1136" y="70" text-anchor="end" font-family="${MONO}" font-size="22" fill="${BRONZE}">COMMENT L’UTILISER · ${r.etapes.length} ÉTAPES</text>`
      : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">${trame}${marque()}${accroche}
    ${outil}${q}${bande}</svg>`;
}

/** L’image du hub : « Le bon outil pour… » et quelques questions. */
export function svgHub(questions: string[], total: number): string {
  const qs = questions.slice(0, 4);
  const lignes = qs
    .map((q, i) => {
      const y = 330 + i * 64;
      return `
        <rect x="72" y="${y - 38}" width="${Math.min(1072, 44 + largeurGras(q, 29))}" height="52" rx="6" fill="${ENCRE}"/>
        <rect x="64" y="${y - 46}" width="${Math.min(1072, 44 + largeurGras(q, 29))}" height="52" rx="6" fill="${BLANC}" stroke="${ENCRE}" stroke-width="2.5"/>
        <text x="86" y="${y - 11}" font-family="${POLICE}" font-weight="700" font-size="29" fill="${ENCRE}">${echapper(q)}</text>`;
    })
    .join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">${trame}${marque()}
    <text x="64" y="200" font-family="${POLICE}" font-weight="800" font-size="104" letter-spacing="-3" fill="${ENCRE}">Le bon outil pour…</text>
    <rect x="64" y="222" width="300" height="10" fill="${BRONZE}"/>
    ${lignes}
    ${total > 0 ? `<text x="1136" y="70" text-anchor="end" font-family="${MONO}" font-size="22" fill="${BRONZE}">${total} OUTILS</text>` : ''}
  </svg>`;
}

/** SVG → PNG, par sharp. */
export async function enPng(svg: string): Promise<ArrayBuffer> {
  const sharp = (await import('sharp')).default;
  const b = await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer();
  return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) as ArrayBuffer;
}
