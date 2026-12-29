/**
 * Le sigle LV : L bleu, V encre, point rouge là où ils se rejoignent.
 * Une seule géométrie pour le pied de page et les images de partage.
 */
export const SIGLE = {
  l: 501,
  h: 490,
  L: 'M0 0H80V382H325V458H0Z',
  V: 'M149 0H230L323.5 291L419 0H501L367 420H283Z',
  point: { cx: 324.5, cy: 420, r: 70 },
};

/** Le sigle dans une image SVG : coin haut gauche (x, y), hauteur h. */
export const sigleSvg = (x: number, y: number, h: number) =>
  `<g transform="translate(${x} ${y}) scale(${h / SIGLE.h})"><path d="${SIGLE.L}" fill="#275de5"/><path d="${SIGLE.V}" fill="#17130c"/><circle cx="${SIGLE.point.cx}" cy="${SIGLE.point.cy}" r="${SIGLE.point.r}" fill="#ff205e"/></g>`;
