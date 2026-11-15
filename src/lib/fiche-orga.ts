/**
 * Mise en forme d'une fiche d'organisation, AU RENDU.
 *
 * Les données restent telles que les sources les écrivent (dates ISO, adresses
 * de registre en capitales, montants en toutes lettres) : c'est ce qui permet
 * de les recomparer à la source. Seul l'affichage est mis au français courant.
 */
import { partsMontant } from './financement';

const MOIS = [
  'janvier', 'février', 'mars', 'avril', 'mai', 'juin',
  'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre',
];

/** « 2012-07-17 » → « 17 juillet 2012 » ; « 2012-07 » → « juillet 2012 » ; « 2012 » reste « 2012 ». */
export function dateLongue(iso: string | null): string | null {
  if (!iso) return null;
  const m = /^(\d{4})(?:-(\d{2})(?:-(\d{2}))?)?$/.exec(iso.trim());
  if (!m) return iso;
  const [, a, mo, j] = m;
  if (!mo) return a;
  const mois = MOIS[Number(mo) - 1];
  if (!mois) return iso;
  if (!j) return `${mois} ${a}`;
  const jour = Number(j);
  return `${jour === 1 ? '1er' : jour} ${mois} ${a}`;
}

/** Montant écrit en entier (« 50 000 000 € ») → forme courte du site (« 50 M€ »). */
function montantsCourts(t: string): string {
  return t.replace(/(\d{1,3}(?:[   ]\d{3})+)\s?€/g, (tout, nombre: string) => {
    const v = Number(nombre.replace(/[   ]/g, ''));
    if (!Number.isFinite(v) || v < 1e4) return tout;
    const [n, s] = partsMontant(v);
    return `${n} ${s}`;
  });
}

/** Toute date ISO complète glissée dans un texte passe au format long. */
function datesLongues(t: string): string {
  return t.replace(/\b(\d{4}-\d{2}-\d{2})\b/g, (iso) => dateLongue(iso) ?? iso);
}

/** Un texte libre de la fiche, prêt à afficher. */
export function texteLisible(t: string | null): string | null {
  if (t === null) return null;
  return montantsCourts(datesLongues(t));
}

/* ------------------------------------------------------------------ */
/* Adresses de registre                                                 */
/* ------------------------------------------------------------------ */

/* Prépositions et conjonctions : en minuscules au milieu d'une adresse. */
const PREPOSITIONS = new Set(['de', 'du', 'des', 'et', 'en', 'au', 'aux', 'sur', 'sous', 'lès', 'à']);
/* Articles : en minuscules seulement derrière une préposition (« rue de la
   Paix ») ; ailleurs ils ouvrent un nom propre (« rue La Boétie », « 38700 La
   Tronche »). */
const ARTICLES = new Set(['le', 'la', 'les']);
/* Types de voie : en minuscules, comme les écrit l'usage (« 70 quai Perrache »),
   sauf derrière une préposition, où ils font partie du nom (« rue du Chemin
   Vert »). */
const VOIES = new Set([
  'rue', 'avenue', 'av', 'boulevard', 'bd', 'quai', 'place', 'pl', 'chemin', 'allee', 'allée',
  'all', 'impasse', 'cours', 'route', 'rte', 'square', 'passage', 'voie', 'mail', 'esplanade',
  'parvis', 'sentier', 'promenade', 'rond-point', 'villa', 'hameau', 'lieu-dit', 'traverse',
  'montee', 'montée', 'faubourg', 'chaussee', 'chaussée', 'terrasse', 'arrondissement',
]);
/* Abréviations qui restent en capitales. */
const SIGLES = new Set([
  'BP', 'CS', 'TSA', 'ZA', 'ZI', 'ZAC', 'ZAE', 'CHU', 'CNRS', 'CEA', 'CSC', 'SNC', 'II', 'III', 'IV',
]);
/* Quelques mots dont l'accent est sans ambiguïté (le registre les a perdus). */
const ACCENTS: Record<string, string> = {
  allee: 'allée', chaussee: 'chaussée', montee: 'montée',
  marechal: 'Maréchal', general: 'Général', president: 'Président', ecole: 'École',
  universite: 'Université', republique: 'République', liberte: 'Liberté', egalite: 'Égalité',
  fraternite: 'Fraternité', cedex: 'Cedex',
};

const majuscule = (m: string) => (m ? m[0].toLocaleUpperCase('fr') + m.slice(1) : m);
const estNombre = (m: string | null) => !!m && /^\d/.test(m);

/**
 * Un mot d'adresse en capitales, remis en casse ordinaire.
 * `apres` : le mot précédent, en minuscules (null en tête d'adresse).
 */
function motAdresse(brut: string, apres: string | null, suivant: string | null = null): string {
  const enTete = apres === null || estNombre(apres) || apres.endsWith(',') || apres === '-';
  const prepAvant = apres !== null && PREPOSITIONS.has(apres.replace(/,$/, ''));
  /* Numéros : « 1ER » → « 1er », « 16E » → « 16e », « 12BIS » → « 12bis ». */
  if (/\d/.test(brut)) return brut.replace(/^(\d+)(ER|E|EME|BIS|TER)$/, (_, n, x) => n + x.toLowerCase());
  if (SIGLES.has(brut.replace(/,$/, ''))) return brut;
  const bas = brut.toLocaleLowerCase('fr');
  if (bas === 'bis' || bas === 'ter') return bas;
  if (bas === 'c/o') return 'c/o';
  /* « 89 A 91 » : la plage de numéros du registre. */
  if (bas === 'a' && estNombre(apres) && estNombre(suivant)) return 'à';
  /* Mot composé : chaque partie, avec ses propres règles (« Saint-Genis-Laval »,
     « Villeneuve-d'Ascq », « Issy-les-Moulineaux »). */
  if (bas.includes('-') && !VOIES.has(bas) && !/^-+$/.test(bas)) {
    return bas
      .split('-')
      .map((p, i) => {
        if (i === 0) return motAdresse(p.toLocaleUpperCase('fr'), apres);
        if (PREPOSITIONS.has(p) || ARTICLES.has(p)) return p;
        if (/^[dl]['’]/.test(p)) return p.slice(0, 2) + majuscule(p.slice(2));
        return majuscule(p);
      })
      .join('-');
  }
  if (bas.includes('/')) return bas.split('/').map((p) => majuscule(p)).join('/');
  /* Élision : « DE L'ILE » → « de l'Ile », « 1000 L'OCCITANE » → « 1000 L'Occitane ». */
  const elision = /^([ldj]|qu)['’](.+)$/.exec(bas);
  if (elision) {
    const tete = enTete ? majuscule(elision[1]) : elision[1];
    return `${tete}'${majuscule(elision[2])}`;
  }
  /* Un type de voie reste en minuscules derrière son numéro (« 70 quai
     Perrache »), mais ouvre l'adresse quand rien ne le précède. */
  const voie = VOIES.has(bas.replace(/,$/, '')) ? (ACCENTS[bas] ?? bas) : null;
  if (voie) return apres === null || prepAvant || apres.endsWith(',') ? majuscule(voie) : voie;
  if (ACCENTS[bas]) return enTete ? majuscule(ACCENTS[bas]) : ACCENTS[bas];
  if (enTete) return majuscule(bas);
  if (PREPOSITIONS.has(bas)) return bas;
  if (ARTICLES.has(bas)) return prepAvant ? bas : majuscule(bas);
  return majuscule(bas);
}

/**
 * Une adresse de registre, toute en capitales, remise en casse ordinaire :
 * « 30 COURS DE L'ILE SEGUIN 92100 BOULOGNE-BILLANCOURT »
 *   → « 30 cours de l'Ile Seguin 92100 Boulogne-Billancourt ».
 * Une adresse déjà écrite en casse ordinaire n'est pas touchée. Les accents
 * perdus par le registre ne sont pas devinés, sauf quelques mots sans
 * ambiguïté ; l'apostrophe que le registre remplace par une espace
 * (« INSTITUT D OPTIQUE ») est rétablie.
 */
export function adresseLisible(a: string | null): string | null {
  if (!a) return a;
  if (/\p{Ll}/u.test(a)) return a;
  const mots = a
    .replace(/\b([DL]) (?=[A-ZÀ-Ÿ])/g, "$1'")
    .split(/\s+/)
    .filter(Boolean);
  return mots
    .map((m, i) => motAdresse(m, i === 0 ? null : mots[i - 1].toLocaleLowerCase('fr'), mots[i + 1] ?? null))
    .join(' ');
}

/* ------------------------------------------------------------------ */
/* Listes sans doublon                                                  */
/* ------------------------------------------------------------------ */

const cle = (s: string) =>
  s
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/[\s  ]+/g, ' ')
    .trim()
    .toLowerCase();

/** Une liste sans ses doublons (même texte, à la casse et aux accents près). */
export function sansDoublons<T>(liste: T[], cleDe: (x: T) => string = (x) => String(x)): T[] {
  const vus = new Set<string>();
  return liste.filter((x) => {
    const k = cle(cleDe(x));
    if (vus.has(k)) return false;
    vus.add(k);
    return true;
  });
}

const MOTS_VIDES_SIGLE = new Set(['de', 'du', 'des', 'la', 'le', 'les', 'et', 'en', 'pour', 'à', 'aux', 'au', "l", "d"]);
/** « Assistance publique - Hôpitaux de Paris » → « APHP ». */
function initiales(nom: string): string {
  return nom
    .split(/[\s\-–—’']+/)
    .filter((m) => m && !MOTS_VIDES_SIGLE.has(m.toLowerCase()))
    .map((m) => m[0])
    .join('')
    .toUpperCase();
}

/**
 * Dans une énumération en prose (« Établissements : A, B, C. »), retire les
 * entrées répétées, et réunit un sigle suivi de son nom développé
 * (« AP-HP, Assistance publique - Hôpitaux de Paris ») en une seule entrée
 * (« AP-HP (Assistance publique – Hôpitaux de Paris) »).
 */
export function enumerationSansDoublons(texte: string | null): string | null {
  if (!texte) return texte;
  return texte.replace(/( : )([^.;:]+?)(\.|;|$)/g, (tout, deb: string, liste: string, fin: string) => {
    /* Une virgule entre parenthèses n'est pas un séparateur. */
    if (/\([^)]*,/.test(liste)) return tout;
    const items = liste.split(/,\s+/);
    if (items.length < 2) return tout;
    const fusion: string[] = [];
    for (let i = 0; i < items.length; i++) {
      const a = items[i];
      const b = items[i + 1];
      const sigle = a.replace(/[-.\s]/g, '');
      if (b && /^[A-Z]{2,}$/.test(sigle) && initiales(b) === sigle) {
        fusion.push(`${a} (${b.replace(/ - /g, ' – ')})`);
        i++;
      } else {
        fusion.push(a);
      }
    }
    const uniques = sansDoublons(fusion);
    if (uniques.length === items.length) return tout;
    return `${deb}${uniques.join(', ')}${fin}`;
  });
}

/* ------------------------------------------------------------------ */
/* Labels                                                               */
/* ------------------------------------------------------------------ */

type AvecLabel = {
  type: string;
  label: string | null;
  label_valide_jusqu_a: string | null;
  notes: string | null;
  sources: { titre: string }[];
};

/* Ce que les notes ou les sources de la fiche disent de l'appel Carnot 2026. */
const RESULTATS_2026_NON_PUBLIES = /appel[^.]*carnot 2026[^.]*(pas les résultats|résultats non publiés)|carnot 2026[^»]*résultats non publiés/i;

function finDePeriode(d: string): string {
  if (/^\d{4}$/.test(d)) return `${d}-12-31`;
  if (/^\d{4}-\d{2}$/.test(d)) {
    const [a, m] = d.split('-').map(Number);
    const dernier = new Date(Date.UTC(a, m, 0)).getUTCDate();
    return `${d}-${String(dernier).padStart(2, '0')}`;
  }
  return d;
}

/**
 * Le label tel qu'il se lit aujourd'hui.
 *
 * - Carnot : le label de 2020 « pour 4 ans » se lit comme expiré. Si la fiche
 *   elle-même (notes ou sources) établit que les résultats de l'appel 2026 ne
 *   sont pas publiés, on le dit ; sinon on donne l'année du label, sans durée.
 * - Label à échéance (`label_valide_jusqu_a`) dépassée au moment du build :
 *   on garde le label et on dit, sans rien supposer de la suite, que la
 *   période est achevée.
 */
export function labelLisible(o: AvecLabel, aujourdhui = new Date().toISOString().slice(0, 10)): string | null {
  if (!o.label) return null;
  if (o.type === 'carnot') {
    const preuve = [o.notes ?? '', ...o.sources.map((s) => s.titre)].some((t) => RESULTATS_2026_NON_PUBLIES.test(t));
    if (preuve) return 'Institut Carnot — label obtenu en 2020 ; résultats de l’appel 2026 non publiés';
    const annee = /\b(20\d{2})\b/.exec(o.label)?.[1];
    return annee ? `Institut Carnot — label obtenu en ${annee}` : texteLisible(o.label);
  }
  if (o.label_valide_jusqu_a && finDePeriode(o.label_valide_jusqu_a) < aujourdhui) {
    const fin = dateLongue(finDePeriode(o.label_valide_jusqu_a));
    return `${texteLisible(o.label)} — période achevée le ${fin}`;
  }
  return texteLisible(o.label);
}
