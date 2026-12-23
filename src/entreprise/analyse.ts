/**
 * Les analyses de pilotage, toutes tirées de finance.ts. Module PUR, couvert
 * par tests/entreprise/analyse.test.ts.
 *
 *  - indicateurs : ce que montre le haut du tableau de bord ;
 *  - profil      : ce que le dossier documente, dimension par dimension. Une
 *                  part de points renseignés, JAMAIS une chance de réussite ;
 *  - tornade     : l'effet d'un même écart sur chaque hypothèse ;
 *  - tirages     : des centaines de scénarios dans les plages du porteur ;
 *  - grille      : prix × volume ;
 *  - ameliorations : des décisions chiffrées sur ses propres données ;
 *  - tours       : la dilution, tour après tour.
 */
import { horsRecherche } from './nature.ts';
import { LEVIERS_NEUTRES, type Incertitude, type Leviers, type Membre, type Nb, type Projet, type Tour } from './modele.ts';
import { appliquer, simuler, tailleMarche, type Entree, type Inclure, type Resultat } from './finance.ts';
import type { CleModule } from './reference.ts';

export const leviers = (l: Partial<Leviers>): Leviers => ({ ...LEVIERS_NEUTRES, recrutements: {}, ...l });

/* ------------------------------------------------------------------ */
/* Indicateurs                                                          */
/* ------------------------------------------------------------------ */

export interface Indicateurs {
  /** Décaissements − ventes encaissées, moyenne des six premiers mois où l'on dépense. */
  consommation: number;
  /** Mois complets avant la trésorerie négative ; null : aucune rupture sur 36 mois. */
  autonomie: number | null;
  /** Premier mois à partir duquel les ventes encaissées couvrent les dépenses courantes jusqu'à la fin. */
  equilibre: number | null;
  ca: number;
  depenses: number;
}
export function indicateurs(r: Resultat): Indicateurs {
  const premiers = r.mois.slice(0, 6);
  let equilibre: number | null = null;
  if (r.mois.some((m) => m.encaisse > 0))
    for (let i = r.mois.length - 1; i >= 0; i--) {
      if (r.mois[i].fluxOperationnel < -0.005) break;
      if (r.mois[i].encaisse > 0) equilibre = r.mois[i].m;
    }
  return {
    consommation: Math.max(0, premiers.reduce((s, m) => s + m.decaissements - m.encaisse, 0) / premiers.length),
    autonomie: r.rupture === null ? null : r.rupture - 1,
    equilibre,
    ca: r.mois.reduce((s, m) => s + m.facture, 0),
    depenses: r.mois.reduce((s, m) => s + m.decaissements, 0),
  };
}
/** Y a-t-il de quoi tracer une trésorerie ? */
export const aDesChiffres = (p: Projet, r: Resultat) => p.finance.tresorerieInitiale !== null || r.mois.some((m) => m.encaissements || m.decaissements);

/* ------------------------------------------------------------------ */
/* Profil du dossier                                                    */
/* ------------------------------------------------------------------ */

export interface Point { nom: string; fait: boolean; module: CleModule }
export interface Dimension { nom: string; court: string; module: CleModule; points: Point[]; pct: number }
export function profil(p: Projet): Dimension[] {
  const r = p.resultat;
  const s = p.segments.find((x) => x.id === p.segmentPrincipal) ?? p.segments[0];
  const t = tailleMarche(p);
  const d = (nom: string, court: string, module: CleModule, points: [string, boolean, CleModule?][]): Dimension => {
    const l = points.map(([n, fait, m]) => ({ nom: n, fait, module: m ?? module }));
    return { nom, court, module, points: l, pct: Math.round((l.filter((x) => x.fait).length / l.length) * 100) };
  };
  return [
    d(horsRecherche(p) ? 'Produit' : 'Technologie', horsRecherche(p) ? 'Produit' : 'Technologie', 'science', [[horsRecherche(p) ? 'Projet décrit' : 'Résultat décrit', !!r.description], horsRecherche(p) ? ['Problème écrit', !!r.probleme] : ['Niveau TRL choisi', r.trl !== null], ['Preuve de concept obtenue', r.preuveConcept === 'oui'], ['Prototype disponible', r.prototype === 'oui'], ['Incertitudes écrites', !!r.incertitudes]]),
    d('Clients', 'Clients', 'besoin', [['Un groupe de clients décrit', !!s?.nom], ['Son besoin écrit', !!s?.besoin], ['Acheteur identifié', !!s?.acheteur], ['Cinq entretiens menés', p.entretiens.length >= 5, 'clients'], ['Une hypothèse soutenue par le terrain', p.hypotheses.some((h) => h.statut === 'soutenue'), 'clients']]),
    d('Marché', 'Marché', 'marche', [['Taille du marché estimée', t.accessible !== null], ['Source de l’estimation notée', !!p.marche.source], ['Deux solutions existantes comparées', p.concurrents.length >= 2], ['Proposition de valeur écrite', !!(p.proposition.segment && p.proposition.benefice && p.proposition.approche), 'besoin'], ['Positionnement placé sur la carte', p.carte.x !== null && p.carte.y !== null]]),
    d('Droits', 'Droits', 'pi', [['Origine du résultat précisée', p.pi.origine === 'oui' || p.pi.origine === 'non'], horsRecherche(p) ? ['Brevet : question réglée', p.pi.brevet === 'oui' || p.pi.brevet === 'non'] : ['Déclaration d’invention faite', p.pi.declaration === 'oui'], ['Titulaire des droits identifié', p.pi.titulaire === 'oui'], ['Droits de tiers examinés', p.pi.tiers === 'oui' || p.pi.tiers === 'non'], horsRecherche(p) ? ['Présentation publique : question réglée', p.pi.publication === 'oui' || p.pi.publication === 'non'] : ['Voie de valorisation choisie', !!p.voie, 'voie']]),
    d('Équipe', 'Équipe', 'equipe', [['Une personne présente', p.equipe.some((m) => m.statut === 'present')], ['Deux personnes présentes', p.equipe.filter((m) => m.statut === 'present').length >= 2], ['Coût de chaque poste renseigné', p.equipe.length > 0 && p.equipe.every((m) => m.statut === 'a-pourvoir' || m.cout !== null)], ['Répartition du capital à 100 %', Math.round(p.equipe.reduce((a, m) => a + (m.part ?? 0), 0)) === 100], ['Aucun rôle sans personne', p.equipe.length > 0 && !p.equipe.some((m) => m.statut === 'a-pourvoir')]]),
    d('Finances', 'Finances', 'finances', [['Trésorerie de départ', p.finance.tresorerieInitiale !== null], ['Dépenses saisies', p.finance.depenses.length > 0], ['Un revenu chiffré', p.finance.revenus.some((x) => x.volume !== null && (x.prix !== null || x.taux !== null)), 'modele'], ['Un financement confirmé', p.finance.financements.some((f) => f.statut === 'confirme')], ['Coût de production connu', p.finance.revenus.length > 0 && p.finance.revenus.every((x) => x.modele === 'redevance' || x.coutUnitaire !== null), 'modele']]),
    d('Exécution', 'Exécution', 'route', [['Trois tâches planifiées', p.taches.filter((x) => x.type === 'tache').length >= 3], ['Un jalon daté', p.taches.some((x) => x.type === 'jalon')], ['Un responsable par tâche', p.taches.length > 0 && p.taches.every((x) => x.type === 'jalon' || !!x.responsable)], ['Une première tâche terminée', p.taches.some((x) => x.statut === 'fait')], ['Trois risques suivis', p.risques.length >= 3, 'risques']]),
  ];
}

/* ------------------------------------------------------------------ */
/* Sensibilité                                                          */
/* ------------------------------------------------------------------ */

export type Mesure = 'minimum' | 'fin';
export const valeurDe = (r: Resultat, m: Mesure) => (m === 'minimum' ? r.minimum : r.mois[r.mois.length - 1].tresorerie);

export interface Barreau { nom: string; bas: number; haut: number; ditBas: string; ditHaut: string }
/** Chaque hypothèse bouge seule, de `pct` % ou de `retard` mois ; triées par effet. */
/** Du départ à la fin des 36 mois : ce qui entre, ce qui sort. La somme tombe juste par construction. */
export function etapesCascade(r: Resultat): { nom: string; v: number; total?: boolean }[] {
  const s = (f: (m: Resultat['mois'][number]) => number) => r.mois.reduce((x, m) => x + f(m), 0);
  const debut = r.mois[0].debut; const fin = r.mois[r.mois.length - 1].tresorerie;
  const [ventes, fin2, equipe] = [s((m) => m.encaisse), s((m) => m.fluxFinancement), s((m) => m.salaires)];
  return [{ nom: 'Argent de départ', v: debut, total: true }, { nom: 'Ventes encaissées', v: ventes }, { nom: 'Financements reçus', v: fin2 }, { nom: 'Équipe', v: -equipe }, { nom: 'Autres dépenses', v: fin - debut - ventes - fin2 + equipe }, { nom: 'Fin des 36 mois', v: fin, total: true }];
}

export function tornade(e: Entree, inclure: Inclure, mesure: Mesure, pct = 20, retard = 3): { base: number; barreaux: Barreau[] } {
  const v = (x: Entree) => valeurDe(simuler(x, inclure), mesure);
  const L = (l: Partial<Leviers>) => v(appliquer(e, leviers(l)));
  const equipe = (k: number) => v({ ...e, equipe: e.equipe.map((m) => ({ ...m, cout: m.cout === null ? null : m.cout * k })) });
  const [m, M] = [100 - pct, 100 + pct];
  const enPct = (nom: string, f: (n: number) => number): Barreau => ({ nom, bas: f(m), haut: f(M), ditBas: `−${pct} %`, ditHaut: `+${pct} %` });
  const enMois = (nom: string, f: (n: number) => number): Barreau => ({ nom, bas: f(-retard), haut: f(retard), ditBas: `${retard} mois plus tôt`, ditHaut: `${retard} mois plus tard` });
  const l = [
    enPct('Volume des ventes', (n) => L({ clientsPct: n })),
    enPct('Prix', (n) => L({ prixPct: n })),
    enPct('Coût de l’équipe', (n) => equipe(n / 100)),
    enPct('Autres dépenses', (n) => L({ depensesPct: n })),
    enPct('Coût de production', (n) => L({ coutProductionPct: n })),
    enPct('Montant des financements', (n) => L({ financementPct: n })),
    enMois('Date du lancement', (n) => L({ decalageLancement: n })),
    enMois('Date des recrutements', (n) => L({ decalageRecrutements: n })),
    enMois('Date des financements', (n) => L({ decalageFinancements: n })),
  ].filter((x) => Math.abs(x.haut - x.bas) > 0.5);
  return { base: v(e), barreaux: l.sort((a, b) => Math.abs(b.haut - b.bas) - Math.abs(a.haut - a.bas)) };
}

/** Prix en colonnes, volume en lignes : la mesure pour chaque croisement. */
export function grille(e: Entree, inclure: Inclure, mesure: Mesure, pas: number[] = [60, 80, 100, 120, 140]) {
  return { pas, lignes: pas.map((ventes) => ({ ventes, valeurs: pas.map((prix) => valeurDe(simuler(appliquer(e, leviers({ clientsPct: ventes, prixPct: prix })), inclure), mesure)) })) };
}

/* ------------------------------------------------------------------ */
/* Tirages                                                              */
/* ------------------------------------------------------------------ */

/** Générateur reproductible (mulberry32) : le même projet donne le même graphique. */
export function hasard(graine: number) {
  let a = graine >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
export const centile = (tri: number[], q: number) => {
  const i = (tri.length - 1) * q;
  const a = Math.floor(i);
  return tri[a] + (tri[Math.min(tri.length - 1, a + 1)] - tri[a]) * (i - a);
};

export interface Tirages {
  n: number;
  /** Part des tirages où la trésorerie ne passe jamais sous zéro, 0 à 1. */
  sansRupture: number;
  minimums: number[];
  p10: number[]; p50: number[]; p90: number[];
  bas: { p10: number; p50: number; p90: number };
}
/**
 * `n` scénarios. Ventes, prix et dépenses : tirage triangulaire, centré sur la
 * référence. Retards : uniformes, de zéro au maximum choisi. Chaque
 * financement non confirmé est obtenu ou non, à la fréquence choisie.
 */
export function tirages(e: Entree, inc: Incertitude, n = 500, graine = 7): Tirages {
  const h = hasard(graine);
  const tri = () => h() + h() - 1;
  const minimums: number[] = [];
  const parMois: number[][] = Array.from({ length: 36 }, () => []);
  let ok = 0;
  for (let i = 0; i < n; i++) {
    const l = leviers({
      clientsPct: 100 + tri() * inc.ventes, prixPct: 100 + tri() * inc.prix, depensesPct: 100 + tri() * inc.depenses,
      decalageLancement: Math.floor(h() * (inc.retard + 1)), decalageFinancements: Math.floor(h() * (inc.retardFinancement + 1)),
    });
    const x = appliquer(e, l);
    const financements = x.financements.flatMap((f) => (f.statut === 'confirme' ? [f] : h() * 100 < inc.obtention ? [{ ...f, statut: 'confirme' as const }] : []));
    const r = simuler({ ...x, financements }, 'confirmes');
    minimums.push(r.minimum);
    if (r.rupture === null) ok++;
    r.mois.forEach((m, k) => parMois[k].push(m.tresorerie));
  }
  const ordre = (l: number[]) => [...l].sort((a, b) => a - b);
  const colonnes = parMois.map(ordre);
  const mt = ordre(minimums);
  return {
    n, sansRupture: ok / n, minimums: mt,
    p10: colonnes.map((c) => centile(c, 0.1)), p50: colonnes.map((c) => centile(c, 0.5)), p90: colonnes.map((c) => centile(c, 0.9)),
    bas: { p10: centile(mt, 0.1), p50: centile(mt, 0.5), p90: centile(mt, 0.9) },
  };
}
/** Classes d'histogramme de largeur ronde ; zéro tombe toujours entre deux classes. */
export function classes(valeurs: number[], environ = 14): { de: number; a: number; n: number }[] {
  if (!valeurs.length) return [];
  const [min, max] = [Math.min(...valeurs), Math.max(...valeurs)];
  const brut = (max - min || Math.abs(max) || 1) / environ;
  const p = 10 ** Math.floor(Math.log10(brut));
  const pas = [1, 2, 2.5, 5, 10].map((x) => x * p).find((x) => x >= brut)!;
  const debut = Math.floor(min / pas);
  const fin = Math.max(debut + 1, Math.floor(max / pas) + 1);
  const l = Array.from({ length: fin - debut }, (_, i) => ({ de: (debut + i) * pas, a: (debut + i + 1) * pas, n: 0 }));
  for (const v of valeurs) l[Math.min(l.length - 1, Math.floor(v / pas) - debut)].n++;
  return l;
}

/* ------------------------------------------------------------------ */
/* Décisions chiffrées                                                  */
/* ------------------------------------------------------------------ */

export interface Amelioration { id: string; titre: string; dit: string; leviers: Leviers; gain: number; minimum: number }
/** Des décisions simples, essayées une par une ; celles qui remontent le point bas, de la plus utile à la moins utile. */
export function ameliorations(p: Projet, e: Entree, inclure: Inclure): Amelioration[] {
  const base = simuler(e, inclure).minimum;
  const essais: [string, string, string, Partial<Leviers>][] = [
    ['prix', 'Augmenter vos prix de 10 %', 'Même nombre de clients, prix plus élevé.', { prixPct: 110 }],
    ['acompte', 'Être payé à la commande', 'Un acompte ou un paiement d’avance supprime le délai de vos clients.', { delaiClients: -Math.max(0, ...e.revenus.map((r) => r.delai)) }],
    ['depenses', 'Réduire les dépenses hors équipe de 15 %', 'Partager un équipement, renégocier, reporter.', { depensesPct: 85 }],
    ['lancement', 'Vendre deux mois plus tôt', 'Par exemple avec un pilote payant avant le produit fini.', { decalageLancement: -2 }],
    ['ventes', 'Vendre 20 % de plus', 'Un deuxième canal de vente, ou un deuxième segment.', { clientsPct: 120 }],
    ['financement', 'Obtenir les financements trois mois plus tôt', 'Déposer les demandes plus tôt.', { decalageFinancements: -3 }],
    ...p.equipe.filter((m) => m.statut === 'prevu' && m.cout).map((m): [string, string, string, Partial<Leviers>] => [`r-${m.id}`, `Décaler de trois mois l’arrivée : ${(m.role || m.nom || 'poste prévu').toLowerCase()}`, 'Le salaire commence trois mois plus tard. Vérifiez que le travail peut attendre.', { recrutements: { [m.id]: 3 } }]),
  ];
  return essais
    .map(([id, titre, dit, l]) => { const lv = leviers(l); const minimum = simuler(appliquer(e, lv), inclure).minimum; return { id, titre, dit, leviers: lv, minimum, gain: minimum - base }; })
    .filter((x) => x.gain > 0.5)
    .sort((a, b) => b.gain - a.gain);
}
/** Plusieurs décisions à la fois. */
export function combiner(l: Leviers[]): Leviers {
  const out = leviers({});
  for (const x of l) {
    out.decalageLancement += x.decalageLancement; out.dureeDeveloppement += x.dureeDeveloppement; out.decalageRecrutements += x.decalageRecrutements;
    out.decalageFinancements += x.decalageFinancements; out.delaiClients += x.delaiClients;
    for (const k of ['clientsPct', 'prixPct', 'coutProductionPct', 'depensesPct', 'financementPct'] as const) out[k] = Math.round((out[k] * x[k]) / 100);
    for (const [id, n] of Object.entries(x.recrutements)) out.recrutements[id] = (out.recrutements[id] ?? 0) + n;
  }
  return out;
}

/* ------------------------------------------------------------------ */
/* Économie d'un client                                                 */
/* ------------------------------------------------------------------ */

export interface Unitaire { id: string; nom: string; unite: string; prix: number; cout: Nb; marge: Nb; taux: Nb }
export function unitaires(p: Projet): Unitaire[] {
  return p.finance.revenus.filter((r) => r.modele !== 'redevance' && r.prix !== null && r.prix > 0).map((r) => {
    const mensuel = r.modele === 'abonnement' || r.modele === 'hybride';
    const marge = r.coutUnitaire === null ? null : r.prix! - r.coutUnitaire;
    return { id: r.id, nom: r.libelle || 'Revenu sans nom', unite: mensuel ? 'par client et par mois' : 'par unité vendue', prix: r.prix!, cout: r.coutUnitaire, marge, taux: marge === null ? null : (marge / r.prix!) * 100 };
  });
}
/** Dépenses commerciales et marketing ÷ nouveaux clients des 36 mois (abonnements) ; et mois pour les récupérer. */
export function acquisition(p: Projet, r: Resultat): { cout: number; clients: number; depenses: number; retour: Nb } | null {
  const abos = p.finance.revenus.filter((x) => (x.modele === 'abonnement' || x.modele === 'hybride') && x.prix);
  const clients = abos.reduce((s, x) => s + Math.max(0, ...r.mois.map((m) => m.quantites[x.id] ?? 0)), 0);
  const depenses = r.mois.reduce((s, m) => s + (m.depenses.marketing ?? 0) + (m.depenses.commercial ?? 0), 0);
  if (!clients || !depenses) return null;
  const cout = depenses / clients;
  const connus = abos.filter((x) => x.coutUnitaire !== null);
  const marge = connus.length === abos.length ? connus.reduce((s, x) => s + (x.prix! - x.coutUnitaire!), 0) / connus.length : null;
  return { cout, clients, depenses, retour: marge !== null && marge > 0 ? cout / marge : null };
}

/* ------------------------------------------------------------------ */
/* Capital, tour après tour                                             */
/* ------------------------------------------------------------------ */

export interface Etape { nom: string; parts: { id: string; nom: string; pct: number }[]; valeurApres: Nb; leve: number }
/**
 * Chaque tour crée des actions nouvelles. Part de l'investisseur = montant ÷
 * (valeur avant + montant). La réserve pour les salariés est prise sur les
 * parts existantes, avant l'arrivée de l'investisseur.
 */
export function tableCapital(equipe: Membre[], tours: (Tour & { nom: string })[]): Etape[] {
  const depart = equipe.filter((m) => m.part !== null && m.part > 0).map((m) => ({ id: m.id, nom: m.nom || m.role || 'Sans nom', pct: m.part! }));
  const somme = depart.reduce((s, x) => s + x.pct, 0);
  if (!depart.length) return [];
  let parts = somme < 99.995 ? [...depart, { id: 'libre', nom: 'Non attribué', pct: 100 - somme }] : depart;
  const etapes: Etape[] = [{ nom: 'Fondation', parts, valeurApres: null, leve: 0 }];
  if (somme > 100.005) return etapes;
  tours.forEach((t, i) => {
    if (!t.valorisation || t.valorisation <= 0 || !t.montant || t.montant <= 0) return;
    const nom = t.nom || `Tour ${i + 1}`;
    const pool = Math.min(50, Math.max(0, t.pool ?? 0));
    const inv = (t.montant / (t.valorisation + t.montant)) * 100;
    const reste = 100 - inv - pool;
    if (reste <= 0) return;
    parts = parts.map((x) => ({ ...x, pct: (x.pct * reste) / 100 }));
    if (pool) { const deja = parts.find((x) => x.id === 'pool'); parts = deja ? parts.map((x) => (x.id === 'pool' ? { ...x, pct: x.pct + pool } : x)) : [...parts, { id: 'pool', nom: 'Réserve pour les salariés', pct: pool }]; }
    parts = [...parts, { id: t.id, nom: `Investisseurs, ${nom}`, pct: inv }];
    etapes.push({ nom, parts, valeurApres: t.valorisation + t.montant, leve: t.montant });
  });
  return etapes;
}
export const toursDe = (p: Projet): Tour[] => [{ id: 'tour-1', nom: 'Premier tour', valorisation: p.capital.valorisation, montant: p.capital.investissement, pool: null }, ...p.capital.tours];
