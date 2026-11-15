import { STADES } from '../content.config';

/**
 * Les noms des six stades, dans l'ordre du schéma.
 *
 * Source unique des libellés : l'échelle de l'accueil (Echelle.astro), la
 * mini-échelle des fiches et des pages de stade (MiniEchelle.astro) et les
 * pages de /financement ([...chemin].astro) les lisent ici, pour que toutes
 * les figures disent exactement la même chose.
 */
export type CleStade = (typeof STADES)[number];

export const NOMS_STADES: Record<CleStade, string> = {
  recherche: 'Recherche amont',
  'detection-protection': 'Détection, protection',
  maturation: 'Maturation',
  incubation: 'Incubation',
  'creation-amorcage': 'Création, amorçage',
  industrialisation: 'Industrialisation',
};
