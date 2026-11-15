/**
 * « Trouver mon financement » — le vocabulaire des trois questions.
 *
 * Module PUR (aucun import d'astro:content) : le script du navigateur le lit
 * aussi, pour filtrer sans redemander quoi que ce soit au serveur.
 *
 * Les profils sont un RANGEMENT du site : chacun réunit une ou plusieurs
 * valeurs du champ `beneficiaires` des fiches (voir `pourProfil` pour les
 * deux règles élargies). Une fiche sans bénéficiaire déclaré n'est proposée
 * à personne — on ne devine pas pour qui elle est.
 */
import type { NomIcone } from './icones';

export const PROFILS = [
  { cle: 'doctorant', nom: 'Doctorant', icone: 'doctorant', beneficiaires: ['doctorant'] },
  { cle: 'postdoc', nom: 'Post-doc', icone: 'personne', beneficiaires: ['postdoc'] },
  { cle: 'chercheur', nom: 'Chercheur ou équipe', icone: 'personne', beneficiaires: ['chercheur', 'laboratoire'] },
  { cle: 'laboratoire', nom: 'Laboratoire, établissement', icone: 'fiole', beneficiaires: ['laboratoire', 'etablissement'] },
  { cle: 'startup', nom: 'Start-up', icone: 'pousse', beneficiaires: ['startup'] },
  { cle: 'pme', nom: 'PME, ETI', icone: 'usine', beneficiaires: ['pme', 'eti'] },
] as const satisfies readonly { cle: string; nom: string; icone: NomIcone; beneficiaires: readonly string[] }[];

export type CleProfil = (typeof PROFILS)[number]['cle'];

/**
 * Les régions proposées : les dix-huit régions françaises, écrites comme les
 * fiches les écrivent (champ `region`). Une région sans dispositif régional
 * recensé reste proposée : ses habitants ont droit aux dispositifs nationaux
 * et européens, qui sont toujours inclus.
 */
export const REGIONS = [
  'Auvergne-Rhône-Alpes',
  'Bourgogne-Franche-Comté',
  'Bretagne',
  'Centre-Val de Loire',
  'Corse',
  'Grand Est',
  'Hauts-de-France',
  'Île-de-France',
  'Normandie',
  'Nouvelle-Aquitaine',
  'Occitanie',
  'Pays de la Loire',
  "Provence-Alpes-Côte d'Azur",
  'Guadeloupe',
  'Guyane',
  'La Réunion',
  'Martinique',
  'Mayotte',
] as const;

/** La valeur d'URL de « Toute la France » (?region=france). */
export const TOUTE_LA_FRANCE = 'france';
/** La valeur d'URL de « Je ne sais pas » à l'étape du stade (?stade=tous). */
export const TOUS_LES_STADES = 'tous';

/** Une entrée de l'index embarqué : le strict nécessaire pour filtrer et trier. */
export interface EntreeIndex {
  /** id du dispositif */
  i: string;
  /** bénéficiaires */
  b: string[];
  /** stades, en clés */
  s: string[];
  /** niveau : r(égional) n(ational) e(uropéen) */
  n: 'r' | 'n' | 'e';
  /** région (dispositif régional) */
  r: string | null;
  /** statut : a(ctif) s(uspendu) c(los) */
  t: 'a' | 's' | 'c';
  /** échéances compactes (voir lib/echeances.ts) */
  e: [0 | 1 | 2, string, 0 | 1, (0 | 1)?][];
  /** calendrier par vagues (1) : sans date publiée, pas ouvert */
  v?: 1;
  /** 1 : un financement de thèse (financement.ts, estUneThese) */
  h?: 1;
  /** le type d'aide (TYPES_AIDE) */
  g: CleTypeAide;
  /** montant maximal publié, en euros */
  m?: number;
  /** durée publiée, en mois */
  d?: number;
  /** ce que l'aide paie (champ `depenses`) */
  p?: string[];
  /** audition orale : 1 oui, 0 sur dossier seul (absent : non publié) */
  o?: 0 | 1;
  /** dépôt possible à tout moment (calendrier continu) */
  u?: 1;
}

/* ------------------------------------------------------------------ */
/* Le stade, en mots de laboratoire (lot B, 2026-10-22)                 */
/* ------------------------------------------------------------------ */

/**
 * Le TRL est un mot de valorisateur : la question « où en est votre projet ? »
 * se pose avec des phrases de la vie de labo. Le stade et sa plage TRL restent
 * écrits en petit, pour qui les connaît.
 */
export const PHRASES_STADES: Record<string, string> = {
  recherche: 'J’ai une question ou une idée de recherche',
  'detection-protection': 'J’ai un premier résultat, à protéger',
  maturation: 'J’ai une preuve de concept au labo, à faire mûrir',
  incubation: 'J’ai un prototype et je prépare une start-up',
  'creation-amorcage': 'Ma start-up est créée, ou sur le point de l’être',
  industrialisation: 'Le produit passe à l’échelle industrielle',
};

/* ------------------------------------------------------------------ */
/* Les filtres des résultats (lot B, 2026-10-22)                         */
/* ------------------------------------------------------------------ */
/*
 * Un filtre ne fait jamais disparaître une aide en silence : une aide dont le
 * financeur ne publie pas l'information filtrée est rangée à part, dans
 * « Information non publiée par le financeur ».
 */

export const FILTRE_MONTANT = [
  { cle: 'moins-50k', nom: 'Moins de 50 k€', de: 0, a: 50_000 },
  { cle: '50k-200k', nom: '50 à 200 k€', de: 50_000, a: 200_000 },
  { cle: '200k-1m', nom: '200 k€ à 1 M€', de: 200_000, a: 1_000_000 },
  { cle: 'plus-1m', nom: 'Plus de 1 M€', de: 1_000_000, a: Infinity },
] as const;

export const FILTRE_DUREE = [
  { cle: 'moins-1-an', nom: 'Jusqu’à 1 an', de: 0, a: 12 },
  { cle: '1-3-ans', nom: '1 à 3 ans', de: 12, a: 36 },
  { cle: 'plus-3-ans', nom: 'Plus de 3 ans', de: 36, a: Infinity },
] as const;

export const FILTRE_CLOTURE = [
  { cle: '30-jours', nom: 'Clôture dans les 30 jours', jours: 30 },
  { cle: '3-mois', nom: 'Clôture dans les 3 mois', jours: 92 },
] as const;

/** Ce que je veux financer : des regroupements des dépenses publiées. */
export const FILTRE_PAIE = [
  { cle: 'these', nom: 'Une thèse', depenses: ['salaire-doctorant'] },
  { cle: 'postdoc', nom: 'Un post-doc', depenses: ['salaire-postdoc'] },
  { cle: 'personnel', nom: 'Un ingénieur ou un technicien', depenses: ['salaire-ingenieur'] },
  { cle: 'materiel', nom: 'Du matériel', depenses: ['equipement'] },
  { cle: 'fonctionnement', nom: 'Du fonctionnement', depenses: ['fonctionnement', 'mobilite'] },
  { cle: 'pi', nom: 'Un brevet', depenses: ['frais-pi'] },
  { cle: 'prestations', nom: 'Des prestations', depenses: ['prestations'] },
  { cle: 'start-up', nom: 'Une start-up', depenses: ['creation-entreprise', 'salaire-porteur'] },
] as const;

export const FILTRE_SELECTION = [
  { cle: 'dossier', nom: 'Sur dossier seul' },
  { cle: 'oral', nom: 'Avec un oral' },
] as const;

export type CleFiltre = 'montant' | 'duree' | 'cloture' | 'paie' | 'selection';
export const CLES_FILTRES: CleFiltre[] = ['montant', 'duree', 'cloture', 'paie', 'selection'];

/** La prochaine date de clôture publiée (ISO), à partir d'aujourd'hui. */
export function prochaineCloture(e: Pick<EntreeIndex, 'e'>, aujIso: string): string | null {
  const dates = e.e.filter((x) => x[0] === 1 && x[1] >= aujIso).map((x) => x[1]).sort();
  return dates[0] ?? null;
}

/**
 * Une entrée et un filtre : 'oui' (elle passe), 'non' (elle est exclue), ou
 * 'inconnu' (le financeur ne publie pas l'information).
 */
export function testerFiltre(
  e: EntreeIndex,
  f: CleFiltre,
  v: string,
  aujIso: string,
  avantIso?: string,
): 'oui' | 'non' | 'inconnu' {
  if (f === 'montant') {
    const t = FILTRE_MONTANT.find((x) => x.cle === v);
    if (!t) return 'oui';
    if (e.m === undefined) return 'inconnu';
    return e.m > t.de && e.m <= t.a ? 'oui' : 'non';
  }
  if (f === 'duree') {
    const t = FILTRE_DUREE.find((x) => x.cle === v);
    if (!t) return 'oui';
    if (e.d === undefined) return 'inconnu';
    return e.d > t.de && e.d <= t.a ? 'oui' : 'non';
  }
  if (f === 'cloture') {
    const c = prochaineCloture(e, aujIso);
    let limite = avantIso ?? null;
    const t = FILTRE_CLOTURE.find((x) => x.cle === v);
    if (t) {
      const d = new Date(`${aujIso}T12:00:00`);
      d.setDate(d.getDate() + t.jours);
      limite = d.toISOString().slice(0, 10);
    }
    if (!limite) return 'oui';
    /* Dépôt possible à tout moment : la date limite choisie ne l'exclut pas. */
    if (e.u === 1) return 'oui';
    if (!c) return e.e.length > 0 ? 'non' : 'inconnu';
    return c <= limite ? 'oui' : 'non';
  }
  if (f === 'paie') {
    const t = FILTRE_PAIE.find((x) => x.cle === v);
    if (!t) return 'oui';
    if (!e.p || e.p.length === 0) return 'inconnu';
    return e.p.some((x) => (t.depenses as readonly string[]).includes(x)) ? 'oui' : 'non';
  }
  if (f === 'selection') {
    if (e.o === undefined) return 'inconnu';
    return (v === 'oral') === (e.o === 1) ? 'oui' : 'non';
  }
  return 'oui';
}

/* Les stades « de recherche » : un appel qu'un établissement dépose à ces
   stades est porté par une équipe de recherche. */
const STADES_RECHERCHE = ['recherche', 'detection-protection', 'maturation'];

/**
 * Une fiche convient-elle à un profil ?
 *   - Doctorant : le doctorant est bénéficiaire, OU c'est un financement de
 *     thèse (même règle que /financement/theses) — un contrat doctoral que
 *     l'établissement dépose pour son doctorant reste pour le doctorant ;
 *   - Chercheur ou équipe : chercheur ou laboratoire bénéficiaire, ou un appel
 *     de recherche déposé par l'établissement (stade 1 à 3), hors thèses ;
 *   - les autres : un de leurs bénéficiaires.
 */
export function pourProfil(cle: string, e: Pick<EntreeIndex, 'b' | 's' | 'h'>): boolean {
  const p = PROFILS.find((x) => x.cle === cle);
  if (!p) return false;
  if (e.b.some((b) => (p.beneficiaires as readonly string[]).includes(b))) return true;
  if (cle === 'doctorant') return e.h === 1;
  if (cle === 'chercheur')
    return e.h !== 1 && e.b.includes('etablissement') && e.s.some((s) => STADES_RECHERCHE.includes(s));
  return false;
}

/* ------------------------------------------------------------------ */
/* Les résultats : l'ordre et les groupes                               */
/* ------------------------------------------------------------------ */

/** Les types d'aide, pour grouper les résultats ouverts. Un rangement du site. */
export const TYPES_AIDE = [
  { cle: 'subventions', nom: 'Subventions', categories: ['subvention', 'bourse'] },
  { cle: 'prets', nom: 'Prêts et avances', categories: ['pret', 'avance-recuperable', 'garantie'] },
  { cle: 'fonds-propres', nom: 'Fonds propres', categories: ['equity', 'quasi-fonds-propres'] },
  { cle: 'fiscalite', nom: 'Fiscalité et labels', categories: ['credit-impot', 'label'] },
  { cle: 'accompagnement', nom: 'Accompagnement', categories: ['accompagnement', 'prestation'] },
] as const;
export type CleTypeAide = (typeof TYPES_AIDE)[number]['cle'];
export const typeAideDe = (categorie: string): CleTypeAide =>
  TYPES_AIDE.find((t) => (t.categories as readonly string[]).includes(categorie))?.cle ?? 'accompagnement';

/** Le niveau dans l'ordre des résultats : la région du lecteur, puis la France, puis l'Europe. */
export const RANG_NIVEAU: Record<EntreeIndex['n'], number> = { r: 0, n: 1, e: 2 };

/** Sous ce nombre de résultats, on suggère un profil ou un stade voisin. */
export const PEU_DE_RESULTATS = 5;

export const STATUTS_COURTS = { actif: 'a', suspendu: 's', clos: 'c' } as const;
export const STATUTS_LONGS = { a: 'actif', s: 'suspendu', c: 'clos' } as const;
