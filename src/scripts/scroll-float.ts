/*
 * Scroll Float (d'après React Bits, réécrit sur les titres existants) : les
 * lettres des titres de section de l'accueil montent et se posent au fil du
 * défilement — elles suivent la molette, dans les deux sens. Choix du
 * propriétaire, 2026-10-14.
 *
 * Le titre HTML n'est pas remplacé : son texte est découpé sur place, mot par
 * mot (un mot ne se coupe jamais en fin de ligne) puis lettre par lettre ; les
 * traits soulignés (SVG) et les retours à la ligne restent où ils sont.
 *
 * Adouci le 2026-10-14 (demande du propriétaire) : montée plus courte (60 %
 * au lieu de 120 %), étirement léger (1,3 au lieu de 2,3), sans rebond
 * (« power2.out » au lieu de « back.inOut(2) »).
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const TITRES = [
  '.decouverte__titre',
  '.bases__titre',
  '.ecosysteme__titre',
  '.chemin__titre',
  '.carrieres__titre',
  '.section-accueil__titre',
].join(', ');

/** Découpe le texte d'un titre en lettres, sans toucher au reste (SVG, <br>). */
function decouper(titre: HTMLElement): HTMLElement[] {
  const textes: Text[] = [];
  const marche = document.createTreeWalker(titre, NodeFilter.SHOW_TEXT, {
    acceptNode: (n) =>
      n.parentElement?.closest('svg') || !(n.textContent ?? '').trim()
        ? NodeFilter.FILTER_REJECT
        : NodeFilter.FILTER_ACCEPT,
  });
  while (marche.nextNode()) textes.push(marche.currentNode as Text);

  const lettres: HTMLElement[] = [];
  for (const t of textes) {
    const morceau = document.createDocumentFragment();
    for (const bout of (t.textContent ?? '').split(/(\s+)/)) {
      if (!bout) continue;
      if (/^\s+$/.test(bout)) {
        morceau.append(document.createTextNode(bout));
        continue;
      }
      const mot = document.createElement('span');
      mot.className = 'sf-mot';
      for (const c of bout) {
        const l = document.createElement('span');
        l.className = 'sf-lettre';
        l.textContent = c;
        mot.append(l);
        lettres.push(l);
      }
      morceau.append(mot);
    }
    t.replaceWith(morceau);
  }
  return lettres;
}

for (const titre of document.querySelectorAll<HTMLElement>(TITRES)) {
  const lettres = decouper(titre);
  if (!lettres.length) continue;
  gsap.fromTo(
    lettres,
    {
      willChange: 'opacity, transform',
      opacity: 0,
      yPercent: 60,
      scaleY: 1.3,
      scaleX: 0.9,
      transformOrigin: '50% 0%',
    },
    {
      duration: 1,
      ease: 'power2.out',
      opacity: 1,
      yPercent: 0,
      scaleY: 1,
      scaleX: 1,
      stagger: 0.03,
      scrollTrigger: {
        trigger: titre,
        start: 'center bottom+=50%',
        end: 'bottom bottom-=40%',
        scrub: true,
      },
    },
  );
}
