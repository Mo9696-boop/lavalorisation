/**
 * « Créer votre entreprise » — le modèle de données (2026-12-23).
 *
 * Module PUR (ni DOM, ni React, ni astro:content) : les tests le chargent tel
 * quel avec `node --test`. Cinq natures de données, gardées séparées :
 *   1. saisies        → Projet (ce fichier) ;
 *   2. calculées      → finance.ts, calendrier.ts (jamais enregistrées) ;
 *   3. officielles    → /creer-votre-entreprise/donnees.json et reference.ts ;
 *   4. textes retouchés par le porteur → DocConfig.textes ;
 *   5. documents générés → DocConfig.instantane et VersionDoc.
 *
 * Une donnée absente vaut '' (texte) ou null (nombre) : jamais une valeur
 * inventée. L'interface écrit alors « À renseigner ».
 */

export const VERSION_SCHEMA = 1;
export const HORIZON = 36;

export type Nb = number | null;
export type OuiNon = '' | 'oui' | 'non' | 'inconnu';

let compteur = 0;
/** Identifiant court, unique dans un projet. */
export const nouvelId = (prefixe = 'x') =>
  `${prefixe}-${Date.now().toString(36)}${(compteur++).toString(36)}${Math.floor(Math.random() * 1296).toString(36)}`;

/* ------------------------------------------------------------------ */
/* Science, marché                                                      */
/* ------------------------------------------------------------------ */

export type StatutSegment = 'hypothese' | 'en-cours' | 'confirme' | 'contredit';
export interface Segment {
  id: string;
  nom: string;
  utilisateur: string;
  acheteur: string;
  decideur: string;
  situation: string;
  besoin: string;
  solutionActuelle: string;
  limites: string;
  consequence: string;
  valeur: string;
  frequence: string;
  source: string;
  statut: StatutSegment;
  preuve: string;
}

export interface Concurrent {
  id: string;
  nom: string;
  type: 'concurrent' | 'alternative';
  prix: string;
  performance: string;
  forces: string;
  limites: string;
  adoption: string;
  source: string;
  consulte: string;
  /** Place sur la carte de positionnement, de 0 à 10 sur chaque axe. */
  cx: Nb;
  cy: Nb;
}
/** La carte de positionnement : deux critères choisis par le porteur, et sa propre place. */
export interface Carte { axeX: string; axeY: string; x: Nb; y: Nb }

export interface Organisation {
  id: string;
  nom: string;
  role: string;
  lien: string;
  note: string;
}

export interface Marche {
  clientsTotal: Nb;
  clientsAccessibles: Nb;
  partVisee: Nb;
  revenuAnnuel: Nb;
  hypotheses: string;
  source: string;
  consulte: string;
}

export type StatutHypothese = 'a-tester' | 'en-cours' | 'soutenue' | 'contredite' | 'a-reexaminer';
export interface Hypothese {
  id: string;
  enonce: string;
  segment: string;
  statut: StatutHypothese;
}

export type Effet = 'soutient' | 'contredit' | 'neutre';
export interface Entretien {
  id: string;
  organisation: string;
  fonction: string;
  segment: string;
  date: string;
  questions: string;
  observations: string;
  confirme: string;
  infirme: string;
  liens: { hypothese: string; effet: Effet }[];
  suite: string;
}

/* ------------------------------------------------------------------ */
/* Propriété intellectuelle, voie                                       */
/* ------------------------------------------------------------------ */

export interface PI {
  origine: OuiNon;
  plusieurs: OuiNon;
  declaration: OuiNon;
  publication: OuiNon;
  datePublication: string;
  brevet: OuiNon;
  titulaire: OuiNon;
  licence: OuiNon;
  tiers: OuiNon;
  notes: string;
}

export type Voie = 'startup' | 'licence' | 'codeveloppement' | 'maturation' | 'combinaison';

/* ------------------------------------------------------------------ */
/* Équipe, modèle économique                                            */
/* ------------------------------------------------------------------ */

export type StatutMembre = 'present' | 'prevu' | 'a-pourvoir';
export interface Membre {
  id: string;
  nom: string;
  role: string;
  competences: string;
  statut: StatutMembre;
  /** Mois de début dans la simulation (1 à 36). */
  debut: number;
  /** Temps de travail, en % d'un temps plein. */
  temps: number;
  /** Coût employeur mensuel réellement payé (salaire et charges), au temps indiqué. */
  cout: Nb;
  /** Part du capital envisagée, en %. */
  part: Nb;
  /** Id du responsable, pour l'organigramme. */
  responsable: string;
}

export const BLOCS_CANEVAS = [
  'partenaires', 'activites', 'ressources', 'valeur', 'relations', 'canaux', 'segments', 'couts', 'revenus',
] as const;
export type BlocCanevas = (typeof BLOCS_CANEVAS)[number];

/** Un tour de financement au capital, après le premier. `pool` : part réservée aux futurs salariés, en %. */
export interface Tour { id: string; nom: string; valorisation: Nb; montant: Nb; pool: Nb }

/* ------------------------------------------------------------------ */
/* Risques, idées                                                       */
/* ------------------------------------------------------------------ */

/** Probabilité et impact : de 1 (faible) à 5 (fort), estimés par le porteur. */
export interface Risque {
  id: string;
  titre: string;
  domaine: CategorieTache;
  probabilite: number;
  impact: number;
  reponse: string;
  responsable: string;
  statut: 'ouvert' | 'traite';
}

export const FAMILLES_IDEE = ['usage', 'client', 'revenu', 'partenaire', 'financement', 'risque', 'autre'] as const;
export type FamilleIdee = (typeof FAMILLES_IDEE)[number];
export type StatutIdee = 'a-explorer' | 'en-test' | 'retenue' | 'ecartee';
export interface Idee {
  id: string;
  titre: string;
  famille: FamilleIdee;
  pourquoi: string;
  /** Le premier essai qui dirait si l'idée tient. */
  test: string;
  /** De 1 à 5, notés par le porteur ; null tant qu'il n'a pas noté. */
  attrait: Nb;
  faisabilite: Nb;
  statut: StatutIdee;
  origine: 'outil' | 'moi' | 'assistant';
}

/** Les plages d'incertitude des tirages : des hypothèses du porteur, pas des statistiques. */
export interface Incertitude { ventes: number; prix: number; depenses: number; retard: number; retardFinancement: number; obtention: number }
export const INCERTITUDE_DEPART: Incertitude = { ventes: 30, prix: 10, depenses: 15, retard: 6, retardFinancement: 6, obtention: 50 };

/* ------------------------------------------------------------------ */
/* Finances                                                             */
/* ------------------------------------------------------------------ */

export type CategorieDepense =
  | 'laboratoire' | 'materiel' | 'locaux' | 'prestations' | 'pi' | 'marketing' | 'commercial' | 'autre';
export interface Depense {
  id: string;
  libelle: string;
  categorie: CategorieDepense;
  nature: 'recurrente' | 'ponctuelle';
  montant: Nb;
  /** Mois de début, ou mois de la dépense ponctuelle (1 à 36). */
  debut: number;
  /** Dernier mois d'une dépense récurrente ; null : jusqu'à la fin. */
  fin: Nb;
  flux: 'operationnel' | 'investissement';
  /** Dépense créée depuis une tâche : son mois suit alors la feuille de route. */
  tache?: string;
}

export type ModeleRevenu = 'vente' | 'abonnement' | 'prestation' | 'licence' | 'redevance' | 'usage' | 'hybride';
export interface Revenu {
  id: string;
  libelle: string;
  modele: ModeleRevenu;
  /** Mois de la première facture (1 à 36). */
  debut: number;
  /** Prix unitaire, abonnement mensuel, prix d'un contrat ; hybride : abonnement mensuel. */
  prix: Nb;
  /** Hybride seulement : mise en service, facturée une fois par nouveau client. */
  prixEntree: Nb;
  /** Unités par mois, clients actifs au départ, contrats par mois, ou base mensuelle en € (redevance). */
  volume: Nb;
  evolution: 'pct' | 'unites';
  /** + x % par mois, ou + x unités par mois. */
  croissance: Nb;
  /** Redevance : taux, en %. */
  taux: Nb;
  /** Coût de production d'une unité (ou d'un client par mois). */
  coutUnitaire: Nb;
  /** Mois entre la facture et l'encaissement. */
  delai: number;
}

export type StatutFinancement = 'confirme' | 'demande' | 'envisage';
export type TypeFinancement = 'apport' | 'subvention' | 'pret' | 'capital' | 'autre';
export interface Financement {
  id: string;
  libelle: string;
  type: TypeFinancement;
  montant: Nb;
  mois: number;
  statut: StatutFinancement;
  /** Id de la fiche du site, quand il en vient. */
  dispositif: string;
}

export interface Finance {
  /** Mois 1 de la simulation, « AAAA-MM ». */
  debut: string;
  tresorerieInitiale: Nb;
  /** Réserve de sécurité ajoutée au besoin (facultative). */
  reserve: Nb;
  /** Mois entre une dépense et son paiement (hors salaires). */
  delaiFournisseurs: number;
  depenses: Depense[];
  revenus: Revenu[];
  financements: Financement[];
}

/** Ce qu'un scénario change par rapport à la référence. Zéro ou 100 : rien. */
export interface Leviers {
  decalageLancement: number;
  dureeDeveloppement: number;
  decalageRecrutements: number;
  recrutements: Record<string, number>;
  clientsPct: number;
  prixPct: number;
  coutProductionPct: number;
  depensesPct: number;
  financementPct: number;
  decalageFinancements: number;
  delaiClients: number;
}
export const LEVIERS_NEUTRES: Leviers = {
  decalageLancement: 0,
  dureeDeveloppement: 0,
  decalageRecrutements: 0,
  recrutements: {},
  clientsPct: 100,
  prixPct: 100,
  coutProductionPct: 100,
  depensesPct: 100,
  financementPct: 100,
  decalageFinancements: 0,
  delaiClients: 0,
};
export interface Scenario {
  id: string;
  nom: string;
  leviers: Leviers;
}

/* ------------------------------------------------------------------ */
/* Feuille de route                                                     */
/* ------------------------------------------------------------------ */

export type CategorieTache =
  | 'technologie' | 'marche' | 'pi' | 'equipe' | 'financement' | 'creation' | 'commercial' | 'autre';
export type StatutTache = 'a-faire' | 'en-cours' | 'fait' | 'bloque';
export interface Tache {
  id: string;
  titre: string;
  description: string;
  categorie: CategorieTache;
  type: 'tache' | 'jalon';
  /** Date de début souhaitée, AAAA-MM-JJ. */
  debut: string;
  /** Durée en jours calendaires (jalon : 0). */
  duree: number;
  /** D'où vient la durée. */
  nature: 'estimation' | 'officiel' | 'cible';
  dependances: string[];
  responsable: string;
  cout: Nb;
  statut: StatutTache;
  preuve: string;
  source: string;
}

/* ------------------------------------------------------------------ */
/* Documents                                                            */
/* ------------------------------------------------------------------ */

export type Format = 'fiche' | 'dossier' | 'presentation' | 'feuille';
export interface DocConfig {
  titre: string;
  sousTitre: string;
  confidentialite: string;
  scenario: string;
  /** Sections retirées, et ordre choisi (ids de sections). */
  masquees: string[];
  ordre: string[];
  graphiques: string[];
  montrerCouts: boolean;
  montrerCapital: boolean;
  /** Textes retouchés : le texte, et la version générée au moment de la retouche. */
  textes: Record<string, { texte: string; base: string }>;
  /** La copie des données dont le document est tiré. */
  instantane: Instantane | null;
}
export interface Instantane {
  date: string;
  numero: number;
  empreinte: string;
  donnees: Projet;
}
export interface VersionDoc {
  id: string;
  format: Format;
  date: string;
  numero: number;
  note: string;
  config: DocConfig;
}

export interface RessourceGardee {
  id: string;
  titre: string;
  url: string;
  type: 'outil' | 'acteur' | 'financement' | 'officiel';
}

/* ------------------------------------------------------------------ */
/* Projet                                                               */
/* ------------------------------------------------------------------ */

/** D'où part le projet ; '' tant que le porteur n'a pas répondu. */
export type NatureProjet = 'recherche' | 'logiciel' | 'idee' | 'besoin';
export interface Projet {
  version: number;
  id: string;
  cree: string;
  maj: string;
  depart: '' | 'resultat' | 'idee' | 'en-cours';
  nature: '' | NatureProjet;
  /** Recherche et développement dans le projet, selon le porteur. */
  rd: OuiNon;
  nom: string;
  nomEntreprise: string;
  domaine: string;
  region: string;
  porteur: string;
  etablissement: string;
  /** Image réduite, en data:URL ; '' sans logo. */
  logo: string;
  entrepriseCreee: OuiNon;
  montantRecherche: Nb;
  resultat: {
    description: string;
    probleme: string;
    solution: string;
    type: string;
    stade: string;
    trl: Nb;
    trlInconnu: boolean;
    preuveConcept: '' | 'oui' | 'en-cours' | 'non';
    prototype: '' | 'oui' | 'en-cours' | 'non';
    demontre: string;
    incertitudes: string;
  };
  segments: Segment[];
  segmentPrincipal: string;
  proposition: { segment: string; benefice: string; approche: string; preuve: string };
  concurrents: Concurrent[];
  carte: Carte;
  organisations: Organisation[];
  marche: Marche;
  hypotheses: Hypothese[];
  entretiens: Entretien[];
  guide: string[];
  pi: PI;
  voie: '' | Voie;
  notesVoies: Partial<Record<Voie, string>>;
  equipe: Membre[];
  capital: { complet: boolean; valorisation: Nb; investissement: Nb; tours: Tour[] };
  risques: Risque[];
  idees: Idee[];
  incertitude: Incertitude;
  canevas: Record<BlocCanevas, string[]>;
  finance: Finance;
  scenarios: Scenario[];
  taches: Tache[];
  secteurReglemente: OuiNon;
  ressources: RessourceGardee[];
  suggestionsIgnorees: string[];
  documents: Record<Format, DocConfig>;
  versions: VersionDoc[];
}

export const docVide = (): DocConfig => ({
  titre: '',
  sousTitre: '',
  confidentialite: '',
  scenario: 'reference',
  masquees: [],
  ordre: [],
  graphiques: ['tresorerie', 'revenus-depenses', 'couts', 'equipe', 'financements'],
  montrerCouts: true,
  montrerCapital: false,
  textes: {},
  instantane: null,
});

/** « AAAA-MM » du mois suivant : le premier mois simulé d'un projet neuf. */
export function moisSuivant(d = new Date()): string {
  const s = new Date(d.getFullYear(), d.getMonth() + 1, 1);
  return `${s.getFullYear()}-${String(s.getMonth() + 1).padStart(2, '0')}`;
}

export const scenariosDepart = (): Scenario[] => [
  {
    id: 'prudent',
    nom: 'Scénario prudent',
    leviers: { ...LEVIERS_NEUTRES, recrutements: {}, decalageLancement: 3, clientsPct: 70, depensesPct: 110, decalageFinancements: 3, delaiClients: 1 },
  },
  {
    id: 'ambitieux',
    nom: 'Scénario ambitieux',
    leviers: { ...LEVIERS_NEUTRES, recrutements: {}, decalageLancement: -1, clientsPct: 140 },
  },
];

export const GUIDE_DEPART = [
  'Racontez-moi la dernière fois que vous avez rencontré ce problème.',
  'Comment faites-vous aujourd’hui ? Avec quels outils, et quel temps ?',
  'Qu’est-ce qui est le plus pénible dans cette façon de faire ?',
  'Qu’avez-vous déjà essayé pour l’améliorer ? Pourquoi avoir arrêté ?',
  'Que coûte ce problème, en temps, en argent ou en erreurs ?',
  'Qui décide d’un achat de ce type chez vous, et sur quel budget ?',
  'Qui d’autre devrais-je rencontrer ?',
];

export function projetVide(depart: Projet['depart'] = ''): Projet {
  const maintenant = new Date().toISOString();
  return {
    version: VERSION_SCHEMA,
    id: nouvelId('p'),
    cree: maintenant,
    maj: maintenant,
    depart,
    nature: '',
    rd: '',
    nom: '',
    nomEntreprise: '',
    domaine: '',
    region: '',
    porteur: '',
    etablissement: '',
    logo: '',
    entrepriseCreee: '',
    montantRecherche: null,
    resultat: {
      description: '', probleme: '', solution: '', type: '', stade: '', trl: null, trlInconnu: false,
      preuveConcept: '', prototype: '', demontre: '', incertitudes: '',
    },
    segments: [],
    segmentPrincipal: '',
    proposition: { segment: '', benefice: '', approche: '', preuve: '' },
    concurrents: [],
    carte: { axeX: 'Prix', axeY: 'Performance', x: null, y: null },
    organisations: [],
    marche: { clientsTotal: null, clientsAccessibles: null, partVisee: null, revenuAnnuel: null, hypotheses: '', source: '', consulte: '' },
    hypotheses: [],
    entretiens: [],
    guide: [...GUIDE_DEPART],
    pi: { origine: '', plusieurs: '', declaration: '', publication: '', datePublication: '', brevet: '', titulaire: '', licence: '', tiers: '', notes: '' },
    voie: '',
    notesVoies: {},
    equipe: [],
    capital: { complet: false, valorisation: null, investissement: null, tours: [] },
    risques: [],
    idees: [],
    incertitude: { ...INCERTITUDE_DEPART },
    canevas: { partenaires: [], activites: [], ressources: [], valeur: [], relations: [], canaux: [], segments: [], couts: [], revenus: [] },
    finance: { debut: moisSuivant(), tresorerieInitiale: null, reserve: null, delaiFournisseurs: 0, depenses: [], revenus: [], financements: [] },
    scenarios: scenariosDepart(),
    taches: [],
    secteurReglemente: '',
    ressources: [],
    suggestionsIgnorees: [],
    documents: { fiche: docVide(), dossier: docVide(), presentation: docVide(), feuille: docVide() },
    versions: [],
  };
}

/* ------------------------------------------------------------------ */
/* Validation d'un fichier importé ou d'une sauvegarde                   */
/* ------------------------------------------------------------------ */

const estObjet = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

/** Seuls http(s) sont ouverts depuis un projet : un lien importé ne peut pas exécuter de code. */
export const lienSur = (u: string): string => (/^https?:\/\//i.test(u.trim()) ? u.trim() : '');

const TEXTE_MAX = 20_000;

/**
 * Recale une valeur importée sur la forme attendue : même type, sinon la
 * valeur vide du modèle. Les clés inconnues sont abandonnées.
 */
function caler<T>(modele: T, v: unknown): T {
  if (Array.isArray(modele)) return (Array.isArray(v) ? v : []) as T;
  if (estObjet(modele)) {
    const src = estObjet(v) ? v : {};
    const out: Record<string, unknown> = {};
    for (const k of Object.keys(modele)) out[k] = caler((modele as Record<string, unknown>)[k], src[k]);
    return out as T;
  }
  if (typeof modele === 'string') return (typeof v === 'string' ? v.slice(0, TEXTE_MAX) : modele) as T;
  if (typeof modele === 'boolean') return (typeof v === 'boolean' ? v : modele) as T;
  if (modele === null) return (typeof v === 'number' && Number.isFinite(v) ? v : null) as T;
  if (typeof modele === 'number') return (typeof v === 'number' && Number.isFinite(v) ? v : modele) as T;
  return modele;
}

const SEGMENT: Segment = { id: '', nom: '', utilisateur: '', acheteur: '', decideur: '', situation: '', besoin: '', solutionActuelle: '', limites: '', consequence: '', valeur: '', frequence: '', source: '', statut: 'hypothese', preuve: '' };
const CONCURRENT: Concurrent = { id: '', nom: '', type: 'concurrent', prix: '', performance: '', forces: '', limites: '', adoption: '', source: '', consulte: '', cx: null, cy: null };
const ORGANISATION: Organisation = { id: '', nom: '', role: '', lien: '', note: '' };
const HYPOTHESE: Hypothese = { id: '', enonce: '', segment: '', statut: 'a-tester' };
const ENTRETIEN: Entretien = { id: '', organisation: '', fonction: '', segment: '', date: '', questions: '', observations: '', confirme: '', infirme: '', liens: [], suite: '' };
const MEMBRE: Membre = { id: '', nom: '', role: '', competences: '', statut: 'prevu', debut: 1, temps: 100, cout: null, part: null, responsable: '' };
const DEPENSE: Depense = { id: '', libelle: '', categorie: 'autre', nature: 'recurrente', montant: null, debut: 1, fin: null, flux: 'operationnel', tache: '' };
const REVENU: Revenu = { id: '', libelle: '', modele: 'abonnement', debut: 12, prix: null, prixEntree: null, volume: null, evolution: 'unites', croissance: null, taux: null, coutUnitaire: null, delai: 1 };
const FINANCEMENT: Financement = { id: '', libelle: '', type: 'subvention', montant: null, mois: 6, statut: 'envisage', dispositif: '' };
const TACHE: Tache = { id: '', titre: '', description: '', categorie: 'autre', type: 'tache', debut: '', duree: 30, nature: 'estimation', dependances: [], responsable: '', cout: null, statut: 'a-faire', preuve: '', source: '' };
const TOUR: Tour = { id: '', nom: '', valorisation: null, montant: null, pool: null };
const RISQUE: Risque = { id: '', titre: '', domaine: 'autre', probabilite: 3, impact: 3, reponse: '', responsable: '', statut: 'ouvert' };
const IDEE: Idee = { id: '', titre: '', famille: 'autre', pourquoi: '', test: '', attrait: null, faisabilite: null, statut: 'a-explorer', origine: 'moi' };
const GARDEE: RessourceGardee = { id: '', titre: '', url: '', type: 'outil' };

/** Les fiches neuves de chaque liste (l'interface part de là). */
export const neuf = {
  segment: (): Segment => ({ ...SEGMENT, id: nouvelId('s') }),
  concurrent: (): Concurrent => ({ ...CONCURRENT, id: nouvelId('c') }),
  organisation: (): Organisation => ({ ...ORGANISATION, id: nouvelId('o') }),
  hypothese: (): Hypothese => ({ ...HYPOTHESE, id: nouvelId('h') }),
  entretien: (): Entretien => ({ ...ENTRETIEN, liens: [], id: nouvelId('e') }),
  membre: (): Membre => ({ ...MEMBRE, id: nouvelId('m') }),
  depense: (): Depense => ({ ...DEPENSE, id: nouvelId('d') }),
  revenu: (): Revenu => ({ ...REVENU, id: nouvelId('r') }),
  financement: (): Financement => ({ ...FINANCEMENT, id: nouvelId('f') }),
  tache: (): Tache => ({ ...TACHE, dependances: [], id: nouvelId('t') }),
  tour: (): Tour => ({ ...TOUR, id: nouvelId('to') }),
  risque: (): Risque => ({ ...RISQUE, id: nouvelId('ri') }),
  idee: (): Idee => ({ ...IDEE, id: nouvelId('i') }),
};

const ENUMS: Record<string, readonly string[]> = {
  statutSegment: ['hypothese', 'en-cours', 'confirme', 'contredit'],
  statutHypothese: ['a-tester', 'en-cours', 'soutenue', 'contredite', 'a-reexaminer'],
  statutMembre: ['present', 'prevu', 'a-pourvoir'],
  statutFinancement: ['confirme', 'demande', 'envisage'],
  statutTache: ['a-faire', 'en-cours', 'fait', 'bloque'],
  typeFinancement: ['apport', 'subvention', 'pret', 'capital', 'autre'],
  modele: ['vente', 'abonnement', 'prestation', 'licence', 'redevance', 'usage', 'hybride'],
  categorieDepense: ['laboratoire', 'materiel', 'locaux', 'prestations', 'pi', 'marketing', 'commercial', 'autre'],
  familleIdee: FAMILLES_IDEE,
  statutIdee: ['a-explorer', 'en-test', 'retenue', 'ecartee'],
  categorieTache: ['technologie', 'marche', 'pi', 'equipe', 'financement', 'creation', 'commercial', 'autre'],
};
const parmi = <T extends string>(v: T, cle: string, defaut: T): T => (ENUMS[cle].includes(v) ? v : defaut);
const borne = (n: number, a: number, b: number) => Math.min(b, Math.max(a, Math.round(n)));
const mois = (n: number) => borne(n, 1, HORIZON);
const note = (n: Nb, a: number, b: number): Nb => (n === null ? null : borne(n, a, b));

function listeDe<T extends { id: string }>(modele: T, v: unknown, soin: (x: T) => T = (x) => x): T[] {
  if (!Array.isArray(v)) return [];
  const vus = new Set<string>();
  return v.slice(0, 500).filter(estObjet).map((x) => {
    const o = soin(caler(modele, x));
    if (!o.id || vus.has(o.id)) o.id = nouvelId('i');
    vus.add(o.id);
    return o;
  });
}
const textes = (v: unknown): string[] => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string').map((x) => x.slice(0, TEXTE_MAX)).slice(0, 200) : []);

function calerLeviers(v: unknown): Leviers {
  const l = caler({ ...LEVIERS_NEUTRES, recrutements: {} }, v);
  const src = estObjet(v) && estObjet(v.recrutements) ? v.recrutements : {};
  l.recrutements = Object.fromEntries(Object.entries(src).filter((e): e is [string, number] => typeof e[1] === 'number' && Number.isFinite(e[1])));
  return l;
}

function calerDoc(v: unknown, avecInstantane: boolean): DocConfig {
  const d = caler(docVide(), v);
  const src = estObjet(v) ? v : {};
  d.masquees = textes(src.masquees);
  d.ordre = textes(src.ordre);
  d.graphiques = Array.isArray(src.graphiques) ? textes(src.graphiques) : docVide().graphiques;
  d.textes = {};
  if (estObjet(src.textes))
    for (const [k, t] of Object.entries(src.textes))
      if (estObjet(t) && typeof t.texte === 'string' && typeof t.base === 'string')
        d.textes[k] = { texte: t.texte.slice(0, TEXTE_MAX), base: t.base.slice(0, TEXTE_MAX) };
  d.instantane = null;
  const inst = src.instantane;
  if (avecInstantane && estObjet(inst) && estObjet(inst.donnees) && typeof inst.date === 'string') {
    const r = lireProjet(inst.donnees, false);
    if (r.ok) d.instantane = { date: inst.date, numero: typeof inst.numero === 'number' ? inst.numero : 1, empreinte: String(inst.empreinte ?? ''), donnees: r.projet };
  }
  return d;
}

export type Lecture = { ok: true; projet: Projet } | { ok: false; erreur: string };

/** Lit un objet inconnu et rend un projet sûr, ou dit pourquoi c'est impossible. */
export function lireProjet(v: unknown, avecDocuments = true): Lecture {
  if (!estObjet(v)) return { ok: false, erreur: 'Ce fichier ne contient pas un projet.' };
  if (typeof v.version !== 'number' || !estObjet(v.finance) || !estObjet(v.resultat))
    return { ok: false, erreur: 'Ce fichier n’est pas un projet exporté depuis « Créer votre entreprise ».' };
  if (v.version > VERSION_SCHEMA)
    return { ok: false, erreur: 'Ce projet vient d’une version plus récente de l’outil. Rechargez la page, puis réessayez.' };

  const p = caler(projetVide(), v);
  p.version = VERSION_SCHEMA;
  if (!p.id) p.id = nouvelId('p');
  if (!['recherche', 'logiciel', 'idee', 'besoin'].includes(p.nature)) p.nature = '';
  if (!/^data:image\/(png|jpeg|webp);base64,/.test(p.logo) || p.logo.length > 600_000) p.logo = '';
  if (typeof v.logo === 'string' && /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(v.logo) && v.logo.length <= 600_000) p.logo = v.logo;
  if (p.resultat.trl !== null) p.resultat.trl = borne(p.resultat.trl, 1, 9);
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(p.finance.debut)) p.finance.debut = moisSuivant();
  p.finance.delaiFournisseurs = borne(p.finance.delaiFournisseurs, 0, 12);

  p.segments = listeDe(SEGMENT, v.segments, (x) => ({ ...x, statut: parmi(x.statut, 'statutSegment', 'hypothese') }));
  p.concurrents = listeDe(CONCURRENT, v.concurrents, (x) => ({ ...x, type: x.type === 'alternative' ? 'alternative' : 'concurrent', cx: note(x.cx, 0, 10), cy: note(x.cy, 0, 10) }));
  p.carte = { ...p.carte, axeX: p.carte.axeX.slice(0, 60) || 'Prix', axeY: p.carte.axeY.slice(0, 60) || 'Performance', x: note(p.carte.x, 0, 10), y: note(p.carte.y, 0, 10) };
  p.capital.tours = listeDe(TOUR, estObjet(v.capital) ? v.capital.tours : [], (x) => ({ ...x, pool: note(x.pool, 0, 50) })).slice(0, 6);
  p.risques = listeDe(RISQUE, v.risques, (x) => ({ ...x, domaine: parmi(x.domaine, 'categorieTache', 'autre'), probabilite: borne(x.probabilite, 1, 5), impact: borne(x.impact, 1, 5), statut: x.statut === 'traite' ? 'traite' : 'ouvert' }));
  p.idees = listeDe(IDEE, v.idees, (x) => ({ ...x, famille: parmi(x.famille, 'familleIdee', 'autre'), statut: parmi(x.statut, 'statutIdee', 'a-explorer'), attrait: note(x.attrait, 1, 5), faisabilite: note(x.faisabilite, 1, 5), origine: x.origine === 'outil' || x.origine === 'assistant' ? x.origine : 'moi' }));
  const inc = p.incertitude;
  p.incertitude = { ventes: borne(inc.ventes, 0, 90), prix: borne(inc.prix, 0, 60), depenses: borne(inc.depenses, 0, 60), retard: borne(inc.retard, 0, 18), retardFinancement: borne(inc.retardFinancement, 0, 18), obtention: borne(inc.obtention, 0, 100) };
  p.organisations = listeDe(ORGANISATION, v.organisations, (x) => ({ ...x, lien: lienSur(x.lien) }));
  p.hypotheses = listeDe(HYPOTHESE, v.hypotheses, (x) => ({ ...x, statut: parmi(x.statut, 'statutHypothese', 'a-tester') }));
  p.entretiens = listeDe(ENTRETIEN, v.entretiens, (x) => ({
    ...x,
    liens: x.liens.filter((l): l is Entretien['liens'][number] => estObjet(l) && typeof l.hypothese === 'string' && ['soutient', 'contredit', 'neutre'].includes(l.effet as string)),
  }));
  p.guide = Array.isArray(v.guide) ? textes(v.guide) : [...GUIDE_DEPART];
  p.equipe = listeDe(MEMBRE, v.equipe, (x) => ({ ...x, statut: parmi(x.statut, 'statutMembre', 'prevu'), debut: mois(x.debut), temps: borne(x.temps, 0, 100) }));
  const f = v.finance as Record<string, unknown>;
  p.finance.depenses = listeDe(DEPENSE, f.depenses, (x) => ({
    ...x, categorie: parmi(x.categorie, 'categorieDepense', 'autre'), nature: x.nature === 'ponctuelle' ? 'ponctuelle' : 'recurrente',
    flux: x.flux === 'investissement' ? 'investissement' : 'operationnel', debut: mois(x.debut),
  }));
  p.finance.revenus = listeDe(REVENU, f.revenus, (x) => ({ ...x, modele: parmi(x.modele, 'modele', 'vente'), evolution: x.evolution === 'pct' ? 'pct' : 'unites', debut: mois(x.debut), delai: borne(x.delai, 0, 12) }));
  p.finance.financements = listeDe(FINANCEMENT, f.financements, (x) => ({ ...x, type: parmi(x.type, 'typeFinancement', 'autre'), statut: parmi(x.statut, 'statutFinancement', 'envisage'), mois: mois(x.mois) }));
  p.taches = listeDe(TACHE, v.taches, (x) => ({
    ...x, dependances: textes(x.dependances), categorie: parmi(x.categorie, 'categorieTache', 'autre'), statut: parmi(x.statut, 'statutTache', 'a-faire'),
    type: x.type === 'jalon' ? 'jalon' : 'tache', nature: ['officiel', 'cible'].includes(x.nature) ? x.nature : 'estimation',
    duree: borne(x.duree, 0, 3650), source: lienSur(x.source), debut: /^\d{4}-\d{2}-\d{2}$/.test(x.debut) ? x.debut : '',
  }));
  p.scenarios = Array.isArray(v.scenarios)
    ? v.scenarios.filter(estObjet).slice(0, 20).map((s) => ({ id: typeof s.id === 'string' && s.id ? s.id : nouvelId('sc'), nom: typeof s.nom === 'string' ? s.nom.slice(0, 120) : 'Scénario', leviers: calerLeviers(s.leviers) }))
    : scenariosDepart();
  for (const b of BLOCS_CANEVAS) p.canevas[b] = textes(estObjet(v.canevas) ? v.canevas[b] : []);
  p.notesVoies = {};
  if (estObjet(v.notesVoies))
    for (const k of ['startup', 'licence', 'codeveloppement', 'maturation', 'combinaison'] as Voie[])
      if (typeof v.notesVoies[k] === 'string') p.notesVoies[k] = v.notesVoies[k] as string;
  if (!['', 'startup', 'licence', 'codeveloppement', 'maturation', 'combinaison'].includes(p.voie)) p.voie = '';
  p.ressources = listeDe(GARDEE, v.ressources, (x) => ({ ...x, url: x.url.startsWith('/') && !x.url.startsWith('//') ? x.url : lienSur(x.url) }));
  p.suggestionsIgnorees = textes(v.suggestionsIgnorees);

  const docs = estObjet(v.documents) ? v.documents : {};
  for (const k of ['fiche', 'dossier', 'presentation', 'feuille'] as Format[]) p.documents[k] = avecDocuments ? calerDoc(docs[k], true) : docVide();
  p.versions = avecDocuments && Array.isArray(v.versions)
    ? v.versions.filter(estObjet).slice(0, 12).map((x) => ({
        id: typeof x.id === 'string' ? x.id : nouvelId('v'),
        format: (['fiche', 'dossier', 'presentation', 'feuille'].includes(x.format as string) ? x.format : 'dossier') as Format,
        date: typeof x.date === 'string' ? x.date : '',
        numero: typeof x.numero === 'number' ? x.numero : 1,
        note: typeof x.note === 'string' ? x.note.slice(0, 200) : '',
        config: calerDoc(x.config, true),
      })).filter((x) => x.config.instantane)
    : [];
  return { ok: true, projet: p };
}

/** Lit le texte d'un fichier JSON. */
export function lireFichier(texte: string): Lecture {
  if (texte.length > 8_000_000) return { ok: false, erreur: 'Ce fichier est trop lourd (8 Mo au plus).' };
  try {
    return lireProjet(JSON.parse(texte));
  } catch {
    return { ok: false, erreur: 'Ce fichier est illisible : ce n’est pas un fichier JSON valide.' };
  }
}

/** Les données seules, sans documents : ce qu'un document fige au moment où il est généré. */
export function donneesSeules(p: Projet): Projet {
  return { ...p, documents: { fiche: docVide(), dossier: docVide(), presentation: docVide(), feuille: docVide() }, versions: [], suggestionsIgnorees: [], maj: '' };
}

/** Empreinte courte du contenu (FNV-1a) : dit si les données ont changé depuis un document. */
export function empreinte(p: Projet): string {
  const t = JSON.stringify({ ...donneesSeules(p), ressources: [], idees: [], incertitude: null, cree: '', id: '' });
  let h = 0x811c9dc5;
  for (let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 0x01000193) >>> 0;
  return h.toString(36) + t.length.toString(36);
}
