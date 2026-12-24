/** Nombres, montants et dates à la française. Module PUR. */
import type { Nb } from './modele.ts';

export const A_RENSEIGNER = 'À renseigner';
const nf = (max: number) => new Intl.NumberFormat('fr-FR', { maximumFractionDigits: max });
/** Intl met une espace fine insécable ; Archivo et Plex Mono la dessinent mal à l'impression : insécable simple. */
const propre = (s: string) => s.replace(/\u202f/g, '\u00a0').replace(/-/g, '\u2212');

export const nombre = (n: number, max = 0) => propre(nf(max).format(n));
export const euros = (n: Nb, max = 0) => (n === null ? A_RENSEIGNER : `${propre(nf(max).format(Math.abs(n) < 0.5 && max === 0 ? 0 : n))}\u00a0€`);
/** Compact, pour les axes : 12 k€, 1,2 M€. */
export function euroCourt(n: number): string {
  const a = Math.abs(n);
  if (a >= 999_500) return propre(`${nf(a >= 1e7 ? 0 : 1).format(n / 1e6)}\u00a0M€`);
  if (a >= 1000) return propre(`${nf(a < 10_000 ? 1 : 0).format(n / 1e3)}\u00a0k€`);
  return euros(n);
}
export const pourcent = (n: number, max = 0) => `${propre(nf(max).format(n))}\u00a0%`;

const dUtc = (iso: string) => new Date(`${iso.length === 7 ? `${iso}-01` : iso.slice(0, 10)}T00:00:00Z`);
const valide = (iso: string) => /^\d{4}-\d{2}(-\d{2})?/.test(iso);
export const dateLongue = (iso: string) => (valide(iso) ? dUtc(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).replace(/^1 /, '1er ') : '');
export const dateCourte = (iso: string) => (valide(iso) ? dUtc(iso).toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'UTC' }) : '');
export const jourMois = (iso: string) => dateLongue(iso).replace(/ \d{4}$/, '');
export const moisLong = (iso: string) => (valide(iso) ? dUtc(iso).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric', timeZone: 'UTC' }) : '');
export const moisCourt = (iso: string) => (valide(iso) ? dUtc(iso).toLocaleDateString('fr-FR', { month: 'short', year: '2-digit', timeZone: 'UTC' }) : '');
/** « Logiciel, dispositif » dans une phrase : « logiciel et dispositif ». */
export const typeDit = (t: string) => t.toLowerCase().replace(/, (?=[^,]*$)/, ' et ');
export const pluriel = (n: number, un: string, plusieurs = `${un}s`) => `${nombre(n)}\u00a0${Math.abs(n) < 2 ? un : plusieurs}`;
export const majuscule = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** Espaces insécables du français : pas de « : » ni de guillemet seul en bout de ligne. */
export const typo = (t: string) => t.replace(/ ([:;!?»%€])/g, '\u00a0$1').replace(/«[ \u00a0]?/g, '«\u00a0');

/** Un pas d'axe rond (1, 2, 2,5 ou 5 × 10ⁿ) et les graduations qui couvrent [min, max]. */
export function graduations(min: number, max: number, n = 5): number[] {
  const etendue = max - min || 1;
  const brut = etendue / n;
  const p = 10 ** Math.floor(Math.log10(brut));
  const pas = [1, 2, 2.5, 5, 10].map((x) => x * p).find((x) => x >= brut)!;
  const out: number[] = [];
  for (let v = Math.floor(min / pas) * pas; v <= Math.ceil(max / pas) * pas + pas / 1e6; v += pas) out.push(Math.round(v * 1e6) / 1e6);
  return out;
}
