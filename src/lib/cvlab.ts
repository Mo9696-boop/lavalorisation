/**
 * CVLab — le projet du propriétaire du site. Le texte de /cvlab et du bloc
 * CVLab de l’accueil, au même endroit.
 *
 * Règle zéro : chaque phrase traduit la description fournie par le
 * propriétaire le 2026-10-10. Rien n’y est ajouté. Ce que cette description
 * ne donne PAS ne doit pas apparaître : adresse de contact, prix, logo, site de CVLab, partenaires, témoignages.
 *
 * Les chiffres viennent de bilans DIFFÉRENTS du projet : chacun reste seul,
 * avec son propre libellé. Ne jamais les additionner ni les présenter comme
 * une seule mesure.
 */
import type { NomIcone } from './icones';

/** Prise de rendez-vous : formulaire Google donné par le propriétaire (2026-10-10). */
export const LIEN_RDV =
  'https://docs.google.com/forms/d/e/1FAIpQLSffmDJHSfr7RnNgC6qHciyBCwYknSaYKdxmbiThjVeKRk6alw/viewform';

export const MISSION =
  'Aider les chercheurs à reconnaître la valeur de leur expertise et à trouver leur voie : recherche publique, industrie, innovation ou valorisation.';

/** Le schéma « Expertise scientifique → Traduction et accompagnement → Opportunités ». */
export const CADRE: { icone: NomIcone; titre: string; note: string; accent?: boolean }[] = [
  { icone: 'fiole', titre: 'Expertise scientifique', note: 'acquise en recherche' },
  {
    icone: 'accompagnement',
    titre: 'Traduction et accompagnement',
    note: 'dans les mots des employeurs',
    accent: true,
  },
  { icone: 'pousse', titre: 'Opportunités', note: 'professionnelles, et un impact plus large' },
];

export const LEGENDE_CADRE = 'Rendre les options visibles, sans pousser vers une seule voie.';

export const PUBLICS: { icone: NomIcone; texte: string }[] = [
  { icone: 'personne', texte: 'Étudiants en master et jeunes scientifiques' },
  { icone: 'doctorant', texte: 'Doctorants et jeunes docteurs' },
  { icone: 'fiole', texte: 'Postdoctorants' },
  { icone: 'boussole', texte: 'Chercheurs confirmés qui changent de cap' },
];

export interface Lien {
  texte: string;
  href: string;
  externe?: boolean;
  /** Langue du texte, quand ce n'est pas le français (titre anglais). */
  lang?: string;
}
export interface Activite {
  icone: NomIcone;
  titre: string;
  titreLang?: string;
  /** La phrase, éventuellement suivie de liens. */
  texte: string;
  liens?: Lien[];
}

export const ACTIVITES: Activite[] = [
  {
    icone: 'cv',
    titre: 'Mentorat et ateliers',
    /* « Ateliers et partage » ne menait nulle part : réuni ici, mot pour mot. */
    texte:
      'Relire et améliorer un CV, repérer les compétences transférables, présenter son parcours à un employeur hors du monde académique. Des ateliers, et des contenus nés des questions que les chercheurs posent souvent.',
  },
  {
    icone: 'lettre',
    titre: 'Newsletters',
    texte: 'Carrière, valorisation, transfert de technologie, en français et en anglais :',
    liens: [
      { texte: 'Academia to Industry: How to Win', href: '/newsletters/academia-to-industry', lang: 'en' },
      { texte: 'La Valorisation', href: '/newsletters/la-valorisation' },
      { texte: 'La Valorisation : l’Atelier', href: '/newsletters/atelier' },
    ],
  },
  {
    icone: 'boussole',
    titre: 'What’s My Path?',
    titreLang: 'en',
    texte: 'Un outil interactif pour explorer les carrières possibles.',
    liens: [
      { texte: 'Ouvrir l’outil', href: 'https://mo9696-boop.github.io/Whats-my-path/', externe: true },
    ],
  },
  {
    icone: 'brevet',
    titre: 'Valorisation et innovation',
    texte:
      'Transfert de technologie, R&D industrielle, entrepreneuriat : comment un savoir scientifique devient une application.',
    liens: [
      { texte: 'Les bases du transfert', href: '/#les-bases' },
      { texte: 'Les acteurs de l’écosystème', href: '/ecosysteme' },
    ],
  },
];

/**
 * Trois chiffres, trois bilans : jamais additionnés. Chacun se lit
 * « plus de <nombre> <libellé> » (le « plus de » est affiché en petit).
 */
export const CHIFFRES: { nombre: string; libelle: string }[] = [
  { nombre: '100', libelle: 'chercheurs accompagnés' },
  { nombre: '200', libelle: 'CV relus' },
  { nombre: '3 500', libelle: 'abonnés aux newsletters (bilan précédent)' },
];

export const NOTE_CHIFFRES =
  'Ces chiffres viennent de bilans différents du projet : ils ne s’additionnent pas.';

export const LIMITE =
  'CVLab ne remplace pas le travail des professionnels du transfert de technologie.';
