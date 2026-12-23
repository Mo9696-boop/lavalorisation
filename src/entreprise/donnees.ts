/** Les fiches du site lues par l'atelier, et le tri « potentiellement pertinent ». Module PUR. */
import type { Projet } from './modele.ts';
import { PORTEURS } from './reference.ts';
import type { Statuable } from '../lib/echeances.ts';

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
 * Trois critères lus dans la fiche : stade, région, public. Chacun est dit à
 * l'écran. Ce n'est PAS un avis d'éligibilité.
 */
export function correspond(d: DispositifCourt, p: Projet): { retenu: boolean; raisons: string[] } {
  const raisons: string[] = [];
  if (d.region && p.region && d.region !== p.region) return { retenu: false, raisons };
  if (p.resultat.stade) {
    if (!d.stades.includes(p.resultat.stade)) return { retenu: false, raisons };
    raisons.push('votre stade');
  }
  const publics = [...(PORTEURS.find((x) => x.cle === p.porteur)?.ben ?? []), ...(p.voie === 'startup' || p.entrepriseCreee === 'oui' ? ['startup'] : [])];
  if (publics.length) {
    if (!d.beneficiaires.some((b) => publics.includes(b))) return { retenu: false, raisons };
    raisons.push('votre profil');
  }
  if (d.region && p.region) raisons.push('votre région');
  return { retenu: true, raisons };
}
