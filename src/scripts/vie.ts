/*
 * « Vie » de l'accueil — essai du 2026-10-14 (voir src/styles/vie.css).
 * Ne fait rien si <html> ne porte pas data-vie.
 *
 * Les mouvements passent par l'API Web Animations (element.animate) : ils se
 * jouent une seule fois, y compris en « mouvement réduit », comme le veut la
 * règle du propriétaire (« les petites figures se jouent quand même une
 * fois ; rien ne défile en boucle »). La feuille globale, qui coupe les
 * animations CSS en mouvement réduit, ne les touche pas.
 */
if (document.documentElement.hasAttribute('data-vie')) {
  /* --- 2. Barre de progression --------------------------------------- */
  const barre = document.createElement('div');
  barre.className = 'vie-progression';
  barre.setAttribute('aria-hidden', 'true');
  document.body.append(barre);
  let attente = false;
  const avancer = () => {
    attente = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    barre.style.setProperty('--vie-avance', String(max > 0 ? Math.min(1, scrollY / max) : 0));
  };
  addEventListener(
    'scroll',
    () => {
      if (!attente) {
        attente = true;
        requestAnimationFrame(avancer);
      }
    },
    { passive: true },
  );
  addEventListener('resize', avancer);
  avancer();

  /* --- 3. Apparitions au défilement ---------------------------------- */
  /* Titres, chapôs, puces, paragraphes et cartes des sections, hors haut de
     page et hors figures animées (leur fondu ne supporte pas l'opacité). */
  const CIBLES = [
    /* Les titres de section ont leur propre effet (scroll-float.ts). */
    'main > section:not(.accueil) .chapo-section',
    'main > section:not(.accueil) .decouverte__accroche',
    'main > section:not(.accueil) .decouverte__questions li',
    'main > section:not(.accueil) .decouverte__recit > p',
    'main > section:not(.accueil) .presse',
    'main > section:not(.accueil) .ecofams > li',
    'main > section:not(.accueil) .bases__relais-bloc',
  ].join(', ');
  const elements = [...document.querySelectorAll<HTMLElement>(CIBLES)].filter(
    (el) => !el.querySelector('video') && el.getBoundingClientRect().top > innerHeight * 0.9,
  );
  for (const el of elements) el.classList.add('vie-attente');

  const vus = new IntersectionObserver(
    (entrees) => {
      /* Ceux qui entrent ensemble partent en cascade (80 ms d'écart). */
      const visibles = entrees.filter((e) => e.isIntersecting).map((e) => e.target as HTMLElement);
      visibles.forEach((el, i) => {
        vus.unobserve(el);
        const anim = el.animate(
          [
            { opacity: 0, transform: 'translateY(24px)' },
            { opacity: 1, transform: 'none' },
          ],
          { duration: 600, delay: Math.min(i, 6) * 80, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' },
        );
        el.classList.remove('vie-attente');
        anim.addEventListener('finish', () => anim.cancel());
      });
    },
    { rootMargin: '0px 0px -8% 0px' },
  );
  for (const el of elements) vus.observe(el);

  /* --- 4. Les nombres qui comptent ----------------------------------- */
  /* Le premier nœud texte de l'élément doit être un entier : « 435 », « 66 ».
     Le texte final reste celui de la page (rien n'est inventé ni arrondi). */
  const NOMBRES = '.bases__relais-n, .ecofam__n';
  const compteurs = new IntersectionObserver(
    (entrees) => {
      for (const e of entrees) {
        if (!e.isIntersecting) continue;
        compteurs.unobserve(e.target);
        const noeud = [...e.target.childNodes].find(
          (n) => n.nodeType === Node.TEXT_NODE && /^\s*\d+\s*$/.test(n.textContent ?? ''),
        );
        if (!noeud) continue;
        const final = noeud.textContent!;
        const cible = Number(final.trim());
        const debut = performance.now();
        const DUREE = 1200;
        const pas = (t: number) => {
          const p = Math.min(1, (t - debut) / DUREE);
          const ease = 1 - Math.pow(1 - p, 3);
          noeud.textContent = p < 1 ? String(Math.round(cible * ease)) : final;
          if (p < 1) requestAnimationFrame(pas);
        };
        requestAnimationFrame(pas);
      }
    },
    { threshold: 0.6 },
  );
  for (const el of document.querySelectorAll(NOMBRES)) compteurs.observe(el);
}
