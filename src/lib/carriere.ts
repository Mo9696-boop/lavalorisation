/**
 * Les explications « C’est quoi ? » de la rubrique Carrière et orientation,
 * pour un lecteur qui ne connaît rien à l’écosystème.
 *
 * Règle zéro : chaque phrase se lit sur la source citée à côté. Sources
 * consultées le 2026-10-09 :
 *  - snee.enseignementsup-recherche.gouv.fr : la plateforme du ministère où
 *    l’on demande le statut (déposer sa candidature, passer en comité
 *    d’engagement, avancer dans son projet) ;
 *  - pepite-france.fr, pages « Accompagnement sur-mesure » (qui peut demander
 *    le statut : étudiants et diplômés à partir du bac ou équivalent, sans
 *    limite d’âge ; comment ; ce qu’il apporte, dont la substitution du stage)
 *    et « Doctorants & jeunes chercheurs » (33 Pépite ; un jeune docteur est
 *    considéré comme jeune diplômé) ;
 *  - le référentiel des métiers du Réseau C.U.R.I.E. (six familles).
 * Le site du ministère (enseignementsup-recherche.gouv.fr) refusait la lecture
 * automatique ce jour-là : ses pages ne sont donc pas citées.
 */
import type { NomIcone } from './icones';

export interface Source {
  titre: string;
  url: string;
  /** Le libellé du lien, quand le nom du site ne suffit pas à distinguer deux pages. */
  court?: string;
}

const SNEE: Source = {
  titre: 'Statut national d’étudiant-entrepreneur — plateforme du ministère',
  url: 'https://snee.enseignementsup-recherche.gouv.fr/',
  court: 'snee.enseignementsup-recherche.gouv.fr (ministère)',
};
const PEPITE_STATUT: Source = {
  titre: 'Pépite France — le statut national d’étudiant-entrepreneur',
  url: 'https://www.pepite-france.fr/accompagnement-sur-mesure-pepite-france/',
  court: 'pepite-france.fr, le statut',
};
const PEPITE_PHD: Source = {
  titre: 'Pépite France — doctorants et jeunes chercheurs',
  url: 'https://www.pepite-france.fr/doctorants-jeunes-chercheurs/',
  court: 'pepite-france.fr, doctorants',
};
const PEPITE_ACCUEIL: Source = {
  titre: 'Pépite France — qui sommes-nous ?',
  url: 'https://www.pepite-france.fr/',
  court: 'pepite-france.fr, qui sommes-nous',
};
export const TROUVER_MON_PEPITE: Source = {
  titre: 'Trouver mon Pépite — Pépite France',
  url: 'https://www.pepite-france.fr/trouver-mon-pepite-pepite-france/',
};
/** La page officielle où l’on demande le statut (la source SNEE ci-dessus). */
export const FAIRE_LA_DEMANDE: Source = SNEE;
export const REFERENTIEL_CURIE: Source = {
  titre: 'Réseau C.U.R.I.E. — Référentiel des métiers de la valorisation de la recherche publique',
  url: 'https://www.curie.asso.fr/sites/default/files/2025-10/Re%CC%81fe%CC%81rentiel%20me%CC%81tier%20Re%CC%81seau%20C.U.R.I.E..pdf',
  court: 'référentiel des métiers du Réseau C.U.R.I.E. (PDF)',
};

export interface Explication {
  phrases: string[];
  points?: { icone: NomIcone; texte: string }[];
  sources?: Source[];
}

/** /carriere */
export const CARRIERE: Explication = {
  phrases: [
    'Valoriser la recherche, c’est faire sortir une découverte du laboratoire pour qu’elle serve : un brevet, un contrat avec une entreprise, une start-up.',
    'Cette rubrique répond à trois questions. Peut-on créer son projet pendant ses études ? Quels métiers font ce travail au quotidien ? Et quels cabinets recrutent des docteurs et des profils scientifiques en entreprise ?',
  ],
};

/** /carriere/entrepreneuriat-etudiant */
export const ENTREPRENEURIAT: Explication = {
  phrases: [
    'Vous êtes étudiant, jeune diplômé ou doctorant, et vous avez une idée d’entreprise ?',
    'Un statut vous permet de la mener pendant vos études : le statut national d’étudiant-entrepreneur.',
    'Vous le demandez en ligne. Le comité d’un Pépite, le pôle entrepreneuriat des étudiants, étudie votre demande. Une fois le statut obtenu, vous êtes accompagné.',
  ],
  points: [
    { icone: 'personne', texte: 'Dès le bac, sans limite d’âge' },
    { icone: 'echeance', texte: 'Le stage peut devenir votre projet' },
    { icone: 'doctorant', texte: 'Doctorants et jeunes docteurs aussi' },
  ],
  sources: [SNEE, PEPITE_STATUT, PEPITE_PHD],
};

/** /carriere/entrepreneuriat-etudiant/pepite */
export const PEPITE: Explication = {
  phrases: [
    'Un Pépite est un pôle étudiant pour l’innovation, le transfert et l’entrepreneuriat. Son rôle : développer l’esprit d’entreprendre chez les étudiants.',
    'Il sensibilise, il forme, il accompagne. C’est aussi par lui que passe la demande de statut d’étudiant-entrepreneur.',
    'Il y en a 33, outre-mer compris, réunis dans le réseau Pépite France.',
  ],
  sources: [PEPITE_ACCUEIL, PEPITE_STATUT, PEPITE_PHD],
};

/** /carriere/metiers-et-parcours */
export const METIERS: Explication = {
  phrases: [
    'Entre le laboratoire et l’entreprise, des professionnels font le lien.',
    'Ils repèrent les inventions, les protègent, écrivent les contrats, trouvent des partenaires, aident à créer des start-up.',
    'Le Réseau C.U.R.I.E. range ces métiers en six familles. Voici la carte.',
  ],
  sources: [REFERENTIEL_CURIE],
};

/**
 * Une phrase simple par famille de métiers, sous son titre. Un résumé des
 * missions des métiers de la famille (src/lib/metiers.ts), rien de plus.
 */
export const FAMILLES_EN_CLAIR: Record<string, { phrase: string; icone: NomIcone }> = {
  'sensibilisation-detection': {
    phrase: 'Repérer les résultats prometteurs et former les équipes.',
    icone: 'boussole',
  },
  'juridique-pi': { phrase: 'Protéger les inventions et écrire les contrats.', icone: 'brevet' },
  'ingenierie-projets': {
    phrase: 'Monter les projets avec les entreprises et les financeurs.',
    icone: 'prestation',
  },
  'transfert-technologie': {
    phrase: 'Faire passer une technologie du laboratoire à une entreprise.',
    icone: 'usine',
  },
  'developpement-commercial': {
    phrase: 'Trouver des partenaires et étudier les marchés.',
    icone: 'tours',
  },
  'accompagnement-entrepreneuriat': {
    phrase: 'Aider à créer des start-up, puis suivre leurs parts.',
    icone: 'pousse',
  },
};

/**
 * Les mots à connaître sur la page d’un métier : définitions courantes,
 * données seulement quand le mot figure dans le titre ou la phrase du métier.
 */
export const MOTS: { mot: RegExp; terme: string; sens: string }[] = [
  {
    mot: /\bPI\b|propriété intellectuelle/,
    terme: 'PI',
    sens: 'propriété intellectuelle : les droits sur une création (brevet, marque, logiciel…).',
  },
  {
    mot: /propriété industrielle/,
    terme: 'Propriété industrielle',
    sens: 'la partie de la PI qui couvre brevets, marques, dessins et modèles.',
  },
  {
    mot: /brevet/i,
    terme: 'Brevet',
    sens: 'un titre qui protège une invention technique pour une durée limitée.',
  },
  {
    mot: /\btitres\b/,
    terme: 'Titres',
    sens: 'les droits déposés : brevets, marques, dessins et modèles.',
  },
  {
    mot: /licen/i,
    terme: 'Licence',
    sens: 'un contrat qui autorise une entreprise à exploiter une technologie, en général contre paiement.',
  },
  { mot: /redevance/, terme: 'Redevances', sens: 'les sommes versées en échange d’une licence.' },
  {
    mot: /\bANR\b/,
    terme: 'ANR',
    sens: 'Agence nationale de la recherche : elle finance des projets de recherche sur appel à projets.',
  },
  {
    mot: /maturation|mûrir/,
    terme: 'Maturation',
    sens: 'le travail qui rend un résultat de laboratoire assez solide pour être transféré (prototype, essais).',
  },
  {
    mot: /transfert/i,
    terme: 'Transfert',
    sens: 'le passage d’une technologie du laboratoire vers une entreprise.',
  },
  {
    mot: /participation/,
    terme: 'Participations',
    sens: 'les parts qu’un établissement détient dans le capital d’une start-up.',
  },
  {
    mot: /valorisation/,
    terme: 'Valorisation',
    sens: 'faire servir les résultats de la recherche hors du laboratoire.',
  },
];

export const motsDe = (texte: string) => MOTS.filter((m) => m.mot.test(texte));
