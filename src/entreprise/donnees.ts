/** Les fiches du site lues par l'atelier, et le tri « potentiellement pertinent ». Module PUR (l'heure est un paramètre). */
import type { Projet } from './modele.ts';
import { PORTEURS } from './reference.ts';
import { deRecherche, faitRD, horsRecherche } from './nature.ts';
import { exigences, REGIONS_OUTRE_MER } from './tri-aides.ts';
import { SECTEURS } from './secteurs.ts';
import { bornes, etatDe, statutEnClair, type Statuable } from '../lib/echeances.ts';

export interface DispositifCourt {
  id: string; nom: string; resume: string; type: string; categorie: string; niveau: string; operateur: string; region: string | null;
  stades: string[]; beneficiaires: string[]; montant: string | null; max: number | null; page: string; officiel: string | null; relu: string | null; statuable: Statuable;
}
/** Ce que la structure peut apporter ; sert à filtrer la bibliothèque et à proposer des partenaires. */
export const GROUPES_ACTEURS = {
  accompagnement: 'Accompagner le projet', industrie: 'Trouver des industriels', argent: 'Financer ou investir',
  conseil: 'Conseiller', recrutement: 'Recruter', sante: 'Hôpitaux et recherche clinique',
} as const;
export type GroupeActeur = keyof typeof GROUPES_ACTEURS;
export interface ActeurCourt { id: string; nom: string; type: string; groupe: GroupeActeur; domaines: string[]; region: string | null; ville: string; page: string }
/** Chargée à part (bibliotheque.json), à l'ouverture de l'écran « Bibliothèque ». */
export interface OutilCourt { id: string; nom: string; organisme: string; famille: string; question: string; resume: string; acces: string; url: string; page: string; etapes: number }
export interface ContratCourt { titre: string; sert: string; editeur: string; date: string; format: string; url: string; groupe: string }
export interface FormationCourte { titre: string; par: string; ce: string; url: string; voie: string }
export interface MetierCourt { id: string; nom: string; mission: string; page: string }
export interface Bibliotheque { outils: OutilCourt[]; contrats: ContratCourt[]; formations: FormationCourte[]; metiers: MetierCourt[] }
/** public/donnees/startups-esr.json : [nom, année, état, …, protections, …, commune, région]. */
export type LigneStartup = [string, string, number, string, string[], number[], number[], string, string, string];
export interface FichierStartups { maj: string; total: number; etabs: string[]; incubs: string[]; s: LigneStartup[] }
export interface DonneesAtelier { dispositifs: DispositifCourt[]; acteurs: ActeurCourt[] }

/**
 * Les critères lus dans la fiche : région, domaine, laboratoire, recherche et
 * développement, stade, public. Ceux qui correspondent sont dits à l'écran. Ce n'est PAS un avis d'éligibilité.
 */
export function correspond(d: DispositifCourt, p: Projet): { retenu: boolean; raisons: string[] } {
  const raisons: string[] = [];
  if (d.region && p.region && d.region !== p.region) return { retenu: false, raisons };
  const non = { retenu: false, raisons };
  const hors = horsRecherche(p);
  const x = exigences(d);
  if (x.outreMer && p.region && !REGIONS_OUTRE_MER.includes(p.region)) return non;
  if (x.etudiant && !['', 'doctorant', 'autre'].includes(p.porteur)) return non;
  /* Une aide réservée à un domaine ne sort que pour ce domaine. */
  if (x.domaines.length && (p.domaine || hors)) {
    if (!x.domaines.includes(p.domaine)) return non;
    raisons.push('votre domaine');
  }
  if (hors && x.labo) return non;
  if (x.rd && !faitRD(p)) return non;
  const stade = p.resultat.stade;
  if (stade) {
    if (d.stades.includes(stade)) raisons.push('votre stade');
    /* Sans laboratoire, tout ce qui précède l'entreprise prépare sa création. */
    else if (hors && stade !== 'industrialisation' && d.stades.some((s) => s === 'incubation' || s === 'creation-amorcage')) raisons.push('la création de votre entreprise');
    else return non;
  }
  const entreprise = hors ? ['startup', ...(stade === 'industrialisation' || p.entrepriseCreee === 'oui' ? ['pme'] : [])] : p.voie === 'startup' || p.entrepriseCreee === 'oui' ? ['startup'] : [];
  const publics = [...(hors ? [] : PORTEURS.find((y) => y.cle === p.porteur)?.ben ?? []), ...entreprise];
  /* Une fiche qui ne dit pas à qui elle s'adresse n'est pas écartée. */
  if (publics.length && d.beneficiaires.length) {
    if (!d.beneficiaires.some((b) => publics.includes(b))) return non;
    raisons.push('votre profil');
  }
  if (d.region && p.region) raisons.push('votre région');
  return { retenu: true, raisons };
}

/** Les aides ouvertes ou annoncées qui correspondent, les plus proches du projet d'abord. */
export function aidesPour(donnees: DonneesAtelier, p: Projet, auj = new Date()) {
  return donnees.dispositifs.map((d) => ({ d, c: correspond(d, p), e: etatDe(d.statuable, auj), s: statutEnClair(d.statuable, auj) }))
    .filter((x) => x.c.retenu && x.e.etat !== 'clos')
    .sort((a, b) => b.c.raisons.length - a.c.raisons.length || Number(!a.e.cle) - Number(!b.e.cle) || (a.e.cle && b.e.cle ? +bornes(a.e.cle)[1] - +bornes(b.e.cle)[1] : 0) || a.d.nom.localeCompare(b.d.nom, 'fr'));
}

const LABO = ['SATT', 'Pôle universitaire d’innovation', 'Service de valorisation', 'Filiale de valorisation', 'Incubateur de la recherche publique'];
/** Les structures de la région qui peuvent servir CE projet : pas de SATT sans laboratoire, pas de pôle santé pour un hôtel. */
export function structuresPour(donnees: DonneesAtelier, p: Projet): ActeurCourt[] {
  if (!p.region) return [];
  const hors = horsRecherche(p);
  const mien = SECTEURS.filter((s) => s.domaines.includes(p.domaine));
  const vise = (a: ActeurCourt) => {
    const cites = SECTEURS.filter((s) => a.domaines.some((d) => s.cherche.test(d)));
    return !p.domaine || !cites.length || cites.some((s) => mien.includes(s));
  };
  const rang = (a: ActeurCourt) => { const i = (hors ? ['Incubateur', 'Accélérateur', 'Technopole', 'Agence d’innovation', 'Pépite', 'Financeur', 'Investisseur'] : LABO).indexOf(a.type); return i < 0 ? 99 : i; };
  return donnees.acteurs
    .filter((a) => a.region === p.region && (a.groupe === 'accompagnement' || a.groupe === 'argent' || (deRecherche(p) && a.groupe === 'industrie')))
    .filter((a) => !(hors && LABO.includes(a.type)) && vise(a))
    .sort((a, b) => rang(a) - rang(b) || a.nom.localeCompare(b.nom, 'fr'));
}
