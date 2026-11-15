import { getCollection } from 'astro:content';
import { compterParTypes } from './organisations';
import { toutesLesSousCategories } from './architecture';

/**
 * Ce que l'échelle de maturation (src/components/Echelle.astro) affiche
 * derrière chaque acteur et chaque bouton « Financer ce stade ».
 *
 * Tout est calculé au build, depuis les données : aucun nombre n'est écrit à
 * la main, aucune destination n'est devinée.
 *
 * - Le COMPTE vient des fiches actives dont le `type` figure dans la liste
 *   déclarée pour l'acteur (compterParTypes). On ne totalise JAMAIS le champ
 *   `stades` des fiches : trop peu de fiches le renseignent pour qu'une somme
 *   ait un sens.
 * - Le LIEN n'existe que si une sous-catégorie de l'annuaire affiche au moins
 *   tous ces types. Sinon l'étiquette reste une simple étiquette.
 */
export interface ActeurResolu {
  nom: string;
  /** Nombre de fiches derrière l'acteur, ou null s'il n'y en a aucune. */
  compte: number | null;
  /** Page de l'annuaire qui les liste, ou null s'il n'y en a pas. */
  href: string | null;
}

export async function resoudreActeur(nom: string, types: string[] = []): Promise<ActeurResolu> {
  if (types.length === 0) return { nom, compte: null, href: null };
  const n = await compterParTypes(types);
  if (n === 0) return { nom, compte: null, href: null };
  const cible = toutesLesSousCategories().find(({ sous }) =>
    types.every((t) => sous.types.includes(t)),
  );
  return { nom, compte: n, href: cible ? `/${cible.chemin}` : null };
}

/**
 * L'état de rédaction d'une page éditoriale (collection `pages`), par son
 * identifiant (« financement/maturation »). null si la page n'existe pas.
 */
export async function statutDePage(
  id: string,
): Promise<'a-rediger' | 'partiel' | 'redige' | null> {
  const page = (await getCollection('pages')).find((p) => p.id === id);
  return page ? page.data.statut_contenu : null;
}
