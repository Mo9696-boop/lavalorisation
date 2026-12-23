/**
 * Feuille de route — dates, dépendances, chemin des retards. Module PUR.
 *
 * Une tâche commence au plus tard de deux dates : sa date souhaitée, et le
 * lendemain de la fin de toutes les tâches dont elle dépend. Retarder une
 * tâche décale donc ce qui en dépend, et rien d'autre. Les dates sont en jours
 * calendaires (UTC, pour qu'un changement d'heure ne déplace rien).
 */
import type { Projet, Tache } from './modele.ts';

const JOUR = 86_400_000;
export const versJour = (iso: string): number => Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10) || 1) / JOUR;
export const versIso = (j: number): string => new Date(j * JOUR).toISOString().slice(0, 10);

export interface Prevue {
  tache: Tache;
  /** Jours depuis 1970 ; fin incluse. */
  debut: number;
  fin: number;
  /** Jours de décalage imposés par les dépendances. */
  retard: number;
  /** Tâches non terminées dont elle dépend directement. */
  attend: string[];
  enCycle: boolean;
}
export interface Plan {
  prevues: Prevue[];
  parId: Map<string, Prevue>;
  /** Les boucles : suites d'identifiants qui dépendent les uns des autres. */
  cycles: string[][];
  debut: number;
  fin: number;
}

/** Les boucles de dépendances (recherche en profondeur, une boucle citée une fois). */
export function trouverCycles(taches: Tache[]): string[][] {
  const parId = new Map(taches.map((t) => [t.id, t]));
  const etat = new Map<string, 1 | 2>();
  const cycles: string[][] = [];
  const pile: string[] = [];
  const visiter = (id: string) => {
    etat.set(id, 1);
    pile.push(id);
    for (const d of parId.get(id)!.dependances) {
      if (!parId.has(d)) continue;
      if (etat.get(d) === 1) cycles.push(pile.slice(pile.indexOf(d)));
      else if (!etat.has(d)) visiter(d);
    }
    pile.pop();
    etat.set(id, 2);
  };
  for (const t of taches) if (!etat.has(t.id)) visiter(t.id);
  return cycles;
}

/** Ajouter la dépendance `vers` à la tâche `id` créerait-il une boucle ? */
export function creeraitCycle(taches: Tache[], id: string, vers: string): boolean {
  if (id === vers) return true;
  return trouverCycles(taches.map((t) => (t.id === id ? { ...t, dependances: [...t.dependances, vers] } : t))).length > trouverCycles(taches).length;
}

export function planifier(taches: Tache[], origine: string): Plan {
  const cycles = trouverCycles(taches);
  const enCycle = new Set(cycles.flat());
  const parIdT = new Map(taches.map((t) => [t.id, t]));
  const parId = new Map<string, Prevue>();
  const calculer = (t: Tache): Prevue => {
    const deja = parId.get(t.id);
    if (deja) return deja;
    const souhaite = versJour(t.debut || `${origine}-01`);
    const duree = t.type === 'jalon' ? 0 : Math.max(1, t.duree);
    let debut = souhaite;
    const attend: string[] = [];
    if (enCycle.has(t.id)) {
      /* Dans une boucle, aucune date ne peut être déduite : on garde la date souhaitée et on le signale. */
      const p: Prevue = { tache: t, debut, fin: debut + Math.max(0, duree - 1), retard: 0, attend: [], enCycle: true };
      parId.set(t.id, p);
      return p;
    }
    for (const d of t.dependances) {
      const amont = parIdT.get(d);
      if (!amont) continue;
      const pa = calculer(amont);
      debut = Math.max(debut, pa.fin + (t.type === 'jalon' ? 0 : 1));
      if (amont.statut !== 'fait') attend.push(d);
    }
    const p: Prevue = { tache: t, debut, fin: debut + Math.max(0, duree - 1), retard: debut - souhaite, attend, enCycle: false };
    parId.set(t.id, p);
    return p;
  };
  const prevues = taches.map(calculer);
  return {
    prevues,
    parId,
    cycles,
    debut: prevues.length ? Math.min(...prevues.map((p) => p.debut)) : versJour(`${origine}-01`),
    fin: prevues.length ? Math.max(...prevues.map((p) => p.fin)) : versJour(`${origine}-01`),
  };
}

/** Le numéro du mois de simulation (1 = premier mois) où tombe un jour ; peut sortir de 1..36. */
export function moisDeSimulation(jour: number, debutSimulation: string): number {
  const iso = versIso(jour);
  return (+iso.slice(0, 4) - +debutSimulation.slice(0, 4)) * 12 + (+iso.slice(5, 7) - +debutSimulation.slice(5, 7)) + 1;
}
/** Le premier jour du mois n de la simulation. */
export function jourDuMois(n: number, debutSimulation: string): number {
  return Date.UTC(+debutSimulation.slice(0, 4), +debutSimulation.slice(5, 7) - 2 + n, 1) / JOUR;
}

/**
 * Le plan avec un développement plus long de `mois` mois : la dernière tâche
 * « Technologie » non terminée est allongée, et tout ce qui en dépend suit.
 */
export function planAvecRetard(p: Projet, mois: number): { plan: Plan; decales: { titre: string; jours: number; jalon: boolean }[] } {
  const base = planifier(p.taches, p.finance.debut);
  const tech = base.prevues.filter((x) => x.tache.categorie === 'technologie' && x.tache.type === 'tache' && x.tache.statut !== 'fait');
  if (mois === 0 || tech.length === 0) return { plan: base, decales: [] };
  const derniere = tech.reduce((a, b) => (b.fin > a.fin ? b : a));
  const taches = p.taches.map((t) => (t.id === derniere.tache.id ? { ...t, duree: Math.max(1, t.duree + Math.round(mois * 30.4)) } : t));
  const plan = planifier(taches, p.finance.debut);
  const decales = plan.prevues
    .map((x) => ({ titre: x.tache.titre, jours: x.fin - base.parId.get(x.tache.id)!.fin, jalon: x.tache.type === 'jalon' }))
    .filter((x) => x.jours !== 0);
  return { plan, decales };
}

/** Avancement : tâches faites sur tâches prévues. Rien d'autre (ce n'est pas une chance de réussite). */
export function avancement(taches: Tache[]): { faites: number; total: number; pct: number | null } {
  const total = taches.length;
  const faites = taches.filter((t) => t.statut === 'fait').length;
  return { faites, total, pct: total ? Math.round((faites / total) * 100) : null };
}
