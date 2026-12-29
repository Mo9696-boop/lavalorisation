/*
 * L'habillage de la rubrique Écosystème (2026-10-14, demande du propriétaire :
 * « la page est très pâle, il n'y a pas de couleur ») :
 *  - un dessin par famille, le même sur l'accueil et sur /ecosysteme ;
 *  - une couleur par groupe : chaque carte d'une page de famille a la sienne,
 *    et la page du groupe la reprend sous son titre.
 * Les six couleurs des stades restent réservées aux stades, le rouge au logo :
 * cette palette est à part, et ne sert qu'à distinguer des groupes.
 */
import { ARCHITECTURE, type Categorie, type SousCategorie } from './architecture';

export const PALETTE_ECOSYSTEME = ['#275de5', '#0f9b8e', '#8a4fd1', '#d4831f', '#c53d7d', '#3f8f3a'] as const;

const ECOSYSTEME = ARCHITECTURE.find((m) => m.slug === 'ecosysteme');

/** La couleur d'une famille, d'après sa place dans le menu. */
export function couleurFamille(slug: string): string {
  /* Les catégories-outils (`page`) ne comptent pas : les couleurs des familles ne bougent pas. */
  const i = ECOSYSTEME?.categories.filter((c) => !c.page).findIndex((c) => c.slug === slug) ?? -1;
  return PALETTE_ECOSYSTEME[Math.max(0, i) % PALETTE_ECOSYSTEME.length];
}

/** La couleur d'un groupe, d'après sa place dans sa famille. */
export function couleurGroupe(categorie: Categorie, sous: SousCategorie): string {
  const i = categorie.sous.findIndex((s) => s.slug === sous.slug);
  return PALETTE_ECOSYSTEME[Math.max(0, i) % PALETTE_ECOSYSTEME.length];
}

/*
 * Le dessin de chaque famille (trait d'encre, un détail en bleu). Il dit ce
 * qu'est la famille, pas qui en fait partie : aucun logo.
 */
export const PICTOS: Record<string, string> = {
  /* Au plus près des laboratoires : l’université (fronton, colonnes, marches) et un repère de lieu. */
  'acteurs-regionaux':
    '<path d="M10 22 32 10l22 12H10zM10 22h44v4H10zM15 26v18M19 26v18M25 26v18M29 26v18M35 26v18M39 26v18M45 26v18M49 26v18M13 44h38M9 48h46v4H9zM6 52h52v4H6z"/><circle cx="32" cy="17" r="2.2"/><g class="b"><path d="M54 16c-3.2-3.6-4.8-6-4.8-8.3a4.8 4.8 0 0 1 9.6 0c0 2.3-1.6 4.7-4.8 8.3z"/><circle cx="54" cy="7.7" r="1.6"/></g>',
  /* Les grands organismes : la France (Corse comprise), des laboratoires
     dans tout le pays reliés à Paris, où siègent leurs directions. */
  'organismes-nationaux':
    '<path d="M32.3 3.7 30.2 4.2 29.2 5.5 29.1 8.5 28.6 9.4 25.2 10.6 23.1 12.6 21.7 13.9 17.7 11.6 16.2 11.8 14.9 11.4 15.5 13.5 16.3 16.4 16.7 17.7 14.7 17.6 11.6 18.4 8.8 16.5 5.8 17.4 3.5 19.1 4.6 19.9 3.7 21.2 5.8 22.6 9.2 23.0 10.2 24.4 13.9 25.7 13.7 27.5 15.6 30.2 18.1 32.1 18.6 35.3 17.7 41.0 16.5 47.8 15.6 48.4 18.7 50.3 22.7 51.8 26.8 52.6 29.7 53.5 32.8 54.0 35.5 53.9 35.0 52.1 35.2 49.7 37.6 48.3 41.3 48.6 44.4 48.8 46.6 50.0 49.5 49.0 50.9 47.4 52.9 46.0 50.9 43.6 50.5 40.7 50.9 38.3 50.1 35.4 50.9 33.7 50.1 30.7 47.3 31.6 47.3 29.6 48.7 27.5 50.9 24.6 53.3 23.7 53.5 20.8 54.2 17.9 55.8 15.7 53.3 14.7 49.3 14.4 48.4 12.8 46.1 12.3 43.3 11.8 42.3 8.8 39.7 9.9 37.6 8.0 35.6 5.6 33.2 4.2z"/><path d="M60.6 50.6 61.2 52.9 60.6 57.0 59.8 59.9 58.0 58.8 57.4 56.7 57.4 54.1 58.8 52.6 60.2 52.4z"/><path class="l" d="M42.3 34.5L32.2 16.4M20.4 39.9L32.2 16.4M28.5 47.1L32.2 16.4M44.4 48.8L32.2 16.4M35.1 6.0L32.2 16.4M54.0 18.0L32.2 16.4M16.0 20.8L32.2 16.4"/><circle cx="42.3" cy="34.5" r="1.9"/><circle cx="20.4" cy="39.9" r="1.9"/><circle cx="28.5" cy="47.1" r="1.9"/><circle cx="44.4" cy="48.8" r="1.9"/><circle cx="35.1" cy="6.0" r="1.9"/><circle cx="54.0" cy="18.0" r="1.9"/><circle cx="16.0" cy="20.8" r="1.9"/><circle class="p" cx="32.2" cy="16.4" r="3.4"/>',
  /* Santé : le vivant (la double hélice d’ADN) et le soin (la croix, dans son cercle). */
  'sante-et-biotechnologies':
    '<path d="M17.0 6 L20.1 8 L22.7 10 L24.6 12 L25.5 14 L25.2 16 L23.8 18 L21.5 20 L18.6 22 L15.4 24 L12.5 26 L10.2 28 L8.8 30 L8.5 32 L9.4 34 L11.3 36 L13.9 38 L17.0 40 L20.1 42 L22.7 44 L24.6 46 L25.5 48 L25.2 50 L23.8 52 L21.5 54 L18.6 56 L15.4 58M17.0 6 L13.9 8 L11.3 10 L9.4 12 L8.5 14 L8.8 16 L10.2 18 L12.5 20 L15.4 22 L18.6 24 L21.5 26 L23.8 28 L25.2 30 L25.5 32 L24.6 34 L22.7 36 L20.1 38 L17.0 40 L13.9 42 L11.3 44 L9.4 46 L8.5 48 L8.8 50 L10.2 52 L12.5 54 L15.4 56 L18.6 58"/><path class="l" d="M10.8 12H23.2M10.2 16H23.8M13.9 20H20.1M11.6 28H22.4M9.9 32H24.1M12.7 36H21.3M12.7 44H21.3M9.9 48H24.1M11.6 52H22.4"/><g class="b"><circle cx="46" cy="32" r="11"/><path d="M43.5 25.5h5v4h4v5h-4v4h-5v-4h-4v-5h4z"/></g>',
  /* Laboratoire et entreprise travaillent ensemble : la fiole, l’usine, et l’échange dans les deux sens. */
  'transfert-applique':
    '<path d="M3 54h58M11 14h11M13 14v10L5.5 46a3 3 0 0 0 2.8 4h15.4a3 3 0 0 0 2.8-4L19 24V14M8.5 40h15M34 54V36l7-5v5l7-5v5l7-5v23M38 44h4v4h-4zM47 44h4v4h-4zM51 31V19h4v12"/><path class="l" d="M53 15c0-2 1.5-3 3-3s2-1.5 2-3"/><path class="b" d="M18 10c6-7 22-7 30 2M44 8.5l4 3.5-5 1.5M46 22c-6 6-17 6-23 0M27 25.5l-4-3.5 5-1.5"/>',
  /* Incuber puis accélérer : la jeune pousse sous sa cloche, puis la fusée qui décolle. */
  'incubateurs-deeptech':
    '<path d="M6 52h34M8 52v-2h30v2M11 50V30a12 12 0 0 1 24 0v20M23 18v-3M21 15h4M23 50V39M23 42c0-3.6 2.4-6 6-6 0 3.6-2.4 6-6 6zM23 45c0-3.6-2.4-6-6-6 0 3.6 2.4 6 6 6z"/><path class="l" d="M15 30a8 8 0 0 1 4-6.6"/><g class="b"><path d="M51 6c4 3 5.5 9 5.5 15v9h-11v-9c0-6 1.5-12 5.5-15zM45.5 25l-4 6h4M56.5 25l4 6h-4M48.5 34l2.5 6 2.5-6"/><circle cx="51" cy="17" r="2.3"/></g>',
  /* Les réseaux et les portails : des acteurs reliés entre eux, autour d’un centre qui oriente (la boussole). */
  'animation-nationale':
    '<path class="l" d="M32.0 10.0L32 32M51.1 21.0L32 32M51.1 43.0L32 32M32.0 54.0L32 32M12.9 43.0L32 32M12.9 21.0L32 32"/><path class="l" d="M32.0 10.0 L51.1 21.0 L51.1 43.0 L32.0 54.0 L12.9 43.0 L12.9 21.0z" stroke-dasharray="2 3"/><circle cx="32.0" cy="10.0" r="3.6"/><circle cx="51.1" cy="21.0" r="3.6"/><circle cx="51.1" cy="43.0" r="3.6"/><circle cx="32.0" cy="54.0" r="3.6"/><circle cx="12.9" cy="43.0" r="3.6"/><circle cx="12.9" cy="21.0" r="3.6"/><circle cx="32" cy="32" r="8"/><path class="p" d="M32 25.5 34.2 32 32 38.5 29.8 32z"/>',
};

/**
 * L'objet en papier d'une famille, sur la page Écosystème (les dessins au trait
 * restent à l'accueil). Images produites par scripts/objets-ecosysteme/.
 */
export function objetFamille(slug: string): string | null {
  return slug in PICTOS ? `/media/ecosysteme/${slug}.webp` : null;
}
