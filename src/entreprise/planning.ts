/** Ce que le planning dit d'un coup d'œil, et son export vers un agenda. Module PUR. */
import type { StatutTache } from './modele.ts';
import { versIso, type Plan, type Prevue } from './calendrier.ts';

export const enRetard = (x: Prevue, auj: number) => x.tache.statut !== 'fait' && x.fin < auj;

export type Groupe = 'retard' | 'semaine' | 'mois' | 'plus-tard' | 'fait';
export const GROUPES: Record<Groupe, string> = { retard: 'En retard', semaine: 'Dans les sept jours', mois: 'Dans le mois', 'plus-tard': 'Plus tard', fait: 'Terminé' };
/** Une tâche déjà commencée compte pour cette semaine. */
export function groupeDe(x: Prevue, auj: number): Groupe {
  if (x.tache.statut === 'fait') return 'fait';
  if (enRetard(x, auj)) return 'retard';
  return x.debut < auj + 7 ? 'semaine' : x.debut < auj + 30 ? 'mois' : 'plus-tard';
}
export function pointPlan(plan: Plan, auj: number) {
  const reste = plan.prevues.filter((x) => x.tache.statut !== 'fait');
  return {
    retards: reste.filter((x) => enRetard(x, auj)).length,
    semaine: reste.filter((x) => groupeDe(x, auj) === 'semaine').length,
    jalon: reste.filter((x) => x.tache.type === 'jalon').sort((a, b) => a.debut - b.debut)[0] ?? null,
  };
}
/** Les prochaines choses à faire : le retard d'abord, puis par date. */
export const aVenir = (plan: Plan, n: number) => plan.prevues.filter((x) => x.tache.statut !== 'fait').sort((a, b) => a.debut - b.debut || a.fin - b.fin).slice(0, n);

export const COLONNES: StatutTache[] = ['a-faire', 'en-cours', 'bloque', 'fait'];

/** Un fichier .ics (RFC 5545) : une journée entière ou une période par tâche, fin exclue. */
export function icsDuPlan(plan: Plan, projet: string, maintenant = new Date()): string {
  const net = (s: string) => s.replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/([,;])/g, '\\$1');
  const jour = (j: number) => versIso(j).replace(/-/g, '');
  const tampon = maintenant.toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  /* Une ligne ne dépasse pas 75 octets : on coupe par caractères entiers. */
  const plier = (l: string) => { const o: string[] = []; let c = ''; let n = 0; for (const x of l) { const k = new TextEncoder().encode(x).length; if (n + k > 74) { o.push(c); c = ' '; n = 1; } c += x; n += k; } return [...o, c].join('\r\n'); };
  const evenements = plan.prevues.filter((x) => x.tache.statut !== 'fait').flatMap((x) => [
    'BEGIN:VEVENT', `UID:${x.tache.id}@lavalorisation.com`, `DTSTAMP:${tampon}`, `DTSTART;VALUE=DATE:${jour(x.debut)}`, `DTEND;VALUE=DATE:${jour(x.fin + 1)}`,
    `SUMMARY:${net(x.tache.titre || 'Sans titre')}`, ...(x.tache.description ? [`DESCRIPTION:${net(x.tache.description)}`] : []), 'TRANSP:TRANSPARENT', 'END:VEVENT']);
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//LaValorisation.com//Planning//FR', `X-WR-CALNAME:${net(projet || 'Mon projet')}`, ...evenements, 'END:VCALENDAR', ''].map(plier).join('\r\n');
}
