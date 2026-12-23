/**
 * Simulateur financier sur 36 mois — toutes les formules, au même endroit.
 * Module PUR, couvert par tests/entreprise/calculs.test.ts.
 *
 * Règles :
 *  - trésorerie de fin de mois = début de mois + encaissements − décaissements ;
 *  - un financement non confirmé n'entre dans le calcul que si on le demande
 *    (`inclure: 'tous'`) ; le résultat principal est « confirmés seulement » ;
 *  - la trésorerie initiale et les apports sont deux données distinctes : un
 *    apport déjà versé va dans l'une OU l'autre, jamais les deux ;
 *  - facturé et encaissé sont séparés par le délai de paiement ;
 *  - un scénario ne modifie jamais la référence : `appliquer` rend une copie.
 *
 * Non modélisé, et dit dans l'interface : TVA, impôts, amortissements,
 * remboursements et intérêts des prêts, stocks.
 */
import { HORIZON, type CategorieDepense, type Depense, type Financement, type Leviers, type Membre, type Nb, type Projet, type Revenu } from './modele.ts';
import { moisDeSimulation, planifier } from './calendrier.ts';

export type Inclure = 'confirmes' | 'tous';

/** Ce que le calcul lit : rien d'autre du projet. */
export interface Entree {
  debut: string;
  tresorerieInitiale: Nb;
  reserve: Nb;
  delaiFournisseurs: number;
  equipe: Membre[];
  depenses: Depense[];
  revenus: Revenu[];
  financements: Financement[];
  /** 1 = coût de production inchangé. */
  facteurProduction: number;
}

export interface Mois {
  m: number;
  /** AAAA-MM */
  date: string;
  facture: number;
  encaisse: number;
  parRevenu: Record<string, number>;
  /** Quantité vendue ou clients actifs, par revenu. */
  quantites: Record<string, number>;
  salaires: number;
  production: number;
  /** Dépenses de fonctionnement payées, par catégorie. */
  depenses: Partial<Record<CategorieDepense, number>>;
  investissements: number;
  financements: number;
  parFinancement: Record<string, number>;
  encaissements: number;
  decaissements: number;
  fluxOperationnel: number;
  fluxInvestissement: number;
  fluxFinancement: number;
  flux: number;
  debut: number;
  tresorerie: number;
}
export interface Annee {
  n: number;
  facture: number;
  encaisse: number;
  salaires: number;
  production: number;
  autres: number;
  investissements: number;
  couts: number;
  financements: number;
  tresorerie: number;
  /** Seuil de rentabilité annuel simplifié ; null quand il ne peut pas être calculé. */
  seuil: Nb;
  /** Taux de marge sur coûts variables, 0 à 1. */
  marge: Nb;
}
export interface Resultat {
  mois: Mois[];
  annees: Annee[];
  minimum: number;
  moisMinimum: number;
  /** Premier mois à trésorerie négative ; null : aucune rupture sur la période. */
  rupture: number | null;
  /** Sans rupture : 0. Sinon, le point le plus bas (en valeur absolue) + la réserve choisie. */
  besoin: number;
  totalEquipe: number;
  /** Ventes facturées mais pas encore payées à la fin de la période. */
  creances: number;
  manquants: string[];
}

export function dateDuMois(debut: string, m: number): string {
  const t = +debut.slice(0, 4) * 12 + (+debut.slice(5, 7) - 1) + m - 1;
  return `${Math.floor(t / 12)}-${String((t % 12) + 1).padStart(2, '0')}`;
}

/** L'entrée du calcul, tirée du projet. Une dépense née d'une tâche suit la date de cette tâche. */
export function entreeDe(p: Projet): Entree {
  const lies = p.finance.depenses.some((d) => d.tache);
  const plan = lies ? planifier(p.taches, p.finance.debut) : null;
  return {
    debut: p.finance.debut,
    tresorerieInitiale: p.finance.tresorerieInitiale,
    reserve: p.finance.reserve,
    delaiFournisseurs: p.finance.delaiFournisseurs,
    equipe: p.equipe,
    depenses: p.finance.depenses.map((d) => {
      const prevue = d.tache ? plan?.parId.get(d.tache) : undefined;
      if (!prevue) return d;
      return { ...d, debut: Math.max(1, moisDeSimulation(prevue.debut, p.finance.debut)) };
    }),
    revenus: p.finance.revenus,
    financements: p.finance.financements,
    facteurProduction: 1,
  };
}

const decaler = (m: number, n: number) => Math.max(1, m + n);

/** La référence, modifiée par un scénario. Rend une copie : la référence ne bouge pas. */
export function appliquer(e: Entree, l: Leviers): Entree {
  const lancement = l.decalageLancement + l.dureeDeveloppement;
  return {
    ...e,
    facteurProduction: e.facteurProduction * (l.coutProductionPct / 100),
    equipe: e.equipe.map((m) => (m.statut === 'present' ? m : { ...m, debut: decaler(m.debut, l.decalageRecrutements + (l.recrutements[m.id] ?? 0)) })),
    depenses: e.depenses.map((d) => ({ ...d, montant: d.montant === null ? null : d.montant * (l.depensesPct / 100) })),
    revenus: e.revenus.map((r) => ({
      ...r,
      debut: decaler(r.debut, lancement),
      prix: r.prix === null ? null : r.prix * (l.prixPct / 100),
      prixEntree: r.prixEntree === null ? null : r.prixEntree * (l.prixPct / 100),
      volume: r.volume === null ? null : r.volume * (l.clientsPct / 100),
      croissance: r.croissance === null ? null : r.evolution === 'unites' ? r.croissance * (l.clientsPct / 100) : r.croissance,
      delai: Math.max(0, r.delai + l.delaiClients),
    })),
    financements: e.financements.map((f) =>
      f.type === 'apport' && f.statut === 'confirme'
        ? f
        : { ...f, montant: f.montant === null ? null : f.montant * (l.financementPct / 100), mois: decaler(f.mois, l.decalageFinancements) },
    ),
  };
}

/** Le niveau brut (avant arrondi à l'unité) au k-ième mois d'activité, k = 0 pour le premier. */
function niveau(r: Revenu, k: number): number {
  const v = r.volume ?? 0;
  const g = r.croissance ?? 0;
  return Math.max(0, r.evolution === 'pct' ? v * Math.pow(1 + g / 100, k) : v + g * k);
}
const entier = (x: number) => Math.floor(x + 1e-9);

/**
 * Les ventes d'un mois : montant facturé et quantité.
 *  - abonnement, hybride : clients actifs (nombre entier) × prix mensuel ;
 *  - vente, prestation, licence, usage : cumul arrondi à l'entier, pour qu'un
 *    contrat tous les quatre mois (0,25 par mois) compte bien un contrat ;
 *  - redevance : base mensuelle × taux.
 */
export function ventes(r: Revenu, m: number): { montant: number; quantite: number } {
  const k = m - r.debut;
  if (k < 0) return { montant: 0, quantite: 0 };
  if (r.modele === 'redevance') {
    const base = niveau(r, k);
    return { montant: (base * (r.taux ?? 0)) / 100, quantite: base };
  }
  if (r.modele === 'abonnement' || r.modele === 'hybride') {
    const actifs = entier(niveau(r, k));
    let montant = actifs * (r.prix ?? 0);
    if (r.modele === 'hybride') montant += Math.max(0, actifs - (k > 0 ? entier(niveau(r, k - 1)) : 0)) * (r.prixEntree ?? 0);
    return { montant, quantite: actifs };
  }
  let cumul = 0;
  for (let i = 0; i < k; i++) cumul += niveau(r, i);
  const quantite = entier(cumul + niveau(r, k)) - entier(cumul);
  return { montant: quantite * (r.prix ?? 0), quantite };
}

export function simuler(e: Entree, inclure: Inclure = 'confirmes'): Resultat {
  const manquants: string[] = [];
  if (e.tresorerieInitiale === null) manquants.push('Trésorerie initiale : calcul mené à partir de 0 €.');
  for (const m of e.equipe) if (m.cout === null && m.statut !== 'a-pourvoir') manquants.push(`Coût mensuel de « ${m.nom || m.role || 'poste sans nom'} » : compté pour 0 €.`);
  for (const d of e.depenses) if (d.montant === null) manquants.push(`Montant de « ${d.libelle || 'dépense sans nom'} » : compté pour 0 €.`);
  for (const r of e.revenus) {
    const requis = r.modele === 'redevance' ? [r.volume, r.taux] : [r.volume, r.prix];
    if (requis.some((x) => x === null)) manquants.push(`Prix ou volume de « ${r.libelle || 'revenu sans nom'} » : ce revenu compte pour 0 €.`);
  }
  for (const f of e.financements) if (f.montant === null) manquants.push(`Montant de « ${f.libelle || 'financement sans nom'} » : compté pour 0 €.`);

  const n = HORIZON;
  const facture = new Array(n + 1).fill(0);
  const encaisse = new Array(n + 1).fill(0);
  const production = new Array(n + 1).fill(0);
  const productionPayee = new Array(n + 1).fill(0);
  let creances = 0;
  const parRevenu: Record<string, number>[] = Array.from({ length: n + 1 }, () => ({}));
  const quantites: Record<string, number>[] = Array.from({ length: n + 1 }, () => ({}));
  for (const r of e.revenus)
    for (let m = 1; m <= n; m++) {
      const v = ventes(r, m);
      facture[m] += v.montant;
      parRevenu[m][r.id] = v.montant;
      quantites[m][r.id] = v.quantite;
      if (m + r.delai <= n) encaisse[m + r.delai] += v.montant;
      else creances += v.montant;
      const cu = r.modele === 'redevance' ? 0 : v.quantite * (r.coutUnitaire ?? 0) * e.facteurProduction;
      production[m] += cu;
      if (m + e.delaiFournisseurs <= n) productionPayee[m + e.delaiFournisseurs] += cu;
    }

  const mois: Mois[] = [];
  let caisse = e.tresorerieInitiale ?? 0;
  for (let m = 1; m <= n; m++) {
    const salaires = e.equipe.reduce((s, x) => s + (x.statut !== 'a-pourvoir' && m >= x.debut ? (x.cout ?? 0) : 0), 0);
    const depenses: Mois['depenses'] = {};
    let fonctionnement = 0;
    let investissements = 0;
    for (const d of e.depenses) {
      /* Payée `delaiFournisseurs` mois après avoir été engagée. */
      const engage = m - e.delaiFournisseurs;
      const active = d.nature === 'ponctuelle' ? engage === d.debut : engage >= d.debut && engage <= (d.fin ?? n);
      if (!active) continue;
      const v = d.montant ?? 0;
      if (d.flux === 'investissement') investissements += v;
      else {
        fonctionnement += v;
        depenses[d.categorie] = (depenses[d.categorie] ?? 0) + v;
      }
    }
    const parFinancement: Record<string, number> = {};
    let financements = 0;
    for (const f of e.financements)
      if (f.mois === m && (inclure === 'tous' || f.statut === 'confirme')) {
        parFinancement[f.id] = f.montant ?? 0;
        financements += f.montant ?? 0;
      }
    const decaisseOp = salaires + productionPayee[m] + fonctionnement;
    const fluxOperationnel = encaisse[m] - decaisseOp;
    const flux = fluxOperationnel - investissements + financements;
    const debut = caisse;
    caisse += flux;
    mois.push({
      m, date: dateDuMois(e.debut, m), facture: facture[m], encaisse: encaisse[m], parRevenu: parRevenu[m], quantites: quantites[m],
      salaires, production: productionPayee[m], depenses, investissements, financements, parFinancement,
      encaissements: encaisse[m] + financements, decaissements: decaisseOp + investissements,
      fluxOperationnel, fluxInvestissement: -investissements, fluxFinancement: financements, flux, debut, tresorerie: caisse,
    });
  }

  const somme = (l: Mois[], f: (x: Mois) => number) => l.reduce((s, x) => s + f(x), 0);
  const annees: Annee[] = [1, 2, 3].map((a) => {
    const l = mois.slice((a - 1) * 12, a * 12);
    const factureA = somme(l, (x) => x.facture);
    const salaires = somme(l, (x) => x.salaires);
    const prod = somme(l, (x) => x.production);
    const autres = somme(l, (x) => Object.values(x.depenses).reduce((s, v) => s + (v ?? 0), 0));
    const inv = somme(l, (x) => x.investissements);
    /* Marge sur coûts variables : sur la production ENGAGÉE dans l'année, pas payée. */
    const prodEngagee = production.slice((a - 1) * 12 + 1, a * 12 + 1).reduce((s, v) => s + v, 0);
    const variablesConnues = e.revenus.length > 0 && e.revenus.every((r) => r.modele === 'redevance' || r.coutUnitaire !== null);
    const marge = factureA > 0 && variablesConnues ? (factureA - prodEngagee) / factureA : null;
    return {
      n: a, facture: factureA, encaisse: somme(l, (x) => x.encaisse), salaires, production: prod, autres, investissements: inv,
      couts: salaires + prod + autres + inv, financements: somme(l, (x) => x.financements), tresorerie: l[l.length - 1].tresorerie,
      marge, seuil: marge !== null && marge > 0 ? (salaires + autres) / marge : null,
    };
  });

  let minimum = Infinity;
  let moisMinimum = 1;
  let rupture: number | null = null;
  for (const x of mois) {
    if (x.tresorerie < minimum) [minimum, moisMinimum] = [x.tresorerie, x.m];
    if (rupture === null && x.tresorerie < -0.005) rupture = x.m;
  }
  return {
    mois, annees, minimum, moisMinimum, rupture,
    besoin: minimum < -0.005 ? -minimum + Math.max(0, e.reserve ?? 0) : 0,
    totalEquipe: somme(mois, (x) => x.salaires), creances, manquants,
  };
}

/* ------------------------------------------------------------------ */
/* Marché, capital                                                      */
/* ------------------------------------------------------------------ */

/** Calcul ascendant : clients × revenu annuel par client. null dès qu'une donnée manque. */
export function tailleMarche(p: Pick<Projet, 'marche'>): { total: Nb; accessible: Nb; vise: Nb; clientsVises: Nb } {
  const { clientsTotal, clientsAccessibles, partVisee, revenuAnnuel } = p.marche;
  const x = (a: Nb) => (a === null || revenuAnnuel === null ? null : a * revenuAnnuel);
  const accessible = x(clientsAccessibles);
  return {
    total: x(clientsTotal),
    accessible,
    vise: accessible === null || partVisee === null ? null : (accessible * partVisee) / 100,
    clientsVises: clientsAccessibles === null || partVisee === null ? null : (clientsAccessibles * partVisee) / 100,
  };
}

export type EtatCapital = { etat: 'vide' | 'partiel' | 'complet' | 'depasse' | 'incomplet'; somme: number; message: string };
/** Somme des parts : 100 % quand la répartition est déclarée complète. */
export function verifierCapital(equipe: Membre[], complet: boolean): EtatCapital {
  const parts = equipe.map((m) => m.part).filter((x): x is number => x !== null);
  const somme = Math.round(parts.reduce((s, x) => s + x, 0) * 100) / 100;
  const pct = somme.toLocaleString('fr-FR');
  if (parts.length === 0) return { etat: 'vide', somme, message: 'Aucune part renseignée.' };
  if (somme > 100) return { etat: 'depasse', somme, message: `Les parts font ${pct} % : c’est plus que 100 %.` };
  if (somme === 100) return { etat: 'complet', somme, message: 'Les parts font bien 100 %.' };
  return complet
    ? { etat: 'incomplet', somme, message: `Répartition déclarée complète, mais les parts font ${pct} % : il manque ${(100 - somme).toLocaleString('fr-FR')} %.` }
    : { etat: 'partiel', somme, message: `${pct} % répartis, ${(100 - somme).toLocaleString('fr-FR')} % à attribuer.` };
}

/** Entrée d'un investisseur par actions nouvelles : sa part = apport ÷ (valeur avant + apport). */
export function diluer(equipe: Membre[], valorisation: Nb, investissement: Nb) {
  if (!valorisation || valorisation <= 0 || !investissement || investissement <= 0) return null;
  const partInvestisseur = (investissement / (valorisation + investissement)) * 100;
  return {
    partInvestisseur,
    valeurApres: valorisation + investissement,
    parts: equipe.filter((m) => m.part !== null).map((m) => ({ id: m.id, nom: m.nom || m.role, avant: m.part!, apres: (m.part! * (100 - partInvestisseur)) / 100 })),
  };
}

/* ------------------------------------------------------------------ */
/* Export CSV                                                           */
/* ------------------------------------------------------------------ */

/** Tableau mensuel, séparateur « ; » et virgule décimale : s'ouvre tel quel dans un tableur français. */
export function versCsv(sans: Resultat, avec: Resultat, nomScenario: string): string {
  const nb = (x: number) => (Math.round(x * 100) / 100).toString().replace('.', ',');
  const q = (t: string) => `"${t.replace(/"/g, '""')}"`;
  const colonnes: [string, (i: number) => string][] = [
    ['Mois', (i) => String(sans.mois[i].m)],
    ['Date', (i) => sans.mois[i].date],
    ['CA facturé (€)', (i) => nb(sans.mois[i].facture)],
    ['Ventes encaissées (€)', (i) => nb(sans.mois[i].encaisse)],
    ['Équipe (€)', (i) => nb(sans.mois[i].salaires)],
    ['Production (€)', (i) => nb(sans.mois[i].production)],
    ['Autres dépenses (€)', (i) => nb(Object.values(sans.mois[i].depenses).reduce((s, v) => s + (v ?? 0), 0))],
    ['Investissements (€)', (i) => nb(sans.mois[i].investissements)],
    ['Financements confirmés (€)', (i) => nb(sans.mois[i].financements)],
    ['Financements non confirmés (€)', (i) => nb(avec.mois[i].financements - sans.mois[i].financements)],
    ['Flux net, confirmés seulement (€)', (i) => nb(sans.mois[i].flux)],
    ['Trésorerie fin de mois, confirmés seulement (€)', (i) => nb(sans.mois[i].tresorerie)],
    ['Trésorerie fin de mois, avec non confirmés (€)', (i) => nb(avec.mois[i].tresorerie)],
  ];
  return [
    q(`Prévisions — ${nomScenario} — hypothèses du porteur de projet, hors TVA, impôts et amortissements`),
    colonnes.map((c) => q(c[0])).join(';'),
    ...sans.mois.map((_, i) => colonnes.map((c) => c[1](i)).join(';')),
  ].join('\r\n');
}
