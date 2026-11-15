/**
 * La section « Ressources » : les outils gratuits du métier, expliqués en gestes.
 *
 * Les fiches vivent dans src/data/ressources (collection `ressources`). Ce
 * module ne contient AUCUN fait sur un outil : seulement le vocabulaire de
 * l’interface — le nom des familles, la question que chaque famille pose,
 * l’icône de chaque geste — et les lectures communes des fiches.
 *
 * Tout champ peut manquer : une fiche sans étapes, sans logo, sans chiffres
 * s’affiche simplement sans ces blocs. Jamais un remplissage.
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import { ARCHITECTURE } from './architecture';
import { monogrammeDe } from './organisations';
import { STADES } from '../content.config';
import { NOMS_STADES, type CleStade } from './stades';

export type Ressource = CollectionEntry<'ressources'>['data'];
export type CleFamille = NonNullable<Ressource['famille']>;
export type Geste = Ressource['etapes'][number]['geste'];

/** Typographie française : espace insécable avant ? ! : ; et après «. */
export const fr = (t: string) => t.replace(/ ([?!:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0');


/* ------------------------------------------------------------------ */
/* Les familles                                                        */
/* ------------------------------------------------------------------ */

export interface Famille {
  cle: CleFamille;
  /** Titre de la catégorie dans ARCHITECTURE (menu, pied, fil d’Ariane). */
  titre: string;
  chapo: string;
  /** La grande question de la tuile « Le bon outil pour… ». Interface, pas un fait. */
  question: string;
  /** Le verbe de la chaîne : ce qu’on fait à ce moment du parcours. */
  verbe: string;
  /** Tracé 24×24, même grammaire que src/lib/icones.ts. */
  icone: string;
}

/*
 * L’ordre est celui du parcours de valorisation, tel que la chaîne le lit :
 * on veille (brevets, publications), on repère le marché, on finance, on
 * vérifie la règle, on s’entoure, on se forme.
 */
const VOCABULAIRE: Record<CleFamille, Omit<Famille, 'cle' | 'titre' | 'chapo'>> = {
  'brevets-pi': {
    question: 'Mon invention existe-t-elle déjà ?',
    verbe: 'Veiller',
    icone: 'M12 3l7 3v5.5c0 4.2-2.9 7.7-7 9-4.1-1.3-7-4.8-7-9V6l7-3zM9.5 12l1.8 1.8L15 10',
  },
  'publications-donnees': {
    question: 'Qui travaille sur mon sujet ?',
    verbe: 'Repérer',
    icone: 'M5 4h10l4 4v12H5zM15 4v4h4M8.5 12h7M8.5 15.5h7M8.5 8.5h3',
  },
  'entreprises-marches': {
    question: 'Qui est déjà sur ce marché ?',
    verbe: 'Sonder',
    icone: 'M4 20V10M9.5 20V5M15 20v-7M20.5 20V8M2.5 20.5h19',
  },
  financement: {
    question: 'Quelles aides pour mon projet ?',
    verbe: 'Financer',
    icone: 'M12 3v18M8 6.5h5.5a3 3 0 0 1 0 6h-3a3 3 0 0 0 0 6H16',
  },
  reglementation: {
    question: 'Quelle règle s’applique ?',
    verbe: 'Encadrer',
    icone: 'M12 4v16M5 20h14M6 8h12M6 8l-3 7a3 3 0 0 0 6 0L6 8zM18 8l-3 7a3 3 0 0 0 6 0l-3-7z',
  },
  'sante-clinique': {
    question: 'Quels essais cliniques sont en cours ?',
    verbe: 'Tester',
    icone: 'M9 3h6M10 3v5.5L5.5 17a2.5 2.5 0 0 0 2.2 3.5h8.6a2.5 2.5 0 0 0 2.2-3.5L14 8.5V3M7.5 14h9',
  },
  'reseaux-communautes': {
    question: 'Qui peut m’accompagner ?',
    verbe: 'S’entourer',
    icone:
      'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20a6.5 6.5 0 0 1 13 0M16 4.3a3.5 3.5 0 0 1 0 6.4M18 14a6.5 6.5 0 0 1 3.5 6',
  },
  formation: {
    question: 'Où apprendre le métier ?',
    verbe: 'Apprendre',
    icone: 'M2.5 9 12 4.5 21.5 9 12 13.5 2.5 9zM6.5 11v5c1.5 1.4 3.5 2.1 5.5 2.1s4-.7 5.5-2.1v-5M21.5 9v5',
  },
};

const ORDRE_FAMILLES = Object.keys(VOCABULAIRE) as CleFamille[];

export const MENU_RESSOURCES = ARCHITECTURE.find((m) => m.slug === 'ressources')!;

/** Les familles, dans l’ordre du parcours, titrées comme dans le menu. */
export const FAMILLES: Famille[] = ORDRE_FAMILLES.map((cle) => {
  const c = MENU_RESSOURCES.categories.find((x) => x.slug === cle);
  if (!c) throw new Error(`Famille de ressources « ${cle} » absente du menu (architecture.ts).`);
  return { cle, titre: c.titre, chapo: c.chapo, ...VOCABULAIRE[cle], question: fr(VOCABULAIRE[cle].question) };
});
export const familleDe = (cle: string | null | undefined) =>
  FAMILLES.find((f) => f.cle === cle) ?? null;

/* ------------------------------------------------------------------ */
/* Les gestes                                                          */
/* ------------------------------------------------------------------ */

export const GESTES: Record<Geste, { verbe: string; icone: string }> = {
  ouvrir: { verbe: 'Ouvrir', icone: 'M14 4h6v6M20 4l-9 9M18 14v6H4V6h6' },
  taper: { verbe: 'Taper', icone: 'M3 7h18v10H3zM7 11h.01M11 11h.01M15 11h.01M8 14.5h8' },
  filtrer: { verbe: 'Filtrer', icone: 'M3.5 5h17l-6.5 7.5V19l-4 1.5v-8L3.5 5z' },
  cliquer: {
    verbe: 'Cliquer',
    icone: 'M9 9l11 4-4.5 1.5L19 19l-1.5 1.5-3.5-3.5L12.5 21 9 9zM6.5 3.5 7.5 6M3.5 6.5 6 7.5M3.5 11h2.5',
  },
  lire: { verbe: 'Lire', icone: 'M2.5 12s3.5-6.5 9.5-6.5S21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z' },
  comparer: { verbe: 'Comparer', icone: 'M4 4h6.5v16H4zM13.5 4H20v16h-6.5M7.25 9h.01M16.75 9h.01' },
  exporter: { verbe: 'Exporter', icone: 'M12 3v12M7 10l5 5 5-5M4 17v3.5h16V17' },
  alerter: {
    verbe: 'Alerter',
    icone: 'M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15L6 16zM10 20.5a2.2 2.2 0 0 0 4 0',
  },
  contacter: { verbe: 'Contacter', icone: 'M3 5.5h18v13H3zM3.5 6l8.5 7 8.5-7' },
};

/* ------------------------------------------------------------------ */
/* Libellés                                                            */
/* ------------------------------------------------------------------ */

export const ACCES: Record<NonNullable<Ressource['acces']>, string> = {
  libre: 'Gratuit',
  'compte-gratuit': 'Compte gratuit',
  freemium: 'Gratuit en partie',
  adhesion: 'Sur adhésion',
  payant: 'Payant',
};

export const LANGUES: Record<Ressource['langues'][number], string> = {
  fr: 'FR',
  en: 'EN',
  multi: 'Multilingue',
};

/** Les langues d’une fiche ; repli sur l’ancien champ `langue` s’il est seul. */
export const languesDe = (r: Ressource) =>
  (r.langues.length > 0 ? r.langues : [r.langue]).map((l) => LANGUES[l]);

/**
 * Icône d’un public, devinée sur le MOT seulement (le libellé reste affiché
 * tel quel à côté) : une icône manquée retombe sur la silhouette générique.
 */
export function iconePublic(p: string): string {
  const t = p.toLowerCase();
  if (/doctor|th[eè]se|étudiant|etudiant|master/.test(t))
    return 'M12 3.5 5 6.5l7 3 7-3-7-3zM8 8.2V10a4 4 0 0 0 8 0V8.2M5.5 21a6.5 6.5 0 0 1 13 0';
  if (/cherch|labo|scientif|enseignant/.test(t))
    return 'M9 3h6M10 3v5.5L5.5 17a2.5 2.5 0 0 0 2.2 3.5h8.6a2.5 2.5 0 0 0 2.2-3.5L14 8.5V3M7.5 14h9';
  if (/valoris|transfert|tto|satt|brevet|ingénieur|ingenieur|juriste|pi\b/.test(t))
    return 'M12 3l7 3v5.5c0 4.2-2.9 7.7-7 9-4.1-1.3-7-4.8-7-9V6l7-3zM9.5 12l1.8 1.8L15 10';
  if (/start|fondat|créat|creat|entrepreneur|porteur/.test(t))
    return 'M12 21v-8M12 13c0-3.3 2.4-6 6-6 0 3.3-2.4 6-6 6M12 13c0-2.8-2-5-5-5 0 2.8 2 5 5 5';
  if (/entreprise|pme|eti|industri|r&d|indus/.test(t))
    return 'M3 20h18M4 20V11l5 3V11l5 3V7l5 3v10M7.5 16.5v3M12.5 16.5v3M17 16.5v3';
  if (/invest|financ|business/.test(t))
    return 'M12 3v18M8 6.5h5.5a3 3 0 0 1 0 6h-3a3 3 0 0 0 0 6H16';
  if (/médec|medec|clinic|clinique|santé|sante|hôpital|hopital|patient/.test(t))
    return 'M9.5 3.5h5v6h6v5h-6v6h-5v-6h-6v-5h6z';
  return 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 21a7.5 7.5 0 0 1 15 0';
}

/* ------------------------------------------------------------------ */
/* Lecture des fiches                                                  */
/* ------------------------------------------------------------------ */

const sansAccent = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase();

export const sansAccents = sansAccent;

/** L’adresse affichée : l’hôte seul, sans www. */
export function hoteDe(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

/** Le logo d’une fiche : chemin public, URL, ou nom de fichier sous /logos/. */
export function logoDe(r: Ressource): string | null {
  const l = r.logo?.trim();
  if (!l) return null;
  if (/^(https?:)?\/\//.test(l) || l.startsWith('/')) return l;
  return `/logos/${l}`;
}

export const monogrammeRessource = (r: Ressource) => monogrammeDe(r.titre);

export const urlRessource = (id: string) => `/ressources/${id}`;
export const urlFamille = (cle: string) => `/ressources/${cle}`;
export const urlOg = (id: string) => `/og/ressources/${id}.png`;

/** Les stades d’une fiche, numérotés, dans l’ordre du parcours. */
export function stadesDe(r: Ressource): { n: number; cle: CleStade; nom: string }[] {
  return [...new Set(r.stades)]
    .map((cle) => ({ n: STADES.indexOf(cle) + 1, cle: cle as CleStade, nom: NOMS_STADES[cle as CleStade] }))
    .filter((s) => s.n > 0)
    .sort((a, b) => a.n - b.n);
}

/**
 * Les fiches de la section. Une fiche y entre si elle porte une famille (le
 * schéma « outil expliqué ») ou si elle déclare la section `ressources`.
 * Triées dans l’ordre du parcours, puis par nom.
 */
let memo: Promise<Ressource[]> | null = null;
export function toutesLesRessources(): Promise<Ressource[]> {
  memo ??= getCollection('ressources').then((liste) =>
    liste
      .map((e) => e.data)
      .filter((r) => r.famille !== null || r.section === 'ressources')
      .sort((a, b) => {
        const fa = a.famille ? ORDRE_FAMILLES.indexOf(a.famille) : 99;
        const fb = b.famille ? ORDRE_FAMILLES.indexOf(b.famille) : 99;
        return fa - fb || sansAccent(a.titre).localeCompare(sansAccent(b.titre), 'fr');
      }),
  );
  return memo;
}

/**
 * Les familles qui ont au moins une fiche, avec leurs fiches. Une famille vide
 * n’a pas de tuile : une question sans outil derrière serait une promesse.
 */
export async function famillesPeuplees() {
  const tout = await toutesLesRessources();
  return FAMILLES.map((f) => ({ ...f, ressources: tout.filter((r) => r.famille === f.cle) })).filter(
    (f) => f.ressources.length > 0,
  );
}

/** « 8 oct. 2026 » — la date d’une vérification, lisible. */
export function dateLisible(iso: string | null): string | null {
  if (!iso) return null;
  const d = new Date(`${iso}T12:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).replace(/^1 /, '1er ');
}

/** Un nombre à la française : 150 000 000 → « 150 M », 3 400 → « 3 400 ». */
export function nombreCourt(v: number): { valeur: string; suffixe: string } {
  const fr = (x: number, d = 0) => x.toLocaleString('fr-FR', { maximumFractionDigits: d });
  const a = Math.abs(v);
  if (a >= 1e9) return { valeur: fr(v / 1e9, 1), suffixe: 'Md' };
  if (a >= 1e6) return { valeur: fr(v / 1e6, 1), suffixe: 'M' };
  return { valeur: fr(v, 2), suffixe: '' };
}

/**
 * Les outils d’une question, le plus utile d’abord.
 *
 * Le premier vient de PREMIER (choix d’interface). Les suivants sont lus
 * dans les fiches :
 *  1. l’outil dont la PROPRE question (champ `question`) reprend au moins
 *     deux mots de la question posée — il y répond le plus directement ;
 *  2. puis celui vers lequel les autres fiches renvoient le plus (`liens`) ;
 *  3. puis l’accès libre, la fiche qui montre le plus de gestes, l’alphabet.
 */
/*
 * « Commencez par » : le premier outil de chaque question, choisi à la main —
 * c’est un choix d’interface (par où commencer), pas une donnée. Le premier
 * id présent dans les fiches gagne ; sans lui, on retombe sur le score.
 */
const PREMIER: Partial<Record<CleFamille, string[]>> = {
  'brevets-pi': ['espacenet', 'google-patents', 'lens', 'data-inpi'],
  'publications-donnees': ['scanr', 'hal', 'theses-fr'],
  'entreprises-marches': ['annuaire-entreprises', 'bpifrance-le-lab'],
  financement: ['aides-entreprises', 'portail-financement-ue'],
  reglementation: ['legifrance', 'ansm'],
  'sante-clinique': ['clinicaltrials-gov', 'ctis-essais-cliniques-ue'],
  'reseaux-communautes': ['reseau-satt', 'france-biotech'],
  formation: ['reseau-curie', 'academie-ompi'],
};

/*
 * Le tri (demande du propriétaire, 2026-10-28) : pour une question qui a plus
 * de trois outils, trois seulement sont montrés, chacun avec la raison de ce
 * choix ; les autres restent sur la page, repliés. La raison reprend ce que dit
 * la fiche de l'outil (son `resume`), sans rien y ajouter. Le premier id est
 * l'outil « Commencez par ».
 */
export const SELECTION: Partial<Record<CleFamille, { id: string; pourquoi: string }[]>> = {
  'brevets-pi': [
    { id: 'espacenet', pourquoi: 'La base gratuite de l’Office européen des brevets : celle qu’on ouvre en premier pour voir ce qui existe avant de déposer.' },
    { id: 'google-patents', pourquoi: 'Le plus simple pour un premier coup d’œil : le texte intégral des brevets et les articles scientifiques dans la même recherche.' },
    { id: 'data-inpi', pourquoi: 'Pour les brevets français, en français, avec le statut juridique de chaque titre.' },
  ],
  'publications-donnees': [
    { id: 'scanr', pourquoi: 'Le moteur du ministère : laboratoires, entreprises et chercheurs français reliés entre eux, pour trouver un partenaire.' },
    { id: 'hal', pourquoi: 'L’archive nationale où les chercheurs en France déposent leurs travaux : qui publie sur votre sujet, et à quelle date.' },
    { id: 'google-scholar', pourquoi: 'Toutes disciplines, dans le monde entier : les articles d’un sujet, et qui les cite.' },
  ],
  'entreprises-marches': [
    { id: 'annuaire-entreprises', pourquoi: 'Le service public des informations légales d’une entreprise : à consulter avant de signer avec un partenaire.' },
    { id: 'pappers', pourquoi: 'Comptes, dirigeants et actionnaires des sociétés françaises, et des listes de sociétés par critères.' },
    { id: 'crunchbase', pourquoi: 'Pour les start-up du monde entier : levées de fonds, investisseurs et concurrents.' },
  ],
  financement: [
    { id: 'conseillers-entreprises', pourquoi: 'Un service public vous met en relation avec le bon conseiller public, qui vous rappelle sous cinq jours.' },
    { id: 'aides-entreprises', pourquoi: 'La base publique des aides nationales, régionales et locales, à chercher par projet ou par territoire.' },
    { id: 'portail-financement-ue', pourquoi: 'Le guichet des appels européens, dont Horizon Europe : conditions, recherche de partenaires et dépôt.' },
  ],
  'reseaux-communautes': [
    { id: 'reseau-satt', pourquoi: 'Pour trouver la SATT de votre territoire et ce qu’elle peut faire pour vous.' },
    { id: 'france-biotech', pourquoi: 'En santé : son annuaire public des adhérents aide à repérer start-up, investisseurs et conseils du secteur.' },
    { id: 'les-deeptech-tandem', pourquoi: 'Le site deeptech de Bpifrance ; son service Tandem met en relation des projets de laboratoire et de futurs cofondateurs.' },
  ],
};

export async function outilsDeLaQuestion(cle: CleFamille) {
  const tout = await toutesLesRessources();
  const motsDe = (t: string) =>
    new Set(
      sansAccent(t)
        .split(/[^a-z0-9]+/)
        .filter((m) => m.length > 3),
    );
  const motsQuestion = motsDe(VOCABULAIRE[cle].question);
  /* Un seul mot commun (« déjà ») ne dit rien : il en faut deux. */
  const echo = (r: Ressource) => {
    const n = [...motsDe(r.question ?? '')].filter((m) => motsQuestion.has(m)).length;
    return n >= 2 ? n : 0;
  };
  const entrants = new Map<string, number>();
  for (const r of tout) for (const l of new Set(r.liens)) if (l !== r.id) entrants.set(l, (entrants.get(l) ?? 0) + 1);
  const score = (r: Ressource) =>
    echo(r) * 100 +
    (entrants.get(r.id) ?? 0) * 4 + (r.acces === 'libre' ? 2 : r.acces === 'compte-gratuit' ? 1 : 0) + (r.etapes.length > 0 ? 1 : 0);
  const outils = tout
    .filter((r) => r.famille === cle)
    .sort((a, b) => score(b) - score(a) || b.etapes.length - a.etapes.length || sansAccent(a.titre).localeCompare(sansAccent(b.titre), 'fr'));
  const premierId = (PREMIER[cle] ?? []).find((id) => outils.some((r) => r.id === id));
  if (premierId) outils.unshift(...outils.splice(outils.findIndex((r) => r.id === premierId), 1));
  /* Le tri : les outils retenus d'abord, dans l'ordre choisi. */
  const retenus = (SELECTION[cle] ?? []).filter((s) => outils.some((r) => r.id === s.id));
  for (const s of [...retenus].reverse()) outils.unshift(...outils.splice(outils.findIndex((r) => r.id === s.id), 1));

  /* La suite : les outils d’AUTRES questions vers lesquels ceux-ci renvoient. */
  const ids = new Set(outils.map((r) => r.id));
  const suiteIds = [...new Set(outils.flatMap((r) => r.liens))].filter((id) => !ids.has(id));
  const suite = suiteIds
    .map((id) => tout.find((r) => r.id === id))
    .filter((r): r is Ressource => !!r)
    .sort((a, b) => {
      const fa = a.famille ? ORDRE_FAMILLES.indexOf(a.famille) : 99;
      const fb = b.famille ? ORDRE_FAMILLES.indexOf(b.famille) : 99;
      return fa - fb || sansAccent(a.titre).localeCompare(sansAccent(b.titre), 'fr');
    });
  const pourquoi = new Map(retenus.map((s) => [s.id, s.pourquoi]));
  return { outils, suite, nRetenus: retenus.length, pourquoi };
}

/**
 * La question qu'affiche un outil. L'outil « Commencez par » d'une question
 * reprend EXACTEMENT la question par laquelle on est arrivé (« Mon invention
 * existe-t-elle déjà ? ») : une formulation différente d'une page à l'autre
 * déroutait (retour du propriétaire, 2026-10-15). Les autres outils gardent
 * la leur, qui dit ce qu'ils apportent de plus.
 */
export async function questionDeRessource(r: Ressource): Promise<string | null> {
  const cle = r.famille as CleFamille;
  if (VOCABULAIRE[cle]) {
    const { outils } = await outilsDeLaQuestion(cle);
    if (outils[0]?.id === r.id) return VOCABULAIRE[cle].question;
  }
  return r.question ?? null;
}

