/**
 * Rédaction des documents : des modèles de phrases, sans IA. Module PUR.
 *
 * Règles :
 *  - une phrase n'existe que si sa donnée existe : jamais de trou comblé ;
 *  - une intention reste une intention (« est envisagé », « est prévu ») ;
 *  - chaque section dit ce qu'elle contient : déclaré, hypothèse, prévision ;
 *  - un paragraphe a une clé : le porteur peut le réécrire, et l'outil sait
 *    dire que les données ont changé depuis (`texteDe`).
 */
import type { CleEtape } from './parcours.ts';
import { deRecherche, phraseStade } from './nature.ts';
import type { DocConfig, Format, Leviers, Projet, Scenario } from './modele.ts';
import { LEVIERS_NEUTRES } from './modele.ts';
import { appliquer, entreeDe, simuler, tailleMarche, ventes, diluer, verifierCapital, type Resultat } from './finance.ts';
import { planifier, versIso, type Plan } from './calendrier.ts';
import { CATEGORIES_DEPENSE, CATEGORIES_TACHE, LU_LE, MODELES_REVENU, SOURCES, STADES_PROJET, STATUTS_FINANCEMENT, STATUTS_HYPOTHESE, STATUTS_MEMBRE, STATUTS_SEGMENT, STATUTS_TACHE, TRL, TYPES_FINANCEMENT, VOIES } from './reference.ts';
import { dateDuMois } from './finance.ts';
import { tornade } from './analyse.ts';
import { dateCourte, dateLongue, euros, majuscule, moisLong, nombre, pluriel, pourcent, typeDit } from './format.ts';

export type Nature = 'declare' | 'documente' | 'hypothese' | 'prevision';
export const NATURES: Record<Nature, string> = {
  declare: 'Informations déclarées par le porteur',
  documente: 'Faits documentés par le porteur',
  hypothese: 'Hypothèses, non validées',
  prevision: 'Prévisions calculées à partir d’hypothèses',
};

export type Bloc =
  /** `phare` : la phrase que le lecteur doit retenir. */
  | { t: 'p'; cle: string; texte: string; phare?: boolean }
  /** Des cartes, comme dans l'atelier. */
  | { t: 'cartes'; cols: 1 | 2 | 3; items: Carte[] }
  /** Des dates sur une ligne bleue. */
  | { t: 'dates'; items: { titre: string; dit: string; jalon: boolean }[] }
  /** La part de chacun, en barres. */
  | { t: 'parts'; titre: string; items: { nom: string; v: number }[] }
  | { t: 'h'; texte: string }
  | { t: 'liste'; items: string[] }
  | { t: 'table'; colonnes: string[]; lignes: string[][]; chiffres?: boolean; largeurs?: number[] }
  | { t: 'chiffres'; items: { v: string; l: string; n?: string }[] }
  | { t: 'graph'; id: 'tresorerie' | 'revenus-depenses' | 'couts' | 'equipe' | 'financements' }
  | { t: 'schema'; id: 'chemin' | 'maturite' | 'trl' | 'organigramme' | 'canevas' }
  | { t: 'gantt'; de: number; a: number }
  /** Un graphique de pilotage, seul ou avec une liste à sa droite. */
  | { t: 'visuel'; id: 'positionnement' | 'matrice' | 'cascade' | 'tornade' | 'frise'; items?: string[] }
  | { t: 'note'; texte: string };
/** `n` : le pictogramme. `cle` : le texte peut être réécrit par le porteur. */
export interface Carte { n?: string; sur?: string; titre?: string; gros?: string; texte?: string; cle?: string; lignes?: string[]; jaune?: boolean }
/** L'étape du parcours à laquelle une section se rattache : son dessin, sa couleur, sa place sur la ligne. */
const ETAPE_DE: Record<string, CleEtape> = {
  science: 'idee', origine: 'idee', solution: 'idee', maturite: 'idee', probleme: 'clients', marche: 'clients', segments: 'clients', clients: 'clients', validation: 'clients', pi: 'protection', modele: 'ventes', commercial: 'ventes',
  equipe: 'argent', finances: 'argent', sensibilite: 'argent', 'annexe-sensibilite': 'argent', couts: 'argent', besoin: 'aides', ressources: 'aides',
  suite: 'planning', calendrier: 'planning', gantt: 'planning', actions: 'planning', jalons: 'planning', objectifs: 'planning', dependances: 'planning', risques: 'planning', 'annexe-risques': 'planning',
};
export const etapeDe = (id: string): CleEtape => ETAPE_DE[id] ?? 'dossier';
/** Le dessin d'une section : celui de son étape, sauf l'équipe, qui montre des personnes. */
export const dessinDe = (id: string): CleEtape => (id === 'equipe' ? 'clients' : etapeDe(id));
export interface Section { id: string; titre: string; nature?: Nature; blocs: Bloc[] }

export const FORMATS: Record<Format, { nom: string; dit: string; titre: string; sousTitre: string }> = {
  fiche: { nom: 'Fiche projet', dit: 'Une à deux pages, pour un premier échange.', titre: 'Fiche projet', sousTitre: 'Présentation d’un projet issu de la recherche' },
  dossier: { nom: 'Dossier complet', dit: 'Plusieurs pages : couverture, sommaire, finances, risques, sources.', titre: 'Dossier de création d’entreprise', sousTitre: 'Du résultat de recherche à l’entreprise' },
  presentation: { nom: 'Présentation', dit: 'Jusqu’à 12 diapositives pour l’oral, et deux annexes. PDF ou PowerPoint.', titre: 'Présentation du projet', sousTitre: 'Du résultat de recherche à l’entreprise' },
  feuille: { nom: 'Feuille de route', dit: 'Actions, délais, jalons, calendrier.', titre: 'Feuille de route', sousTitre: 'Actions, délais et jalons du projet' },
};

/** Le sous-titre proposé : on n'annonce pas une recherche qui n'existe pas. */
export const sousTitreDe = (f: Format, p: Projet) => (deRecherche(p) || f === 'feuille' ? FORMATS[f].sousTitre : f === 'fiche' ? 'Présentation du projet' : 'De l’idée à l’entreprise');

/* ------------------------------------------------------------------ */
/* Petits outils de langue                                              */
/* ------------------------------------------------------------------ */

/* Pas \s : il avalerait les espaces insécables des nombres. */
const net = (t: string) => t.trim().replace(/[ \t\r\n]+/g, ' ');
/** Une phrase : majuscule, point final. */
export function phrase(t: string): string {
  const s = net(t);
  if (!s) return '';
  return majuscule(s) + (/[.!?…]$/.test(s) ? '' : '.');
}
const sansPoint = (t: string) => net(t).replace(/[.;,]+$/, '');
/** Première lettre en minuscule, sauf sigle ou nom propre probable (« TRL », « ADN »). */
const minuscule = (t: string) => (/^[A-ZÀ-Ý][a-zà-ÿ’' ]/.test(t) ? t.charAt(0).toLowerCase() + t.slice(1) : t);
const joindre = (...p: (string | false | null | undefined)[]) => p.filter(Boolean).join(' ');
export function enumerer(l: string[]): string {
  const x = l.map(sansPoint).filter(Boolean);
  return x.length < 2 ? (x[0] ?? '') : `${x.slice(0, -1).join(', ')} et ${x[x.length - 1]}`;
}
const de = (t: string) => (/^[aeiouyhàâäéèêëîïôöùûü]/i.test(t) ? `d’${t}` : `de ${t}`);

const principal = (p: Projet) => p.segments.find((x) => x.id === p.segmentPrincipal) ?? p.segments[0];
/** À défaut d'un texte écrit exprès, le nom du premier groupe de clients. */
const pourQui = (p: Projet) => p.proposition.segment || minuscule(principal(p)?.nom ?? '');
/** Proposition de valeur : null tant qu'il manque un des trois éléments essentiels. */
export function proposition(p: Projet): string | null {
  const { benefice, approche, preuve } = p.proposition; const segment = pourQui(p);
  if (!segment || !benefice || !approche) return null;
  const b = sansPoint(benefice);
  return `Pour ${sansPoint(segment)}, notre solution permet ${/^(de|d’|d')/i.test(b) ? b : de(minuscule(b))}, grâce à ${sansPoint(minuscule(approche))}${preuve ? `, avec comme preuve actuelle ${sansPoint(minuscule(preuve))}` : ''}.`;
}
/** La même, avec des crochets là où il manque un élément (atelier seulement, jamais dans un document). */
export function propositionACompleter(p: Projet): string {
  const v = (x: string, n: string) => sansPoint(x) || `[${n}]`;
  const { benefice, approche, preuve } = p.proposition; const segment = pourQui(p);
  return proposition(p) && preuve ? proposition(p)! : `Pour ${v(segment, 'segment')}, notre solution permet ${v(benefice, 'bénéfice')}, grâce à ${v(approche, 'approche')}, avec comme preuve actuelle ${v(preuve, 'preuve disponible')}.`;
}

/* ------------------------------------------------------------------ */
/* Contexte d'un document                                               */
/* ------------------------------------------------------------------ */

export interface Contexte {
  p: Projet;
  cfg: DocConfig;
  scenario: Scenario | null;
  nomScenario: string;
  sans: Resultat;
  avec: Resultat;
  plan: Plan;
}
export function leviersDe(p: Projet, id: string): Leviers {
  return p.scenarios.find((s) => s.id === id)?.leviers ?? LEVIERS_NEUTRES;
}
export function contexte(p: Projet, cfg: DocConfig): Contexte {
  const scenario = p.scenarios.find((s) => s.id === cfg.scenario) ?? null;
  const e = appliquer(entreeDe(p), scenario?.leviers ?? LEVIERS_NEUTRES);
  return { p, cfg, scenario, nomScenario: scenario?.nom ?? 'Scénario de référence', sans: simuler(e, 'confirmes'), avec: simuler(e, 'tous'), plan: planifier(p.taches, p.finance.debut) };
}

/** Le texte à montrer, et s'il a été retouché avant un changement de données. */
export function texteDe(cfg: DocConfig, cle: string, genere: string): { texte: string; retouche: boolean; perime: boolean } {
  const r = cfg.textes[cle];
  if (!r) return { texte: genere, retouche: false, perime: false };
  return { texte: r.texte, retouche: true, perime: r.base !== genere };
}

/* ------------------------------------------------------------------ */
/* Paragraphes                                                          */
/* ------------------------------------------------------------------ */

export function auMois(debut: string, m: number) { return moisLong(dateDuMois(debut, m)); }

const chiffresMarche = (p: Projet): Bloc[] => {
  const t = tailleMarche(p); const m = p.marche;
  const items = [
    t.total !== null && { v: euros(t.total), l: `marché total, par an (${nombre(m.clientsTotal!)} clients)`, n: 'globe' }, t.accessible !== null && { v: euros(t.accessible), l: `marché accessible, par an (${nombre(m.clientsAccessibles!)} clients)`, n: 'groupe' },
    t.vise !== null && { v: euros(t.vise), l: `visé, par an (${pourcent(m.partVisee!, 1)} de ces clients)`, n: 'cible' },
  ].filter((x): x is { v: string; l: string; n: string } => !!x);
  return items.length ? [{ t: 'chiffres', items }] : [];
};
const pres = {
  origine: (p: Projet) => joindre(
    p.nom && `${p.nom} est un projet${p.domaine ? ` du domaine « ${p.domaine} »` : ''}${p.region ? `, situé en région ${p.region}` : ''}.`,
    p.etablissement && `Il s’appuie sur des travaux menés dans l’établissement ou le laboratoire suivant : ${sansPoint(p.etablissement)}.`,
    p.entrepriseCreee === 'oui' ? `L’entreprise${p.nomEntreprise ? ` ${sansPoint(p.nomEntreprise)}` : ''} est déjà créée.` : p.nomEntreprise && `L’entreprise envisagée s’appelle ${sansPoint(p.nomEntreprise)}.`,
    p.resultat.type && p.resultat.description ? `${deRecherche(p) ? 'Le résultat scientifique' : 'Le projet'} est de type « ${typeDit(p.resultat.type)} ». ${phrase(p.resultat.description)}` : phrase(p.resultat.description),
  ),
  probleme: (p: Projet) => phrase(p.resultat.probleme),
  solution: (p: Projet) => phrase(p.resultat.solution),
  maturite: (p: Projet) => {
    const r = p.resultat;
    const st = STADES_PROJET.find((s) => s.cle === r.stade);
    const oui = { oui: 'existe', 'en-cours': 'est en cours', non: 'n’existe pas à ce jour' } as const;
    return joindre(
      st && (deRecherche(p) ? `Le porteur situe le projet au stade « ${st.nom} ».` : `Où en est le projet, selon le porteur : « ${phraseStade(p)} ».`),
      r.trl !== null && `Il estime sa maturité technologique au niveau TRL ${r.trl} sur 9 (${TRL[r.trl - 1].titre.toLowerCase()}).`,
      r.trl === null && r.trlInconnu && 'Le niveau TRL n’est pas connu du porteur.',
      r.preuveConcept && `La preuve de concept ${oui[r.preuveConcept]}.`,
      r.prototype && `Un prototype ${oui[r.prototype]}.`.replace('Un prototype n’existe pas à ce jour', 'Il n’existe pas de prototype à ce jour'),
      (r.trl !== null || r.trlInconnu) && 'Le TRL mesure la maturité de la technologie, pas celle du marché.',
    );
  },
  marche: (p: Projet) => {
    const t = tailleMarche(p);
    if (t.accessible === null && t.total === null) return '';
    return 'Cette estimation est faite par le porteur, à partir du nombre de clients et de ce que chacun paie par an : ce n’est pas une statistique officielle.';
  },
  validation: (p: Projet) => {
    const n = p.entretiens.length;
    if (!n) return '';
    const c = (s: string) => p.hypotheses.filter((h) => h.statut === s).length;
    const parts = [[c('soutenue'), 'est soutenue par des éléments', 'sont soutenues par des éléments'], [c('contredite'), 'est contredite', 'sont contredites'], [c('a-tester') + c('en-cours') + c('a-reexaminer'), 'reste ouverte', 'restent ouvertes']] as [number, string, string][];
    const dites = parts.filter(([k]) => k > 0).map(([k, u, x]) => `${k > 1 ? k : 'une'} ${k > 1 ? x : u}`);
    return joindre(
      `Le porteur a enregistré ${pluriel(n, 'entretien')} de terrain.`,
      dites.length > 0 && `Parmi les ${p.hypotheses.length > 1 ? `${p.hypotheses.length} hypothèses` : 'hypothèses'} suivies, ${enumerer(dites)}.`,
      'Ce nombre d’entretiens ne suffit pas, à lui seul, à valider un marché.',
    );
  },
  pi: (p: Projet) => {
    const x = p.pi;
    const dit = (v: string, oui: string, non: string) => (v === 'oui' ? oui : v === 'non' ? non : '');
    return joindre(
      dit(x.origine, 'Le résultat vient d’un établissement public.', 'Le résultat ne vient pas d’un établissement public.'),
      dit(x.plusieurs, 'Plusieurs établissements sont impliqués.', ''),
      dit(x.declaration, 'Une déclaration d’invention a été faite, selon le porteur.', 'Aucune déclaration d’invention n’a été faite à ce jour.'),
      dit(x.brevet, 'Le porteur déclare un brevet ou une demande de brevet.', 'Aucun brevet n’est déclaré.'),
      x.titulaire === 'oui' ? 'Le titulaire des droits est identifié.' : x.titulaire ? 'Le titulaire des droits reste à identifier.' : '',
      dit(x.licence, 'Une licence entre le titulaire et l’entreprise est envisagée ; elle n’est pas signée à ce stade.', ''),
      dit(x.tiers, 'Des éléments appartenant à des tiers sont utilisés : leurs conditions d’usage doivent être examinées.', ''),
      x.publication === 'oui' && `Une publication ou une présentation est prévue${x.datePublication ? ` le ${dateLongue(x.datePublication)}` : ''}.`,
    );
  },
  equipe: (p: Projet) => {
    const a = p.equipe.filter((m) => m.statut === 'present');
    const b = p.equipe.filter((m) => m.statut === 'prevu').sort((x, y) => x.debut - y.debut);
    const v = p.equipe.filter((m) => m.statut === 'a-pourvoir' && m.role);
    if (!p.equipe.length) return '';
    return joindre(
      a.length > 0 && `L’équipe compte ${pluriel(a.length, 'personne')} à ce jour${a.some((m) => m.role) ? ` : ${enumerer(a.filter((m) => m.role).map((m) => minuscule(m.role)))}` : ''}.`,
      b.length > 0 && `${b.length > 1 ? `${majuscule(`${b.length} recrutements sont prévus`)}` : 'Un recrutement est prévu'} : ${enumerer(b.map((m) => `${minuscule(m.role || 'poste à préciser')} en ${auMois(p.finance.debut, m.debut)}`))}.`,
      v.length > 0 && `${v.length > 1 ? 'Des rôles restent' : 'Un rôle reste'} à attribuer : ${enumerer(v.map((m) => minuscule(m.role)))}.`,
    );
  },
  modele: (p: Projet) => {
    const r = p.finance.revenus;
    return r.length ? `Le modèle prévoit ${r.length > 1 ? `${r.length} sources` : 'une source'} de revenus.` : '';
  },
};

/** Une carte par façon de vendre : le prix, le volume de départ, la date. */
const offres = (p: Projet): Carte[] => p.finance.revenus.map((x) => {
  const m = MODELES_REVENU[x.modele]; const nom = majuscule(sansPoint(x.libelle) || m.nom); const mensuel = x.modele === 'abonnement' || x.modele === 'hybride';
  return {
    n: x.modele === 'hybride' ? 'abonnement' : x.modele === 'redevance' ? 'licence' : x.modele, titre: nom, sur: nom === m.nom ? undefined : m.nom,
    gros: x.modele === 'redevance' ? (x.taux !== null ? pourcent(x.taux, 2) : undefined) : x.prix !== null ? `${euros(x.prix)}${mensuel ? ' par mois' : ''}` : undefined,
    lignes: [x.modele !== 'redevance' && x.prix !== null && 'Hors taxes', x.modele === 'hybride' && !!x.prixEntree && `${euros(x.prixEntree)} de mise en service`, x.volume !== null && `${m.volume.replace(/ \(.*\)$/, '')} : ${nombre(x.volume)}`, `À partir de ${auMois(p.finance.debut, x.debut)}`].filter((l): l is string => !!l),
  };
});
/** Ce que chaque façon de vendre rapporte sur les 36 mois simulés. */
const partsVentes = (c: Contexte): Bloc[] => {
  const e = appliquer(entreeDe(c.p), c.scenario?.leviers ?? LEVIERS_NEUTRES);
  const items = e.revenus.map((r) => ({ nom: majuscule(sansPoint(r.libelle) || MODELES_REVENU[r.modele].nom), v: Array.from({ length: 36 }, (_, i) => ventes(r, i + 1).montant).reduce((a, b) => a + b, 0) })).filter((x) => x.v > 0);
  return items.length > 1 ? [{ t: 'parts', titre: 'Ce que chacune rapporte en 36 mois', items }] : [];
};
/** Ce que disent les finances, au conditionnel des hypothèses. */
export function paragrapheFinances(c: Contexte): string {
  const { p, sans, avec } = c;
  if (p.finance.tresorerieInitiale === null && !p.finance.depenses.length && !p.finance.revenus.length && !p.equipe.some((m) => m.cout)) return '';
  const an = sans.annees;
  const nc = p.finance.financements.some((f) => f.statut !== 'confirme' && f.montant);
  const d = (r: Resultat) => (r.rupture === null ? 'la trésorerie reste positive sur les 36 mois simulés' : `la trésorerie passe sous zéro en ${auMois(p.finance.debut, r.rupture)}, avec un point bas de ${euros(r.minimum)} en ${auMois(p.finance.debut, r.moisMinimum)}`);
  return joindre(
    `La simulation porte sur 36 mois à partir de ${moisLong(p.finance.debut)}, selon le « ${c.nomScenario} ».`,
    an.some((a) => a.facture > 0) && `Le chiffre d’affaires prévu est de ${euros(an[0].facture)} la première année, ${euros(an[1].facture)} la deuxième et ${euros(an[2].facture)} la troisième.`,
    `Avec les seuls financements confirmés, ${d(sans)}.`,
    nc && `En ajoutant les financements demandés ou envisagés, qui ne sont pas acquis, ${d(avec)}.`,
  );
}
function paragrapheBesoin(c: Contexte): string {
  const { p, sans } = c;
  if (sans.besoin <= 0) return p.montantRecherche ? `Le porteur recherche ${euros(p.montantRecherche)}.` : '';
  const r = p.finance.reserve ?? 0;
  return joindre(
    `Le besoin de financement calculé est de ${euros(sans.besoin)} : c’est le point le plus bas de la trésorerie avec les seuls financements confirmés${r > 0 ? `, augmenté d’une réserve de ${euros(r)}` : ''}.`,
    p.montantRecherche !== null && `Le porteur recherche ${euros(p.montantRecherche)}.`,
  );
}

/** Le résumé : une phrase par sujet connu. */
export function resume(c: Contexte): string {
  const { p } = c;
  const s = p.segments.find((x) => x.id === p.segmentPrincipal) ?? p.segments[0];
  return joindre(
    pres.probleme(p), p.resultat.solution && `${p.nom || 'Le projet'} propose la réponse suivante : ${minuscule(phrase(p.resultat.solution))}`,
    s?.nom && `Le premier groupe de clients visé est : ${minuscule(sansPoint(s.nom))}${s.statut === 'confirme' ? '' : ' (hypothèse en cours de vérification)'}.`,
    p.equipe.some((m) => m.statut === 'present') && `L’équipe réunit ${pluriel(p.equipe.filter((m) => m.statut === 'present').length, 'personne')}.`,
    c.sans.besoin > 0 && `Le besoin de financement calculé est de ${euros(c.sans.besoin)}.`,
  );
}

export function prochainesTaches(c: Contexte, n = 6) {
  return c.plan.prevues.filter((x) => x.tache.statut !== 'fait').sort((a, b) => a.debut - b.debut).slice(0, n);
}
export const prochainJalon = (plan: Plan) => plan.prevues.filter((x) => x.tache.type === 'jalon' && x.tache.statut !== 'fait').sort((a, b) => a.debut - b.debut)[0] ?? null;

/** Le registre tenu par le porteur, du plus au moins élevé. */
const registre = (p: Projet) => p.risques.map((r, i) => ({ r, n: i + 1 })).filter(({ r }) => r.titre).sort((a, b) => b.r.probabilite * b.r.impact - a.r.probabilite * a.r.impact);
const place = (p: Projet) => p.carte.x !== null && p.carte.y !== null && p.concurrents.some((x) => x.cx !== null && x.cy !== null);
/** Les hypothèses qui déplacent le plus le point bas de la trésorerie. */
export const sensibilite = (c: Contexte) => tornade(appliquer(entreeDe(c.p), c.scenario?.leviers ?? LEVIERS_NEUTRES), 'confirmes', 'minimum');

/** Les risques : tirés des données (rupture, hypothèses, droits, dépendances), jamais génériques. */
export function risques(c: Contexte): string[][] {
  const { p, sans, plan } = c;
  const r: string[][] = [];
  if (p.resultat.incertitudes) r.push(['Technologie', phrase(p.resultat.incertitudes), 'Planifier un essai pour chaque incertitude.']);
  for (const h of p.hypotheses.filter((x) => x.statut === 'contredite')) r.push(['Marché', `Hypothèse contredite : ${minuscule(phrase(h.enonce))}`, 'Revoir le segment ou l’offre.']);
  const ouvertes = p.hypotheses.filter((h) => ['a-tester', 'en-cours', 'a-reexaminer'].includes(h.statut)).length;
  if (ouvertes) r.push(['Marché', `${pluriel(ouvertes, 'hypothèse non validée', 'hypothèses non validées')}.`, 'Poursuivre les entretiens de terrain.']);
  if (p.pi.origine === 'oui' && p.pi.titulaire !== 'oui') r.push(['Propriété intellectuelle', 'Titulaire des droits non identifié.', 'Contacter le service de valorisation.']);
  else if (p.pi.licence === 'oui') r.push(['Propriété intellectuelle', 'La licence envisagée n’est pas signée.', 'Négocier avant la création.']);
  if (p.pi.tiers === 'oui' || p.pi.tiers === 'inconnu') r.push(['Propriété intellectuelle', p.pi.tiers === 'oui' ? 'Des droits de tiers sont utilisés.' : 'L’usage de droits de tiers n’est pas éclairci.', 'Dresser la liste des éléments et de leurs contrats.']);
  if (sans.rupture !== null) r.push(['Finances', `Trésorerie négative en ${auMois(p.finance.debut, sans.rupture)} avec les seuls financements confirmés.`, `Trouver ${euros(sans.besoin)} ou décaler des dépenses.`]);
  const nc = p.finance.financements.filter((f) => f.statut !== 'confirme' && f.montant);
  if (nc.length) r.push(['Finances', `${euros(nc.reduce((s, f) => s + f.montant!, 0))} de financements non confirmés.`, 'Préparer une solution sans ces montants.']);
  if (p.equipe.some((m) => m.statut === 'a-pourvoir')) r.push(['Équipe', 'Des rôles n’ont personne pour les tenir.', 'Décider : recruter, former ou sous-traiter.']);
  const bloquees = plan.prevues.filter((x) => x.tache.statut === 'bloque');
  if (bloquees.length) r.push(['Calendrier', `Tâches bloquées : ${enumerer(bloquees.map((x) => x.tache.titre))}.`, 'Lever le blocage avant les tâches suivantes.']);
  if (p.secteurReglemente === 'oui') r.push(['Réglementation', 'L’activité est déclarée réglementée.', 'Établir la liste des autorisations nécessaires.']);
  return r;
}

/* ------------------------------------------------------------------ */
/* Tableaux                                                             */
/* ------------------------------------------------------------------ */

function tableAnnees(r: Resultat): Bloc {
  const a = r.annees;
  const l = (n: string, f: (x: Resultat['annees'][number]) => string) => [n, ...a.map(f)];
  return {
    t: 'table', chiffres: true, colonnes: ['En euros, hors taxes', 'Année 1', 'Année 2', 'Année 3'], largeurs: [40, 20, 20, 20],
    lignes: [
      l('Chiffre d’affaires facturé', (x) => euros(x.facture)), l('Ventes encaissées', (x) => euros(x.encaisse)), l('Équipe', (x) => euros(x.salaires)), l('Production', (x) => euros(x.production)),
      l('Autres dépenses', (x) => euros(x.autres)), l('Investissements', (x) => euros(x.investissements)), l('Financements confirmés', (x) => euros(x.financements)), l('Trésorerie en fin d’année', (x) => euros(x.tresorerie)),
      ...(a.some((x) => x.seuil !== null) ? [l('Seuil de rentabilité simplifié', (x) => (x.seuil === null ? 'Non calculable' : euros(x.seuil)))] : []),
    ],
  };
}
function tableTrimestres(r: Resultat): Bloc {
  const T = Array.from({ length: 12 }, (_, i) => r.mois.slice(i * 3, i * 3 + 3));
  const s = (l: typeof T[number], f: (m: typeof l[number]) => number) => l.reduce((x, m) => x + f(m), 0);
  return {
    t: 'table', chiffres: true, colonnes: ['Trimestre', 'Encaissements', 'Décaissements', 'Flux net', 'Trésorerie de fin'], largeurs: [28, 18, 18, 18, 18],
    lignes: T.map((l) => [`${majuscule(moisLong(l[0].date).split(' ')[0])} à ${moisLong(l[2].date)}`, euros(s(l, (m) => m.encaissements)), euros(s(l, (m) => m.decaissements)), euros(s(l, (m) => m.flux)), euros(l[2].tresorerie)]),
  };
}
export const LIMITES_MODELE = 'La simulation est en euros hors taxes. Elle ne calcule ni la TVA, ni les impôts, ni les amortissements, ni les intérêts et remboursements des prêts. Une trésorerie positive ne signifie pas que l’entreprise est rentable.';

const lignesTaches = (c: Contexte, l = c.plan.prevues) =>
  [...l].sort((a, b) => a.debut - b.debut).map((x) => [
    x.tache.titre || 'Sans titre', dateCourte(versIso(x.debut)), x.tache.type === 'jalon' ? 'Jalon' : dateCourte(versIso(x.fin)), x.tache.responsable || '', STATUTS_TACHE[x.tache.statut],
  ]);
const TAILLE_GANTT = 24;
const gantts = (n: number): Bloc[] => Array.from({ length: Math.ceil(n / TAILLE_GANTT) }, (_, i) => ({ t: 'gantt', de: i * TAILLE_GANTT, a: Math.min(n, (i + 1) * TAILLE_GANTT) }) as Bloc);

/* ------------------------------------------------------------------ */
/* Sections par format                                                  */
/* ------------------------------------------------------------------ */

const P = (cle: string, texte: string): Bloc[] => (net(texte) ? [{ t: 'p', cle, texte: net(texte) }] : []);
const L = (items: (string | false)[]): Bloc[] => { const x = items.filter((i): i is string => !!i && !!net(i)); return x.length ? [{ t: 'liste', items: x }] : []; };
const phare = (b: Bloc[]): Bloc[] => b.map((x) => (x.t === 'p' ? { ...x, phare: true } : x));
/** Une carte sans contenu n'existe pas ; un groupe sans carte non plus. */
const K = (cols: 1 | 2 | 3, items: (Carte | false | '' | undefined)[]): Bloc[] => {
  const x = items.filter((i): i is Carte => !!i && !!(i.texte || i.gros || i.titre || i.lignes?.length)).map((i) => ({ ...i, texte: i.texte ? net(i.texte) : undefined }));
  return x.length ? [{ t: 'cartes', cols: Math.min(cols, Math.max(1, x.length)) as 1 | 2 | 3, items: x }] : [];
};
/** Un tableau sans colonne vide : ce que le porteur n'a pas dit n'est pas montré comme un trou. */
function tableau(b: Extract<Bloc, { t: 'table' }>): Bloc {
  const garde = b.colonnes.map((_, i) => i === 0 || b.lignes.some((l) => l[i])); const g = <X,>(l: X[]) => l.filter((_, i) => garde[i]);
  const larg = b.largeurs && g(b.largeurs); const somme = larg?.reduce((x, y) => x + y, 0) ?? 100;
  return { ...b, colonnes: g(b.colonnes), lignes: b.lignes.map(g), largeurs: larg?.map((x) => (x / somme) * 100) };
}
/** Les textes que le porteur peut réécrire, dans les paragraphes et dans les cartes. */
export const reecrivables = (s: Section): { cle: string; texte: string; dit?: string }[] => s.blocs.flatMap((b) => (b.t === 'p' ? [{ cle: b.cle, texte: b.texte }] : b.t === 'cartes' ? b.items.filter((x) => x.cle && x.texte).map((x) => ({ cle: x.cle!, texte: x.texte!, dit: x.titre })) : []));
/** Les sujets dont le document ne parle pas : dit dans l'atelier, jamais dans le document. */
export function sujetsAbsents(p: Projet): string[] {
  return [
    !p.resultat.probleme && 'le problème visé', !p.segments.length && 'les clients', !p.entretiens.length && 'les entretiens avec des clients', p.pi.titulaire !== 'oui' && deRecherche(p) && 'le titulaire des droits', !p.equipe.length && 'l’équipe',
    p.finance.tresorerieInitiale === null && 'l’argent de départ', !p.finance.revenus.length && 'les ventes', !p.taches.length && 'le planning', !p.concurrents.length && 'les solutions existantes',
  ].filter((x): x is string => !!x);
}

export function sections(format: Format, c: Contexte): Section[] {
  const brut = format === 'fiche' ? fiche(c) : format === 'dossier' ? dossier(c) : format === 'presentation' ? presentation(c) : feuille(c);
  const l = brut.filter((s) => s.blocs.length > 0);
  /* Les sources seules ne font pas un document. */
  return l.length === 1 && l[0].id === 'sources' ? [] : l;
}
/** Les sections retenues, dans l'ordre du porteur ; une section nouvelle arrive à sa place d'origine. */
export function sectionsChoisies(format: Format, c: Contexte): Section[] {
  const toutes = sections(format, c);
  const { ordre, masquees } = c.cfg;
  const rang = (s: Section) => { const i = ordre.indexOf(s.id); return i >= 0 ? i : toutes.indexOf(s); };
  return (ordre.length ? [...toutes].sort((a, b) => rang(a) - rang(b)) : toutes).filter((s) => !masquees.includes(s.id));
}
const graph = (c: Contexte, id: Extract<Bloc, { t: 'graph' }>['id'], utile: boolean): Bloc[] => (utile && c.cfg.graphiques.includes(id) ? [{ t: 'graph', id }] : []);

/** Quand, combien de fois, et avec quel effet : ce que le porteur sait du problème. */
const detailsProbleme = (s?: Projet['segments'][number]): Carte[] => (s ? [
  { n: 'agenda', titre: 'Fréquence', texte: phrase(s.frequence) }, { n: 'temps', titre: 'Situation', texte: phrase(s.situation) },
  { n: 'triste', titre: 'Limites de la solution actuelle', texte: phrase(s.limites) }, { n: 'erreur', titre: 'Conséquence', texte: phrase(s.consequence) },
].filter((x) => x.texte) : []);
const enCols = (l: unknown[]) => (l.length === 3 || l.length > 4 ? 3 : 2);
const segmentsEnCartes = (p: Projet, tout: boolean): Carte[] => { const pr = principal(p); return [...p.segments].filter((s) => s.nom).sort((a, b) => Number(b === pr) - Number(a === pr)).map((s) => ({
  n: s === pr ? 'cible' : 'groupe', sur: p.segments.length > 1 && s === pr ? 'Client principal' : undefined, titre: majuscule(sansPoint(s.nom)),
  lignes: [s.besoin && `Besoin : ${minuscule(phrase(s.besoin))}`, s.solutionActuelle && `Aujourd’hui : ${minuscule(phrase(s.solutionActuelle))}`, tout && s.utilisateur && `Utilisateur : ${minuscule(phrase(s.utilisateur))}`, tout && s.acheteur && `Acheteur : ${minuscule(phrase(s.acheteur))}`, tout && s.decideur && `Décideur : ${minuscule(phrase(s.decideur))}`, `État : ${STATUTS_SEGMENT[s.statut].toLowerCase()}.`].filter((x): x is string => !!x),
})); };
const problemeSolution = (p: Projet): Bloc[] => K(2, [{ n: 'besoin', titre: 'Le problème', texte: pres.probleme(p), cle: 'probleme' }, { n: 'idee', titre: 'La solution', texte: pres.solution(p), cle: 'solution', jaune: true }].filter((x) => x.texte));
const concurrentsEnCartes = (p: Projet): Carte[] => p.concurrents.filter((x) => x.nom).map((x) => ({ n: x.type === 'alternative' ? 'cahier' : 'entreprise', titre: majuscule(sansPoint(x.nom)), lignes: [x.prix && `Prix : ${minuscule(phrase(x.prix))}`, x.forces && `Points forts : ${minuscule(phrase(x.forces))}`, x.limites && `Limites : ${minuscule(phrase(x.limites))}`].filter((l): l is string => !!l) }));
const datesDe = (l: Plan['prevues']): Bloc[] => (l.length ? [{ t: 'dates', items: l.map((x) => ({ titre: x.tache.titre || 'Sans titre', dit: `${x.tache.type === 'jalon' ? 'Le' : 'À partir du'} ${dateLongue(versIso(x.debut))}${x.tache.responsable ? `, ${x.tache.responsable}` : ''}`, jalon: x.tache.type === 'jalon' })) }] : []);
/** Trois ou quatre chiffres pour situer le projet. */
const reperes = (c: Contexte): Bloc[] => {
  const { p, sans } = c; const n = p.equipe.filter((m) => m.statut === 'present').length; const an3 = sans.annees[2]?.facture ?? 0;
  const items = [
    p.resultat.trl !== null && { v: `TRL ${p.resultat.trl}`, l: 'maturité déclarée', n: 'recherche' }, p.entretiens.length > 0 && { v: String(p.entretiens.length), l: p.entretiens.length > 1 ? 'entretiens clients' : 'entretien client', n: 'bulles' },
    n > 0 && { v: String(n), l: n > 1 ? 'personnes dans l’équipe' : 'personne dans l’équipe', n: 'personne' }, an3 > 0 && { v: euros(an3), l: 'de ventes prévues la troisième année', n: 'fusee' },
    sans.besoin > 0 ? { v: euros(sans.besoin), l: 'besoin calculé', n: 'argent' } : p.montantRecherche ? { v: euros(p.montantRecherche), l: 'montant recherché', n: 'argent' } : false,
  ].filter((x): x is { v: string; l: string; n: string } => !!x);
  return items.length ? [{ t: 'chiffres', items: items.slice(-4) }] : [];
};

function fiche(c: Contexte): Section[] {
  const { p } = c;
  const j = prochainJalon(c.plan);
  const v = VOIES.find((x) => x.cle === p.voie);
  return [
    { id: 'essentiel', titre: 'L’essentiel', nature: 'declare', blocs: [...phare(P('valeur', proposition(p) ?? '')), ...P('origine', pres.origine(p)), ...reperes(c)] },
    { id: 'probleme', titre: 'Problème et solution', blocs: problemeSolution(p) },
    { id: 'clients', titre: 'Clients envisagés', nature: 'hypothese', blocs: K(2, segmentsEnCartes(p, false).slice(0, 2)) },
    { id: 'modele', titre: 'Ce qui est vendu', nature: 'hypothese', blocs: K(3, offres(p).slice(0, 3)) },
    { id: 'suite', titre: 'Où en est le projet, et la suite', nature: 'prevision', blocs: K(2, [
      { n: 'maturation', titre: 'Maturité', texte: pres.maturite(p), cle: 'maturite' }, { n: 'groupe', titre: 'Équipe', texte: pres.equipe(p), cle: 'equipe' },
      !!j && { n: 'drapeau', titre: 'Prochain jalon', texte: `${majuscule(sansPoint(j.tache.titre))}, le ${dateLongue(versIso(j.debut))}.` }, { n: 'argent', titre: 'Besoin', texte: joindre(v && `Voie envisagée : ${minuscule(v.nom)}.`, paragrapheBesoin(c)), cle: 'suite' },
    ].map((x) => (x && x.texte ? x : false))) },
  ];
}

function dossier(c: Contexte): Section[] {
  const { p, sans, avec } = c;
  const seg = p.segments.length > 0;
  const financier = sans.mois.some((m) => m.encaissements || m.decaissements || m.tresorerie);
  const cap = verifierCapital(p.equipe, p.capital.complet);
  const dil = diluer(p.equipe, p.capital.valorisation, p.capital.investissement);
  const nc = p.finance.financements.some((f) => f.statut !== 'confirme');
  const voie = VOIES.find((x) => x.cle === p.voie);
  const r = risques(c);
  const reg = registre(p);
  const sens = financier ? sensibilite(c).barreaux.slice(0, 6) : [];
  const srcUtiles = [
    ...p.concurrents.filter((x) => x.source).map((x) => `${x.nom || 'Solution'} : ${x.source}${x.consulte ? `, consulté le ${dateCourte(x.consulte)}` : ''}.`),
    ...(p.marche.source ? [`Taille du marché : ${p.marche.source}${p.marche.consulte ? `, consulté le ${dateCourte(p.marche.consulte)}` : ''}.`] : []),
    ...p.segments.filter((x) => x.source).map((x) => `Segment « ${x.nom} » : ${x.source}.`),
    ...p.ressources.map((x) => `${x.titre}${/^https/.test(x.url) ? ` : ${x.url}` : ` : https://lavalorisation.com${x.url}`}`),
    `Repères sur les démarches et la méthode : ${SOURCES.servicePublic.editeur} (${SOURCES.servicePublic.url}) et ${SOURCES.tresorerie.editeur} (${SOURCES.tresorerie.url}), pages lues le ${dateCourte(LU_LE)}.`,
  ];
  return [
    { id: 'resume', titre: 'Résumé', nature: 'declare', blocs: [...phare(P('valeur', proposition(p) ?? '')), ...P('resume', resume(c)), ...reperes(c), ...(p.resultat.description || p.resultat.solution ? [{ t: 'schema', id: 'chemin' } as Bloc] : [])] },
    { id: 'science', titre: deRecherche(p) ? 'Le projet scientifique' : 'Le projet', nature: 'declare', blocs: [...P('origine', pres.origine(p)), ...K(1, [!!p.resultat.demontre && { n: 'detection-protection', titre: 'Ce qui est démontré, selon le porteur', texte: phrase(p.resultat.demontre), cle: 'demontre', jaune: true }])] },
    { id: 'probleme', titre: 'Problème et solution', nature: 'declare', blocs: [...problemeSolution(p), ...K(enCols(detailsProbleme(principal(p))), detailsProbleme(principal(p)))] },
    { id: 'maturite', titre: 'Maturité du projet', nature: 'declare', blocs: p.resultat.stade || p.resultat.trl !== null || p.resultat.trlInconnu ? [...P('maturite', pres.maturite(p)), ...(p.resultat.trl !== null ? [{ t: 'schema', id: 'trl' } as Bloc] : []), { t: 'schema', id: 'maturite' }] : [] },
    { id: 'marche', titre: 'Marché et solutions existantes', nature: 'hypothese', blocs: [
      ...chiffresMarche(p), ...P('marche', pres.marche(p)), ...P('marche-hyp', p.marche.hypotheses ? `Hypothèses de calcul : ${minuscule(phrase(p.marche.hypotheses))}` : ''),
      ...(place(p) ? [{ t: 'visuel', id: 'positionnement' } as Bloc] : []),
      ...(p.concurrents.some((x) => x.nom) ? [{ t: 'h', texte: 'Solutions déjà utilisées' } as Bloc, ...K(2, concurrentsEnCartes(p))] : []),
    ] },
    { id: 'segments', titre: 'Les clients', nature: 'hypothese', blocs: K(2, segmentsEnCartes(p, true)) },
    { id: 'validation', titre: 'Validation auprès des clients', nature: 'documente', blocs: [
      ...P('validation', pres.validation(p)),
      ...(p.hypotheses.length ? [{ t: 'table', colonnes: ['Hypothèse', 'État', 'Observations liées'], largeurs: [54, 24, 22], lignes: p.hypotheses.map((h) => [h.enonce || 'Sans énoncé', STATUTS_HYPOTHESE[h.statut], String(p.entretiens.filter((e) => e.liens.some((l) => l.hypothese === h.id)).length)]) } as Bloc] : []),
      ...L(p.entretiens.slice(-5).map((e) => !!e.observations && `${e.fonction || 'Interlocuteur'}${e.organisation ? `, ${e.organisation}` : ''} : ${phrase(e.observations)}`)),
    ] },
    { id: 'modele', titre: 'Modèle économique', nature: 'hypothese', blocs: p.finance.revenus.length || Object.values(p.canevas).some((x) => x.length) ? [...P('modele', pres.modele(p)), ...K(3, offres(p)), ...partsVentes(c), ...P('canaux', p.canevas.canaux.some((x) => x.trim()) ? `Moyens prévus pour trouver les premiers clients : ${enumerer(p.canevas.canaux.map(minuscule))}.` : ''), ...(Object.values(p.canevas).some((x) => x.some((y) => y.trim())) ? [{ t: 'schema', id: 'canevas' } as Bloc] : [])] : [] },
    { id: 'pi', titre: 'Propriété intellectuelle', nature: 'declare', blocs: [...P('pi', pres.pi(p)), ...(pres.pi(p) ? [{ t: 'note', texte: 'Ces éléments sont déclarés par le porteur et ne constituent pas un avis juridique.' } as Bloc] : []), ...(voie ? P('voie', joindre(`Voie de valorisation envisagée : ${minuscule(voie.nom)}. ${voie.resume}`, p.notesVoies[voie.cle] && phrase(p.notesVoies[voie.cle]!))) : [])] },
    { id: 'equipe', titre: 'Équipe', nature: 'declare', blocs: p.equipe.length ? [
      ...P('equipe', pres.equipe(p)), { t: 'schema', id: 'organigramme' },
      tableau({ t: 'table', chiffres: false, colonnes: ['Rôle', 'Statut', 'Début', 'Temps', ...(c.cfg.montrerCouts ? ['Coût mensuel'] : [])], lignes: p.equipe.map((m) => [m.role || 'À préciser', STATUTS_MEMBRE[m.statut], m.statut === 'present' ? 'En place' : m.statut === 'prevu' ? majuscule(auMois(p.finance.debut, m.debut)) : '', m.statut === 'a-pourvoir' ? '' : pourcent(m.temps), ...(c.cfg.montrerCouts ? [m.statut === 'a-pourvoir' ? '' : m.cout === null ? '' : euros(m.cout)] : [])]) }),
      ...(c.cfg.montrerCapital && cap.etat !== 'vide' ? [{ t: 'h', texte: 'Répartition du capital envisagée' } as Bloc, { t: 'table', chiffres: true, colonnes: ['Personne', 'Part', ...(dil ? ['Après l’entrée d’un investisseur'] : [])], lignes: [...p.equipe.filter((m) => m.part !== null).map((m) => [m.nom || m.role, pourcent(m.part!, 2), ...(dil ? [pourcent(dil.parts.find((x) => x.id === m.id)!.apres, 2)] : [])]), ...(dil ? [['Investisseur (simulation)', pourcent(0), pourcent(dil.partInvestisseur, 2)]] : [])] } as Bloc, { t: 'note', texte: cap.message } as Bloc] : []),
    ] : [] },
    { id: 'finances', titre: 'Prévisions financières', nature: 'prevision', blocs: financier ? [
      ...P('finances', paragrapheFinances(c)), ...graph(c, 'tresorerie', true), tableAnnees(sans), { t: 'visuel', id: 'cascade' }, ...graph(c, 'revenus-depenses', true), ...graph(c, 'couts', sans.annees.some((a) => a.couts > 0)), ...graph(c, 'equipe', sans.totalEquipe > 0),
      { t: 'h', texte: 'Trésorerie par trimestre, financements confirmés seulement' }, tableTrimestres(sans), { t: 'note', texte: LIMITES_MODELE }, ...(sans.manquants.length ? [{ t: 'note', texte: `Pour lire ces chiffres. ${sans.manquants.join(' ')}` } as Bloc] : []),
    ] : [] },
    { id: 'sensibilite', titre: 'Hypothèses les plus sensibles', nature: 'prevision', blocs: sens.length ? [...P('sensibilite', `Chaque hypothèse varie seule, de 20 % ou de trois mois. Celle qui déplace le plus le point bas de la trésorerie est la suivante : ${minuscule(sens[0].nom)}. L’écart atteint ${euros(Math.abs(sens[0].haut - sens[0].bas))}.`), { t: 'visuel', id: 'tornade' }] : [] },
    { id: 'besoin', titre: 'Besoin de financement', nature: 'prevision', blocs: [
      ...P('besoin', paragrapheBesoin(c)), ...(financier ? graph(c, 'financements', p.finance.financements.length > 0) : []),
      ...(p.finance.financements.length ? [{ t: 'table', colonnes: ['Financement', 'Nature', 'Montant', 'Date supposée', 'Statut'], largeurs: [32, 20, 16, 18, 14], lignes: p.finance.financements.map((f) => [f.libelle || 'Sans nom', TYPES_FINANCEMENT[f.type], euros(f.montant), majuscule(auMois(p.finance.debut, f.mois)), STATUTS_FINANCEMENT[f.statut]]) } as Bloc] : []),
      ...(nc ? [{ t: 'note', texte: `Un financement demandé ou envisagé n’est pas acquis. Avec tous les financements, la trésorerie de fin de période serait de ${euros(avec.mois[35].tresorerie)} ; avec les seuls confirmés, de ${euros(sans.mois[35].tresorerie)}.` } as Bloc] : []),
    ] },
    { id: 'calendrier', titre: 'Calendrier', nature: 'prevision', blocs: p.taches.length ? [...gantts(p.taches.length), tableau({ t: 'table', colonnes: ['Action', 'Début', 'Fin', 'Responsable', 'Statut'], largeurs: [42, 14, 14, 17, 13], lignes: lignesTaches(c) }), { t: 'note', texte: 'Losange : jalon. Les durées sont des estimations du porteur.' }] : [] },
    { id: 'risques', titre: 'Risques et réponses', blocs: r.length || reg.length ? [
      ...(reg.length ? [{ t: 'visuel', id: 'matrice' } as Bloc, tableau({ t: 'table', colonnes: ['N°', 'Risque', 'Réponse', 'Suivi par'], largeurs: [8, 38, 36, 18], lignes: reg.map(({ r: x, n }) => [String(n), x.titre, x.statut === 'traite' ? joindre('Traité.', phrase(x.reponse)) : phrase(x.reponse), x.responsable]) })] : []),
      ...(r.length && reg.length ? [{ t: 'h', texte: 'Autres points repérés dans les données' } as Bloc] : []),
      ...(r.length ? [{ t: 'table', colonnes: ['Sujet', 'Risque', 'Réponse proposée'], largeurs: [20, 44, 36], lignes: r } as Bloc] : [])] : [] },
    { id: 'actions', titre: 'Prochaines actions', blocs: datesDe(prochainesTaches(c)) },
    { id: 'sources', titre: 'Sources et hypothèses', blocs: [...L(srcUtiles), { t: 'note', texte: `Scénario utilisé : ${c.nomScenario}. ${c.scenario ? `Changements par rapport à la référence : ${enumerer(changements(c.scenario.leviers, p)) || 'aucun'}.` : 'Il reprend les données saisies, sans modification.'}` }] },
  ];
}

function presentation(c: Contexte): Section[] {
  const { p, sans } = c;
  const s = p.segments.find((x) => x.id === p.segmentPrincipal) ?? p.segments[0];
  const t = tailleMarche(p);
  const jalons = c.plan.prevues.filter((x) => x.tache.type === 'jalon').sort((a, b) => a.debut - b.debut);
  const financier = sans.mois.some((m) => m.encaissements || m.decaissements);
  const aides = p.finance.financements.slice(0, 3).map((f) => `${f.libelle || 'Financement'} : ${euros(f.montant)}, ${STATUTS_FINANCEMENT[f.statut].toLowerCase()}.`);
  const aVenir = jalons.filter((x) => x.tache.statut !== 'fait').slice(0, 7);
  const reg = registre(p);
  const solutions = p.concurrents.slice(0, 3).filter((x) => x.nom).map((x) => `${x.nom}${x.limites ? ` : ${minuscule(phrase(x.limites))}` : ''}`);
  const sens = financier ? sensibilite(c).barreaux.slice(0, 6) : [];
  return [
    { id: 'probleme', titre: 'Le problème', blocs: [...phare(P('probleme', pres.probleme(p))), ...K(3, [{ n: 'cahier', titre: 'Aujourd’hui', texte: s && phrase(s.solutionActuelle) }, { n: 'triste', titre: 'Limites', texte: s && phrase(s.limites) }, { n: 'erreur', titre: 'Conséquence', texte: s && phrase(s.consequence) }].filter((x) => x.texte))] },
    { id: 'solution', titre: 'La solution', blocs: [...phare(P('solution', pres.solution(p))), ...P('valeur', proposition(p) ?? ''), ...(p.resultat.solution && s?.nom ? [{ t: 'schema', id: 'chemin' } as Bloc] : [])] },
    { id: 'origine', titre: deRecherche(p) ? 'L’origine scientifique' : 'Le projet', nature: 'declare', blocs: [...P('origine', phrase(p.resultat.description)), ...(p.resultat.trl !== null ? [{ t: 'schema', id: 'trl' } as Bloc] : []), ...K(1, [!!p.resultat.demontre && { n: 'detection-protection', titre: 'Démontré, selon le porteur', texte: phrase(p.resultat.demontre), cle: 'demontre', jaune: true }])] },
    { id: 'marche', titre: 'Le marché', nature: 'hypothese', blocs: t.accessible !== null ? [...chiffresMarche(p), ...(place(p) ? [{ t: 'visuel', id: 'positionnement', items: [...solutions, 'Marché : estimation du porteur, nombre de clients × revenu annuel par client.'] } as Bloc] : [...K(3, concurrentsEnCartes(p).slice(0, 3).map((x) => ({ ...x, lignes: x.lignes?.filter((l) => /^(Limites|Prix)/.test(l)) }))), { t: 'note', texte: 'Marché : estimation du porteur, nombre de clients × revenu annuel par client.' } as Bloc])] : [] },
    { id: 'validation', titre: 'Ce que dit le terrain', nature: 'documente', blocs: p.entretiens.length ? [{ t: 'chiffres', items: [{ v: String(p.entretiens.length), l: p.entretiens.length > 1 ? 'entretiens menés' : 'entretien mené' }, ...([['soutenue', 'soutenue'], ['contredite', 'contredite']] as const).map(([st, mot]) => { const n = p.hypotheses.filter((h) => h.statut === st).length; return { v: String(n), l: n > 1 ? `hypothèses ${mot}s` : `hypothèse ${mot}` }; })] }, ...L(p.hypotheses.slice(0, 4).map((h) => !!h.enonce && `${phrase(h.enonce)} ${STATUTS_HYPOTHESE[h.statut]}.`))] : [] },
    { id: 'modele', titre: 'Le modèle économique', nature: 'hypothese', blocs: p.finance.revenus.length ? [...K(3, offres(p).slice(0, 3).map((x) => ({ ...x, lignes: x.lignes?.slice(-1) }))), ...(sans.annees.some((a) => a.encaisse > 0) ? [{ t: 'graph', id: 'revenus-depenses' } as Bloc] : [])] : [] },
    { id: 'commercial', titre: 'La stratégie commerciale', nature: 'hypothese', blocs: K(3, [
      { n: 'cible', titre: 'Premiers clients', texte: s && phrase(s.nom) }, { n: 'main', titre: 'Qui achète', texte: s && phrase(s.acheteur) }, { n: 'agenda', titre: 'Fréquence du problème', texte: s && phrase(s.frequence) },
      { n: 'megaphone', titre: 'Comment les trouver', texte: p.canevas.canaux.some((x) => x.trim()) ? `${majuscule(enumerer(p.canevas.canaux.map(minuscule)))}.` : '' },
      ...(p.finance.revenus.length ? [{ n: 'drapeau', titre: 'Première facture', texte: `${majuscule(auMois(p.finance.debut, Math.min(...p.finance.revenus.map((r) => r.debut))))}.` }] : []),
      ...c.plan.prevues.filter((x) => x.tache.categorie === 'commercial' && x.tache.type === 'tache').slice(0, 2).map((x) => ({ n: 'bulles', titre: x.tache.titre, texte: `À partir du ${dateLongue(versIso(x.debut))}.` })),
    ].filter((x) => x.texte).slice(0, 6)) },
    { id: 'equipe', titre: 'L’équipe', blocs: p.equipe.length ? [{ t: 'schema', id: 'organigramme' }, ...P('equipe', pres.equipe(p))] : [] },
    { id: 'finances', titre: 'Les prévisions', nature: 'prevision', blocs: financier ? [...graph(c, 'tresorerie', true), { t: 'note', texte: `${c.nomScenario}. Hors TVA, impôts et amortissements.` }] : [] },
    { id: 'besoin', titre: 'Le besoin de financement', nature: 'prevision', blocs: [...(sans.besoin > 0 || p.montantRecherche ? [{ t: 'chiffres', items: [...(sans.besoin > 0 ? [{ v: euros(sans.besoin), l: 'besoin calculé sur 36 mois' }] : []), ...(p.montantRecherche ? [{ v: euros(p.montantRecherche), l: 'recherchés' }] : [])] } as Bloc] : []), ...(financier ? [{ t: 'visuel', id: 'cascade', items: aides } as Bloc] : L(aides))] },
    { id: 'jalons', titre: 'Les jalons à venir', nature: 'prevision', blocs: aVenir.length ? [...(aVenir.length <= 3 ? [{ t: 'visuel', id: 'frise' } as Bloc] : []), { t: 'table', colonnes: ['Jalon', 'Date visée', 'Preuve attendue'], largeurs: [46, 22, 32], lignes: aVenir.map((x) => [x.tache.titre, dateLongue(versIso(x.debut)), x.tache.preuve]) } as Bloc].map((b) => (b.t === 'table' ? tableau(b) : b)) : [] },
    { id: 'annexe-risques', titre: 'Annexe : les risques suivis', nature: 'declare', blocs: reg.length ? [{ t: 'visuel', id: 'matrice', items: reg.slice(0, 5).map(({ r, n }) => `${n}. ${phrase(r.titre)}${r.reponse ? ` Réponse : ${minuscule(phrase(r.reponse))}` : ''}`) }] : [] },
    { id: 'annexe-sensibilite', titre: 'Annexe : les hypothèses les plus sensibles', nature: 'prevision', blocs: sens.length ? [{ t: 'visuel', id: 'tornade' }, { t: 'note', texte: 'Chaque hypothèse varie seule, de 20 % ou de trois mois. Mesure : trésorerie la plus basse sur 36 mois, financements confirmés seulement.' }] : [] },
  ];
}

function feuille(c: Contexte): Section[] {
  const { p, plan } = c;
  const n = p.taches.length;
  const jalons = plan.prevues.filter((x) => x.tache.type === 'jalon').sort((a, b) => a.debut - b.debut);
  const couts = plan.prevues.filter((x) => x.tache.cout);
  const parCat = [...new Set(p.taches.filter((t) => t.type === 'tache').map((t) => t.categorie))];
  if (!n) return [];
  return [
    { id: 'objectifs', titre: 'Objectifs', blocs: [...P('objectifs', joindre(`Cette feuille de route compte ${pluriel(n - jalons.length, 'action')} et ${pluriel(jalons.length, 'jalon')}, du ${dateLongue(versIso(plan.debut))} au ${dateLongue(versIso(plan.fin))}.`, `${pluriel(p.taches.filter((t) => t.statut === 'fait').length, 'élément est terminé', 'éléments sont terminés')} à ce jour.`)), ...datesDe(jalons.filter((x) => x.tache.statut !== 'fait').slice(0, 5))] },
    { id: 'gantt', titre: 'Calendrier', nature: 'prevision', blocs: [...gantts(n), { t: 'note', texte: 'Losange : jalon (plein quand il est atteint). Trait pointillé vertical : aujourd’hui. Les durées sont des estimations modifiables, sauf mention contraire.' }] },
    { id: 'actions', titre: 'Actions', blocs: parCat.flatMap((k) => [{ t: 'h', texte: CATEGORIES_TACHE[k] } as Bloc, tableau({ t: 'table', colonnes: ['Action', 'Début', 'Fin', 'Responsable', 'Statut'], largeurs: [42, 14, 14, 17, 13], lignes: lignesTaches(c, plan.prevues.filter((x) => x.tache.categorie === k && x.tache.type === 'tache')) })]) },
    { id: 'dependances', titre: 'Dépendances', blocs: L(plan.prevues.filter((x) => x.tache.dependances.length).map((x) => `« ${x.tache.titre} » attend : ${enumerer(x.tache.dependances.map((d) => plan.parId.get(d)?.tache.titre ?? '').filter(Boolean))}.`)) },
    { id: 'jalons', titre: 'Jalons', blocs: jalons.length ? [tableau({ t: 'table', colonnes: ['Jalon', 'Date', 'Preuve attendue', 'Statut'], largeurs: [40, 18, 28, 14], lignes: jalons.map((x) => [x.tache.titre, dateCourte(versIso(x.debut)), x.tache.preuve, STATUTS_TACHE[x.tache.statut]]) })] : [] },
    { id: 'couts', titre: 'Coûts des actions', nature: 'prevision', blocs: couts.length ? [{ t: 'table', chiffres: true, colonnes: ['Action', 'Coût estimé'], largeurs: [72, 28], lignes: [...couts.map((x) => [x.tache.titre, euros(x.tache.cout)]), ['Total', euros(couts.reduce((s, x) => s + (x.tache.cout ?? 0), 0))]] }] : [] },
    { id: 'ressources', titre: 'Ressources utiles', blocs: L(p.ressources.map((r) => `${r.titre} : ${r.url.startsWith('/') ? `https://lavalorisation.com${r.url}` : r.url}`)) },
  ];
}

/** Les leviers d'un scénario, en phrases. */
export function changements(l: Leviers, p?: Projet): string[] {
  const m = (n: number, plus: string, moins: string) => (n === 0 ? '' : `${n > 0 ? plus : moins} de ${pluriel(Math.abs(n), 'mois', 'mois')}`);
  const pc = (n: number, nom: string) => (n === 100 ? '' : `${nom} à ${pourcent(n)} de la référence`);
  return [
    m(l.decalageLancement, 'lancement retardé', 'lancement avancé'), m(l.dureeDeveloppement, 'développement allongé', 'développement raccourci'), m(l.decalageRecrutements, 'recrutements retardés', 'recrutements avancés'),
    ...Object.entries(l.recrutements).filter(([id, n]) => n !== 0 && (!p || p.equipe.some((x) => x.id === id))).map(([id, n]) => `${minuscule(p?.equipe.find((x) => x.id === id)?.role || 'un recrutement')} ${n > 0 ? 'plus tard' : 'plus tôt'} (${pluriel(Math.abs(n), 'mois', 'mois')})`),
    pc(l.clientsPct, 'clients et ventes'), pc(l.prixPct, 'prix'), pc(l.coutProductionPct, 'coût de production'), pc(l.depensesPct, 'dépenses'), pc(l.financementPct, 'montant des financements'),
    m(l.decalageFinancements, 'financements retardés', 'financements avancés'), l.delaiClients ? `${pluriel(Math.abs(l.delaiClients), 'mois', 'mois')} de ${l.delaiClients > 0 ? 'plus' : 'moins'} pour être payé par les clients` : '',
  ].filter(Boolean);
}
export const nomsCouts = (r: Resultat): { nom: string; valeur: number }[] => {
  const s = (f: (m: Resultat['mois'][number]) => number) => r.mois.reduce((x, m) => x + f(m), 0);
  return [
    { nom: 'Équipe', valeur: s((m) => m.salaires) }, { nom: 'Production', valeur: s((m) => m.production) },
    ...(Object.keys(CATEGORIES_DEPENSE) as (keyof typeof CATEGORIES_DEPENSE)[]).map((k) => ({ nom: CATEGORIES_DEPENSE[k], valeur: s((m) => m.depenses[k] ?? 0) })),
    { nom: 'Investissements', valeur: s((m) => m.investissements) },
  ].filter((x) => x.valeur > 0).sort((a, b) => b.valeur - a.valeur);
};
