/**
 * Une page est construite un jour, lue un autre : une date affichée « à venir »
 * au build peut être passée quand le visiteur arrive. Ce module retire, avec la
 * date du jour du NAVIGATEUR, tout élément marqué `data-date-fin="AAAA-MM-JJ"`
 * dont ce dernier jour est derrière nous.
 *
 *   <span data-date-fin="2026-11-30">Clôture · nov. 2026</span>
 *
 * Un élément peut porter `data-si-passee="masquer"` (défaut) ou `"retirer"`.
 */
import { debutDuJour } from '../lib/echeances';

const jour = (iso: string) => {
  const [a, m, j] = iso.split('-').map(Number);
  return new Date(a, (m ?? 1) - 1, j ?? 1);
};

export function masquerDatesPassees(racine: ParentNode = document, aujourdhui = new Date()): void {
  const auj = debutDuJour(aujourdhui);
  racine.querySelectorAll<HTMLElement>('[data-date-fin]').forEach((el) => {
    const fin = el.dataset.dateFin;
    if (!fin || jour(fin) >= auj) return;
    if (el.dataset.siPassee === 'retirer') el.remove();
    else el.hidden = true;
  });
}
