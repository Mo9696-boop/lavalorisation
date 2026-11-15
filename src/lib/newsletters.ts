/**
 * Les newsletters : trois fiches YAML (src/data/newsletters), une par
 * newsletter, chacune avec ses articles dans l’ordre.
 *
 * Un article sans `lien` n’est pas cliquable : le propriétaire envoie les liens
 * au fur et à mesure, et aucun lien n’est inventé en attendant.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { getCollection, type CollectionEntry } from 'astro:content';

export type Newsletter = CollectionEntry<'newsletters'>['data'];
export type Article = Newsletter['articles'][number];

/** Les trois newsletters, dans leur ordre. */
export async function toutesLesNewsletters(): Promise<Newsletter[]> {
  const fiches = await getCollection('newsletters');
  return fiches.map((f) => f.data).sort((a, b) => a.ordre - b.ordre || a.nom.localeCompare(b.nom, 'fr'));
}

export const urlNewsletter = (n: Pick<Newsletter, 'id'>) => `/newsletters/${n.id}`;

/** « 33 articles », « 1 article ». */
export const compteArticles = (n: number) => `${n} article${n > 1 ? 's' : ''}`;

/* ------------------------------------------------------------------ */
/* Dimensions des illustrations, lues dans l’en-tête WebP au build :   */
/* width/height posés sur chaque <img>, sans dépendance de plus.       */
/* ------------------------------------------------------------------ */

const cache = new Map<string, { largeur: number; hauteur: number }>();

export function dimensions(image: string): { largeur: number; hauteur: number } {
  const connu = cache.get(image);
  if (connu) return connu;
  const b = readFileSync(join(process.cwd(), 'public', image));
  const morceau = b.toString('ascii', 12, 16);
  let largeur = 0;
  let hauteur = 0;
  if (morceau === 'VP8 ') {
    largeur = b.readUInt16LE(26) & 0x3fff;
    hauteur = b.readUInt16LE(28) & 0x3fff;
  } else if (morceau === 'VP8L') {
    const bits = b.readUInt32LE(21);
    largeur = (bits & 0x3fff) + 1;
    hauteur = ((bits >> 14) & 0x3fff) + 1;
  } else if (morceau === 'VP8X') {
    largeur = b.readUIntLE(24, 3) + 1;
    hauteur = b.readUIntLE(27, 3) + 1;
  } else {
    throw new Error(`${image} : WebP illisible`);
  }
  const d = { largeur, hauteur };
  cache.set(image, d);
  return d;
}
