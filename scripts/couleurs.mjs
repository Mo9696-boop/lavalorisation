/**
 * Construction et vérification du système de couleurs.
 *
 * Le spectre des stades n'est pas choisi à l'œil : il est construit comme une
 * colormap scientifique. On trace un chemin dense en OKLCH (bleu laboratoire →
 * ambre marché), puis on place six points dont les écarts perceptuels DIRECTS
 * (ΔE OKLab entre voisins) sont égaux. Voir construireRampe : égaliser la
 * longueur d'arc ne suffit pas, c'est la corde qui se voit.
 *
 * La luminosité croît de façon monotone le long de la rampe. C'est le principe
 * de viridis : quand la teinte devient indistinguable pour un lecteur daltonien,
 * la luminosité continue de porter l'ordre. L'accessibilité vient de la
 * construction, pas d'un correctif ajouté après coup.
 *
 * Lancer : npm run couleurs
 */
import { writeFile } from 'node:fs/promises';

/* ---------------------------------------------------------------- */
/* Conversions colorimétriques                                       */
/* ---------------------------------------------------------------- */

const clamp01 = (x) => Math.min(1, Math.max(0, x));

function srgbVersLineaire(c) {
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}
function lineaireVersSrgb(c) {
  return c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055;
}

/** OKLab → sRGB linéaire (Björn Ottosson). */
function oklabVersLineaire({ L, a, b }) {
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.291485548 * b;
  const l = l_ ** 3;
  const m = m_ ** 3;
  const s = s_ ** 3;
  return {
    r: +4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    g: -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    b: -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  };
}

function lineaireVersOklab({ r, g, b }) {
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return {
    L: 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    a: 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    b: 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  };
}

const oklchVersOklab = ({ L, C, H }) => ({
  L,
  a: C * Math.cos((H * Math.PI) / 180),
  b: C * Math.sin((H * Math.PI) / 180),
});

const dansGamut = ({ r, g, b }) =>
  r >= -1e-4 && r <= 1.0001 && g >= -1e-4 && g <= 1.0001 && b >= -1e-4 && b <= 1.0001;

/**
 * Réduit la chroma jusqu'à rentrer dans le gamut sRGB, en conservant
 * luminosité et teinte. Écrêter les canaux RGB déplacerait la teinte.
 */
function versGamut({ L, C, H }) {
  let bas = 0;
  let haut = C;
  if (dansGamut(oklabVersLineaire(oklchVersOklab({ L, C, H })))) haut = C;
  else {
    for (let i = 0; i < 40; i++) {
      const milieu = (bas + haut) / 2;
      if (dansGamut(oklabVersLineaire(oklchVersOklab({ L, C: milieu, H })))) bas = milieu;
      else haut = milieu;
    }
    haut = bas;
  }
  return { L, C: haut, H };
}

function oklchVersHex(oklch) {
  const lin = oklabVersLineaire(oklchVersOklab(versGamut(oklch)));
  const composantes = [lin.r, lin.g, lin.b].map((c) =>
    Math.round(clamp01(lineaireVersSrgb(c)) * 255),
  );
  return '#' + composantes.map((v) => v.toString(16).padStart(2, '0')).join('');
}

function hexVersLineaire(hex) {
  const n = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(n.slice(i, i + 2), 16) / 255);
  return { r: srgbVersLineaire(r), g: srgbVersLineaire(g), b: srgbVersLineaire(b) };
}

const hexVersOklch = (hex) => {
  const { L, a, b } = lineaireVersOklab(hexVersLineaire(hex));
  return { L, C: Math.hypot(a, b), H: ((Math.atan2(b, a) * 180) / Math.PI + 360) % 360 };
};

/* ---------------------------------------------------------------- */
/* Mesures                                                           */
/* ---------------------------------------------------------------- */

/** Écart perceptuel euclidien en OKLab, entre deux hex. */
function deltaE(hex1, hex2) {
  const A = lineaireVersOklab(hexVersLineaire(hex1));
  const B = lineaireVersOklab(hexVersLineaire(hex2));
  return Math.hypot(A.L - B.L, A.a - B.a, A.b - B.b);
}

/**
 * Écart perceptuel entre deux points OKLCH, sans passer par l'hexadécimal.
 * Indispensable pour mesurer une longueur d'arc : sur un échantillonnage dense,
 * deux points voisins tombent sur le même hex et l'arrondi écraserait la mesure.
 */
function deltaEContinu(p1, p2) {
  const A = oklchVersOklab(p1);
  const B = oklchVersOklab(p2);
  return Math.hypot(A.L - B.L, A.a - B.a, A.b - B.b);
}

function luminance(hex) {
  const { r, g, b } = hexVersLineaire(hex);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contraste(hex1, hex2) {
  const a = luminance(hex1);
  const b = luminance(hex2);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

/** Machado et al. 2009, sévérité 1.0, appliquées au RGB linéaire. */
const MATRICES_DALTONISME = {
  protanopie: [0.152286, 1.052583, -0.204868, 0.114503, 0.786281, 0.099216, -0.003882, -0.048116, 1.051998],
  deuteranopie: [0.367322, 0.860646, -0.227968, 0.280085, 0.672501, 0.047413, -0.01182, 0.04294, 0.968881],
  tritanopie: [1.255528, -0.076749, -0.178779, -0.078411, 0.930809, 0.147602, 0.004733, 0.691367, 0.3039],
};

function simuler(hex, type) {
  const m = MATRICES_DALTONISME[type];
  const { r, g, b } = hexVersLineaire(hex);
  const sortie = [
    m[0] * r + m[1] * g + m[2] * b,
    m[3] * r + m[4] * g + m[5] * b,
    m[6] * r + m[7] * g + m[8] * b,
  ].map((c) => Math.round(clamp01(lineaireVersSrgb(clamp01(c))) * 255));
  return '#' + sortie.map((v) => v.toString(16).padStart(2, '0')).join('');
}

/* ---------------------------------------------------------------- */
/* La gamme de neutres — calculée en premier : les fonds de référence */
/* de tout le reste en dépendent.                                     */
/* ---------------------------------------------------------------- */

/**
 * Neutres à température CHAUDE — un beige papier, teinte 82.
 *
 * La gamme était froide (teinte 255) pour s'accorder au bleu primaire. Le
 * propriétaire du site l'a jugée trop sombre et a demandé du beige : le fond
 * devient un papier chaud, ce qui réchauffe toute la lecture longue.
 *
 * Le piège à éviter était la combinaison « crème + serif display + terracotta »
 * que le brief interdit, parce qu'elle est devenue le marqueur des maquettes
 * produites à la chaîne. On garde donc le grotesque et le bleu : c'est du
 * papier, pas de la crème.
 *
 * La chroma monte dans les valeurs claires (le beige doit se voir) et redescend
 * dans les foncées (sinon l'encre tourne au brun boueux).
 */
const TEINTE_NEUTRE = 82;
const NEUTRES = [
  ['n-0', 0.982, 0.01], // surface : blanc chaud, panneaux posés sur le papier
  ['n-50', 0.948, 0.016], // fond de page : LE beige, un peu moins jaune
  ['n-100', 0.918, 0.019],
  ['n-200', 0.872, 0.021],
  ['n-300', 0.8, 0.026],
  ['n-400', 0.7, 0.024],
  ['n-500', 0.552, 0.022],
  ['n-600', 0.487, 0.021],
  ['n-700', 0.395, 0.02],
  ['n-800', 0.291, 0.018],
  ['n-900', 0.19, 0.016], // encre : brun-noir très foncé, pas un noir neutre
];
const neutres = Object.fromEntries(
  NEUTRES.map(([nom, L, C]) => [nom, oklchVersHex({ L, C, H: TEINTE_NEUTRE })]),
);


/* ---------------------------------------------------------------- */
/* Le spectre des stades                                             */
/* ---------------------------------------------------------------- */

export const STADES = [
  { cle: 'recherche', libelle: 'Recherche amont' },
  { cle: 'detection-protection', libelle: 'Détection, protection' },
  { cle: 'maturation', libelle: 'Maturation' },
  { cle: 'incubation', libelle: 'Incubation' },
  { cle: 'creation-amorcage', libelle: 'Création, amorçage' },
  { cle: 'industrialisation', libelle: 'Industrialisation' },
];

/**
 * Chemin continu bleu laboratoire → ambre marché.
 * La teinte descend de 264 à 78 en passant par le cyan, le vert et le jaune —
 * jamais par le rouge, réservé au logotype. La luminosité croît en continu.
 */
function pointDuChemin(t) {
  // Amplitude de valeur large : c'est elle qui porte l'ordre des six stades.
  const L = 0.36 + 0.44 * t;
  // Indigo → bleu → cyan → émeraude → ambre. On s'arrête avant le rouge, qui
  // reste au logotype.
  const H = 280 - 228 * t;
  /*
   * Chroma HAUTE, et c'est un revirement assumé.
   *
   * Première version : chroma 0,116, un arc-en-ciel de manuel scolaire.
   * Deuxième : 0,066, des pigments imprimés — sobre, mais le propriétaire a
   * jugé l'ensemble sans vie, et une fois la page passée aux dégradés vifs,
   * ces plaques ternes juraient franchement.
   * Ici on remonte à ~0,15 en restant sur la même famille de teintes que
   * --degrade-vif, pour que la bande de spectre et les plaques soient
   * manifestement la même chose.
   *
   * La construction, elle, ne change pas : écarts perceptuels égaux entre
   * voisins, valeur strictement croissante, vérification daltonisme, et le
   * script refuse d'écrire si un contraste régresse.
   */
  const C = (0.165 - 0.05 * Math.sin(Math.PI * t)) * 1.15;
  return versGamut({ L, C, H });
}

/**
 * Choix des n points le long du chemin.
 *
 * Premiere idee, fausse : egaliser la longueur d'ARC entre points. Ce qui compte
 * pour distinguer deux pastilles voisines n'est pas la distance parcourue le long
 * du chemin, c'est la distance DIRECTE entre les deux couleurs. La ou le chemin
 * s'incurve — au bout chaud, ou l'ecretage de gamut infléchit la trajectoire — la
 * corde est nettement plus courte que l'arc, et le dernier intervalle paraissait
 * serre alors que son arc etait correct.
 *
 * On egalise donc les cordes, par relaxation : chaque point interieur glisse vers
 * celui de ses deux voisins dont il est le plus loin, jusqu'a convergence.
 */
function construireRampe(n) {
  const DENSITE = 2000;
  const echantillon = (t) => pointDuChemin(Math.min(1, Math.max(0, t)));

  // Amorce : longueur d'arc egale, bonne approximation de depart.
  const dense = Array.from({ length: DENSITE }, (_, i) => echantillon(i / (DENSITE - 1)));
  const cumul = [0];
  for (let i = 1; i < DENSITE; i++) {
    cumul.push(cumul[i - 1] + deltaEContinu(dense[i - 1], dense[i]));
  }
  const total = cumul[DENSITE - 1];
  const t = Array.from({ length: n }, (_, k) => {
    const cible = (total * k) / (n - 1);
    let i = cumul.findIndex((c) => c >= cible);
    if (i < 1) i = 1;
    const f = (cible - cumul[i - 1]) / (cumul[i] - cumul[i - 1] || 1);
    return (i - 1 + f) / (DENSITE - 1);
  });

  // Relaxation sur les cordes. Les extremites restent fixees.
  const corde = (a, b) => deltaEContinu(echantillon(a), echantillon(b));
  for (let iter = 0; iter < 4000; iter++) {
    let deplacementMax = 0;
    for (let k = 1; k < n - 1; k++) {
      const gauche = corde(t[k - 1], t[k]);
      const droite = corde(t[k], t[k + 1]);
      // Pas proportionnel au desequilibre, borne pour ne pas croiser les voisins.
      const marge = Math.min(t[k] - t[k - 1], t[k + 1] - t[k]) * 0.25;
      const pas = Math.max(-marge, Math.min(marge, ((droite - gauche) / (droite + gauche)) * marge));
      t[k] += pas;
      deplacementMax = Math.max(deplacementMax, Math.abs(pas));
    }
    if (deplacementMax < 1e-9) break;
  }

  return t.map(echantillon);
}

/** Variante d'une couleur ramenée au contraste minimal exigé sur un fond. */
function versContraste(oklch, fond, cible, sens) {
  let { L, C, H } = oklch;
  for (let i = 0; i < 120; i++) {
    const hex = oklchVersHex({ L, C, H });
    if (contraste(hex, fond) >= cible) return { L, C, H };
    L += sens * 0.005;
    if (L <= 0.02 || L >= 0.99) break;
  }
  return { L: clamp01(L), C, H };
}

/* ---------------------------------------------------------------- */
/* Sortie                                                            */
/* ---------------------------------------------------------------- */

/**
 * Les fonds de référence DÉRIVENT de la gamme, ils ne sont plus recopiés.
 *
 * Ils l'étaient, et le garde-fou a fini par attraper la dérive au passage au
 * beige : FOND_CLAIR valait #f4ecdd quand --n-50 générait #f5edde, ce qui
 * faussait le calibrage de toutes les variantes texte. Une seule source de
 * vérité supprime la classe entière de bugs.
 *
 * On calibre sur le FOND DE PAGE, pas sur la surface : il est plus sombre,
 * donc c'est le pire cas pour du texte foncé.
 */
const SURFACE_CLAIRE = neutres['n-0'];
const FOND_CLAIR = neutres['n-50'];
const ENCRE = neutres['n-900'];

const rampe = construireRampe(STADES.length);
const noyaux = rampe.map(oklchVersHex);

// Variantes lisibles : le noyau sert de pastille, jamais forcément de texte.
const texteClair = rampe.map((c) => oklchVersHex(versContraste(c, FOND_CLAIR, 4.5, -1)));


console.log('\n=== SPECTRE DES STADES ===\n');
console.log('n  stade                    noyau    L     C      H     ΔE(n-1,n)  variante texte');
noyaux.forEach((hex, i) => {
  const { L, C, H } = rampe[i];
  const d = i === 0 ? '    —   ' : deltaE(noyaux[i - 1], hex).toFixed(4);
  console.log(
    `${String(i + 1).padStart(2)}  ${STADES[i].cle.padEnd(22)} ${hex}  ${L.toFixed(3)} ${C.toFixed(4)} ${H.toFixed(0).padStart(5)}   ${String(d).padStart(8)}   ${texteClair[i]}`,
  );
});

const ecarts = noyaux.slice(1).map((h, i) => deltaE(noyaux[i], h));
const moy = ecarts.reduce((a, b) => a + b, 0) / ecarts.length;
const derive = Math.max(...ecarts.map((e) => Math.abs(e - moy) / moy)) * 100;
console.log(
  `\nRégularité perceptuelle : ΔE moyen ${moy.toFixed(4)}, dérive max ${derive.toFixed(2)} % (viser < 2 %).`,
);

console.log('\n=== DISTINGUABILITÉ ENTRE VOISINS SOUS DALTONISME ===');
console.log('Un ΔE > 0.05 entre deux stades voisins reste lisible.\n');
let cvdEnEchec = 0;
for (const type of ['protanopie', 'deuteranopie', 'tritanopie']) {
  const sim = noyaux.map((h) => simuler(h, type));
  const voisins = sim.slice(1).map((h, i) => deltaE(sim[i], h));
  const min = Math.min(...voisins);
  if (min <= 0.055) cvdEnEchec++;
  console.log(
    `${type.padEnd(13)} ΔE voisins min ${min.toFixed(4)}  ${min > 0.055 ? 'OK' : 'INSUFFISANT'}   [${voisins.map((v) => v.toFixed(3)).join(' ')}]`,
  );
}
if (cvdEnEchec > 0) {
  /*
   * Ce contrôle ne faisait que SIGNALER. Un spectre vif où les stades 5 et 6
   * fusionnaient sous protanopie (ΔE 0,013) a donc été écrit sans rien
   * bloquer — le genre de régression qu'un garde-fou est censé arrêter.
   *
   * Leçon au passage : élargir l'amplitude de valeur ne suffit pas toujours,
   * parce que les matrices de simulation altèrent aussi la clarté. Il faut
   * balayer teinte ET valeur ensemble, ce que fait le commentaire de
   * pointDuChemin.
   */
  console.error(
    `
${cvdEnEchec} type(s) de daltonisme confondent deux stades voisins — rien n'est écrit.`,
  );
  process.exit(1);
}

const BLANC = '#ffffff';
/** Couleur de texte a poser SUR la pastille : celle qui contraste le mieux. */
const surPastille = noyaux.map((hex) =>
  contraste(ENCRE, hex) >= contraste(BLANC, hex) ? ENCRE : BLANC,
);

// La luminosité monotone est le canal de secours : elle porte l'ordre même
// quand la teinte disparaît. On le vérifie plutôt que de l'affirmer.
const lums = noyaux.map(luminance);
const monotone = lums.every((l, i) => i === 0 || l > lums[i - 1]);
console.log(`\nLuminosité strictement croissante : ${monotone ? 'oui' : 'NON'}`);

console.log('\n=== CONTRASTES DES VARIANTES TEXTE ===\n');
// Calibrées sur le fond de page, le pire cas. On vérifie les deux surfaces.
let variantesEnEchec = 0;
texteClair.forEach((hex, i) => {
  const surFond = contraste(hex, FOND_CLAIR);
  const surSurface = contraste(hex, SURFACE_CLAIRE);
  if (surFond < 4.5 || surSurface < 4.5) variantesEnEchec++;
  console.log(
    `${STADES[i].cle.padEnd(22)} fond ${surFond.toFixed(2)}:1 ${surFond >= 4.5 ? 'AA' : '--'}` +
      `   surface ${surSurface.toFixed(2)}:1 ${surSurface >= 4.5 ? 'AA' : '--'}`,
  );
});
if (variantesEnEchec > 0) {
  console.error(`
${variantesEnEchec} variante(s) texte de stade sous le seuil.`);
  process.exit(1);
}

// Le noyau sert de fond de pastille. Les deux premiers stades sont trop sombres
// pour porter de l'encre : ils prennent du blanc. Le script tranche, pas l'œil.
console.log('\n=== TEXTE SUR PASTILLE DE STADE ===\n');
noyaux.forEach((hex, i) => {
  const c = contraste(surPastille[i], hex);
  const nom = surPastille[i] === ENCRE ? 'encre' : 'blanc';
  console.log(
    `${STADES[i].cle.padEnd(22)} ${hex}  ${nom} ${surPastille[i]} : ${c.toFixed(2)}:1 ${
      c >= 4.5 ? 'AA' : 'INSUFFISANT'
    }`,
  );
});

/* Écriture du fragment CSS ---------------------------------------- */

const lignes = [
  '/* ================================================================',
  '   Spectre des stades — GÉNÉRÉ par scripts/couleurs.mjs',
  '   Ne pas modifier à la main : relancer `npm run couleurs`.',
  '',
  '   Rampe OKLCH dont les six points sont espacés à ΔE OKLab ÉGAL entre',
  '   voisins (relaxation sur les cordes, pas sur la longueur d’arc), avec',
  '   luminosité strictement croissante : l’ordre reste lisible sans la teinte.',
  '   ================================================================ */',
  '',
  ':root {',
  ...STADES.flatMap((s, i) => [
    `  --stade-${i + 1}: ${noyaux[i]};`,
    `  --stade-${i + 1}-texte: ${texteClair[i]};`,
    `  --stade-${i + 1}-sur: ${surPastille[i]};`,
  ]),
  '}',
  '',
];
/* Le fragment des stades n'est plus écrit à part : l'ancien spectre.css
   n'était importé nulle part et doublait exactement le haut de couleurs.css,
   écrit plus bas avec ces mêmes lignes. */

/* ================================================================== */
/* Palette d'interface                                                 */
/* ================================================================== */

/**
 * Bleu LaValorisation — LOGOTYPE UNIQUEMENT.
 *
 * Volontairement lumineux et saturé : le brief l'exige plus clair ET plus
 * saturé que le Bleu France, qui est un navy très sombre. Sur deux syllabes en
 * grand corps, cette vivacité est un atout.
 */
const lvBleu = oklchVersHex({ L: 0.53, C: 0.215, H: 264 });

/**
 * Bleu d'INTERACTION — liens, navigation, états actifs.
 *
 * Séparé de la couleur de marque, et c'est la bonne décision : le même bleu
 * vif répété sur chaque lien d'une page dense devenait criard, alors qu'un
 * logotype peut se permettre d'être vif. Celui-ci est plus profond, plus
 * encré, et reste à ΔE 0,187 du Bleu France.
 */
const PRIMAIRE_OKLCH = { L: 0.48, C: 0.17, H: 262 };
const primaire = oklchVersHex(PRIMAIRE_OKLCH);
const primaireTexte = oklchVersHex(versContraste(PRIMAIRE_OKLCH, FOND_CLAIR, 4.5, -1));


/**
 * Rouge LaValorisation — troisième couleur du logotype.
 *
 * Le brief exige un rouge « plus lumineux, plus saturé » que le Rouge Marianne.
 * Ces deux objectifs tirent en sens inverse de la distance perceptuelle : plus
 * on monte en luminosité, plus la chroma disponible dans le gamut sRGB baisse.
 * On prend donc la chroma MAXIMALE atteignable à une luminosité nettement
 * supérieure, ce qui satisfait littéralement les deux qualités demandées :
 *   ΔL +0,073  ·  ΔC +0,012  ·  Δteinte −14°  ·  ΔE 0,094
 *
 * À dire franchement : ΔE 0,094 n'est pas décisif, et aucun rouge encore
 * lisible COMME rouge ne fait mieux — c'est une limite de l'espace des
 * couleurs, vérifiée par balayage. La protection contre la confusion avec
 * l'État est donc structurelle, pas chromatique : ni Marianne, ni bloc
 * tricolore, ni marque d'État, un bleu à ΔE 0,234, et une mention
 * d'indépendance en pied de page.
 *
 * Ce rouge ne sert QU'au logotype. Jamais en interface : il y entrerait en
 * conflit avec --statut-perime, qui signale un label expiré.
 */
const ROUGE_MARIANNE = '#e1000f';
const LV_ROUGE_OKLCH = { L: 0.645, C: 0.246, H: 14 };
const lvRouge = oklchVersHex(LV_ROUGE_OKLCH);
const lvRougeTexte = oklchVersHex(versContraste(LV_ROUGE_OKLCH, FOND_CLAIR, 4.5, -1));


/**
 * Accent du parcours de carrière — magenta, teinte 340.
 *
 * D'abord placé en violet (teinte 300), il s'est révélé TROP PROCHE du bleu
 * primaire à la mesure (ΔE 0,128) : un lecteur aurait pu confondre l'accent de
 * section avec la couleur d'interaction. L'abandon du rouge de marque a libéré
 * la plage rose, où le magenta se tient à bonne distance de tout : ΔE 0,250 du
 * bleu primaire, 0,215 du stade le plus proche, 0,184 du Rouge Marianne — et
 * c'est un magenta, que personne ne lit comme un rouge d'État.
 */
// Prune assourdi. Le magenta vif d'origine criait autant que l'ancien spectre.
const CARRIERE_OKLCH = { L: 0.46, C: 0.13, H: 340 };
const carriere = oklchVersHex(CARRIERE_OKLCH);
const carriereTexte = oklchVersHex(versContraste(CARRIERE_OKLCH, FOND_CLAIR, 4.5, -1));

/**
 * Accent de la section Ressources — bronze, teinte 68.
 *
 * L'encre d'une bibliothèque d'outils : sombre (blanc dessus 8,6:1), assez
 * saturée pour ne pas passer pour un neutre (ΔE 0,075 de n-700), hors de la
 * plage du spectre par sa luminosité (ΔE 0,195 du stade le plus proche), et
 * distincte de l'orange « à vérifier » (ΔE 0,153) comme du bleu primaire.
 */
const RESSOURCES_OKLCH = { L: 0.42, C: 0.09, H: 68 };
const ressources = oklchVersHex(RESSOURCES_OKLCH);
const ressourcesTexte = oklchVersHex(versContraste(RESSOURCES_OKLCH, FOND_CLAIR, 4.5, -1));


/**
 * Statuts de donnée. Principe d'information : le cas NORMAL (vérifié) n'a pas
 * besoin de couleur — il prend l'encre pleine. La couleur est réservée aux
 * exceptions, ce qui évite en prime toute collision avec le spectre des stades.
 */
const statutAVerifier = oklchVersHex({ L: 0.55, C: 0.16, H: 45 });
const statutAVerifierTexte = oklchVersHex(versContraste({ L: 0.55, C: 0.16, H: 45 }, FOND_CLAIR, 4.5, -1));
const statutPerime = oklchVersHex({ L: 0.52, C: 0.19, H: 20 });
const statutPerimeTexte = oklchVersHex(versContraste({ L: 0.52, C: 0.19, H: 20 }, FOND_CLAIR, 4.5, -1));

// Le site n'a plus qu'UN thème, le beige. Les variantes sombres sont donc
// supprimées : garder un thème sombre à moitié entretenu, c'est garder une
// moitié de site non vérifiée.

/**
 * Bordure de composant (champs de saisie, cases, boutons secondaires).
 * WCAG 1.4.11 exige 3:1 pour une bordure qui délimite un élément d'interface.
 * Aucun pas de la gamme de neutres n'y arrivait tout en restant discret : on la
 * calcule contre le fond de page, qui est le cas le plus défavorable.
 */
const bordureChamp = oklchVersHex(
  versContraste({ L: 0.706, C: 0.024, H: TEINTE_NEUTRE }, FOND_CLAIR, 3.0, -1),
);

/* --- Vérification : distance aux couleurs de l'État ---------------- */

const BLEU_FRANCE = '#000091';

console.log('\n=== ÉCART AVEC LES COULEURS DE L’ÉTAT ===');
console.log('Nos bleu et rouge doivent être manifestement autres.\n');
const ecartAngulaire = (a, b) => Math.abs(((a - b + 540) % 360) - 180);
for (const [nom, notre, etat] of [
  ['bleu', lvBleu, BLEU_FRANCE],
  ['rouge', lvRouge, ROUGE_MARIANNE],
]) {
  const n = hexVersOklch(notre);
  const e = hexVersOklch(etat);
  console.log(
    `${nom.padEnd(5)} nôtre ${notre} L ${n.L.toFixed(2)} C ${n.C.toFixed(2)} H ${n.H.toFixed(0).padStart(3)}  |  ` +
      `État ${etat} L ${e.L.toFixed(2)} C ${e.C.toFixed(2)} H ${e.H.toFixed(0).padStart(3)}  |  ` +
      `ΔL ${(n.L - e.L >= 0 ? '+' : '') + (n.L - e.L).toFixed(3)}  ` +
      `ΔC ${(n.C - e.C >= 0 ? '+' : '') + (n.C - e.C).toFixed(3)}  ` +
      `Δteinte ${ecartAngulaire(n.H, e.H).toFixed(0).padStart(3)}°  ΔE ${deltaE(notre, etat).toFixed(3)}`,
  );
}
console.log(
  '\nLe bleu est décisivement autre : navy très sombre contre bleu vif.\n' +
    'Le rouge est plus lumineux ET plus saturé, les deux qualités demandées.\n' +
    'Son ΔE de 0,094 n’est pas décisif, et aucun rouge encore lisible COMME\n' +
    'rouge ne fait mieux — limite de l’espace des couleurs, vérifiée par\n' +
    'balayage. La protection contre la confusion avec l’État est donc\n' +
    'structurelle, pas chromatique : ni Marianne, ni bloc tricolore, ni marque\n' +
    'd’État, et une mention d’indépendance en pied de page.',
);

// L'accent de carrière ne doit se confondre ni avec le bleu primaire (couleur
// d'interaction) ni avec un stade du spectre.
const ecartCarriereBleu = deltaE(carriere, primaire);
const ecartCarriereStade = Math.min(...noyaux.map((n) => deltaE(carriere, n)));
console.log(
  `
carrière ${carriere} vs bleu primaire ${lvBleu} : ΔE ${ecartCarriereBleu.toFixed(3)} ` +
    `${ecartCarriereBleu > 0.15 ? 'DISTINCT' : 'TROP PROCHE'}`,
);
console.log(
  `carrière ${carriere} vs stade le plus proche : ΔE ${ecartCarriereStade.toFixed(3)} ` +
    `${ecartCarriereStade > 0.15 ? 'DISTINCT' : 'TROP PROCHE'}`,
);

/* --- Vérification des contrastes d'interface ----------------------- */

console.log('\n=== CONTRASTES D’INTERFACE ===\n');
const aVerifier = [
  ['encre n-900 / fond n-50', neutres['n-900'], neutres['n-50'], 4.5],
  ['secondaire n-600 / fond n-50', neutres['n-600'], neutres['n-50'], 4.5],
  ['secondaire n-500 / surface n-0', neutres['n-500'], neutres['n-0'], 4.5],
  ['primaire texte / fond n-50', primaireTexte, neutres['n-50'], 4.5],
  ['blanc / primaire plein', '#ffffff', primaire, 4.5],
  // Le rouge du logotype ne porte que du GRAND texte (>= 24 px) : seuil 3:1.
  ['rouge logotype / fond n-50 (grand texte)', lvRouge, neutres['n-50'], 3.0],
  ['rouge logotype / encre n-900 (grand texte)', lvRouge, neutres['n-900'], 3.0],
  ['rouge texte / fond n-50 (petit texte)', lvRougeTexte, neutres['n-50'], 4.5],
  ['carriere texte / fond n-50', carriereTexte, neutres['n-50'], 4.5],
  ['blanc / carriere plein', '#ffffff', carriere, 4.5],
  ['ressources texte / fond n-50', ressourcesTexte, neutres['n-50'], 4.5],
  ['blanc / ressources plein', '#ffffff', ressources, 4.5],
  ['a-verifier texte / fond n-50', statutAVerifierTexte, neutres['n-50'], 4.5],
  ['perime texte / fond n-50', statutPerimeTexte, neutres['n-50'], 4.5],
  // WCAG 1.4.11 : une bordure qui delimite un composant doit atteindre 3:1.
  // Le filet de tableau, lui, est decoratif et reste clair volontairement.
  ['bordure de champ / surface n-0', bordureChamp, neutres['n-0'], 3.0],
  ['bordure de champ / fond n-50', bordureChamp, neutres['n-50'], 3.0],
];
let echecs = 0;
for (const [nom, a, b, seuil] of aVerifier) {
  const c = contraste(a, b);
  const ok = c >= seuil;
  if (!ok) echecs++;
  console.log(`${ok ? 'OK  ' : 'ÉCHEC'} ${c.toFixed(2).padStart(6)}:1 (min ${seuil})  ${nom}`);
}
if (echecs > 0) {
  // Un contraste en échec est une régression d'accessibilité. Le script doit
  // s'arrêter en erreur, sinon la promesse « AA vérifié » ne vaut rien.
  console.error(`\n${echecs} contraste(s) en échec — corriger avant de continuer.`);
  process.exit(1);
}
console.log('\nTous les contrastes d’interface passent.');

/* --- Le spectre se detache-t-il du papier beige ? ------------------ */

/**
 * Contrôle ajouté en passant au beige : un fond chaud rapproche le stade 6
 * (ambre pâle) de la couleur du papier. Une pastille dont le bord ne se voit
 * plus cesse d'être une pastille — on le mesure au lieu de l'espérer.
 * Seuil : ΔE 0,10, en dessous duquel deux surfaces adjacentes se confondent.
 */
console.log('\n=== LE SPECTRE SE DÉTACHE-T-IL DU PAPIER ? ===\n');
const SEUIL_DETACHEMENT = 0.1;
let fondus = 0;
for (const [nomFond, fond] of [
  ['fond de page', neutres['n-50']],
  ['surface', neutres['n-0']],
]) {
  const ecarts = noyaux.map((h) => deltaE(h, fond));
  const min = Math.min(...ecarts);
  const pire = STADES[ecarts.indexOf(min)].cle;
  if (min < SEUIL_DETACHEMENT) fondus++;
  console.log(
    `${nomFond.padEnd(13)} ${fond}  ΔE min ${min.toFixed(3)} (stade « ${pire} »)  ` +
      `${min >= SEUIL_DETACHEMENT ? 'OK' : 'SE FOND DANS LE FOND'}`,
  );
}
if (fondus > 0) {
  console.error('\nUn stade au moins se confond avec son fond — corriger avant de continuer.');
  process.exit(1);
}

/* --- Écriture ------------------------------------------------------ */

const interfaceCss = [
  '',
  '/* --- Neutres (température froide, choisie) ----------------------- */',
  ':root {',
  ...Object.entries(neutres).map(([nom, hex]) => `  --${nom}: ${hex};`),
  '',
  '  /* Logotype : vif, réservé au nom du site */',
  `  --lv-bleu: ${lvBleu};`,
  '  /* Interaction : plus encré, pour ne pas crier sur une page dense */',
  `  --primaire: ${primaire};`,
  `  --primaire-texte: ${primaireTexte};`,
  '  /* Rouge : logotype UNIQUEMENT, jamais en interface */',
  `  --lv-rouge: ${lvRouge};`,
  `  --lv-rouge-texte: ${lvRougeTexte};`,
  '',
  '  /* Accent du parcours de carrière */',
  `  --carriere: ${carriere};`,
  `  --carriere-texte: ${carriereTexte};`,
  '',
  '  /* Accent de la section Ressources */',
  `  --ressources: ${ressources};`,
  `  --ressources-texte: ${ressourcesTexte};`,
  '',
  '  /* Statuts de donnée — la couleur ne sert qu’aux exceptions */',
  `  --statut-a-verifier: ${statutAVerifier};`,
  `  --statut-a-verifier-texte: ${statutAVerifierTexte};`,
  `  --statut-perime: ${statutPerime};`,
  `  --statut-perime-texte: ${statutPerimeTexte};`,
  '',
  '  /* Bordure de composant : tenue à 3:1 (WCAG 1.4.11) */',
  `  --bordure-champ: ${bordureChamp};`,
  `  --filet: ${neutres['n-200']};`,
  '',
  '  /* « non vérifié » / champ absent : 4,96:1 sur le papier, 5,49:1 sur les',
  '     plaques (AA). Valeur fixée à la main dans couleurs.css, reportée ici',
  '     pour que relancer le script ne la supprime pas. */',
  '  --absent: #5f6673;',
  '}',
  '',
  '',
].join('\n');

await writeFile(
  new URL('../src/styles/couleurs.css', import.meta.url),
  lignes.join('\n') + interfaceCss,
  'utf8',
);
console.log('src/styles/couleurs.css écrit.\n');
