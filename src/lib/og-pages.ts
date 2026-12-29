/**
 * Les images de partage (Open Graph, 1200 × 630) de toutes les pages hors
 * Ressources (celles-ci gardent les leurs : lib/og-ressources.ts).
 *
 * Même facture que les images Ressources — papier tramé, encre, ombre dure,
 * polices du système qui construit —, mais neutre : pas de bronze. La seule
 * couleur est celle du logotype et, sur une page de stade ou de dispositif,
 * celle des stades (src/styles/couleurs.css). Le rouge reste au « .com ».
 *
 * Aucun fait ajouté : titre, rubrique et chapô sont ceux que la page affiche.
 * La route src/pages/og/[...chemin].png.ts les lit dans les mêmes données que
 * les pages ; Base.astro calcule l'adresse de l'image avec `cheminOg`.
 */
import { couper } from './og-ressources';
import { couperALaLargeur, largeurGras } from './largeur-texte';
import { sigleSvg } from './sigle';

const PAPIER = '#f3ede2';
const ENCRE = '#17130c';
const GRIS = '#4c453a';
const DOUX = '#a69d8e';
const BLANC = '#fcf9f2';
const BLEU = '#275de5'; // --lv-bleu
const ROUGE = '#ff205e'; // --lv-rouge : logotype UNIQUEMENT
const POLICE = "Archivo, 'Segoe UI', Arial, Helvetica, 'DejaVu Sans', sans-serif";
const MONO = "'IBM Plex Mono', Consolas, 'DejaVu Sans Mono', monospace";

/** Les six stades : pastille et couleur posée dessus (couleurs.css). */
export const STADES_OG = [
  { fond: '#341b9c', sur: '#ffffff' },
  { fond: '#005485', sur: '#ffffff' },
  { fond: '#007d79', sur: '#ffffff' },
  { fond: '#549c4c', sur: '#17130c' },
  { fond: '#bca100', sur: '#17130c' },
  { fond: '#ffa56c', sur: '#17130c' },
];

export interface FicheOg {
  titre: string;
  /** La rubrique (« Écosystème », « Financement »…), en tête à droite. */
  section?: string | null;
  /** Le chapô que la page affiche ; coupé à deux lignes. */
  chapo?: string | null;
  /** Une étiquette en pastille au-dessus du titre (type d'une organisation). */
  etiquette?: string | null;
  /** Les stades (1 à 6) que la page met en couleur. */
  stades?: number[];
  /** Le nom du stade, quand il n'y en a qu'un. */
  nomStade?: string | null;
  /** L'adresse de la page, sans le domaine (« financement/maturation »). */
  adresse?: string;
  /** L'accueil : le sigle et le logotype en grand. */
  accueil?: boolean;
}

/** L'adresse de l'image d'une page : /financement → /og/financement.png. */
export function cheminOg(pathname: string): string {
  const p = pathname.replace(/\/+$/, '').replace(/\.html$/, '');
  return p === '' ? '/og/accueil.png' : `/og${p}.png`;
}

/** Typographie française : apostrophe courbe, insécable avant ? ! : ; ». */
export function typo(t: string): string {
  return t
    .replace(/'/g, '\u2019')
    .replace(/[ \u00a0\u202f]+([?!:;\u00bb])/g, '\u00a0$1')
    .replace(/\u00ab[ \u00a0]*/g, '\u00ab\u00a0')
    /* Un mot d'une lettre (« à », « y ») ne reste pas seul en fin de ligne. */
    .replace(/(^|[ \u00a0])([àaAÀyô]) /g, '$1$2\u00a0');
}

const echapper = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const trame = `
  <defs>
    <pattern id="p" width="32" height="32" patternUnits="userSpaceOnUse">
      <circle cx="1.5" cy="1.5" r="1.5" fill="${DOUX}"/>
    </pattern>
  </defs>
  <rect width="1200" height="630" fill="${PAPIER}"/>
  <rect width="1200" height="630" fill="url(#p)" opacity="0.55"/>`;

/** Le logotype : « La » bleu, « Valorisation » encre, « .com » rouge. */
const logotype = (x: number, y: number, taille: number) =>
  `<text x="${x}" y="${y}" font-family="${POLICE}" font-weight="800" font-size="${taille}" letter-spacing="${-taille * 0.02}"><tspan fill="${BLEU}">La</tspan><tspan fill="${ENCRE}">Valorisation</tspan><tspan fill="${ROUGE}">.com</tspan></text>`;

/** L'échelle des six stades : pleine pour ceux de la page, en creux sinon. */
function echelle(stades: number[], nomStade: string | null | undefined, y: number): string {
  const r = 26;
  const pas = 70;
  const x0 = 64 + r;
  const ronds = STADES_OG.map((s, i) => {
    const n = i + 1;
    const x = x0 + i * pas;
    const plein = stades.includes(n);
    return plein
      ? `<circle cx="${x + 4}" cy="${y + 4}" r="${r}" fill="${ENCRE}"/>
         <circle cx="${x}" cy="${y}" r="${r}" fill="${s.fond}" stroke="${ENCRE}" stroke-width="3"/>
         <text x="${x}" y="${y + 9}" text-anchor="middle" font-family="${POLICE}" font-weight="800" font-size="26" fill="${s.sur}">${n}</text>`
      : `<circle cx="${x}" cy="${y}" r="${r - 6}" fill="none" stroke="${DOUX}" stroke-width="2.5"/>
         <text x="${x}" y="${y + 7}" text-anchor="middle" font-family="${POLICE}" font-weight="700" font-size="19" fill="${DOUX}">${n}</text>`;
  }).join('');
  const legende = nomStade
    ? `<text x="${x0 + 5 * pas + r + 28}" y="${y + 11}" font-family="${POLICE}" font-weight="800" font-size="32" fill="${ENCRE}">${echapper(typo(nomStade))}</text>`
    : `<text x="${x0 + 5 * pas + r + 28}" y="${y + 9}" font-family="${MONO}" font-size="22" letter-spacing="1" fill="${GRIS}">STADE${stades.length > 1 ? 'S' : ''} ${stades.join(' · ')}</text>`;
  return ronds + legende;
}

/** Le SVG d'une page. */
export function svgPage(f: FicheOg): string {
  const section =
    f.section && f.section.toLowerCase() !== f.titre.toLowerCase() ? typo(f.section).toLocaleUpperCase('fr-FR') : null;
  const stades = (f.stades ?? []).filter((n) => n >= 1 && n <= 6).sort((a, b) => a - b);
  const avecEchelle = stades.length > 0;

  /* En tête : le logotype, et la rubrique à droite. */
  let tete = f.accueil ? '' : sigleSvg(64, 46, 60) + logotype(142, 92, 40);
  if (section && !f.accueil) {
    tete += `<text x="1136" y="88" text-anchor="end" font-family="${MONO}" font-size="22" letter-spacing="1.5" fill="${GRIS}">${echapper(section)}</text>`;
  }

  /* Le bas : un bandeau d'encre, l'adresse de la page. */
  const yBande = 566;
  const adresse = `lavalorisation.com${f.adresse ? `/${f.adresse}` : ''}`;
  const adresseCourte = adresse.length > 72 ? `${adresse.slice(0, 71)}…` : adresse;
  const bande = `<rect x="0" y="${yBande}" width="1200" height="${630 - yBande}" fill="${ENCRE}"/>
    <text x="64" y="${yBande + 41}" font-family="${MONO}" font-size="22" letter-spacing="1.5" fill="${BLANC}">${echapper(adresseCourte)}</text>`;

  if (f.accueil) {
    const chapo = f.chapo ? couper(typo(f.chapo), 44, 3) : [];
    return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">${trame}
      ${sigleSvg(64, 60, 200)}
      ${logotype(64, 384, 100)}
      <rect x="64" y="416" width="320" height="12" fill="${ENCRE}"/>
      ${chapo
        .map(
          (l, i) =>
            `<text x="64" y="${486 + i * 46}" font-family="${POLICE}" font-weight="600" font-size="36" fill="${GRIS}">${echapper(l)}</text>`,
        )
        .join('')}
      ${bande}</svg>`;
  }

  /* Les morceaux, mesurés d'abord : le bloc se pose en bas, au-dessus de
     l'échelle des stades ou du bandeau, pour qu'une page courte ne flotte pas. */
  const bas = avecEchelle ? 428 : 524;
  const haut = 140;
  const hEtiquette = f.etiquette ? 74 : 0;
  const chapoLignes = f.chapo ? couper(typo(f.chapo), 64, 2) : [];
  const hChapo = chapoLignes.length ? 34 + 30 + (chapoLignes.length - 1) * 40 : 0;

  /* Le titre : la plus grande taille où il tient, trois lignes au plus. */
  const titre = typo(f.titre);
  const place = bas - haut - hEtiquette - hChapo - 44;
  const enLignes = (t: number) => couperALaLargeur(titre, t, 1072, -t * 0.018);
  const tient = (t: number) => {
    const l = enLignes(t);
    return l.length <= 3 && l.length * t * 1.08 <= place && l.every((x) => largeurGras(x, t, -t * 0.018) <= 1072);
  };
  const taille = [84, 70, 58, 48, 42, 36].find(tient) ?? 36;
  let lignes = enLignes(taille);
  if (lignes.length > 3) lignes = [...lignes.slice(0, 2), `${lignes[2].replace(/[\s,;:.!?]+$/, '')}…`];
  const interligne = taille * 1.08;
  const hTitre = lignes.length * interligne + 10 + 10;

  let y = Math.max(haut, bas - (hEtiquette + hTitre + hChapo));

  /* L'étiquette (type d'organisation, famille d'un métier), en pastille à ombre dure. */
  let etiquette = '';
  if (f.etiquette) {
    const e = typo(f.etiquette.length > 56 ? `${f.etiquette.slice(0, 55)}…` : f.etiquette);
    const l = Math.min(1072, 48 + largeurGras(e, 26));
    etiquette = `
      <rect x="70" y="${y + 6}" width="${l}" height="50" rx="7" fill="${ENCRE}"/>
      <rect x="64" y="${y}" width="${l}" height="50" rx="7" fill="${BLANC}" stroke="${ENCRE}" stroke-width="3"/>
      <text x="88" y="${y + 34}" font-family="${POLICE}" font-weight="800" font-size="26" fill="${ENCRE}">${echapper(e)}</text>`;
    y += hEtiquette;
  }

  const blocTitre = lignes
    .map(
      (l, i) =>
        `<text x="64" y="${y + taille * 0.9 + i * interligne}" font-family="${POLICE}" font-weight="800" font-size="${taille}" letter-spacing="${-taille * 0.018}" fill="${ENCRE}">${echapper(l)}</text>`,
    )
    .join('');
  y += lignes.length * interligne + 10;

  /* Le soulignement : encre, ou la couleur du stade quand la page en a un seul. */
  const teinte = stades.length === 1 ? STADES_OG[stades[0] - 1].fond : ENCRE;
  const souligne = `<rect x="64" y="${y}" width="240" height="10" fill="${teinte}"/>`;
  y += 10 + 34;

  const chapo = chapoLignes
    .map(
      (l, i) =>
        `<text x="64" y="${y + 30 + i * 40}" font-family="${POLICE}" font-weight="500" font-size="30" fill="${GRIS}">${echapper(l)}</text>`,
    )
    .join('');

  const echelleStades = avecEchelle ? echelle(stades, stades.length === 1 ? f.nomStade : null, 504) : '';

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">${trame}
    ${tete}${etiquette}${blocTitre}${souligne}${chapo}${echelleStades}${bande}</svg>`;
}
