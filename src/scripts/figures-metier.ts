/**
 * Le mouvement des figures de métier (src/components/FigureMetier.astro).
 *
 * Même principe que les figures des Bases (Bases.astro) :
 *  - le dessin du balisage est l'IMAGE FINALE ; chaque mouvement part d'un
 *    état de départ et revient au dessin tel qu'écrit. Sans script, la figure
 *    est complète ;
 *  - la figure attend, figée sur son état de départ, et joue UNE fois quand
 *    elle entre dans l'écran (quandVisible, l'observateur partagé du site) ;
 *  - seules transform, opacity et stroke-dashoffset bougent ; 2,5 s au plus ;
 *    rien ne boucle.
 *
 * Mouvement réduit : la DÉCISION DU PROPRIÉTAIRE prise pour les Bases
 * s'applique ici aussi — ces petites figures jouent même quand le système
 * demande de réduire les animations (elles passent par l'API Web Animations,
 * que le filet global de systeme.css ne touche pas). Elles sont courtes,
 * finies, sans clignotement ni grand déplacement. Pour revenir à une figure
 * immobile en mouvement réduit, passer la constante ci-dessous à `false`.
 *
 * Seules les grandes figures bougent : les vignettes d'une liste restent
 * immobiles.
 */
import { mouvementPermis, quandVisible } from './mouvement';

const JOUER_EN_MOUVEMENT_REDUIT = true;

const COURBE = 'cubic-bezier(0.2, 0.7, 0.3, 1)';
type Images = Keyframe[];
const deplace = (x: number, y: number) => `translate(${x}px, ${y}px)`;

/*
 * Le vocabulaire (attribut `data-a`) — repris des Bases, plus quatre gestes
 * propres aux métiers (cherche, tampon, tourne, et le masque des lignes).
 * Réglages : data-t (retard, ms), data-d (durée, ms), data-dx / data-dy.
 */
const MOUVEMENTS: Record<string, (dx: number, dy: number) => [Images, number]> = {
  trait: () => [
    [
      { strokeDasharray: '1 1.05', strokeDashoffset: 1.02 },
      { strokeDasharray: '1 1.05', strokeDashoffset: 0 },
    ],
    600,
  ],
  apparait: () => [[{ opacity: 0 }, { opacity: 1 }], 400],
  allume: () => [[{ opacity: 0.15 }, { opacity: 1 }], 350],
  glisse: (dx, dy) => [[{ transform: deplace(dx, dy) }, { transform: deplace(0, 0) }], 700],
  arrive: (dx, dy) => [
    [
      { transform: deplace(dx, dy), opacity: 0 },
      { opacity: 1, offset: 0.4 },
      { transform: deplace(0, 0), opacity: 1 },
    ],
    700,
  ],
  pousse: () => [
    [{ transform: 'scale(0)' }, { transform: 'scale(1.18)', offset: 0.7 }, { transform: 'scale(1)' }],
    450,
  ],
  monte: () => [[{ transform: 'scaleY(0)' }, { transform: 'scaleY(1)' }], 500],
  masque: () => [[{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], 320],
  /* La loupe : balaie la première rangée, redescend, se pose sur la trouvaille. */
  cherche: () => [
    [
      { transform: deplace(-62, -30) },
      { transform: deplace(26, -30), offset: 0.42 },
      { transform: deplace(-28, 0), offset: 0.74 },
      { transform: deplace(0, 0) },
    ],
    1700,
  ],
  /* Le tampon : tombe d'un peu plus haut, plus grand, et s'imprime. */
  tampon: () => [
    [
      { transform: 'translate(0px, -22px) scale(1.5)', opacity: 0 },
      { transform: 'translate(0px, -4px) scale(1.08)', opacity: 1, offset: 0.55 },
      { transform: 'translate(0px, 0px) scale(0.96)', offset: 0.8 },
      { transform: 'translate(0px, 0px) scale(1)', opacity: 1 },
    ],
    700,
  ],
  /* Le faisceau du radar : tourne depuis la gauche jusqu'à sa place. */
  tourne: () => [[{ transform: 'rotate(-130deg)' }, { transform: 'rotate(0deg)' }], 1600],
};

const enCours = new WeakMap<Element, Animation[]>();

function lancer(fig: Element, enAttente = false) {
  enCours.get(fig)?.forEach((a) => a.cancel());
  const animations: Animation[] = [];
  fig.querySelectorAll<SVGElement>('[data-a]').forEach((el) => {
    const mouvement = MOUVEMENTS[el.dataset.a ?? ''];
    if (!mouvement || typeof el.animate !== 'function') return;
    const [images, duree] = mouvement(Number(el.dataset.dx ?? 0), Number(el.dataset.dy ?? 0));
    const a = el.animate(images, {
      duration: Number(el.dataset.d ?? duree),
      delay: Number(el.dataset.t ?? 0),
      easing: COURBE,
      fill: 'backwards',
    });
    if (enAttente) a.pause();
    animations.push(a);
  });
  enCours.set(fig, animations);
}

const dejaVues = new WeakSet<Element>();

/** Prépare et observe chaque grande figure de métier de la page. */
export function animerFiguresMetier(racine: ParentNode = document): void {
  if (!JOUER_EN_MOUVEMENT_REDUIT && !mouvementPermis()) return;
  racine.querySelectorAll('.fig-metier--grand .fig-metier__svg').forEach((fig) => {
    if (dejaVues.has(fig)) return;
    dejaVues.add(fig);
    lancer(fig, true);
    quandVisible(fig, (el) => lancer(el));
  });
}
