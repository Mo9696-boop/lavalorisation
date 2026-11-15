/*
 * Revenir, c'est revenir là où l'on était — sur tout le site.
 *
 * Tout lien interne qui mène à la page d'où l'on vient (fil d'Ariane, bouton
 * « Retour », « Tous les … », logo, menu) revient en arrière dans
 * l'historique : le visiteur retrouve la page telle qu'il l'a quittée, à la
 * même hauteur, avec ses choix (stade, filtres), au lieu d'atterrir en haut
 * d'une page rechargée.
 *
 * Sinon — lien partagé, arrivée depuis un moteur de recherche, nouvel onglet —
 * le lien garde son comportement normal.
 */
function provenance(): URL | null {
  try {
    const ref = document.referrer ? new URL(document.referrer) : null;
    return ref && ref.origin === location.origin && ref.href !== location.href ? ref : null;
  } catch {
    return null;
  }
}

const sansSlash = (p: string) => (p.length > 1 ? p.replace(/\/+$/, '') : p);

document.addEventListener('click', (e) => {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href]');
  if (!a || a.target === '_blank' || a.hasAttribute('download') || history.length < 2) return;
  const ref = provenance();
  if (!ref) return;
  const cible = new URL(a.href, location.href);
  if (cible.origin !== location.origin) return;
  /* Une ancre dans la page courante reste une ancre. */
  if (cible.pathname === location.pathname && cible.search === location.search) return;
  /* Un lien vers un endroit précis d'une page (ex. /#mot-satt, un mot des
     Bases) n'est pas un retour : revenir dans l'historique ramènerait à la
     page quittée, pas au mot demandé. */
  if (cible.hash && cible.hash !== ref.hash) return;

  /* Seulement un vrai retour à la page quittée. (Retiré le 2026-10-23 : arrivé
     de l'accueil, un cran du fil d'Ariane comme « Financement » ramenait à
     l'accueil au lieu d'ouvrir la page Financement.) */
  const memePage =
    sansSlash(ref.pathname) === sansSlash(cible.pathname) && (cible.search === '' || cible.search === ref.search);
  if (!memePage) return;

  e.preventDefault();
  history.back();
});
