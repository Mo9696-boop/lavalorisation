/** Les fiches du site lues par l'atelier, et le tri « potentiellement pertinent ». Module PUR. */
import type { Projet } from './modele.ts';
import { PORTEURS } from './reference.ts';
import type { Statuable } from '../lib/echeances.ts';

export interface DispositifCourt {
  id: string; nom: string; resume: string; type: string; categorie: string; niveau: string; operateur: string; region: string | null;
  stades: string[]; beneficiaires: string[]; montant: string | null; max: number | null; page: string; officiel: string | null; relu: string | null; statuable: Statuable;
}
export interface ActeurCourt { id: string; nom: string; type: string; region: string | null; ville: string; page: string }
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
