/**
 * L'échelle TRL des pages de stade.
 *
 * Deux natures de donnée, à ne pas confondre :
 *  - les intitulés des neuf niveaux sont OFFICIELS (src/data/trl.yaml,
 *    collection `echelleTrl`) ;
 *  - la plage de chaque stade est une LECTURE ÉDITORIALE de LaValorisation
 *    (src/data/stades/<cle>.yaml, `trl`, drapeau `lecture_editoriale`).
 */
import { getCollection, getEntry } from 'astro:content';
import { STADES } from '../content.config';

export type Plage = { de: number; a: number };

export async function echelleTrl() {
  const e = await getEntry('echelleTrl', 'echelle');
  if (!e) throw new Error('Échelle TRL manquante : src/data/trl.yaml');
  return e.data;
}

export const textePlage = (p: Plage) => (p.de === p.a ? `TRL ${p.de}` : `TRL ${p.de} → ${p.a}`);

/**
 * Vérifie l'ordre des plages de stade : d'un stade au suivant, le début et la
 * fin ne reculent jamais (les voisins peuvent se chevaucher).
 * Une faute de saisie fait échouer la construction au lieu de s'afficher.
 */
export async function verifierPlagesStades(): Promise<void> {
  const tous = await getCollection('stades');
  let prec: { cle: string; t: Plage } | null = null;
  for (const cle of STADES) {
    const t = tous.find((s) => s.id === cle)?.data.trl;
    if (!t) continue;
    if (prec) {
      if (t.de < prec.t.de || t.a < prec.t.a)
        throw new Error(`TRL : la plage de « ${cle} » recule par rapport à « ${prec.cle} »`);
    }
    prec = { cle, t };
  }
}

export const hote = (u: string) => new URL(u).hostname.replace(/^www\./, '');
