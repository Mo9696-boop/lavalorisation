/**
 * Les tuiles de dispositif, remises à la date du jour du NAVIGATEUR.
 *
 * Une page est construite un jour et lue des semaines plus tard : une tuile
 * « ouverte » au build peut être close quand le visiteur arrive. Chaque tuile
 * porte ses données (data-statut : statut, dates compactes, prochain appel) ;
 * ce module recalcule, avec les règles du site (lib/echeances.ts), son gris
 * (pas ouvert aujourd'hui) et sa phrase de statut. Idempotent : les pages qui
 * comptent les ouverts l'appellent avant de compter.
 */
import { decompacter, etatDe, isoFin, statutEnClair, type EcheanceCompacte } from '../lib/echeances';

type Donnees = ['actif' | 'suspendu' | 'clos', EcheanceCompacte[], string | null, (0 | 1)?];

export function mettreAJourTuiles(racine: ParentNode = document, aujourdhui = new Date()): void {
  racine.querySelectorAll<HTMLElement>('.tuile-dispo[data-statut]').forEach((t) => {
    let brut: Donnees;
    try {
      brut = JSON.parse(t.dataset.statut!);
    } catch {
      return;
    }
    const d = { statut: brut[0], echeances: brut[1].map(decompacter), prochainAppel: brut[2], vagues: brut[3] === 1 };
    const ouvert = etatDe(d, aujourdhui).etat === 'ouvert';
    t.classList.toggle('tuile-dispo--ferme', !ouvert);
    t.dataset.ouvert = ouvert ? '1' : '0';

    const s = statutEnClair(d, aujourdhui);
    let el = t.querySelector<HTMLElement>('.tuile-dispo__date');
    /* « Prochaine date non publiée » ne dit rien sur une tuile, répété sur
       toute la liste : la fiche le dit. */
    if (!s || s.genre === 'non-annonce' || s.genre === 'etape2') {
      el?.remove();
      return;
    }
    if (!el) {
      el = document.createElement('span');
      t.querySelector('.tuile-dispo__op, .tuile-dispo__nom')?.after(el);
    }
    /* Mêmes classes que le rendu du build (le style est scopé par Astro). */
    const scope = [...t.attributes].find((a) => a.name.startsWith('data-astro-cid-'));
    if (scope) el.setAttribute(scope.name, '');
    el.className = `tuile-dispo__date tuile-dispo__date--${s.genre}`;
    el.textContent = s.texte;
    el.hidden = false;
    if (s.cle) el.dataset.dateFin = isoFin(s.cle);
    else delete el.dataset.dateFin;
  });
}

/** Le nombre de dispositifs distincts ouverts aujourd'hui parmi les tuiles. */
export function compterTuilesOuvertes(racine: ParentNode = document): number {
  const ids = new Set<string>();
  racine.querySelectorAll<HTMLElement>('.tuile-dispo[data-ouvert="1"]').forEach((t) => ids.add(t.dataset.id ?? t.getAttribute('href') ?? ''));
  return ids.size;
}
