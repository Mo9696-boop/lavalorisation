/**
 * Ce qu'une fiche d'aide exige, lu dans son propre texte : un domaine, un
 * laboratoire, de la recherche et développement. Module PUR.
 *
 * Les fiches changent chaque semaine : on lit leur nom et leur résumé plutôt
 * qu'une liste à tenir à jour. Les exceptions, relues une à une, sont nommées.
 */
import type { DispositifCourt } from './donnees.ts';

const DEFENSE = ['Défense et sécurité', 'Aéronautique et spatial', 'Électronique et quantique', 'Physique, optique et instrumentation', 'Matériaux et chimie', 'Mécanique et procédés'];
const USINE = ['Mécanique et procédés', 'Matériaux et chimie', 'Énergie', 'Électronique et quantique', 'Agriculture et alimentation', 'Santé et biotechnologies', 'Aéronautique et spatial', 'Environnement et eau'];
/** Un mot du texte → les domaines que la fiche vise. */
const DOMAINES_LUS: [RegExp, string[]][] = [
  [/cancer|\bsantés?\b|\bsoins?\b|médica|médec|maladie|\bVIH\b|thérap|organoïde|vaccin|biotech|bioproduction|clinique|sciences du vivant|\bInserm\b|\bHealth\b/i, ['Santé et biotechnologies']],
  [/agri|agro|aliment|\bfoods?\b|forêt|forest|biocontrôle|\bINRAE\b/i, ['Agriculture et alimentation']],
  [/biodivers|écosystème|ressources en eau|économie bleue|transition écologique|matières premières|forêt/i, ['Environnement et eau']],
  [/énergie propre|énergétique|bas-carbone/i, ['Énergie', 'Environnement et eau']],
  [/\bdéfense\b|\bduales?\b/i, DEFENSE],
  [/spatial/i, ['Aéronautique et spatial']],
  [/transition urbaine|ville du futur|mobilité urbaine|urban mobility/i, ['Transport et mobilité', 'Bâtiment et immobilier', 'Environnement et eau']],
  [/patrimoine culturel/i, ['Culture, éducation et loisirs', 'Sciences humaines et sociales', 'Matériaux et chimie']],
  [/\busines?\b|industrialisation|start-up industrielles?|modernisation/i, USINE],
  [/robotique/i, ['Mécanique et procédés', 'Électronique et quantique', 'Intelligence artificielle et données', 'Physique, optique et instrumentation']],
  [/deeptech numérique/i, ['Numérique et logiciel', 'Intelligence artificielle et données']],
];
/** Ouvertes à des entreprises, mais bâties sur un résultat de laboratoire. */
const LABO = new Set(['cnrs-rise', 'region-bourgogne-franche-comte-transfert-technologie-incubation', 'region-occitanie-startup-industrie-de-demain', 'region-pays-de-la-loire-acces-recherche', 'region-nouvelle-aquitaine-projets-collaboratifs-entreprises-laboratoires', 'anr-aapg', 'eic-pathfinder', 'inrae-challenge-innotech']);
const RD_LUE = /R&D|deeptech|rupture|recherche|technolog|scientifique|TRL|Horizon|deep ?tech|dépenses d’innovation|dépenses d'innovation/i;
/** Le texte cite la R&D, mais l'aide ne la demande pas. */
const SANS_RD = new Set(['bpifrance-garantie-creation', 'dgfip-reduction-impot-ir-pme']);
const AVEC_RD = new Set(['bpifrance-qualification-entreprise-innovante-fcpi', 'bpifrance-pret-amorcage-bei']);
const ETUDIANTS = new Set(['mesr-statut-national-etudiant-entrepreneur']);
const OUTRE_MER = new Set(['etat-projet-initiative-jeune']);
export const REGIONS_OUTRE_MER = ['Guadeloupe', 'Martinique', 'Guyane', 'La Réunion', 'Mayotte'];
const ENTREPRISES = ['startup', 'pme', 'eti', 'grande-entreprise'];

export interface Exigences { domaines: string[]; labo: boolean; rd: boolean; etudiant: boolean; outreMer: boolean }
export function exigences(d: Pick<DispositifCourt, 'id' | 'nom' | 'resume' | 'beneficiaires'>): Exigences {
  const t = `${d.nom ?? ''} ${d.resume ?? ''}`;
  const labo = LABO.has(d.id) || (d.beneficiaires.length > 0 && !d.beneficiaires.some((b) => ENTREPRISES.includes(b)));
  return {
    domaines: [...new Set(DOMAINES_LUS.filter(([r]) => r.test(t)).flatMap(([, l]) => l))],
    labo,
    rd: labo || AVEC_RD.has(d.id) || (!SANS_RD.has(d.id) && RD_LUE.test(t)),
    etudiant: ETUDIANTS.has(d.id),
    outreMer: OUTRE_MER.has(d.id),
  };
}
