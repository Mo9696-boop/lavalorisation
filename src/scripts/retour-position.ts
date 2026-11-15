/*
 * Le bouton « Précédent » du navigateur ramène à la même hauteur — garanti.
 *
 * Les navigateurs restaurent d'eux-mêmes la position, mais pas toujours au
 * bon endroit quand la page finit de se dessiner après coup (polices, logos,
 * listes repliées par un script). Demande du propriétaire (2026-10-12) :
 * revenir doit TOUJOURS ramener là où l'on était.
 *
 * Le principe :
 *  - la hauteur courante est gardée dans l'entrée d'historique de la page
 *    (`history.state.lvY`), mise à jour pendant le défilement et au départ ;
 *  - au retour (navigation « back_forward »), on la remet une fois la page
 *    chargée, puis après les polices, et encore un peu plus tard si la mise
 *    en page bouge — tant que le visiteur n'a pas lui-même défilé.
 * Une page sortie du cache du navigateur (bfcache) est déjà intacte : rien à
 * faire. Les autres scripts qui récrivent l'adresse (`replaceState`)
 * transmettent `history.state`, la hauteur gardée y reste donc.
 */

const garder = () => {
  try {
    history.replaceState({ ...(history.state ?? {}), lvY: Math.round(window.scrollY) }, '');
  } catch {
    /* Historique inaccessible (rare) : le navigateur fait seul. */
  }
};

let minuterie: number | undefined;
window.addEventListener(
  'scroll',
  () => {
    clearTimeout(minuterie);
    minuterie = window.setTimeout(garder, 150);
  },
  { passive: true },
);
/* Au moment de partir : par un lien (capture, avant tout autre script) ou autrement. */
document.addEventListener('click', garder, true);
window.addEventListener('pagehide', garder);

const retour = (performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined)?.type === 'back_forward';
const cible = (history.state as { lvY?: unknown } | null)?.lvY;

if (retour && typeof cible === 'number' && cible > 0) {
  const html = document.documentElement;
  const montrer = () => html.classList.remove('retour-attente');
  /* Un geste du visiteur arrête les rattrapages — mais seulement une fois la
     page remise en place et visible : un geste pendant le chargement (page
     encore cachée, ou qui saute) ne doit pas laisser au mauvais endroit
     (constaté le 2026-10-15 : retour coincé sur « Trouver mon financement »). */
  let touche = false;
  let pret = false;
  const arreter = () => {
    if (pret) touche = true;
  };
  for (const ev of ['wheel', 'touchstart', 'keydown', 'mousedown'] as const)
    window.addEventListener(ev, arreter, { passive: true });

  const remettre = () => {
    if (touche) return;
    if (Math.abs(window.scrollY - cible) > 2) window.scrollTo({ top: cible, behavior: 'instant' as ScrollBehavior });
  };
  /* On la montre une fois chargée (sa mise en page ne bouge plus) et remise
     à sa hauteur ; au plus tard après 1,5 s. */
  const montrerSiPlace = () => {
    remettre();
    if (document.readyState === 'complete') requestAnimationFrame(() => {
      remettre();
      montrer();
    });
  };

  montrerSiPlace();
  if (document.readyState === 'complete') montrerSiPlace();
  else window.addEventListener('load', montrerSiPlace, { once: true });
  document.fonts?.ready.then(montrerSiPlace).catch(() => {});
  /* La mise en page peut encore bouger (images, listes repliées) : on suit
     ses changements de hauteur pendant deux secondes et demie. */
  const suivi = new ResizeObserver(() => remettre());
  suivi.observe(document.body);
  window.setTimeout(() => {
    pret = true;
    montrer();
  }, 1500);
  window.setTimeout(() => suivi.disconnect(), 2500);
}
