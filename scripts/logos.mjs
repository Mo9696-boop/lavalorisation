/*
 * Récupère le logo de chaque organisation depuis SON PROPRE site.
 *
 * Les cibles ne sont pas écrites à la main : ce sont les fiches qui portent
 * déjà un `site_web` vérifié. Le logo vient donc toujours de la source, jamais
 * d'un agrégateur — seule façon d'être sûr que la marque est bien la sienne et
 * qu'elle est à jour.
 *
 * Une fiche dont le seul lien est une `page_utile` (une page d'annuaire chez un
 * tiers) est ignorée : on y trouverait le logo de l'annuaire, pas le sien.
 *
 * Deux garde-fous, appris de la première passe :
 *
 *  1. Un logo blanc est refusé. Pulsalys ne publie que la version blanche de
 *     sa marque : téléchargée, elle donnait une tuile vide. Le script compose
 *     donc l'image sur du blanc et mesure ; si rien ne ressort, il jette.
 *  2. Une liste de refus par fiche, pour les cas où la page appelle « logo »
 *     l'image d'une autre organisation. Erganeo n'affiche sur son accueil que
 *     le logo du RÉSEAU SATT ; sans ce refus, sa fiche portait la marque d'un
 *     tiers, ce qui est pire qu'un monogramme.
 *
 * Ces contrôles ne remplacent pas un coup d'œil : une page peut toujours
 * nommer « logo » l'image d'un partenaire, sous une forme non prévue ici.
 *
 * Usage :  node scripts/logos.mjs          (ne retélécharge pas l'existant)
 *          node scripts/logos.mjs --force  (tout reprendre)
 */
import { writeFile, mkdir, readdir, readFile, unlink } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';
import { parse } from 'yaml';

const RACINE = fileURLToPath(new URL('../src/data/organisations/', import.meta.url));
const SORTIE = fileURLToPath(new URL('../public/logos/', import.meta.url));
const FORCE = process.argv.includes('--force');

/* Un navigateur ordinaire : plusieurs sites renvoient 403 à un client anonyme. */
const ENTETES = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36',
  Accept: 'text/html,application/xhtml+xml,image/*,*/*;q=0.8',
};

/*
 * Adresses ÉPINGLÉES : chacune a été ouverte et regardée, et montre bien la
 * marque de l'organisation concernée.
 *
 * C'est le mode normal du script. La recherche automatique (--heuristique) a
 * été essayée et se trompe trop : elle a successivement ramené le logo du
 * Réseau SATT, un macaron ISO 9001, le logo d'une société du portefeuille du
 * CNRS et celui de la Région Pays de la Loire. Sur un site de référence, une
 * marque étrangère sur une fiche est une erreur factuelle — un monogramme ne
 * l'est pas. On n'ajoute donc ici que du vérifié.
 */
const DIRECTS = {
  /* Logo chargé en différé : `src` ne porte qu'un GIF d'attente. */
  'satt-ast': 'https://www.ast-innovations.com/img/logo-ast_356x124.png',
  /* La première version trouvée ne se voit pas sur fond clair. */
  'satt-conectus':
    'https://www.conectus.fr/themes/custom/conectus/images/logo-conectus-couleur.png',
  'satt-axlr': 'https://axlr.com/storage/2022/05/axlr_logo-2022_HD_bleudeprusse.png',
  'satt-linksium': 'https://www.linksium.fr/dist/assets/images/logo-colored.png',
  'satt-ouest-valorisation':
    'https://www.ouest-valorisation.fr/themes/ovmap/assets/images/logos/logo_ouest-valorisation.png',
  'satt-lutech': 'https://www.sattlutech.com/wp-content/uploads/2025/10/lutech_logo_2025-scaled.png',
  'satt-paris-saclay': 'https://satt-paris-saclay.fr/wp-content/uploads/2019/06/logo-satt-paris-saclay.png',
  'satt-nord': 'https://sattnord.fr/wp-content/uploads/2022/12/satt-nord-logo.png',
  'satt-sud': 'https://www.sattse.com/wp-content/uploads/2019/07/logo_sattse.png',
  'satt-toulouse-tech-transfer': 'https://www.toulouse-tech-transfer.com/themes/custom/ttt/logo.svg',
  /*
   * Seul PUI a publier sa propre marque en image. IMPULSE ne met en ligne que
   * une version blanche, invisible sur la plaque des tuiles ; CY Transfer
   * n'affiche que les logos de ses partenaires.
   */
  'pui-med-innov': 'https://pui-medinnov.fr/wp-content/uploads/2025/07/medinnov.png',
  /*
   * CY Transfer : le logo officiel n'apparait dans aucune <img> de l'accueil,
   * qui n'affiche que les marques des partenaires. Le fichier existe pourtant
   * dans la mediatheque du site — « lo_H_RVB » pour logo horizontal RVB.
   */
  'pui-cytransfer': 'https://www.pui-cy-transfer.fr/wp-content/uploads/2024/09/CY_PUI_lo_H_RVB.png',
  /*
   * IMPULSE ne publie son mot-symbole qu'en blanc. Ce fichier-ci est la
   * marque seule — le « P » — servie comme icone du site : authentique, prise
   * chez eux, et visible sur fond clair. Le mot-symbole en couleur reste a
   * fournir si on le veut en entier.
   */
  'pui-impulse':
    'https://static.wixstatic.com/media/901486_113cc5eb330f48b2973edd4ca360cefd%7Emv2.png/v1/fill/w_192%2Ch_192%2Clg_1%2Cusm_0.66_1.00_0.01/901486_113cc5eb330f48b2973edd4ca360cefd%7Emv2.png',
};

/* La recherche automatique est désactivée par défaut : voir ci-dessus. */
const HEURISTIQUE = process.argv.includes('--heuristique');

/* Fragments d'URL à refuser, par fiche. */
const REFUS = {
  /*
   * Erganeo ne publie sur son accueil AUCUNE image de sa propre marque : le
   * script y a rapporté successivement le logo du Réseau SATT, puis un macaron
   * de certification ISO 9001. Les deux sont refusés ; la fiche garde son
   * monogramme jusqu'à ce qu'un fichier soit fourni.
   */
  'satt-erganeo': ['logo_satt_CMJN', 'iso9001', 'evolve'],
};

const EXT = { 'image/svg+xml': 'svg', 'image/png': 'png', 'image/webp': 'webp', 'image/jpeg': 'jpg' };

/* ------------------------------------------------------------------ */

/** Enlève accents, ponctuation et casse, pour comparer des mots. */
const nu = (t) =>
  t
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase();

/*
 * Mots qui ne distinguent personne : ils désignent la catégorie, pas
 * l'organisation. « logo-satt » ne prouve pas qu'on tient le logo de CETTE
 * SATT — c'était peut-être celui du réseau.
 */
const MOTS_GENERIQUES = new Set([
  'satt', 'pepite', 'irt', 'ite', 'institut', 'instituts', 'technologique',
  'recherche', 'innovation', 'transfert', 'universite', 'pole', 'poles',
  'centre', 'france', 'francais', 'national', 'nationale', 'societe',
  'entrepreneuriat', 'valorisation', 'technologies', 'technologie', 'groupe',
]);

/** Mots propres à une organisation, tirés de son nom. */
function motsDistinctifs(nom) {
  return nu(nom)
    .split(/[^a-z0-9]+/)
    .filter((m) => m.length >= 4 && !MOTS_GENERIQUES.has(m));
}

/**
 * Classe les images candidates.
 *
 * La première version prenait la première <img> dont l'URL contenait « logo ».
 * C'était trop faible : les logos de PARTENAIRES et de FINANCEURS en pied de
 * page portent exactement le même mot. La fiche CNRS Innovation a ainsi reçu
 * le logo d'une société de son portefeuille, et celle du PEPITE Pays de la
 * Loire celui de la Région.
 *
 * On note donc chaque candidate sur deux critères objectifs :
 *  - son URL ou son texte alternatif contient un mot propre à l'organisation ;
 *  - elle apparaît tôt dans le document, là où se trouve l'en-tête.
 * Une image qui n'a ni l'un ni l'autre est écartée : mieux vaut un monogramme
 * qu'une marque étrangère.
 */
function candidats(html, base, nom) {
  const mots = motsDistinctifs(nom);
  const notes = new Map();
  const absolu = (u) => {
    try {
      return new URL(u, base).href;
    } catch {
      return null;
    }
  };

  const ajouter = (url, note) => {
    if (!url) return;
    notes.set(url, Math.max(notes.get(url) ?? -Infinity, note));
  };

  let rang = -1;
  for (const m of html.matchAll(/<img[^>]*>/gi)) {
    const balise = m[0];
    rang++;
    if (!/logo/i.test(balise)) continue;

    /* `data-srcset` et `data-src` AVANT `src` : sur les sites à chargement
       différé, `src` ne porte qu'un pixel d'attente. */
    const srcset = balise.match(/data-srcset\s*=\s*["']([^"']+)["']/i)?.[1];
    const depuisSrcset = srcset
      ? srcset.split(',').map((p) => p.trim().split(/\s+/)[0]).filter(Boolean)
      : [];
    const sources = [
      ...depuisSrcset,
      balise.match(/data-src\s*=\s*["']([^"']+)["']/i)?.[1],
      balise.match(/src\s*=\s*["']([^"']+)["']/i)?.[1],
    ].filter((x) => x && !x.startsWith('data:'));
    if (sources.length === 0) continue;

    const alt = balise.match(/alt\s*=\s*["']([^"']*)["']/i)?.[1] ?? '';

    for (const src of sources) {
      const url = absolu(src);
      if (!url) continue;
      const texte = nu(url + ' ' + alt);
      const nomme = mots.some((mot) => texte.includes(mot));
      /*
       * L'ORDRE des images, et non leur position en octets : un <head> chargé
       * de styles et de scripts repousse l'en-tête bien au-delà du quart du
       * document, ce qui écartait absolument tout au premier essai. La marque
       * du site est en pratique l'une des toutes premières images.
       */
      const enTete = rang < 4;
      if (!nomme && !enTete) continue;
      ajouter(url, (nomme ? 3 : 0) + (enTete ? 2 : 0) + (url.endsWith('.svg') ? 1 : 0));
    }
  }

  /* og:image ne sert qu'en dernier recours, et seulement si elle est nommée :
     c'est souvent une bannière de partage, pas une marque. */
  const og = html.match(
    /<meta[^>]+property\s*=\s*["']og:image["'][^>]*content\s*=\s*["']([^"']+)["']/i,
  )?.[1];
  if (og) {
    const url = absolu(og);
    if (url && mots.some((mot) => nu(url).includes(mot))) ajouter(url, 1);
  }

  return [...notes.entries()].sort((a, b) => b[1] - a[1]).map(([url]) => url);
}

/**
 * Luminance moyenne de l'image composée sur du blanc, entre 0 et 255.
 * Proche de 255 = rien ne se voit sur la plaque claire d'une tuile.
 * Renvoie null si la mesure échoue : dans le doute, on ne jette pas.
 */
function clarteSurBlanc(chemin) {
  return new Promise((resolve) => {
    const ff = spawn('ffmpeg', [
      '-v', 'error',
      '-i', chemin,
      '-filter_complex',
      '[0:v]scale=64:64:force_original_aspect_ratio=decrease[l];color=white:s=64x64[bg];[bg][l]overlay=(W-w)/2:(H-h)/2:format=auto,format=rgb24',
      '-frames:v', '1', '-f', 'rawvideo', '-',
    ]);
    const morceaux = [];
    ff.stdout.on('data', (d) => morceaux.push(d));
    ff.on('error', () => resolve(null));
    ff.on('close', (code) => {
      const buf = Buffer.concat(morceaux);
      if (code !== 0 || buf.length === 0) return resolve(null);
      let somme = 0;
      for (const octet of buf) somme += octet;
      resolve(somme / buf.length);
    });
  });
}

/* ------------------------------------------------------------------ */

/** Les fiches qui portent un site propre vérifié. */
async function cibles() {
  const fichiers = (await readdir(RACINE)).filter((f) => f.endsWith('.yaml'));
  const out = [];
  for (const f of fichiers) {
    const d = parse(await readFile(join(RACINE, f), 'utf8'));
    if (d?.site_web) out.push({ id: d.id, page: d.site_web, nom: d.nom ?? d.id });
  }
  return out.sort((a, b) => a.id.localeCompare(b.id));
}

await mkdir(SORTIE, { recursive: true });
const dejaLa = new Set(
  (await readdir(SORTIE))
    .filter((f) => /\.(svg|png|webp|jpg|jpeg)$/i.test(f))
    .map((f) => f.slice(0, f.lastIndexOf('.'))),
);

const liste = await cibles();
const rapport = { poses: [], blancs: [], echecs: [], aFournir: [], sautes: 0 };

for (const { id, page, nom } of liste) {
  if (dejaLa.has(id) && !FORCE) {
    rapport.sautes++;
    continue;
  }
  try {
    if (!DIRECTS[id] && !HEURISTIQUE) {
      rapport.aFournir.push(id);
      continue;
    }
    const rep = await fetch(page, { headers: ENTETES, redirect: 'follow' });
    if (!rep.ok) {
      rapport.echecs.push(`${id} — page HTTP ${rep.status}`);
      continue;
    }
    const html = await rep.text();
    const refus = REFUS[id] ?? [];
    const urls = (DIRECTS[id] ? [DIRECTS[id]] : candidats(html, rep.url, nom)).filter(
      (u) => !refus.some((r) => u.includes(r)),
    );
    if (urls.length === 0) {
      rapport.echecs.push(`${id} — aucun candidat`);
      continue;
    }

    let pose = false;
    let jeteBlanc = false;
    for (const url of urls.slice(0, 5)) {
      const img = await fetch(url, { headers: ENTETES, redirect: 'follow' });
      if (!img.ok) continue;
      const type = (img.headers.get('content-type') ?? '').split(';')[0].trim();
      const ext = EXT[type];
      if (!ext) continue;
      const octets = Buffer.from(await img.arrayBuffer());
      /* Sous 700 octets : icône ou pixel de suivi. */
      if (octets.length < 700) continue;

      const chemin = join(SORTIE, `${id}.${ext}`);
      await writeFile(chemin, octets);

      const clarte = await clarteSurBlanc(chemin);
      if (clarte !== null && clarte > 250) {
        await unlink(chemin);
        jeteBlanc = true;
        rapport.blancs.push(`${id} — invisible sur fond clair (${clarte.toFixed(0)}/255)`);
        continue;
      }

      rapport.poses.push(`${id} — ${ext} ${(octets.length / 1024).toFixed(0)} Ko`);
      pose = true;
      break;
    }
    if (!pose && !jeteBlanc) rapport.echecs.push(`${id} — candidats inexploitables`);
  } catch (e) {
    rapport.echecs.push(`${id} — ${e.message}`);
  }
}

const bloc = (titre, lignes) =>
  lignes.length ? `\n\n${titre} (${lignes.length})\n` + lignes.map((l) => '  ' + l).join('\n') : '';

console.log(
  `${liste.length} fiches avec un site propre, ${rapport.sautes} déjà pourvues.` +
    bloc('POSÉS', rapport.poses) +
    bloc('REFUSÉS — invisibles sur fond clair', rapport.blancs) +
    bloc('ÉCHECS', rapport.echecs) +
    (rapport.aFournir.length
      ? `

À FOURNIR À LA MAIN (${rapport.aFournir.length})
  ` +
        rapport.aFournir.join(', ')
      : ''),
);
