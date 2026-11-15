/**
 * Le lecteur des démonstrations d’outil (src/components/ressources/DemoOutil.astro).
 *
 * Le balisage porte UNE image par étape, chacune déjà dans son état final :
 * sans ce script, la planche est complète. Le script ne fait que deux choses :
 *  - basculer entre la PLANCHE (toutes les images) et le LECTEUR (une fenêtre) ;
 *  - dans le lecteur, rejouer chaque geste : l’image part de son état d’avant
 *    (les éléments `[data-nouveau]` masqués, la saisie vide), le curseur va
 *    sur la cible (`[data-cible]`), tape ou presse, puis le résultat apparaît.
 *
 * Mouvement accepté : lecteur, joué une fois à l’arrivée dans l’écran, puis
 * arrêt sur l’image finale. Mouvement réduit : la planche, et l’animation
 * seulement si le visiteur la demande (« Voir l’animation »).
 * Toujours : Pause, Rejouer, rail cliquable, flèches du clavier, glisser.
 */
import { mouvementPermis } from './mouvement';

const ANNULE = Symbol('annule');

export function initialiserDemos(racine: ParentNode = document): void {
  racine.querySelectorAll<HTMLElement>('[data-demo]:not([data-pret])').forEach(initialiser);
}

function initialiser(demo: HTMLElement) {
  demo.dataset.pret = '';
  const cadres = Array.from(demo.querySelectorAll<HTMLElement>('[data-cadre]'));
  const pas = Array.from(demo.querySelectorAll<HTMLButtonElement>('[data-pas]'));
  const n = cadres.length;
  if (n === 0) return;

  const commandes = demo.querySelector<HTMLElement>('[data-commandes]');
  const boutonJouer = demo.querySelector<HTMLButtonElement>('[data-jouer]');
  const libelleJouer = demo.querySelector<HTMLElement>('[data-jouer-libelle]');
  const boutonRejouer = demo.querySelector<HTMLButtonElement>('[data-rejouer]');
  const boutonPlanche = demo.querySelector<HTMLButtonElement>('[data-planche]');
  const rail = demo.querySelector<HTMLElement>('[data-rail]');
  const progression = demo.querySelector<HTMLElement>('[data-progression]');
  const scene = demo.querySelector<HTMLElement>('[data-scene]');
  const curseur = demo.querySelector<SVGElement>('[data-curseur]');
  const annonce = demo.querySelector<HTMLElement>('[data-annonce]');
  if (commandes) commandes.hidden = false;

  /* Le texte complet de chaque saisie, lu une fois (le script le vide puis le retape). */
  const saisies = new Map<HTMLElement, string>();
  demo.querySelectorAll<HTMLElement>('[data-taper]').forEach((el) => saisies.set(el, el.dataset.taper ?? ''));

  let mode: 'planche' | 'lecteur' = 'planche';
  let courant = 0;
  let enLecture = false;
  let fini = false;
  let jeton = 0;

  const attendre = (ms: number, t: number) =>
    new Promise<void>((ok, ko) =>
      setTimeout(() => (t === jeton ? ok() : ko(ANNULE)), ms),
    );

  function libeller() {
    demo.classList.toggle('est-en-lecture', enLecture);
    if (!libelleJouer) return;
    if (mode === 'planche') libelleJouer.textContent = "Voir l’animation";
    else libelleJouer.textContent = enLecture ? 'Pause' : 'Lecture';
  }

  function changerMode(m: 'planche' | 'lecteur') {
    mode = m;
    demo.classList.toggle('demo--planche', m === 'planche');
    demo.classList.toggle('demo--lecteur', m === 'lecteur');
    boutonPlanche?.setAttribute('aria-pressed', String(m === 'planche'));
    if (m === 'planche') {
      arreter();
      cadres.forEach(finir);
    }
    libeller();
  }

  /** L’image k, dans son état final. */
  function finir(c: HTMLElement) {
    c.querySelectorAll('.est-avant, .est-attente, .est-presse').forEach((el) =>
      el.classList.remove('est-avant', 'est-attente', 'est-presse'),
    );
    c.querySelectorAll<HTMLElement>('[data-taper]').forEach((el) => (el.textContent = saisies.get(el) ?? ''));
  }

  function montrer(k: number) {
    courant = k;
    cadres.forEach((c, i) => c.classList.toggle('est-actif', i === k));
    pas.forEach((p, i) => {
      if (i === k) p.setAttribute('aria-current', 'step');
      else p.removeAttribute('aria-current');
      p.classList.toggle('est-passe', i < k);
    });
    progression?.style.setProperty('--avance', String((k + 1) / n));
    const titre = pas[k]?.querySelector('.demo__pas-titre')?.textContent ?? '';
    const bulle = cadres[k].querySelector('.fen__bulle')?.textContent?.replace(/^\s*\d+/, '').trim() ?? '';
    if (annonce) annonce.textContent = `Étape ${k + 1} sur ${n} : ${titre}. ${bulle}`;
  }

  function placerCurseur(c: HTMLElement, vers?: HTMLElement | null) {
    if (!scene || !curseur) return;
    const s = scene.getBoundingClientRect();
    const cible = vers ?? c.querySelector<HTMLElement>('[data-cible]') ?? c.querySelector<HTMLElement>('.fen__page');
    if (!cible) return;
    const r = cible.getBoundingClientRect();
    const x = r.left - s.left + Math.min(r.width * 0.55, r.width - 8);
    const y = r.top - s.top + r.height * 0.55;
    curseur.style.setProperty('--cx', `${Math.round(x)}px`);
    curseur.style.setProperty('--cy', `${Math.round(y)}px`);
  }

  /** Rejoue le geste de l’image k, de son état d’avant à son état final. */
  async function jouerEtape(k: number, t: number) {
    const c = cadres[k];
    const nouveaux = Array.from(c.querySelectorAll<HTMLElement>('[data-nouveau]'));
    const bulle = c.querySelector<HTMLElement>('.fen__bulle');
    const cible = c.querySelector<HTMLElement>('[data-cible]');
    const frappe = c.querySelector<HTMLElement>('[data-taper]');
    const valeur = c.querySelector<HTMLElement>('[data-valeur]');
    const lecture = c.dataset.geste === 'lire' || c.dataset.geste === 'comparer';
    nouveaux.forEach((el) => el.classList.add('est-avant'));
    cible?.classList.add('est-attente');
    if (frappe) frappe.textContent = '';
    montrer(k);
    demo.classList.add('est-curseur');

    if (lecture) {
      /* Lire : la page s’affiche d’abord, puis le curseur montre la valeur. */
      await attendre(500, t);
      nouveaux.filter((el) => el !== bulle).forEach((el) => el.classList.remove('est-avant'));
      await attendre(400, t);
      placerCurseur(c);
      await attendre(800, t);
      cible?.classList.remove('est-attente');
      cible?.classList.add('est-presse');
      await attendre(220, t);
      cible?.classList.remove('est-presse');
      bulle?.classList.remove('est-avant');
      await attendre(dureeLegende(bulle), t);
      return;
    }

    placerCurseur(c);
    await attendre(800, t);
    cible?.classList.remove('est-attente');

    if (frappe) {
      const texte = saisies.get(frappe) ?? '';
      const pasMs = Math.min(70, 1400 / Math.max(texte.length, 1));
      demo.classList.add('est-frappe');
      for (let i = 1; i <= texte.length; i++) {
        frappe.textContent = texte.slice(0, i);
        await attendre(pasMs, t);
      }
      demo.classList.remove('est-frappe');
      await attendre(250, t);
    } else {
      cible?.classList.add('est-presse');
      curseur?.classList.add('est-presse');
      await attendre(220, t);
      cible?.classList.remove('est-presse');
      curseur?.classList.remove('est-presse');
    }

    await attendre(150, t);
    nouveaux.filter((el) => el !== bulle).forEach((el) => el.classList.remove('est-avant'));
    /* Le résultat apparu : le curseur va le montrer. */
    if (valeur && valeur !== cible) placerCurseur(c, valeur);
    await attendre(400, t);
    bulle?.classList.remove('est-avant');
    await attendre(dureeLegende(bulle), t);
  }

  /** Le temps de lire la légende : ~60 ms par signe, jamais moins de 3,5 s. */
  function dureeLegende(bulle: HTMLElement | null) {
    const texte = bulle?.textContent?.replace(/\s+/g, ' ').trim() ?? '';
    return Math.max(3500, Math.min(9000, texte.length * 60));
  }

  async function lire(depuis: number, une = false) {
    const t = ++jeton;
    cadres.forEach(finir);
    enLecture = true;
    fini = false;
    libeller();
    try {
      for (let k = depuis; k < n; k++) {
        await jouerEtape(k, t);
        if (une) break;
      }
      fini = !une || depuis === n - 1;
    } catch (e) {
      if (e !== ANNULE) throw e;
      return;
    }
    enLecture = false;
    demo.classList.remove('est-curseur');
    libeller();
  }

  function arreter() {
    jeton++;
    enLecture = false;
    demo.classList.remove('est-curseur', 'est-frappe');
    cadres.forEach(finir);
    libeller();
  }

  /** Aller à une étape sans animation (glisser, clavier rapide). */
  function allerA(k: number) {
    arreter();
    if (mode !== 'lecteur') changerMode('lecteur');
    montrer(Math.max(0, Math.min(n - 1, k)));
  }

  boutonJouer?.addEventListener('click', () => {
    if (mode === 'planche') {
      changerMode('lecteur');
      lire(0);
    } else if (enLecture) {
      arreter();
    } else {
      lire(fini ? 0 : courant);
    }
  });
  boutonRejouer?.addEventListener('click', () => {
    if (mode !== 'lecteur') changerMode('lecteur');
    lire(0);
  });
  boutonPlanche?.addEventListener('click', () => {
    if (mode === 'planche') {
      changerMode('lecteur');
      montrer(courant);
    } else changerMode('planche');
  });

  pas.forEach((p, i) => {
    p.addEventListener('click', () => {
      arreter();
      if (mode !== 'lecteur') changerMode('lecteur');
      lire(i, true);
    });
    p.addEventListener('keydown', (e) => {
      let k: number | null = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') k = Math.min(n - 1, i + 1);
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') k = Math.max(0, i - 1);
      else if (e.key === 'Home') k = 0;
      else if (e.key === 'End') k = n - 1;
      if (k === null) return;
      e.preventDefault();
      allerA(k);
      pas[k].focus();
    });
  });

  /* Glisser le long du rail : l’image suit le doigt ou la souris. */
  if (rail) {
    let depart: number | null = null;
    let glisse = false;
    const sous = (x: number) =>
      pas.findIndex((p) => {
        const r = p.getBoundingClientRect();
        return x >= r.left && x <= r.right;
      });
    rail.addEventListener('pointerdown', (e) => {
      depart = e.clientX;
      glisse = false;
    });
    rail.addEventListener('pointermove', (e) => {
      if (depart === null) return;
      if (!glisse && Math.abs(e.clientX - depart) < 10) return;
      if (!glisse) {
        glisse = true;
        rail.setPointerCapture(e.pointerId);
      }
      const i = sous(e.clientX);
      if (i >= 0 && i !== courant) allerA(i);
    });
    const lacher = () => {
      depart = null;
      glisse = false;
    };
    rail.addEventListener('pointerup', lacher);
    rail.addEventListener('pointercancel', lacher);
  }

  /* Départ. */
  if (mouvementPermis()) {
    changerMode('lecteur');
    montrer(0);
    /* Figée sur l’état d’avant du premier geste, jusqu’à l’entrée dans l’écran. */
    const c0 = cadres[0];
    c0.querySelectorAll<HTMLElement>('[data-nouveau]').forEach((el) => el.classList.add('est-avant'));
    c0.querySelectorAll<HTMLElement>('[data-taper]').forEach((el) => (el.textContent = ''));
    /* Départ quand la moitié de la fenêtre est à l’écran (ou, si elle est plus
       haute que l’écran, quand elle en occupe la moitié). */
    const regard = scene ?? demo;
    const demarrer = () => {
      if (mode === 'lecteur' && !enLecture && courant === 0 && !fini) lire(0);
    };
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        (entrees) => {
          const e = entrees[0];
          if (!e?.isIntersecting) return;
          const assez =
            e.intersectionRatio >= 0.5 || e.intersectionRect.height >= window.innerHeight * 0.5;
          if (!assez) return;
          obs.disconnect();
          demarrer();
        },
        { threshold: [0, 0.25, 0.5, 0.75, 1] },
      );
      obs.observe(regard);
    } else demarrer();
  } else {
    changerMode('planche');
    montrer(0);
  }

  /* Le réglage change pendant la visite : on s’arrête net, sur l’image finale. */
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener?.('change', (e) => {
    if (e.matches) changerMode('planche');
  });
}
