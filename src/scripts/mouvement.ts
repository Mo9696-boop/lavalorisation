/**
 * Mouvement — le module partagé, importé UNE fois par src/layouts/Base.astro.
 * Voir DESIGN.md, « Mouvement », et systeme.css (primitives 1 et 2).
 *
 * Les classes posées sur <html> par le script bloquant du <head> (Base.astro) :
 *   html.js         le JavaScript tourne
 *   html.mouvement  le JavaScript tourne ET le visiteur accepte le mouvement
 *                   (prefers-reduced-motion: no-preference). Retirée / reposée
 *                   en direct si le réglage change.
 *
 * RÈGLE : tout état de départ masqué (opacité 0, trait non tracé, décalage)
 * s'écrit SOUS `html.mouvement`, jamais sous `.js` seul, jamais sans classe.
 * Sans JS ou en mouvement réduit, le contenu est donc toujours affiché.
 *
 * --- Le trait de crayon ------------------------------------------------------
 *   <path d="…" pathLength="1" data-trace />
 *   <path d="…" pathLength="1" data-trace style="--i:2" />  retard : 2 × --d-pas
 * Un SEUL IntersectionObserver pour tout le site. À l'entrée dans l'écran, le
 * trait reçoit la classe `est-trace` (sur le trait lui-même) et n'est plus
 * observé : il se dessine une fois. Les traits ajoutés plus tard au DOM
 * s'enregistrent avec `observerTraits(racine)`.
 *
 * --- Pour les autres scripts --------------------------------------------------
 *   import { mouvementPermis, quandVisible, retracer } from '../scripts/mouvement';
 *   mouvementPermis()          → booléen, lu à l'instant (suit le réglage)
 *   quandVisible(el, rappel)   → rappel(el) une fois, à l'entrée dans l'écran,
 *                                 sur le MÊME observateur ; renvoie une fonction
 *                                 d'annulation
 *   retracer(el)               → redessine un trait déjà tracé (changement
 *                                 d'état : un stade qui avance)
 *   observerTraits(racine)     → enregistre les [data-trace] d'un fragment ajouté
 */

const racineHtml = document.documentElement;

/** Vrai quand le visiteur accepte le mouvement (classe posée dans le <head>). */
export function mouvementPermis(): boolean {
  return racineHtml.classList.contains('mouvement');
}

type Rappel = (el: Element) => void;
const rappels = new WeakMap<Element, Rappel>();

/*
 * Marge basse négative : un trait se dessine quand il est franchement entré,
 * pas quand il affleure le bas de l'écran. Seuil 0 : un trait horizontal a une
 * boîte de 2 px de haut, un seuil en proportion ne se déclencherait jamais
 * de façon fiable.
 */
const observateur: IntersectionObserver | null =
  'IntersectionObserver' in window
    ? new IntersectionObserver(
        (entrees) => {
          for (const entree of entrees) {
            if (!entree.isIntersecting) continue;
            const el = entree.target;
            observateur?.unobserve(el);
            const rappel = rappels.get(el);
            rappels.delete(el);
            rappel?.(el);
          }
        },
        { rootMargin: '0px 0px -12% 0px', threshold: 0 },
      )
    : null;

/**
 * Appelle `rappel(el)` une seule fois, quand `el` entre dans l'écran.
 * Sans IntersectionObserver, l'appel est immédiat. Renvoie une annulation.
 */
export function quandVisible(el: Element, rappel: Rappel): () => void {
  if (!observateur) {
    rappel(el);
    return () => {};
  }
  rappels.set(el, rappel);
  observateur.observe(el);
  return () => {
    rappels.delete(el);
    observateur.unobserve(el);
  };
}

const tracer: Rappel = (el) => el.classList.add('est-trace');

/** Enregistre chaque [data-trace] encore non tracé sous `racine`. */
export function observerTraits(racine: ParentNode = document): void {
  racine.querySelectorAll('[data-trace]:not(.est-trace)').forEach((el) => {
    if (rappels.has(el)) return;
    quandVisible(el, tracer);
  });
}

/**
 * Redessine un trait déjà tracé. Sans mouvement, ne fait rien : le trait reste
 * affiché, tracé.
 */
export function retracer(el: Element): void {
  if (!mouvementPermis()) return;
  const style = (el as HTMLElement | SVGElement).style;
  // Retour à « non tracé » SANS transition (sinon le trait s'efface à
  // l'envers), puis calcul forcé du style avant de reposer la classe : sans
  // cela le navigateur fusionne les deux changements et rien ne se dessine.
  style.transition = 'none';
  el.classList.remove('est-trace');
  void el.getBoundingClientRect();
  style.transition = '';
  el.classList.add('est-trace');
}

observerTraits();

/*
 * Surlignage croisé : l'Échelle émet `lv:stade` ({ stade: N | null }) ; on
 * le recopie dans `data-stade-actif` sur <html>. Le style (systeme.css,
 * « Surlignage croisé ») ne touche que les [data-stade] d'un
 * [data-stade-groupe].
 */
document.addEventListener('lv:stade', (e) => {
  const stade = (e as CustomEvent<{ stade: number | null }>).detail?.stade;
  if (stade == null) delete racineHtml.dataset.stadeActif;
  else racineHtml.dataset.stadeActif = String(stade);
});
