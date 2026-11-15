import { getCollection } from 'astro:content';
import { readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

/**
 * Accès aux fiches d'organisation pour les grilles de boutons.
 *
 * Le site n'affiche plus aucun tableau : chaque organisation est un bouton
 * pressable portant son logo. Ce module fournit donc exactement ce dont un
 * bouton a besoin — un nom, un logo ou son remplacement, une couleur — et rien
 * d'autre.
 */

export interface Bouton {
  id: string;
  nom: string;
  href: string;
  /** Chemin du logo dans /public, ou null s'il n'y en a pas encore. */
  logo: string | null;
  /** Monogramme de repli : deux lettres, quand il n'y a pas de logo. */
  monogramme: string;
  /** Ville, seulement si elle est réellement connue. */
  ville: string | null;
  /** true quand la fiche n'a pas été confirmée sur sa source primaire. */
  aVerifier: boolean;
}

/**
 * Les logos vivent dans public/logos/<id>.<ext>. On lit le dossier au build
 * plutôt que de tenir une liste à la main : déposer un fichier suffit à le
 * faire apparaître, et aucun chemin ne peut pointer vers un fichier absent.
 *
 * fileURLToPath, et non `.pathname` : le chemin du projet contient un espace,
 * que `.pathname` renverrait encodé en %20.
 */
const EXTENSIONS = ['svg', 'png', 'webp', 'jpg', 'jpeg'];
const SUFFIXE_SOMBRE = '.sombre';
/** Le logo n'existe qu'en blanc : la plaque qui le porte est foncée. */
export const estLogoSombre = (url: string | null | undefined) => !!url && url.includes(`${SUFFIXE_SOMBRE}.`);

function indexerLesLogos(): Map<string, string> {
  const index = new Map<string, string>();
  let dossier: string;
  try {
    dossier = fileURLToPath(new URL('../../public/logos/', import.meta.url));
  } catch {
    return index;
  }
  let fichiers: string[] = [];
  try {
    fichiers = readdirSync(dossier);
  } catch (e: unknown) {
    // Dossier absent au tout début du projet : normal. Toute autre erreur doit
    // remonter plutôt que de faire disparaître silencieusement tous les logos.
    if ((e as { code?: string }).code === 'ENOENT') return index;
    throw e;
  }
  for (const f of fichiers) {
    const point = f.lastIndexOf('.');
    if (point < 1) continue;
    let id = f.slice(0, point);
    const ext = f.slice(point + 1).toLowerCase();
    if (!EXTENSIONS.includes(ext)) continue;
    /* `<id>.sombre.<ext>` : une marque publiée seulement en blanc, posée sur
       une plaque d'encre (voir estLogoSombre). Une version claire l'emporte. */
    const sombre = id.endsWith(SUFFIXE_SOMBRE);
    if (sombre) id = id.slice(0, -SUFFIXE_SOMBRE.length);
    const dejaVu = index.get(id);
    if (dejaVu && sombre && !estLogoSombre(dejaVu)) continue;
    // SVG d'abord quand les deux existent : il reste net à toute taille.
    if (dejaVu && !estLogoSombre(dejaVu) && !sombre && dejaVu.endsWith('.svg')) continue;
    index.set(id, `/logos/${f}`);
  }
  return index;
}


const LOGOS = indexerLesLogos();

/**
 * Prefixes qui nomment une CATEGORIE, pas une organisation.
 *
 * « SATT Nord » et « SATT Sud » donnaient tous les deux « SAT » : quatre
 * tuiles identiques sur la page SATT. Ces prefixes sont deja portes par le
 * titre de la page, donc le monogramme doit les ignorer et retenir ce qui
 * distingue reellement la structure.
 *
 * Liste explicite, et non « tout acronyme initial » : dans « CNES Tech » ou
 * « CNRS Innovation », l'acronyme EST l'identite et doit rester.
 */
const PREFIXES_DE_CATEGORIE = new Set([
  'SATT',
  'PUI',
  'IHU',
  'RHU',
  'IRT',
  'ITE',
  'CRITT',
  'CTI',
  'GIRCI',
  'PEPITE',
  'CARNOT',
]);

const MOTS_VIDES = /^(de|du|des|la|le|les|et|d|l|pour|en|sur|aux?)$/i;

/**
 * Monogramme : les initiales des deux premiers mots signifiants.
 *
 * Un sigle qui constitue a lui seul le nom (CETIM, IPVF) est garde tel quel
 * jusqu'a trois lettres — l'abreger le rendrait meconnaissable.
 */
export function monogrammeDe(nom: string): string {
  let mots = nom
    .replace(/[«»"'(),.]/g, ' ')
    .split(/[\s–—-]+/)
    .filter((m) => m.length > 0 && !MOTS_VIDES.test(m));

  // On retire les prefixes de categorie, mais jamais le dernier mot restant :
  // « PEPITE » seul doit rester « PEP » plutot que devenir « ? ».
  while (mots.length > 1 && PREFIXES_DE_CATEGORIE.has(mots[0].toUpperCase())) {
    mots = mots.slice(1);
  }

  if (mots.length === 0) return '?';
  const premier = mots[0];
  if (mots.length === 1) return premier.slice(0, 3).toUpperCase();
  return (premier[0] + mots[1][0]).toUpperCase();
}

/**
 * La collection est mémorisée : sans ce cache, chaque page du site rappelait
 * `getCollection('organisations')` — 263 fiches parcourues à chaque fois — une
 * fois par catégorie affichée dans l'en-tête, sur CHAQUE page, puisque l'en-tête
 * s'affiche partout. Un audit l'a signalé avant que le menu n'affiche des
 * comptes : ajouter cette fonctionnalité sans mémoriser aurait multiplié ce
 * travail par sept menus × six catégories × toutes les pages du site.
 */
let collectionMemorisee: Awaited<ReturnType<typeof getCollection<'organisations'>>> | null = null;

/**
 * Le périmètre de TOUS les comptes du site : une structure est recensée si
 * elle est active. Une structure dissoute ou absorbée (`fusionnee`) garde sa
 * fiche, mais ne compte plus — sinon l'accueil (bloc Conseil) et le menu
 * annonçaient deux nombres différents pour la même liste (95 contre 96).
 * Tout compte ou toute liste d'organisations passe par ici.
 */
export const estRecensee = (o: { data: { statut: string } }) => o.data.statut === 'active';

export async function organisationsActives() {
  collectionMemorisee ??= (await getCollection('organisations')).filter(estRecensee);
  return collectionMemorisee;
}

/**
 * La fiche d'une organisation, à partir de son id ou de son nom exact
 * (« Région Grand Est ») : l'adresse de sa page, ou null si l'annuaire ne la
 * connaît pas. Un nom sans fiche reste du texte : rien n'est inventé.
 */
export async function lienOrganisation(): Promise<(cle: string | null | undefined) => string | null> {
  const parCle = new Map<string, string>();
  for (const o of await organisationsActives()) {
    parCle.set(o.data.id, o.data.id);
    for (const n of [o.data.nom, o.data.nom_complet]) if (n && !parCle.has(n)) parCle.set(n, o.data.id);
  }
  return (cle) => {
    const id = cle ? parCle.get(cle) : undefined;
    return id ? `/organisation/${id}` : null;
  };
}

/** Les boutons d'une grille, filtrés par type, triés par nom. */
export async function boutonsParTypes(types: string[]): Promise<Bouton[]> {
  if (types.length === 0) return [];
  const organisations = await organisationsActives();
  return organisations
    .filter((o) => types.includes(o.data.type))
    .map((o) => {
      const nom = o.data.nom ?? o.data.nom_complet ?? o.data.id;
      return {
        id: o.data.id,
        nom,
        href: `/organisation/${o.data.id}`,
        logo: LOGOS.get(o.data.id) ?? null,
        monogramme: monogrammeDe(nom),
        /* `ville` est desormais une liste (voir content.config.ts). Les
           tuiles n'affichent qu'une ligne : on rassemble donc les
           implantations, plutot que de laisser passer un tableau brut qui
           s'afficherait « Paris,Lyon ». */
        ville: o.data.ville.length ? o.data.ville.join(' · ') : null,
        aVerifier: o.data.statut_donnees === 'a-verifier',
      };
    })
    .sort((a, b) => a.nom.localeCompare(b.nom, 'fr'));
}

/**
 * Combien de fiches derrière un ensemble de types.
 *
 * Ne passe plus par `boutonsParTypes` : compter n'a pas besoin de calculer un
 * monogramme ni un href pour chaque fiche, seulement de les dénombrer — utile
 * maintenant que cette fonction est appelée pour chaque catégorie du menu, sur
 * chaque page.
 */
export async function compterParTypes(types: string[]): Promise<number> {
  if (types.length === 0) return 0;
  const organisations = await organisationsActives();
  return organisations.filter((o) => types.includes(o.data.type)).length;
}

export const logoDe = (id: string) => LOGOS.get(id) ?? null;

/**
 * Chiffres globaux, pour la page d'accueil — jamais une estimation : le total
 * et le nombre de types distincts sont recalculés à chaque build depuis les
 * fiches réellement présentes.
 */
export async function chiffresGlobaux() {
  const organisations = await organisationsActives();
  return {
    total: organisations.length,
    typesDistincts: new Set(organisations.map((o) => o.data.type)).size,
  };
}
