/**
 * Échéances — l'état d'un dispositif à une date donnée (ouvert, bientôt, clos)
 * et la lecture des dates publiées (`echeances` des fiches).
 *
 * Module PUR : aucun import d'astro:content. Il tourne deux fois :
 *   - au build, pour l'ordre et l'image statique des pages ;
 *   - dans le navigateur, avec la date du jour du visiteur, pour qu'une date
 *     passée ne soit jamais affichée comme à venir (une page construite il y a
 *     trois semaines reste juste).
 *
 * Règle zéro : on ne lit que ce que la fiche publie. Une date au mois
 * (`precision: mois`) vaut tout le mois : elle n'est « passée » qu'une fois le
 * mois fini, et elle s'écrit « nov. 2026 », jamais « 1 nov. 2026 ».
 */

export type TypeEcheance = 'ouverture' | 'cloture' | 'resultats';
export type Etat = 'ouvert' | 'bientot' | 'clos';

export interface EcheanceBrute {
  type: TypeEcheance;
  /** AAAA-MM-JJ (le 1er du mois quand precision = mois). */
  date: string;
  precision: 'jour' | 'mois';
  libelle?: string | null;
  source?: string;
  /** Une date limite réservée aux candidats retenus à une première étape. */
  etape2?: boolean;
}

/** Le minimum pour calculer un état. */
export interface Calable {
  statut: 'actif' | 'suspendu' | 'clos';
  echeances: EcheanceBrute[];
  /** Calendrier « par vagues » (une campagne à la fois) : sans date publiée,
      on ne peut pas dire qu'il est ouvert aujourd'hui. */
  vagues?: boolean;
  /** Une fiche entière (Dispositif) porte son calendrier : lu à défaut de `vagues`. */
  calendrier?: { type?: string | null };
}

/** Par vagues, et aucune date publiée : pas ouvert, prochaine date inconnue. */
const vaguesSansDate = (d: Calable) =>
  d.statut === 'actif' && d.echeances.length === 0 && (d.vagues ?? d.calendrier?.type === 'vagues');

const jour = (iso: string): Date => {
  const [a, m, j] = iso.split('-').map(Number);
  return new Date(a, (m ?? 1) - 1, j ?? 1);
};

/** Le premier et le dernier jour couverts par une échéance. */
export function bornes(e: EcheanceBrute): [Date, Date] {
  const d = jour(e.date);
  if (e.precision === 'mois') return [new Date(d.getFullYear(), d.getMonth(), 1), new Date(d.getFullYear(), d.getMonth() + 1, 0)];
  return [d, d];
}

/** Minuit, aujourd'hui (ou au jour donné). */
export const debutDuJour = (t: Date = new Date()) => new Date(t.getFullYear(), t.getMonth(), t.getDate());

/** Passée = son dernier jour est derrière nous. Le jour même reste à venir. */
export const estPassee = (e: EcheanceBrute, aujourdhui: Date) => bornes(e)[1] < debutDuJour(aujourdhui);

/** Les échéances encore à venir, dans l'ordre. */
export function aVenir<T extends EcheanceBrute>(liste: T[], aujourdhui: Date): T[] {
  return liste
    .filter((e) => !estPassee(e, aujourdhui))
    .sort((a, b) => +bornes(a)[0] - +bornes(b)[0] || +bornes(a)[1] - +bornes(b)[1]);
}

/**
 * L'état d'un dispositif à une date.
 *   bientôt  une ouverture annoncée arrive avant la prochaine clôture, ou le
 *            dispositif est clos mais une date future est publiée
 *   ouvert   actif, et aucune ouverture annoncée ne précède la prochaine clôture
 *   clos     suspendu, ou clos sans aucune date future publiée, ou « par
 *            vagues » sans aucune date publiée (relecture du 2026-10-15 : le
 *            CNES PDOC+ n'ouvre qu'au premier trimestre), ou actif dont
 *            toutes les dates limites publiées sont passées (2026-10-15 : un
 *            appel dont la dernière date limite est derrière nous n'est plus
 *            ouvert, même si la fiche dit « actif »)
 * Une date limite d'étape 2 (réservée aux présélectionnés) n'ouvre rien à un
 * nouveau venu : elle ne compte pas comme clôture d'un appel ouvert.
 * `cle` est la date qui compte : la clôture d'un appel ouvert, l'ouverture
 * (ou la clôture) d'un appel à venir ; null quand aucune date n'est publiée.
 */
export function etatDe<T extends EcheanceBrute>(
  d: { statut: Calable['statut']; echeances: T[]; vagues?: boolean; calendrier?: Calable['calendrier'] },
  aujourdhui: Date,
): { etat: Etat; cle: T | null } {
  if (d.statut === 'suspendu') return { etat: 'clos', cle: null };
  if (vaguesSansDate(d)) return { etat: 'clos', cle: null };
  const futures = aVenir(d.echeances, aujourdhui);
  const auj = debutDuJour(aujourdhui);
  const cloture = futures.find((e) => e.type === 'cloture' && !estEtape2(e)) ?? null;
  /* Une ouverture « au mois » du mois en cours n'est pas encore sûre : elle
     reste « bientôt » tant qu'elle n'est pas passée. */
  const ouverture = futures.find((e) => e.type === 'ouverture' && (e.precision === 'mois' || bornes(e)[0] > auj)) ?? null;
  if (ouverture && (!cloture || +bornes(ouverture)[0] <= +bornes(cloture)[0])) return { etat: 'bientot', cle: ouverture };
  if (cloture) return { etat: d.statut === 'actif' ? 'ouvert' : 'bientot', cle: cloture };
  if (d.statut === 'actif' && d.echeances.some((e) => e.type === 'cloture')) return { etat: 'clos', cle: null };
  return { etat: d.statut === 'actif' ? 'ouvert' : 'clos', cle: null };
}

export const RANG_ETAT: Record<Etat, number> = { ouvert: 0, bientot: 1, clos: 2 };

/** Ordre d'affichage : ouverts, puis bientôt, puis clos ; dans chaque groupe, la date la plus proche d'abord. */
export function comparerEtats(a: { etat: Etat; cle: EcheanceBrute | null }, b: { etat: Etat; cle: EcheanceBrute | null }): number {
  const r = RANG_ETAT[a.etat] - RANG_ETAT[b.etat];
  if (r) return r;
  if (a.cle && b.cle) return +bornes(a.cle)[0] - +bornes(b.cle)[0];
  return Number(!a.cle) - Number(!b.cle);
}

/* ------------------------------------------------------------------ */
/* Le statut en clair : une seule phrase, la même partout               */
/* (tuile, fiche, trouveur, calendrier)                                 */
/* ------------------------------------------------------------------ */

/* Une date limite d'ÉTAPE 2 : dossiers complets, projets présélectionnés,
   propositions détaillées… Seuls les candidats retenus à la première étape
   peuvent y déposer : elle n'ouvre rien à un nouveau venu. Lu sur le
   libellé de l'échéance, tel que la source l'écrit. */
const RE_ETAPE2 =
  /[ée]tape\s*2|projets?\s+(?:complets|pr[ée]s[ée]lectionn)|dossiers?\s+(?:complets|d[ée]taill)|propositions?\s+d[ée]taill|candidats?\s+retenus|pr[ée]s[ée]lectionn/i;

export function estEtape2(e: EcheanceBrute): boolean {
  if (e.etape2) return true;
  return e.type === 'cloture' && !!e.libelle && RE_ETAPE2.test(e.libelle);
}

/** Ce qu'il faut pour écrire le statut. */
export interface Statuable extends Calable {
  /** `calendrier.prochain_appel`, en clair (« mai 2027 »). */
  prochainAppel?: string | null;
}

export type GenreStatut = 'cloture' | 'ouverture' | 'etape2' | 'non-annonce' | 'suspendu';

/** « le 13 octobre 2026 », « le 1er décembre 2026 », « en novembre 2026 ». */
export function leJour(e: EcheanceBrute): string {
  const d = jour(e.date);
  if (e.precision === 'mois') return `en ${MOIS_LONGS[d.getMonth()]} ${d.getFullYear()}`;
  return `le ${d.getDate() === 1 ? '1er' : d.getDate()} ${MOIS_LONGS[d.getMonth()]} ${d.getFullYear()}`;
}

/**
 * Le statut d'un dispositif, en une phrase déduite des dates, dans cet ordre :
 *   « Clôture le … »    la prochaine date limite ouverte à tous
 *   « Prochain appel : date limite le … »
 *                       un appel clos dont la prochaine date limite est publiée
 *   « Ouvre le … »      une ouverture annoncée avant cette date limite
 *   « Ouvre en … »      un prochain appel annoncé au mois près
 *   « Prochaine date non publiée »
 *                       aussi quand il ne reste qu'une date limite d'étape 2,
 *                       réservée aux présélectionnés (genre 'etape2')
 * Ces phrases seulement, partout (décision du propriétaire, octobre 2026 ;
 * « Prochain appel : date limite le … » validée le 2026-10-15).
 * null : dispositif actif sans date publiée (dépôt au fil de l'eau) — rien à
 * annoncer. `cle` : l'échéance citée, pour retirer la phrase une fois passée.
 */
export function statutEnClair(
  d: Statuable,
  aujourdhui: Date,
): { genre: GenreStatut; texte: string; cle: EcheanceBrute | null } | null {
  if (d.statut === 'suspendu') return { genre: 'suspendu', texte: 'Suspendu', cle: null };
  const futures = aVenir(d.echeances, aujourdhui);
  const auj = debutDuJour(aujourdhui);
  const cloture = futures.find((e) => e.type === 'cloture' && !estEtape2(e)) ?? null;
  const ouverture = futures.find((e) => e.type === 'ouverture' && (e.precision === 'mois' || bornes(e)[0] > auj)) ?? null;
  if (ouverture && (!cloture || +bornes(ouverture)[0] <= +bornes(cloture)[0]))
    return { genre: 'ouverture', texte: `Ouvre ${leJour(ouverture)}`, cle: ouverture };
  /* Un appel clos dont la prochaine date limite est déjà publiée (sans date
     d'ouverture) : ce n'est pas une clôture d'appel ouvert. */
  if (cloture && d.statut !== 'actif')
    return { genre: 'ouverture', texte: `Prochain appel : date limite ${leJour(cloture)}`, cle: cloture };
  if (cloture) return { genre: 'cloture', texte: `Clôture ${leJour(cloture)}`, cle: cloture };
  const etape2 = futures.find((e) => e.type === 'cloture') ?? null;
  if (etape2) return { genre: 'etape2', texte: 'Prochaine date non publiée', cle: etape2 };
  /* Actif, sans date limite publiée : dépôt au fil de l'eau, rien à annoncer.
     Actif dont toutes les dates limites sont passées : comme un appel clos. */
  if (d.statut === 'actif' && !d.echeances.some((e) => e.type === 'cloture') && !vaguesSansDate(d)) return null;
  if (d.prochainAppel) return { genre: 'ouverture', texte: `Ouvre en ${d.prochainAppel}`, cle: null };
  return { genre: 'non-annonce', texte: 'Prochaine date non publiée', cle: null };
}

/**
 * La dernière date écrite dans une note de calendrier (« ouvert jusqu'au
 * 6 novembre 2026 ») en AAAA-MM-JJ, ou null. Une note recopie la source :
 * une fois cette date passée, elle se lit au passé (voir noteDuJour).
 */
export function finDeNote(texte: string | null | undefined): string | null {
  if (!texte) return null;
  let fin: string | null = null;
  for (const m of texte.matchAll(/\b(1er|\d{1,2}) (janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre) (\d{4})/g)) {
    const iso = `${m[3]}-${String(MOIS_LONGS.indexOf(m[2]) + 1).padStart(2, '0')}-${String(m[1] === '1er' ? 1 : Number(m[1])).padStart(2, '0')}`;
    if (!fin || iso > fin) fin = iso;
  }
  return fin;
}

/** Une note de calendrier à la date du jour : au passé quand sa dernière date l'est. */
export function noteDuJour(texte: string, aujourdhui: Date): string {
  const fin = finDeNote(texte);
  if (!fin || /\bclos|clôtur|ferm/i.test(texte)) return texte;
  return jour(fin) < debutDuJour(aujourdhui) ? `Dernier appel connu : ${texte}` : texte;
}

/**
 * Le statut d'une fiche de dispositif : la marque datée de l'identité
 * (« Clôture le … », « Ouvre le … ») et la phrase sous le résumé quand aucun
 * appel n'est ouvert. Calculé au build ET dans le navigateur, à la date du
 * visiteur (la page a pu être construite des semaines plus tôt).
 */
export function statutDeFiche(d: Statuable, aujourdhui: Date): { marque: { texte: string; fin: string } | null; phrase: string | null } {
  const s = statutEnClair(d, aujourdhui);
  const ouvert = etatDe(d, aujourdhui).etat === 'ouvert';
  const marque = s?.cle ? { texte: s.texte, fin: isoFin(s.cle) } : null;
  let phrase: string | null = null;
  if (s?.genre === 'suspendu') phrase = 'Ce dispositif est suspendu. Voir la page officielle.';
  else if (!ouvert) phrase = s && !s.cle ? `Aucun appel n’est ouvert aujourd’hui. ${s.texte}.` : 'Aucun appel n’est ouvert aujourd’hui.';
  return { marque, phrase };
}

/**
 * Le compteur des appels : ceux dont une date limite ouverte à tous est à
 * venir, et, à part, les dispositifs ouverts sans date limite publiée (le
 * même ensemble que partout ailleurs sur le site, etatDe).
 */
export function compterOuverts(liste: (Statuable & { continu: boolean })[], aujourdhui: Date) {
  let aDate = 0;
  let continu = 0;
  for (const d of liste) {
    if (etatDe(d, aujourdhui).etat !== 'ouvert') continue;
    const s = statutEnClair(d, aujourdhui);
    if (s?.genre === 'cloture') aDate++;
    /* Ouvert sans date limite publiée : le même ensemble que la liste « Ouverts
       sans date limite publiée » du calendrier (relecture du 2026-10-15 : 41
       en tête, 81 en bas de la même page). */
    else continu++;
  }
  return { aDate, continu };
}

/** L'ISO du dernier jour couvert par une échéance (pour data-date-fin). */
export function isoFin(e: EcheanceBrute): string {
  const f = bornes(e)[1];
  return `${f.getFullYear()}-${String(f.getMonth() + 1).padStart(2, '0')}-${String(f.getDate()).padStart(2, '0')}`;
}

/* ------------------------------------------------------------------ */
/* Écriture                                                             */
/* ------------------------------------------------------------------ */

const MOIS_COURTS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
const MOIS_LONGS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];

export const moisCourt = (m: number) => MOIS_COURTS[m];
export const moisLong = (m: number) => MOIS_LONGS[m];

/** « 12 novembre 2026 », ou « novembre 2026 » pour une date au mois. */
export function dateCourte(e: EcheanceBrute): string {
  const d = jour(e.date);
  return e.precision === 'mois'
    ? `${MOIS_LONGS[d.getMonth()]} ${d.getFullYear()}`
    : `${d.getDate() === 1 ? '1er' : d.getDate()} ${MOIS_LONGS[d.getMonth()]} ${d.getFullYear()}`;
}

/** Les morceaux d'un grand affichage : { jour: '12' | null, mois: 'novembre', annee: '2026' }. */
export function dateEnMorceaux(e: EcheanceBrute) {
  const d = jour(e.date);
  return {
    jour: e.precision === 'mois' ? null : String(d.getDate()),
    mois: MOIS_LONGS[d.getMonth()],
    annee: String(d.getFullYear()),
  };
}

export const NOMS_TYPES: Record<TypeEcheance, string> = {
  ouverture: 'Ouverture',
  cloture: 'Clôture',
  resultats: 'Résultats',
};

/**
 * Le délai en mots, en minuscules, pour une phrase (« dans 2 mois »,
 * « aujourd'hui ») : la MÊME règle que le calendrier (delaiEnMots), pour
 * qu'une date se lise pareil partout (relecture du 2026-10-15 : « dans 60
 * jours » sur la fiche, « dans 2 mois » au calendrier). null si passée.
 */
export function delaiEnClair(e: EcheanceBrute, aujourdhui: Date): string | null {
  const t = delaiEnMots(e, aujourdhui)?.texte;
  return t ? t.charAt(0).toLowerCase() + t.slice(1) : null;
}

/* ------------------------------------------------------------------ */
/* Index compact (JSON embarqué par les pages)                          */
/* ------------------------------------------------------------------ */

/** [type 0|1|2, 'AAAA-MM-JJ', precision 0 jour | 1 mois, étape 2 0 | 1] */
export type EcheanceCompacte = [0 | 1 | 2, string, 0 | 1, (0 | 1)?];
const TYPES: TypeEcheance[] = ['ouverture', 'cloture', 'resultats'];

export const compacter = (e: EcheanceBrute): EcheanceCompacte => {
  const c: EcheanceCompacte = [TYPES.indexOf(e.type) as 0 | 1 | 2, e.date, e.precision === 'mois' ? 1 : 0];
  if (estEtape2(e)) c.push(1);
  return c;
};
export const decompacter = (c: EcheanceCompacte): EcheanceBrute => ({
  type: TYPES[c[0]],
  date: c[1],
  precision: c[2] === 1 ? 'mois' : 'jour',
  etape2: c[3] === 1,
});

/* ------------------------------------------------------------------ */
/* L'agenda (calendrier des appels) : le délai en mots                   */
/* ------------------------------------------------------------------ */

/** Une date limite à quatorze jours ou moins : son délai s'écrit en gras. */
export const JOURS_BIENTOT_FERME = 14;

/**
 * Le délai, en mots, pour l'agenda : « Aujourd'hui », « Demain »,
 * « dans 4 jours », « dans 3 semaines » (jusqu'à huit), « dans 2 mois » ; pour une date au
 * mois : « Ce mois-ci », « Le mois prochain », « dans 3 mois ».
 * `urgent` : une date limite (clôture) qui tombe dans quatorze jours ou moins.
 * null si la date est passée.
 */
export function delaiEnMots(e: EcheanceBrute, aujourdhui: Date): { texte: string; urgent: boolean } | null {
  if (estPassee(e, aujourdhui)) return null;
  const auj = debutDuJour(aujourdhui);
  const [debut, fin] = bornes(e);
  const jusquaLaFin = Math.round((+fin - +auj) / 864e5);
  const urgent = e.type === 'cloture' && jusquaLaFin <= JOURS_BIENTOT_FERME;
  if (e.precision === 'mois') {
    if (debut <= auj) return { texte: 'Ce mois-ci', urgent };
    const m = (debut.getFullYear() - auj.getFullYear()) * 12 + debut.getMonth() - auj.getMonth();
    return { texte: m === 1 ? 'Le mois prochain' : `dans ${m} mois`, urgent };
  }
  const j = Math.round((+debut - +auj) / 864e5);
  let texte: string;
  if (j === 0) texte = "Aujourd'hui";
  else if (j === 1) texte = 'Demain';
  else if (j < 14) texte = `dans ${j} jours`;
  else if (j <= 56) texte = `dans ${Math.round(j / 7)} semaines`;
  else {
    /* En mois du calendrier, comme les dates « au mois » : le 31 décembre,
       lu le 15 octobre, est « dans 2 mois » (pas 77 jours arrondis à 3). */
    const m = (debut.getFullYear() - auj.getFullYear()) * 12 + debut.getMonth() - auj.getMonth();
    texte = `dans ${m} mois`;
  }
  return { texte, urgent };
}
