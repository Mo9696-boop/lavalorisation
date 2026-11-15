/**
 * « Qui contacter ? » — lecture et vérification des données de l'outil.
 *
 * Les textes et la logique vivent dans src/data/qui-contacter.yaml (schéma :
 * collection `quiContacter`, src/content.config.ts). Ce module les relie aux
 * données du site et FAIT ÉCHOUER LE BUILD dès qu'un renvoi ne mène à rien :
 * une organisation absente ou retirée, un type inconnu, une liste, une
 * ressource, une page ou un mot des Bases qui n'existent pas, une condition
 * qui vise une question ou une réponse inexistante.
 *
 * Rien n'est inventé ici : chaque structure affichée est une fiche de
 * src/data/organisations, avec ses sources et sa date de vérification ; chaque
 * lien officiel est un champ de cette fiche (ou d'une fiche Ressource).
 */
import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import { ARCHITECTURE, LIBELLES_TYPE, urlCategorie, urlSous } from './architecture';
import { organisationsActives } from './organisations';
import { REGIONS, TOUS_LES_STADES } from './trouver';
import { STADES } from '../content.config';
import { NOMS_STADES } from './stades';
import { FAMILLES, TOUS_LES_METIERS, urlMetier } from './metiers';
import { urlStade } from './financement';
import { urlRessource } from './ressources';
import { ancreMot } from './ancre-mot';
import { TERMES } from './bases';
import { ANCIENNE_REGION, VILLE_REGION } from './villes-regions';
import { correspond, SECTEUR_LIBRE, slugRegion, type Condition } from './qui-contacter-regles';

type Donnees = CollectionEntry<'quiContacter'>['data'];
type SituationBrute = Donnees['situations'][number];
type GroupeBrut = SituationBrute['groupes'][number];
type LienBrut = SituationBrute['ou_trouver'][number];
type TexteBrut = SituationBrute['avant'][number];

/**
 * Un morceau de texte : du texte, un mot des Bases, ou la région choisie.
 * Un mot porte son lien (/#mot-…, sa carte sur l'accueil) et son ancre, qui
 * nomme aussi sa bulle de définition dans l'outil (voir Mot).
 */
export type Morceau =
  | { t: string; href?: string; ancre?: string }
  | { region: true; en?: boolean }
  /** {secteur} : le secteur choisi, en minuscules. */
  | { secteur: true }
  /** {premier:satt} ou {premier:irt|ite} : le nom de la première structure de ce
   *  type montrée dans le résultat (listes de la région). Sans structure, le
   *  texte qui le contient n'est pas montré. */
  | { premier: string[]; tous: boolean };
/* {tous:satt} : les noms de TOUTES les structures de ce type montrées (trois
   au plus, puis « et d'autres, dans la liste plus bas »). */

/** Le message à copier : une variante, choisie par sa condition. */
export interface Message {
  si: Condition | null;
  a: Morceau[];
  objet: Morceau[];
  lignes: Texte[];
}

/** Un mot des Bases employé par l'outil : sa définition est, mot pour mot, celle de la carte. */
export interface Mot {
  terme: string;
  definition: string;
  ancre: string;
}

export interface Option {
  cle: string;
  libelle: string;
  aide: string | null;
}
export interface Question {
  cle: string;
  legende: string;
  options: Option[];
}
export interface Texte {
  morceaux: Morceau[];
  si: Condition | null;
}
export interface Tuile {
  id: string;
  nom: string;
  href: string;
  type: string;
  /** Le type de la fiche (satt, carnot…), pour {premier:…}. */
  cleType: string;
  mention: string | null;
  lien: { url: string; hote: string } | null;
  verifie: string | null;
  /** Régions, en forme d'adresse (slugRegion). */
  regions: string[];
  /** Clés de secteur couvertes (questions.secteur). */
  secteurs: string[];
  /** Secteur → les domaines de la fiche qui l'y rangent. */
  domaines: Record<string, string[]>;
  /** Nombre de domaines de la fiche (hors catégories numérotées). */
  nbDomaines: number;
}
export interface Groupe {
  titre: string;
  /** Titre et message vide sans secteur choisi (« Plusieurs secteurs, ou un autre »), ou null. */
  titreSansSecteur: string | null;
  videSansSecteur: string | null;
  intro: Morceau[] | null;
  si: Condition | null;
  filtres: ('region' | 'secteur')[];
  tuiles: Tuile[];
  liste: { href: string; texte: string };
  vide: string;
  /**
   * Titre de la sous-liste repliée des structures du même secteur situées
   * dans d'autres régions (ex. les instituts Carnot), ou null. Jamais
   * mélangées à la liste « votre région ».
   */
  ailleurs: string | null;
}
export interface Renvoi {
  texte: Morceau[];
  si: Condition | null;
  /** La page du site (fiche, ressource, liste, page, autre parcours). */
  href: string;
  /** Le parcours visé, pour un renvoi vers un autre parcours de l'outil. */
  situation: string | null;
  /** La page officielle, quand le renvoi en a une, et sa date de vérification. */
  officiel: { url: string; hote: string; verifie: string | null } | null;
}
export interface Situation {
  cle: string;
  choix: string;
  resume: string;
  questions: string[];
  /** Question → condition : la question est sautée quand les réponses y correspondent. */
  sauter: Record<string, Condition>;
  defaut: Record<string, string>;
  recherche: string;
  chercherEtablissement: boolean;
  special: 'financement' | 'metiers' | 'carte' | null;
  action: Texte[];
  message: Message[];
  interlocuteur: Texte[];
  precision: Texte[];
  pourquoi: Texte[];
  rappel: Texte[];
  peutFaire: Texte[];
  avant: Texte[];
  groupes: Groupe[];
  ouTrouver: Renvoi[];
  autresPistes: Renvoi[];
  depend: Texte[];
}
export interface Outil {
  intro: string;
  precaution: string;
  mailErreur: string;
  questions: Question[];
  situations: Situation[];
  /** Les mots des Bases liés dans les textes, dans l'ordre de leur première apparition. */
  mots: Mot[];
}

const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
/** « 2026-10-03 » → « 3 octobre 2026 » (même forme que Statut.astro). */
export function dateFr(iso: string): string {
  const [a, m, j] = iso.split('-').map(Number);
  return `${j === 1 ? '1er' : j} ${MOIS[m - 1]} ${a}`;
}
const hoteDe = (url: string) => new URL(url).host.replace(/^www\./, '');

/* La même région s'écrit de plusieurs façons dans les fiches (« PACA »,
   apostrophe droite ou courbe), et une structure peut en couvrir plusieurs
   (« Hauts-de-France / Grand Est »). */
const ALIAS_REGIONS: Record<string, string> = {
  PACA: "Provence-Alpes-Côte d'Azur",
  'Provence-Alpes-Côte d’Azur': "Provence-Alpes-Côte d'Azur",
};
function regionsDe(valeur: string | null): string[] {
  if (!valeur) return [];
  const connues = new Set<string>(REGIONS);
  return valeur
    .split(' / ')
    .map((v) => ALIAS_REGIONS[v.trim()] ?? v.trim())
    .filter((v) => connues.has(v))
    .map(slugRegion);
}

/** Les villes de fiches sans région qu'aucune table ne place (signalées une fois au build). */
const villesInconnues = new Set<string>();

/**
 * Les régions d'une fiche, en forme d'adresse :
 *   1. l'UNION du champ `region` (le siège) et des régions nommées dans son
 *      `perimetre` (noms exacts, ou ancien nom sans ambiguïté) : un pôle
 *      interrégional paraît dans chacune de ses régions (annuaire DGE), pas
 *      seulement dans celle de son siège ;
 *   2. sinon, une fiche sans région ni périmètre : la région de chacune de
 *      ses villes (src/lib/villes-regions.ts). Une fiche AVEC un périmètre
 *      n'y passe pas : la ville de son siège ne dit pas toute son étendue.
 * Rien n'est deviné : une valeur inconnue ne donne aucune région.
 */
function regionsFiche(o: { region: string | null; perimetre: string[]; ville: string[] }): string[] {
  const directes = regionsDe(o.region);
  const connues = new Set<string>(REGIONS);
  const noms = (liste: string[], table: Record<string, string>) =>
    [...new Set(liste.map((v) => v.trim()).map((v) => ALIAS_REGIONS[v] ?? (connues.has(v) ? v : table[v])).filter((v): v is string => !!v))];
  const duPerimetre = noms(o.perimetre, ANCIENNE_REGION).map(slugRegion);
  if (directes.length || o.perimetre.length) return [...new Set([...directes, ...duPerimetre])];
  for (const v of o.ville) if (!VILLE_REGION[v.trim()] && !connues.has(v.trim())) villesInconnues.add(v.trim());
  return noms(o.ville, VILLE_REGION).map(slugRegion);
}

/** Les mots des Bases (src/lib/bases.ts), par intitulé exact : un mot retiré casse le build. */
function motsDesBases(): Map<string, Mot> {
  return new Map(TERMES.map((t) => [t.terme, { terme: t.terme, definition: t.definition, ancre: ancreMot(t.terme) }]));
}

let memo: Outil | null = null;

export async function outilQuiContacter(): Promise<Outil> {
  if (memo) return memo;
  const entree = await getEntry('quiContacter', 'outil');
  if (!entree) throw new Error('Qui contacter ? : src/data/qui-contacter.yaml introuvable.');
  const d = entree.data;
  const erreur = (m: string): never => {
    throw new Error(`Qui contacter ? (src/data/qui-contacter.yaml) : ${m}`);
  };

  /* ---------- Les questions, et leurs options générées ---------- */
  const questions: Question[] = d.questions.map((q) => {
    let options: Option[];
    if (q.source === 'region') options = REGIONS.map((r) => ({ cle: slugRegion(r), libelle: r, aide: null }));
    else if (q.source === 'stade')
      options = [
        ...STADES.map((s) => ({ cle: s, libelle: NOMS_STADES[s], aide: null })),
        { cle: TOUS_LES_STADES, libelle: 'Je ne sais pas', aide: 'Tous les stades' },
      ];
    else if (q.source === 'famille_metier')
      options = [
        ...FAMILLES.map((f) => ({ cle: f.id, libelle: f.label, aide: `${f.metiers.length} métier${f.metiers.length > 1 ? 's' : ''}` })),
        { cle: 'tout', libelle: 'Je ne sais pas encore', aide: 'Toutes les familles' },
      ];
    else options = q.options.map((o) => ({ cle: o.cle, libelle: o.libelle, aide: o.aide }));
    if (options.length < 2) erreur(`la question « ${q.cle} » a moins de deux réponses.`);
    return { cle: q.cle, legende: q.legende, options };
  });
  const parCle = new Map(questions.map((q) => [q.cle, q]));
  const secteurs = d.questions.find((q) => q.cle === 'secteur')?.options ?? [];

  const verifierCondition = (si: Condition | undefined, ou: string, autorisees: string[]) => {
    if (!si) return;
    for (const [q, v] of Object.entries(si)) {
      if (!autorisees.includes(q)) erreur(`${ou} : la condition vise « ${q} », qui n'est pas une question de ce parcours.`);
      const valides = parCle.get(q)!.options.map((o) => o.cle);
      for (const x of Array.isArray(v) ? v : [v])
        if (!valides.includes(x)) erreur(`${ou} : « ${x} » n'est pas une réponse de la question « ${q} ».`);
    }
  };

  /* ---------- Les renvois possibles ---------- */
  const orgs = await organisationsActives();
  const orgParId = new Map(orgs.map((o) => [o.data.id, o.data]));
  const ressources = new Map((await getCollection('ressources')).map((r) => [r.data.id, r.data]));
  const mots = motsDesBases();
  const employes = new Map<string, Mot>();
  const listes = new Map<string, { href: string; titre: string }>();
  const pages = new Set<string>(['/financement/trouver', '/ressources', '/recherche', '/cvlab', '/a-propos']);
  for (const m of ARCHITECTURE) {
    pages.add(m.lienDirect ?? `/${m.slug}`);
    for (const c of m.categories) {
      pages.add(urlCategorie(m, c));
      for (const s of c.sous) {
        pages.add(urlSous(m, c, s));
        /* Deux sous-catégories au même slug (« tous-les-cabinets ») : ambiguës, jamais une liste. */
        if (listes.has(s.slug)) listes.set(s.slug, { href: '', titre: '' });
        else listes.set(s.slug, { href: urlSous(m, c, s), titre: c.sous.length === 1 ? c.titre : s.titre });
      }
    }
  }
  for (const s of STADES) pages.add(urlStade(s));
  for (const m of TOUS_LES_METIERS) pages.add(urlMetier(m.slug));

  /* ---------- Textes ---------- */
  const morceaux = (texte: string, ou: string): Morceau[] => {
    const out: Morceau[] = [];
    const re = /\[\[([^\]|]+)(?:\|([^\]]+))?\]\]|\{region\}|\{en_region\}|\{secteur\}|\{(premier|tous):([a-z0-9|-]+)\}/g;
    let i = 0;
    for (const m of texte.matchAll(re)) {
      if (m.index! > i) out.push({ t: texte.slice(i, m.index) });
      if (m[0] === '{region}') out.push({ region: true });
      else if (m[0] === '{en_region}') out.push({ region: true, en: true });
      else if (m[0] === '{secteur}') out.push({ secteur: true });
      else if (m[3]) {
        const types = m[4].split('|');
        for (const t of types) if (!LIBELLES_TYPE[t] && t !== 'delegation') erreur(`${ou} : {${m[3]}:${m[4]}} : le type « ${t} » n'existe pas.`);
        out.push({ premier: types, tous: m[3] === 'tous' });
      } else {
        const affiche = m[1];
        const terme = m[2] ?? m[1];
        const mot = mots.get(terme) ?? erreur(`${ou} : « ${terme} » n'est pas un mot de « Les bases » (src/lib/bases.ts).`);
        employes.set(mot.terme, mot);
        out.push({ t: affiche, href: `/#${mot.ancre}`, ancre: mot.ancre });
      }
      i = m.index! + m[0].length;
    }
    if (i < texte.length) out.push({ t: texte.slice(i) });
    return out;
  };
  const textes = (liste: TexteBrut[], ou: string, autorisees: string[]): Texte[] =>
    liste.map((x) => {
      const t = typeof x === 'string' ? { texte: x, si: undefined } : x;
      verifierCondition(t.si, ou, autorisees);
      return { morceaux: morceaux(t.texte, ou), si: t.si ?? null };
    });

  const renvois = (liste: LienBrut[], ou: string, autorisees: string[], situations: string[]): Renvoi[] =>
    liste.map((l) => {
      verifierCondition(l.si, ou, autorisees);
      const base = { texte: morceaux(l.texte, ou), si: l.si ?? null, situation: null as string | null, officiel: null as Renvoi['officiel'] };
      if (l.organisation) {
        const o = orgParId.get(l.organisation) ?? erreur(`${ou} : l'organisation « ${l.organisation} » n'existe pas (ou n'est plus active).`);
        if (!o.sources.length || !o.derniere_verification) erreur(`${ou} : la fiche « ${o.id} » n'a pas de source ou de date de vérification.`);
        if (!((l.champ === 'page_utile' ? o.page_utile : null) ?? o.site_web)) erreur(`${ou} : la fiche « ${o.id} » n'a pas de lien officiel.`);
        const url = lienVivant((l.champ === 'page_utile' ? o.page_utile : null) ?? o.site_web, o.page_utile);
        return { ...base, href: `/organisation/${o.id}`, officiel: url ? { url, hote: hoteDe(url), verifie: dateFr(o.derniere_verification!) } : null };
      }
      if (l.ressource) {
        const r = ressources.get(l.ressource) ?? erreur(`${ou} : la ressource « ${l.ressource} » n'existe pas.`);
        if (!r.sources.length || !r.derniere_verification) erreur(`${ou} : la ressource « ${r.id} » n'a pas de source ou de date de vérification.`);
        return { ...base, href: urlRessource(r.id), officiel: { url: r.url, hote: hoteDe(r.url), verifie: dateFr(r.derniere_verification!) } };
      }
      if (l.liste) {
        const li = listes.get(l.liste);
        if (!li || !li.href) erreur(`${ou} : la liste « ${l.liste} » n'existe pas (ou son nom est ambigu).`);
        return { ...base, href: li!.href };
      }
      if (l.page) {
        if (!pages.has(l.page)) erreur(`${ou} : la page « ${l.page} » n'existe pas sur le site.`);
        return { ...base, href: l.page };
      }
      if (!situations.includes(l.situation!)) erreur(`${ou} : le parcours « ${l.situation} » n'existe pas.`);
      return { ...base, href: `/qui-contacter?situation=${l.situation}`, situation: l.situation! };
    });

  /* ---------- Les secteurs ----------
     Une fiche est rangée dans un secteur par : sa surcharge (`fiches`), son
     type (`types`), un libellé EXACT de ses domaines (`domaines`), ou un mot
     ENTIER de ses domaines (`mots_cles`) — jamais une partie de mot (« eau »
     ne trouve pas « réseaux »). Les catégories numérotées (« 8. Industrie / … »)
     sont ignorées. */
  const egal = (a: string, b: string) => a.localeCompare(b, 'fr', { sensitivity: 'accent' }) === 0;
  const echapper = (k: string) => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const motEntier = (k: string, d: string) => new RegExp(`(^|[^\\p{L}\\p{N}])${echapper(k)}($|[^\\p{L}\\p{N}])`, 'iu').test(d);
  const domainesUtiles = (o: { domaines: string[] }) => o.domaines.filter((x) => !/^\d+\./.test(x.trim()));
  for (const s of secteurs) {
    for (const id of s.fiches) if (!orgParId.has(id)) erreur(`secteur « ${s.cle} » : la fiche « ${id} » n'existe pas (ou n'est plus active).`);
    for (const l of s.domaines)
      if (!orgs.some((o) => domainesUtiles(o.data).some((d) => egal(d, l))))
        console.warn(`Qui contacter ? : secteur « ${s.cle} » : aucun domaine de fiche ne s'écrit « ${l} ».`);
  }
  const secteursDe = (o: (typeof orgs)[number]['data']) => {
    const dom = domainesUtiles(o);
    return secteurs
      .filter((s) => s.cle !== SECTEUR_LIBRE)
      .filter(
        (s) =>
          s.fiches.includes(o.id) ||
          s.types.includes(o.type) ||
          dom.some((d) => s.domaines.some((l) => egal(d, l)) || s.mots_cles.some((k) => motEntier(k, d))),
      )
      .map((s) => s.cle);
  };
  /* Les domaines de la fiche qui la rangent dans chaque secteur (pour dire,
     sur la fiche, « Santé (1 de ses 11 domaines) » plutôt que ses quatre
     premiers domaines). */
  const domainesParSecteur = (o: (typeof orgs)[number]['data']): Record<string, string[]> => {
    const dom = domainesUtiles(o);
    const out: Record<string, string[]> = {};
    for (const s of secteurs) {
      if (s.cle === SECTEUR_LIBRE) continue;
      const d = dom.filter((x) => s.domaines.some((l) => egal(x, l)) || s.mots_cles.some((k) => motEntier(k, x)));
      if (d.length) out[s.cle] = d;
    }
    return out;
  };

  /* ---------- Les sites hors service ----------
     Un site officiel constaté hors service (liens_hors_service) n'est jamais
     montré : la page_utile de la fiche le remplace, sinon aucun lien. */
  const norm = (u: string) => new URL(u).href.replace(/\/$/, '');
  const horsService = new Set(d.liens_hors_service.map((l) => norm(l.url)));
  const lienVivant = (premier: string | null, secours: string | null): string | null => {
    if (premier && !horsService.has(norm(premier))) return premier;
    if (secours && !horsService.has(norm(secours))) return secours;
    return null;
  };

  /* ---------- Les structures d'un groupe ---------- */
  const tuile = (o: (typeof orgs)[number]['data'], g: GroupeBrut): Tuile => {
    const url = lienVivant((g.lien === 'page_utile' ? o.page_utile : null) ?? o.site_web, o.page_utile);
    let mention: string | null = null;
    if (g.mention === 'perimetre' && o.perimetre.length) mention = o.perimetre.join(' · ');
    else if (g.mention === 'ville' && o.ville.length) mention = o.ville.join(' · ');
    else if (g.mention === 'rattachement' && o.rattachement) mention = `Rattachée à : ${o.rattachement}`;
    else if (g.mention === 'chef_de_file' && o.chef_de_file) mention = `Chef de file : ${o.chef_de_file}`;
    else if (g.mention === 'domaines' && o.domaines.length) mention = o.domaines.filter((x) => !/^\d+\./.test(x)).slice(0, 4).join(' · ') || null;
    if (!mention && o.ville.length) mention = o.ville.join(' · ');
    return {
      id: o.id,
      nom: o.nom ?? o.nom_complet ?? o.id,
      href: `/organisation/${o.id}`,
      type: LIBELLES_TYPE[o.type]?.fiche ?? o.type,
      cleType: o.type,
      mention,
      lien: url ? { url, hote: hoteDe(url) } : null,
      verifie: o.derniere_verification ? dateFr(o.derniere_verification) : null,
      regions: regionsFiche(o),
      secteurs: secteursDe(o),
      domaines: domainesParSecteur(o),
      nbDomaines: domainesUtiles(o).length,
    };
  };

  /* ---------- Les délégations régionales des organismes nationaux ---------- */
  const regionsConnues = new Set<string>(REGIONS);
  const tuilesDelegations: Tuile[] = d.delegations
    .map((x) => {
      for (const reg of x.regions) if (!regionsConnues.has(reg)) erreur(`délégation « ${x.nom} » : « ${reg} » n'est pas une région.`);
      return {
        id: `delegation-${slugRegion(x.nom)}`,
        nom: x.nom,
        href: x.url,
        type: x.service ? `${x.organisme} · ${x.service}` : `${x.organisme} · délégation ou centre régional`,
        cleType: 'delegation',
        mention: x.perimetre,
        lien: { url: x.url, hote: hoteDe(x.url) },
        verifie: dateFr(x.consulte_le),
        regions: x.regions.map(slugRegion),
        secteurs: [],
        domaines: {},
        nbDomaines: 0,
      };
    })
    .sort((a, b) => a.type.localeCompare(b.type, 'fr') || a.nom.localeCompare(b.nom, 'fr'));

  /* ---------- Les situations ---------- */
  const cles = d.situations.map((s) => s.cle);
  const situations: Situation[] = d.situations.map((s) => {
    const ou = `parcours « ${s.cle} »`;
    for (const q of s.questions) if (!parCle.has(q)) erreur(`${ou} : la question « ${q} » n'existe pas.`);
    for (const [q, v] of Object.entries(s.defaut)) {
      if (!s.questions.includes(q)) erreur(`${ou} : la réponse par défaut vise « ${q} », absente du parcours.`);
      if (!parCle.get(q)!.options.some((o) => o.cle === v)) erreur(`${ou} : « ${v} » n'est pas une réponse de « ${q} ».`);
    }
    for (const [q, si] of Object.entries(s.sauter)) {
      if (!s.questions.includes(q)) erreur(`${ou} : « sauter » vise « ${q} », absente du parcours.`);
      const avant = s.questions.slice(0, s.questions.indexOf(q));
      verifierCondition(si, `${ou}, sauter « ${q} »`, avant);
      if (q in s.defaut && correspond(si, s.defaut)) erreur(`${ou} : la réponse par défaut donne « ${q} », que le parcours saute.`);
    }
    const groupes: Groupe[] = s.groupes.map((g) => {
      const ici = `${ou}, groupe « ${g.titre} »`;
      verifierCondition(g.si, ici, s.questions);
      for (const t of g.types) if (!LIBELLES_TYPE[t]) erreur(`${ici} : le type « ${t} » n'existe pas.`);
      for (const f of g.filtres) if (!s.questions.includes(f)) erreur(`${ici} : le filtre « ${f} » n'est pas une question du parcours.`);
      const li = listes.get(g.liste);
      if (!li || !li.href) erreur(`${ici} : la liste « ${g.liste} » n'existe pas.`);
      if (g.ailleurs && !(g.filtres.includes('region') && g.filtres.includes('secteur')))
        erreur(`${ici} : « ailleurs » demande les filtres région ET secteur.`);
      if ((g.titre_sans_secteur || g.vide_sans_secteur) && !g.filtres.includes('secteur'))
        erreur(`${ici} : « titre_sans_secteur » et « vide_sans_secteur » demandent le filtre secteur.`);
      const tuiles = orgs
        .filter((o) => g.types.includes(o.data.type))
        /* Règle zéro : une fiche sans source ni date de vérification ne s'affiche pas ici. */
        .filter((o) => o.data.sources.length > 0 && o.data.derniere_verification && o.data.statut_donnees !== 'a-verifier')
        .map((o) => tuile(o.data, g))
        .sort((a, b) => a.nom.localeCompare(b.nom, 'fr'));
      if (!tuiles.length) erreur(`${ici} : aucune fiche de ce type.`);
      return {
        titre: g.titre,
        titreSansSecteur: g.titre_sans_secteur,
        videSansSecteur: g.vide_sans_secteur,
        intro: g.intro ? morceaux(g.intro, ici) : null,
        si: g.si ?? null,
        filtres: g.filtres,
        tuiles,
        liste: { href: li!.href, texte: `Voir la liste complète : ${li!.titre}` },
        vide: g.vide,
        ailleurs: g.ailleurs,
      };
    });
    /* Les délégations régionales : juste avant les structures nationales (onr) —
       le relais régional est le premier contact, le siège vient ensuite. */
    if (s.groupe_delegations) {
      const gd = s.groupe_delegations;
      verifierCondition(gd.si, `${ou}, groupe des délégations`, s.questions);
      if (!s.questions.includes('region')) erreur(`${ou} : le groupe des délégations demande la question « region ».`);
      const apres = groupes.findIndex((g) => g.tuiles.some((t) => t.cleType === 'onr'));
      groupes.splice(Math.max(apres, 0), 0, {
        titre: gd.titre,
        titreSansSecteur: null,
        videSansSecteur: null,
        intro: gd.intro ? morceaux(gd.intro, `${ou}, groupe des délégations`) : null,
        si: gd.si ?? null,
        filtres: ['region'],
        tuiles: tuilesDelegations,
        liste: { href: '', texte: '' },
        vide: gd.vide,
        ailleurs: null,
      });
    }
    /* {premier:…} ne nomme qu'une structure qu'un groupe de ce parcours peut montrer. */
    const action = textes(s.action, `${ou}, action`, s.questions);
    const message: Message[] = s.message.map((m, k) => {
      const ici = `${ou}, message ${k + 1}`;
      verifierCondition(m.si, ici, s.questions);
      return { si: m.si ?? null, a: morceaux(m.a, ici), objet: morceaux(m.objet, ici), lignes: textes(m.lignes, ici, s.questions) };
    });
    const typesMontres = new Set([...s.groupes.flatMap((g) => g.types), ...(s.groupe_delegations ? ['delegation'] : [])]);
    const tous = [...action, ...message.flatMap((m) => [{ morceaux: m.a }, { morceaux: m.objet }, ...m.lignes])];
    for (const t of tous)
      for (const m of t.morceaux)
        if ('premier' in m)
          for (const ty of m.premier)
            if (!typesMontres.has(ty)) erreur(`${ou} : {premier:${m.premier.join('|')}} vise « ${ty} », qu'aucun groupe du parcours ne montre.`);
    for (const m of tous.flatMap((t) => t.morceaux))
      if ('secteur' in m && !s.questions.includes('secteur')) erreur(`${ou} : {secteur} dans un parcours sans question « secteur ».`);
    return {
      cle: s.cle,
      choix: s.choix,
      resume: s.resume,
      action,
      message,
      questions: s.questions,
      sauter: s.sauter,
      defaut: s.defaut,
      recherche: s.recherche,
      chercherEtablissement: s.chercher_etablissement,
      special: s.special,
      interlocuteur: textes(s.interlocuteur, ou, s.questions),
      precision: textes(s.precision, ou, s.questions),
      pourquoi: textes(s.pourquoi, ou, s.questions),
      rappel: textes(s.rappel, ou, s.questions),
      peutFaire: textes(s.peut_faire, ou, s.questions),
      avant: textes(s.avant, ou, s.questions),
      groupes,
      ouTrouver: renvois(s.ou_trouver, ou, s.questions, cles),
      autresPistes: renvois(s.autres_pistes, ou, s.questions, cles),
      depend: textes(s.depend, ou, s.questions),
    };
  });

  if (villesInconnues.size)
    console.warn(`Qui contacter ? : villes sans région connue (src/lib/villes-regions.ts) : ${[...villesInconnues].join(', ')}.`);
  memo = { intro: d.intro, precaution: d.precaution, mailErreur: d.mail_erreur, questions, situations, mots: [...employes.values()] };
  return memo;
}
