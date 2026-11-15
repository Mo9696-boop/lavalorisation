/**
 * Financement — le vocabulaire et les calculs partagés par les pages de stade
 * (/financement/<stade>), les fiches de dispositif (/financement/dispositif/<id>),
 * les pages d'entrée (/financement, /financement/par-stade) et l'échelle de
 * l'accueil (Echelle.astro).
 *
 * Tout ce qui est compté l'est ici, au build, depuis src/data/dispositifs :
 * aucun nombre n'est écrit à la main.
 */
import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import { STADES } from '../content.config';
import { NOMS_STADES, type CleStade } from './stades';
import type { NomIcone } from './icones';
import { statutEnClair } from './echeances';

export type Dispositif = CollectionEntry<'dispositifs'>['data'];
export type Categorie = Dispositif['categorie'];
export type Niveau = Dispositif['niveau'];
export type Beneficiaire = Dispositif['beneficiaires'][number];

/* ------------------------------------------------------------------ */
/* Libellés                                                             */
/* ------------------------------------------------------------------ */

export const CATEGORIES: Record<Categorie, { nom: string; icone: NomIcone }> = {
  subvention: { nom: 'Subvention', icone: 'subvention' },
  'avance-recuperable': { nom: 'Avance récupérable', icone: 'avance' },
  pret: { nom: 'Prêt', icone: 'pret' },
  equity: { nom: 'Fonds propres', icone: 'equity' },
  'quasi-fonds-propres': { nom: 'Quasi-fonds propres', icone: 'quasi' },
  garantie: { nom: 'Garantie', icone: 'garantie' },
  'credit-impot': { nom: "Crédit d'impôt", icone: 'impot' },
  bourse: { nom: 'Bourse', icone: 'bourse' },
  prestation: { nom: 'Prestation', icone: 'prestation' },
  label: { nom: 'Label', icone: 'label' },
  accompagnement: { nom: 'Accompagnement', icone: 'accompagnement' },
};

export const NIVEAUX: Record<Niveau, string> = {
  regional: 'Régional',
  national: 'National',
  europeen: 'Européen',
};

export const BENEFICIAIRES: Record<Beneficiaire, { nom: string; icone: NomIcone }> = {
  doctorant: { nom: 'Doctorant', icone: 'doctorant' },
  postdoc: { nom: 'Post-doc', icone: 'personne' },
  chercheur: { nom: 'Chercheur', icone: 'personne' },
  laboratoire: { nom: 'Laboratoire', icone: 'fiole' },
  etablissement: { nom: 'Établissement', icone: 'etablissement' },
  startup: { nom: 'Start-up', icone: 'pousse' },
  pme: { nom: 'PME', icone: 'immeuble' },
  eti: { nom: 'ETI', icone: 'usine' },
  'grande-entreprise': { nom: 'Grande entreprise', icone: 'tours' },
};

/** Ce que l'aide paie (champ `depenses`), en mots de laboratoire. */
export const DEPENSES = {
  'salaire-doctorant': 'Salaire de doctorant',
  'salaire-postdoc': 'Salaire de post-doc',
  'salaire-ingenieur': "Salaire d'ingénieur ou de technicien",
  'salaire-porteur': 'Salaire du porteur',
  equipement: 'Équipement',
  fonctionnement: 'Fonctionnement (consommables, missions)',
  'frais-pi': 'Frais de brevet et de PI',
  prestations: 'Prestations et sous-traitance',
  mobilite: 'Mobilité, séjours',
  'creation-entreprise': "Création d'entreprise",
  investissement: 'Investissement industriel',
} as const;

/** Les étapes de sélection (champ `selection`), quand la page ne leur donne pas de nom. */
export const ETAPES_SELECTION = {
  'pre-proposition': 'Pré-proposition (dossier court)',
  dossier: 'Dossier complet',
  eligibilite: 'Vérification de l’éligibilité',
  preselection: 'Présélection',
  audition: 'Audition orale',
  comite: 'Comité de sélection',
  resultats: 'Résultats',
  contractualisation: 'Signature de la convention',
} as const;

export const CALENDRIERS: Record<'continu' | 'vagues' | 'date-limite', { nom: string; icone: NomIcone }> = {
  continu: { nom: 'Dépôt en continu', icone: 'continu' },
  vagues: { nom: 'Par vagues', icone: 'vagues' },
  'date-limite': { nom: 'Date limite', icone: 'echeance' },
};

/* ------------------------------------------------------------------ */
/* Familles de financeurs                                               */
/* ------------------------------------------------------------------ */

/**
 * Qui finance, en sept familles. C'est un RANGEMENT du site, pas une donnée :
 * il se déduit de l'opérateur déclaré par chaque fiche (niveau, puis nom de
 * l'opérateur). Une fiche qu'aucune règle ne reconnaît tombe dans « Autres »,
 * jamais dans une famille devinée.
 */
export const FAMILLES = [
  { cle: 'etat', nom: 'État et agences' },
  { cle: 'bpifrance', nom: 'Bpifrance' },
  { cle: 'regions', nom: 'Régions' },
  { cle: 'europe', nom: 'Union européenne' },
  { cle: 'recherche', nom: 'Organismes de recherche' },
  { cle: 'fondations', nom: 'Fondations et associations' },
  { cle: 'reseaux', nom: "Réseaux d'accompagnement" },
  { cle: 'autres', nom: 'Autres' },
] as const;
export type CleFamille = (typeof FAMILLES)[number]['cle'];
export const NOM_FAMILLE = Object.fromEntries(FAMILLES.map((f) => [f.cle, f.nom])) as Record<
  CleFamille,
  string
>;

/* Les fondations et associations qui financent la recherche (opérateur). */
const RE_FONDATIONS =
  /Fondation|\bFRM\b|\bARC\b|AFM|T[ée]l[ée]thon|Ligue (?:nationale )?contre le cancer|Vaincre Alzheimer|Bettencourt|L['’]Or[ée]al|\bFRC\b/i;
const IDS_FONDATIONS = ['financeur-frm', 'financeur-fondation-arc', 'financeur-afm-telethon', 'financeur-ligue-contre-le-cancer'];
/* Les agences de l'État : ANR, ADEME, AID, INCa, ANRS, ANRT, INPI, DGFiP… */
const RE_ETAT =
  /\bANR[ST]?\b|Agence nationale de la recherche|ADEME|\bAID\b|Agence de l['’]innovation de d[ée]fense|\bINCa\b|Institut national du cancer|DGFiP|fiscale|DREETS|INPI|[ÉE]tat|minist/i;
const IDS_ETAT = ['financeur-anr', 'financeur-ademe', 'financeur-aid', 'financeur-inca', 'financeur-sgpi', 'organisme-anrt'];

export function familleDe(d: Dispositif): CleFamille {
  const op = d.operateur_nom ?? '';
  if (d.niveau === 'europeen') return 'europe';
  if (/R[ée]gion/.test(op)) return 'regions';
  if (d.operateur === 'organisme-bpifrance' || /Bpifrance/.test(op)) return 'bpifrance';
  if (/Initiative|R[ée]seau Entreprendre|Cr[ée]alia|Technopoles|P[ée]pite|Incubateurs/i.test(op))
    return 'reseaux';
  if ((d.operateur && IDS_FONDATIONS.includes(d.operateur)) || RE_FONDATIONS.test(op)) return 'fondations';
  if ((d.operateur && IDS_ETAT.includes(d.operateur)) || RE_ETAT.test(op)) return 'etat';
  if (/CNRS|Inria|consortia/i.test(op)) return 'recherche';
  return 'autres';
}

/* ------------------------------------------------------------------ */
/* Le statut en clair (lib/echeances.ts, statutEnClair)                 */
/* ------------------------------------------------------------------ */

/** Ce que le statut lit d'une fiche : statut, dates, note et prochain appel. */
export const statuable = (d: Dispositif) => ({
  statut: d.statut,
  echeances: d.echeances,
  vagues: d.calendrier.type === 'vagues',
  prochainAppel: d.calendrier.prochain_appel,
});

/** La phrase de statut d'une fiche, à une date (la même partout). */
export const statutDe = (d: Dispositif, aujourdhui: Date = new Date()) => statutEnClair(statuable(d), aujourdhui);

/* ------------------------------------------------------------------ */
/* Montants                                                             */
/* ------------------------------------------------------------------ */

const nf = (n: number, max = 1) =>
  n.toLocaleString('fr-FR', { maximumFractionDigits: max }).replace(/ /g, ' ');

/** Un montant en euros, compact : « 3 k€ », « 150 k€ », « 2,5 M€ », « 54 Md€ » (k€ dès 1 000 €, partout). */
export function montantCourt(v: number): string {
  const [n, s] = partsMontant(v);
  return `${n} ${s}`;
}

/** Le même, en deux morceaux (le nombre, le suffixe) : pour les grands chiffres. */
export function partsMontant(v: number): [string, string] {
  if (v >= 1e9) return [nf(v / 1e9), 'Md€'];
  if (v >= 1e6) return [nf(v / 1e6), 'M€'];
  if (v >= 1e3) return [nf(v / 1e3), 'k€'];
  return [nf(v, 0), '€'];
}

/** Une fourchette lisible : « 30 k€ – 2,5 M€ », « jusqu'à 2,5 M€ », « dès 200 k€ ». */
export function fourchette(min: number | null, max: number | null): string | null {
  if (min !== null && max !== null)
    return min === max ? montantCourt(max) : `${montantCourt(min)} – ${montantCourt(max)}`;
  if (max !== null) return `jusqu'à ${montantCourt(max)}`;
  if (min !== null) return `dès ${montantCourt(min)}`;
  return null;
}

/**
 * Un chiffre-clé en morceaux pour l'affichage (et le comptage animé) :
 * le nombre de départ, ses décimales, et ce qui s'écrit après.
 */
export function partsChiffre(valeur: number, unite: string | null) {
  const u = (unite ?? '').trim();
  if (u.startsWith('€')) {
    const reste = u.slice(1).trim(); // « / an »
    let cible = valeur;
    let suffixe = '€';
    if (valeur >= 1e9) [cible, suffixe] = [valeur / 1e9, 'Md€'];
    else if (valeur >= 1e6) [cible, suffixe] = [valeur / 1e6, 'M€'];
    else if (valeur >= 1e3) [cible, suffixe] = [valeur / 1e3, 'k€'];
    const decimales = Number.isInteger(cible) ? 0 : 1;
    return { nombre: cible, decimales, suffixe: reste ? `${suffixe} ${reste}` : suffixe };
  }
  const decimales = Number.isInteger(valeur) ? 0 : 1;
  return { nombre: valeur, decimales, suffixe: u };
}

export const formatNombre = (n: number, decimales: number) =>
  n.toLocaleString('fr-FR', {
    minimumFractionDigits: decimales,
    maximumFractionDigits: decimales,
  }).replace(/ /g, ' ');

/* L'échelle logarithmique des fiches : de 1 k€ à 100 M€, six décades. */
export const LOG_MIN = 1e3;
export const LOG_MAX = 1e8;
export const posLog = (v: number, min = LOG_MIN, max = LOG_MAX) => {
  const c = Math.min(Math.max(v, min), max);
  return (Math.log10(c) - Math.log10(min)) / (Math.log10(max) - Math.log10(min));
};

/* ------------------------------------------------------------------ */
/* Lectures                                                             */
/* ------------------------------------------------------------------ */

export const urlDispositif = (id: string) => `/financement/dispositif/${id}`;
export const urlStade = (cle: string) => `/financement/${cle}`;
export const numeroStade = (cle: string) => STADES.indexOf(cle as CleStade) + 1;

export const nomDispositif = (d: Dispositif) => d.nom ?? d.nom_complet ?? d.id;

/**
 * Le nom qu'un débutant comprend : le nom complet d'abord, le sigle après —
 * « Appel à projets générique (AAPG) ». Seulement quand le nom court est un
 * sigle ou un nom propre (chaque mot commence par une capitale ou un chiffre)
 * et que le nom complet ne le contient pas déjà ; sinon, le nom court, tel
 * qu'il est (« Prêt d'amorçage BEI » reste lisible seul).
 */
export function nomLong(d: Dispositif): string {
  const court = d.nom;
  const complet = d.nom_complet;
  if (!court || !complet || court === complet) return nomDispositif(d);
  if (complet.includes(court)) return complet;
  const mots = court.split(/\s+/);
  const sigle = court.length <= 24 && mots.length <= 3 && mots.every((m) => /^[A-Z0-9ÉÈÀ]/.test(m));
  if (!sigle) return court;
  /* Le nom complet contient déjà chaque mot du nom court (« Biodiversa+ …
     (BiodivFuture) ») : on ne le répète pas. */
  if (mots.every((m) => complet.includes(m))) return complet;
  /* Le nom complet cite déjà le sigle (« … (J-MRSEI) ») : on ne le répète pas. */
  if (mots.some((m) => m.length >= 3 && /[A-Z]{2}/.test(m) && complet.includes(m))) return complet;
  return `${complet} (${court})`;
}

/* ------------------------------------------------------------------ */
/* Ce qui tient lieu de montant, quand la fiche n'en publie pas         */
/* ------------------------------------------------------------------ */

/**
 * Une ligne lue dans la fiche elle-même, jamais calculée : le taux publié
 * (« 30 % des dépenses de recherche des entreprises », tiré du résumé quand
 * il l'écrit), ou une somme écrite dans le résumé (« rémunéré au moins
 * 2 300 € brut mensuels »). null : rien de publié.
 */
export function montantIndicatif(d: Dispositif): string | null {
  if (d.montant_min !== null || d.montant_max !== null) return null;
  const resume = (d.resume ?? '').replace(/\.$/, '');
  const majuscule = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);
  if (d.taux_financement !== null) {
    const m = resume.match(new RegExp(`${d.taux_financement}\\s?%[^,;.]*`));
    return m ? `Taux : ${m[0].trim()}` : `Taux de financement : ${d.taux_financement.toLocaleString('fr-FR')} %`;
  }
  /* Le membre de phrase qui porte une somme en euros. Une enveloppe ou un
     budget de programme n'est pas le montant d'un projet : écarté. */
  const membre = resume
    .split(/,\s|;\s/)
    .find((x) => /\d\s?(?:€|k€|M€)/.test(x) && !/enveloppe|budget|d[ée]penses/i.test(x));
  return membre ? majuscule(membre.trim()) : null;
}

/* ------------------------------------------------------------------ */
/* Les rubriques d'une page de stade                                    */
/* ------------------------------------------------------------------ */

/**
 * Un rangement du site (comme les familles de financeurs), déduit de la
 * fiche, jamais deviné : le nom, la catégorie, les bénéficiaires.
 *   prix        le nom dit « Prix »
 *   theses      estUneThese (contrat doctoral, CIFRE, fin de thèse…)
 *   postdoc     le nom ou le résumé dit post-doc, jeunes chercheurs, jeunes
 *               équipes, retour en France
 *   entreprises tous les bénéficiaires sont des entreprises, ou la fiche
 *               les nomme en premier
 *   projets     le reste : projets, équipes, laboratoires
 */
export const RUBRIQUES = [
  { cle: 'theses', nom: 'Thèses et contrats doctoraux' },
  { cle: 'projets', nom: 'Projets de recherche' },
  { cle: 'postdoc', nom: 'Postdoc et jeunes chercheurs' },
  { cle: 'entreprises', nom: 'Entreprises et start-up' },
  { cle: 'prix', nom: 'Prix' },
] as const;
export type CleRubrique = (typeof RUBRIQUES)[number]['cle'];
const ENTREPRISES: Beneficiaire[] = ['startup', 'pme', 'eti', 'grande-entreprise'];

export function rubriqueDe(d: Dispositif): CleRubrique {
  const noms = [d.nom, d.nom_complet].filter(Boolean).join(' ');
  if (/\bprix\b/i.test(noms)) return 'prix';
  if (estUneThese(d)) return 'theses';
  if (/post-?doc|jeunes? (?:chercheu|[ée]quipe)|retour en France/i.test(`${noms} ${d.resume ?? ''}`)) return 'postdoc';
  const b = d.beneficiaires;
  if (b.length > 0 && (b.every((x) => ENTREPRISES.includes(x)) || ENTREPRISES.includes(b[0]))) return 'entreprises';
  return 'projets';
}

/**
 * Les rubriques par public sont faites pour la recherche (`parPublic`), où
 * thèses, projets et post-docs se mélangent. Aux stades suivants, presque
 * tout va aux entreprises : on range alors par nature de l'aide (la
 * catégorie).
 */
export function rubriquesDe(liste: Dispositif[], parPublic: boolean): { cle: string; nom: string; liste: Dispositif[] }[] {
  if (parPublic)
    return RUBRIQUES.map((r) => ({
      cle: r.cle as string,
      nom: r.nom as string,
      liste: liste.filter((d) => rubriqueDe(d) === r.cle),
    })).filter((r) => r.liste.length > 0);
  const NATURES: { cle: string; nom: string; cats: Categorie[] }[] = [
    { cle: 'subventions', nom: 'Subventions et bourses', cats: ['subvention', 'bourse'] },
    { cle: 'prets', nom: 'Prêts, avances et garanties', cats: ['pret', 'avance-recuperable', 'garantie'] },
    { cle: 'capital', nom: 'Fonds propres et quasi-fonds propres', cats: ['equity', 'quasi-fonds-propres'] },
    { cle: 'impots', nom: "Crédits d'impôt", cats: ['credit-impot'] },
    { cle: 'accompagnement', nom: 'Accompagnement, prestations et labels', cats: ['accompagnement', 'prestation', 'label'] },
  ];
  return NATURES.map((n) => ({ cle: n.cle, nom: n.nom, liste: liste.filter((d) => n.cats.includes(d.categorie)) })).filter(
    (n) => n.liste.length > 0,
  );
}

/* ------------------------------------------------------------------ */
/* Les variantes d'un même produit                                      */
/* ------------------------------------------------------------------ */

/**
 * Des fiches presque identiques (les prêts d'amorçage Bpifrance : même
 * produit, adossé à des financements européens différents) se rangent sous
 * une seule ligne dépliable. Le nom de la famille est un rangement du site ;
 * chaque variante dit sa différence avec ses propres données.
 */
export const VARIANTES = [
  {
    cle: 'bpifrance-pret-amorcage',
    nom: "Prêt d'amorçage Bpifrance",
    prefixe: "Prêt d'amorçage",
    test: (d: Dispositif) => d.id.startsWith('bpifrance-pret-amorcage-'),
  },
];

/** La différence d'une variante, en une ligne : son nom propre, sa fourchette, sa première condition. */
export function differenceVariante(d: Dispositif, prefixe: string): { nom: string; ligne: string } {
  const reste = nomDispositif(d).replace(prefixe, '').trim();
  const nom = reste ? reste.charAt(0).toUpperCase() + reste.slice(1) : nomDispositif(d);
  const elig = (d.eligibilite ?? '').split(/\s?;|, par exemple/)[0].trim().replace(/\.$/, '');
  return { nom, ligne: [fourchette(d.montant_min, d.montant_max), elig].filter(Boolean).join(' · ') };
}

/** Les dispositifs, actifs d'abord, puis par montant décroissant, puis par nom. */
export function trier(liste: Dispositif[]): Dispositif[] {
  return [...liste].sort(
    (a, b) =>
      Number(a.statut !== 'actif') - Number(b.statut !== 'actif') ||
      (b.montant_max ?? -1) - (a.montant_max ?? -1) ||
      nomDispositif(a).localeCompare(nomDispositif(b), 'fr'),
  );
}

let cache: Dispositif[] | null = null;
export async function tousLesDispositifs(): Promise<Dispositif[]> {
  if (!cache) cache = (await getCollection('dispositifs')).map((e) => e.data);
  return cache;
}

export async function dispositifsDuStade(cle: string): Promise<Dispositif[]> {
  return trier((await tousLesDispositifs()).filter((d) => d.stades.includes(cle as CleStade)));
}

/** Pour chaque stade : son numéro, son nom, son compte de dispositifs (actifs et total). */
export async function resumeDesStades() {
  const tous = await tousLesDispositifs();
  return STADES.map((cle, i) => {
    const ici = tous.filter((d) => d.stades.includes(cle));
    return {
      cle,
      n: i + 1,
      nom: NOMS_STADES[cle],
      href: urlStade(cle),
      total: ici.length,
      actifs: ici.filter((d) => d.statut === 'actif').length,
    };
  });
}

/** Les familles de financeurs d'une liste, les plus nombreuses d'abord. */
export function comptesParFamille(liste: Dispositif[]) {
  const m = new Map<CleFamille, number>();
  for (const d of liste) m.set(familleDe(d), (m.get(familleDe(d)) ?? 0) + 1);
  return FAMILLES.filter((f) => m.has(f.cle))
    .map((f) => ({ cle: f.cle, nom: f.nom, compte: m.get(f.cle)! }))
    .sort((a, b) => (a.cle === 'autres' ? 1 : b.cle === 'autres' ? -1 : b.compte - a.compte));
}

/**
 * Les dispositifs liés à une organisation : ceux qu'elle OPÈRE (champ
 * `operateur`) et ceux qu'elle FINANCE (champ `financeurs`), sans doublon —
 * un dispositif opéré n'est pas recompté parmi les financés.
 */
export async function dispositifsDeOrganisation(id: string) {
  const tous = await tousLesDispositifs();
  const opere = trier(tous.filter((d) => d.operateur === id));
  const finance = trier(tous.filter((d) => d.operateur !== id && d.financeurs.includes(id)));
  return { opere, finance, total: opere.length + finance.length };
}

/* ------------------------------------------------------------------ */
/* Opérateurs et financeurs (/financement/operateurs, et son compte     */
/* sur la porte de /financement) : UN seul calcul                       */
/* ------------------------------------------------------------------ */

export type TuileFinanceur = {
  /** id de la fiche de l'annuaire ; null : pas encore de fiche, nommé par les dispositifs */
  id: string | null;
  nom: string;
  opere: number;
  finance: number;
  total: number;
  /** Les noms des dispositifs, opérés d'abord : la page en cite deux. */
  exemples: string[];
};

/**
 * Les familles de la page Opérateurs (src/data/operateurs/page.yaml), chacune
 * avec ses financeurs et le nombre de dispositifs recensés qu'ils opèrent ou
 * financent. Bpifrance ouvre la liste, seule. Un financeur sans fiche dans
 * l'annuaire (`noms`) est compté sur les fiches qui le nomment
 * (`operateur_nom`, `financeurs_noms`) — jamais une fiche inventée.
 * `nombre` : les financeurs qui ont au moins un dispositif recensé.
 */
export async function financeursRecenses() {
  const contenu = (await getEntry('operateurs', 'page'))?.data;
  if (!contenu) throw new Error('Contenu manquant : src/data/operateurs/page.yaml');
  const orgs = new Map((await getCollection('organisations')).map((o) => [o.data.id, o.data]));
  const tous = await tousLesDispositifs();

  const parId = async (id: string): Promise<TuileFinanceur | null> => {
    const o = orgs.get(id);
    if (!o || o.statut !== 'active') return null;  // seulement les fiches recensées (lib/organisations.ts, estRecensee)
    const { opere, finance, total } = await dispositifsDeOrganisation(id);
    return {
      id,
      nom: o.nom ?? o.nom_complet ?? id,
      opere: opere.length,
      finance: finance.length,
      total,
      exemples: [...opere, ...finance].map(nomDispositif),
    };
  };
  const parNom = (nom: string): TuileFinanceur => {
    const sansFiche = (d: Dispositif) => !d.operateur || !orgs.has(d.operateur);
    const opere = tous.filter((d) => sansFiche(d) && d.operateur_nom === nom);
    const finance = tous.filter((d) => !(sansFiche(d) && d.operateur_nom === nom) && d.financeurs_noms.includes(nom));
    return {
      id: null,
      nom,
      opere: opere.length,
      finance: finance.length,
      total: opere.length + finance.length,
      exemples: [...opere, ...finance].map(nomDispositif),
    };
  };

  const BPI = 'organisme-bpifrance';
  const familles = (
    await Promise.all(
      [
        ...(orgs.has(BPI) ? [{ famille: 'Banque publique', role: null as string | null, ids: [BPI], noms: [] as string[] }] : []),
        ...contenu.familles.map((f) => ({ famille: f.famille, role: f.role as string | null, ids: f.ids, noms: f.noms })),
      ].map(async (f) => {
        const toutes = [
          ...(await Promise.all(f.ids.map(parId))).filter((t): t is TuileFinanceur => t !== null),
          ...f.noms.map(parNom),
        ].sort((a, b) => b.total - a.total || a.nom.localeCompare(b.nom, 'fr'));
        const tuiles = toutes.filter((t) => t.total > 0);
        const sansDispositif = toutes.filter((t) => t.total === 0);
        return { famille: f.famille, role: f.role, tuiles, sansDispositif, dispositifs: tuiles.reduce((s, t) => s + t.total, 0) };
      }),
    )
  ).filter((f) => f.tuiles.length + f.sansDispositif.length > 0);

  const nombre = familles.reduce((s, f) => s + f.tuiles.length, 0);
  return { contenu, familles, nombre };
}

/* ------------------------------------------------------------------ */
/* Outils : trouver, calendrier, thèses                                 */
/* ------------------------------------------------------------------ */

/**
 * L'échelle commune des barres de montant d'une liste (même calcul que les
 * pages de stade) : de la décade sous le plus petit montant publié à celle
 * au-dessus du plus grand, deux décades au moins.
 */
export function echelleDe(liste: Dispositif[]): [number, number] {
  const montants = liste.flatMap((d) => [d.montant_min, d.montant_max]).filter((v): v is number => v !== null && v > 0);
  const e: [number, number] = montants.length
    ? [
        Math.pow(10, Math.floor(Math.log10(Math.min(...montants)))),
        Math.pow(10, Math.ceil(Math.log10(Math.max(...montants)) + 1e-9)),
      ]
    : [1e3, 1e8];
  if (e[1] / e[0] < 100) e[1] = e[0] * 100;
  return e;
}

/**
 * Un financement de THÈSE, au sens propre : contrat doctoral, allocation,
 * CIFRE, bourse doctorale, fin de thèse, prix de thèse.
 *   - le nom (ou l'id) dit « thèse », « doctoral », « CIFRE », « PhD » — les
 *     post-doctorats, qui viennent APRÈS la thèse, ne comptent pas ;
 *   - ou c'est une BOURSE dont le doctorant est bénéficiaire.
 * Jamais un accompagnement, une prestation ou un label (i-PhD, Inria Startup
 * Studio), ni un appel à projets générique qui accepte aussi des doctorants.
 */
export function estUneThese(d: Dispositif): boolean {
  if (d.categorie === 'accompagnement' || d.categorie === 'prestation' || d.categorie === 'label') return false;
  const nom = [d.id, d.nom, d.nom_complet].filter(Boolean).join(' ').replace(/post-?doc\w*/gi, '');
  if (/th[eè]se|doctora|cifre|phd/i.test(nom)) return true;
  /* MSCA : ses « Doctoral Networks » financent des contrats de thèse (le
     résumé de la fiche le dit : « Formation doctorale »), même si le
     programme entier est une subvention. */
  if (d.id === 'commission-europeenne-msca') return true;
  return d.categorie === 'bourse' && d.beneficiaires.includes('doctorant');
}

/** Les familles de la page Thèses : celles de familleDe, CIFRE à part. */
export const FAMILLES_THESES = [
  { cle: 'etat', nom: 'État et agences' },
  { cle: 'regions', nom: 'Régions' },
  { cle: 'fondations', nom: 'Fondations et associations' },
  { cle: 'europe', nom: 'Europe' },
  { cle: 'entreprises', nom: 'Entreprises, CIFRE' },
] as const;
export type CleFamilleThese = (typeof FAMILLES_THESES)[number]['cle'];

export function familleThese(d: Dispositif): CleFamilleThese {
  const f = familleDe(d);
  if (f === 'europe') return 'europe';
  if (f === 'regions' || d.niveau === 'regional') return 'regions';
  if (/cifre/i.test(d.id) || d.operateur === 'organisme-anrt') return 'entreprises';
  if (f === 'fondations') return 'fondations';
  return 'etat';
}
