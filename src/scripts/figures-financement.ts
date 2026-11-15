/**
 * Le mouvement des figures de financement (pages de stade, fiches de
 * dispositif, échelle des stades).
 *
 * Même principe que les figures de métier (figures-metier.ts) :
 *  - le balisage est l'IMAGE FINALE : sans script, chaque figure est complète ;
 *  - une figure attend, figée sur son état de départ, et joue UNE fois quand
 *    elle entre dans l'écran (quandVisible, l'observateur partagé du site) ;
 *  - seules transform, opacity et stroke-dashoffset bougent ; rien ne boucle.
 *
 * Mouvement réduit : la décision du propriétaire prise pour les Bases et les
 * métiers s'applique — ces figures courtes jouent quand même (API Web
 * Animations). Les NOMBRES, eux, ne comptent pas en mouvement réduit : ils
 * s'affichent directement à leur valeur finale.
 *
 * Vocabulaire (attribut `data-a` sur un élément d'une figure `[data-fig]`) :
 *   croit   la barre pousse depuis la gauche (scaleX)
 *   monte   la barre pousse depuis le bas (scaleY)
 *   pose    le repère apparaît en grandissant (scale)
 *   trait   un trait SVG pathLength=1 se dessine
 * Réglages : data-t (retard, ms), data-d (durée, ms).
 * data-reduit="fixe" : cet élément ne bouge PAS en mouvement réduit (il est
 * affiché déjà tracé) — l'échelle TRL des pages de stade.
 *
 * Nombres : `<span data-compte="275" data-decimales="0">275</span>` compte de
 * 0 à sa valeur quand il entre dans l'écran (mouvement permis seulement).
 */
import { mouvementPermis, quandVisible } from './mouvement';

const JOUER_EN_MOUVEMENT_REDUIT = true;
const COURBE = 'cubic-bezier(0.2, 0.7, 0.3, 1)';

const MOUVEMENTS: Record<string, [Keyframe[], number]> = {
  croit: [[{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], 600],
  monte: [[{ transform: 'scaleY(0)' }, { transform: 'scaleY(1)' }], 500],
  pose: [
    [{ transform: 'scale(0)', opacity: 0 }, { transform: 'scale(1.15)', opacity: 1, offset: 0.7 }, { transform: 'scale(1)', opacity: 1 }],
    360,
  ],
  trait: [
    [
      { strokeDasharray: '1 1.05', strokeDashoffset: 1.02 },
      { strokeDasharray: '1 1.05', strokeDashoffset: 0 },
    ],
    700,
  ],
};

function lancer(fig: Element, enAttente: boolean) {
  const animations: Animation[] = [];
  const reduit = !mouvementPermis();
  fig.querySelectorAll<HTMLElement | SVGElement>('[data-a]').forEach((el) => {
    const m = MOUVEMENTS[el.dataset.a ?? ''];
    if (!m || typeof el.animate !== 'function') return;
    if (reduit && el.dataset.reduit === 'fixe') return;
    const a = el.animate(m[0], {
      duration: Number(el.dataset.d ?? m[1]),
      delay: Number(el.dataset.t ?? 0),
      easing: COURBE,
      fill: 'backwards',
    });
    if (enAttente) a.pause();
    animations.push(a);
  });
  return animations;
}

const fr = (n: number, d: number) =>
  n
    .toLocaleString('fr-FR', { minimumFractionDigits: d, maximumFractionDigits: d })
    .replace(/ /g, ' ');

function compter(el: HTMLElement) {
  const fin = Number(el.dataset.compte);
  const dec = Number(el.dataset.decimales ?? 0);
  const final = el.textContent ?? '';
  if (!Number.isFinite(fin)) return;
  const duree = 900;
  let debut = 0;
  const pas = (t: number) => {
    if (!debut) debut = t;
    const p = Math.min(1, (t - debut) / duree);
    const e = 1 - Math.pow(1 - p, 3);
    el.textContent = p < 1 ? fr(fin * e, dec) : final;
    if (p < 1) requestAnimationFrame(pas);
  };
  requestAnimationFrame(pas);
}

const vues = new WeakSet<Element>();

export function animerFiguresFinancement(racine: ParentNode = document): void {
  if (JOUER_EN_MOUVEMENT_REDUIT || mouvementPermis()) {
    racine.querySelectorAll('[data-fig]').forEach((fig) => {
      if (vues.has(fig)) return;
      vues.add(fig);
      const enAttente = lancer(fig, true);
      quandVisible(fig, () => enAttente.forEach((a) => a.play()));
    });
  }
  /* Les nombres : seulement quand le mouvement est accepté. */
  if (!mouvementPermis()) return;
  racine.querySelectorAll<HTMLElement>('[data-compte]').forEach((el) => {
    if (vues.has(el)) return;
    vues.add(el);
    const r = el.getBoundingClientRect();
    /* Déjà à l'écran au chargement : on compte tout de suite. */
    if (r.top < innerHeight && r.bottom > 0) compter(el);
    else quandVisible(el, () => compter(el));
  });
}
