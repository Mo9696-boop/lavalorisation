/**
 * Le jeu d'icônes — tracés et vocabulaire.
 *
 * Dans un module TypeScript et non dans le composant : un fichier `.astro`
 * n'exporte pas de types, donc `import { type NomIcone } from './Icone.astro'`
 * cassait le build. Le type vit ici, le rendu dans Icone.astro.
 *
 * Dessinées à la main plutôt qu'importées d'une bibliothèque : aucune
 * dépendance, aucun octet supplémentaire, et un vocabulaire propre au domaine
 * — fiole, brevet, pousse, halle, amorçage, usine — au lieu d'icônes
 * génériques qui ne diraient rien de la valorisation.
 *
 * Contraintes tenues sur les onze : cadre 24×24, trait 1,75 sans remplissage,
 * `currentColor`, extrémités arrondies. C'est cette constance qui fait qu'un
 * jeu lit comme un système et non comme une collection.
 */
export type NomIcone =
  | 'fiole'
  | 'brevet'
  | 'pousse'
  | 'halle'
  | 'amorcage'
  | 'usine'
  | 'boussole'
  | 'monnaie'
  | 'immeuble'
  | 'personne'
  | 'fleche'
  /* Financement : catégories de dispositif */
  | 'subvention'
  | 'avance'
  | 'pret'
  | 'equity'
  | 'quasi'
  | 'garantie'
  | 'impot'
  | 'bourse'
  | 'prestation'
  | 'label'
  | 'accompagnement'
  /* Financement : bénéficiaires */
  | 'doctorant'
  | 'etablissement'
  | 'tours'
  /* Financement : calendrier, alertes, liens */
  | 'continu'
  | 'vagues'
  | 'echeance'
  | 'attention'
  | 'externe'
  /* CVLab */
  | 'lettre'
  | 'groupe'
  | 'cv';

export const TRACES: Record<NomIcone, string> = {
  // Stade 01 — la fiole : un résultat de laboratoire.
  fiole: 'M9 3h6M10 3v5.5L5.5 17a2.5 2.5 0 0 0 2.2 3.5h8.6a2.5 2.5 0 0 0 2.2-3.5L14 8.5V3M7.5 14h9',
  // Stade 02 — le brevet : une invention mise sous protection.
  brevet: 'M12 3l7 3v5.5c0 4.2-2.9 7.7-7 9-4.1-1.3-7-4.8-7-9V6l7-3zM9.5 12l1.8 1.8L15 10',
  // Stade 03 — la pousse : la preuve de concept.
  pousse: 'M12 21v-8M12 13c0-3.3 2.4-6 6-6 0 3.3-2.4 6-6 6M12 13c0-2.8-2-5-5-5 0 2.8 2 5 5 5',
  // Stade 04 — la halle : l'incubation, un abri le temps de se structurer.
  halle: 'M3 10.5 12 4l9 6.5M5 10v10h14V10M9.5 20v-5.5h5V20',
  // Stade 05 — l'amorçage : le premier tour de financement.
  amorcage: 'M12 3v18M8 6.5h5.5a3 3 0 0 1 0 6h-3a3 3 0 0 0 0 6H16',
  // Stade 06 — l'usine : le passage à l'échelle.
  usine: 'M3 20h18M4 20V11l5 3V11l5 3V7l5 3v10M7.5 16.5v3M12.5 16.5v3M17 16.5v3',
  // Rubrique — la boussole : s'orienter dans l'écosystème.
  boussole: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM15.5 8.5l-2 5-5 2 2-5 5-2z',
  // Rubrique — la monnaie : les dispositifs de financement.
  monnaie:
    'M12 9.5c3.9 0 7-1.3 7-3S15.9 3.5 12 3.5 5 4.8 5 6.5s3.1 3 7 3zM5 6.5v11c0 1.7 3.1 3 7 3s7-1.3 7-3v-11M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3',
  // Rubrique — l'immeuble : incubateurs et cabinets.
  immeuble:
    'M4 21V5.5A1.5 1.5 0 0 1 5.5 4h8A1.5 1.5 0 0 1 15 5.5V21M15 10h3.5A1.5 1.5 0 0 1 20 11.5V21M2.5 21h19M7.5 8h4M7.5 12h4M7.5 16h4',
  // Rubrique — la personne : la carrière.
  personne: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 21a7.5 7.5 0 0 1 15 0',
  // Affordance — la flèche : « la suite est par là ».
  fleche: 'M4 12h15M13 6l6 6-6 6',

  /* ---- Financement : la catégorie d'un dispositif ---- */
  // Subvention — un billet : de l'argent versé, qui ne se rend pas.
  subvention: 'M3 7h18v10H3zM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5M6.5 10v4M17.5 10v4',
  // Avance récupérable — l'aller et le retour.
  avance: 'M4.5 10a8 8 0 0 1 14.2-3.2L20 8.5M20 4v4.5h-4.5M19.5 14a8 8 0 0 1-14.2 3.2L4 15.5M4 20v-4.5h4.5',
  // Prêt — des pièces empilées, vues de profil.
  pret: 'M9.5 18a5.5 5.5 0 1 1 0-11 5.5 5.5 0 0 1 0 11zM15 7.3a5.5 5.5 0 0 1 0 10.4M18 8.5a5.5 5.5 0 0 1 0 8M9.5 10v5',
  // Fonds propres — une part du capital.
  equity: 'M11 4a8.5 8.5 0 1 0 9 9h-9V4zM14 3.2a8 8 0 0 1 6.8 6.8H14V3.2z',
  // Quasi-fonds propres — la part du capital, encore en pointillé : elle peut le devenir.
  quasi: 'M11 4a8.5 8.5 0 1 0 9 9h-9V4zM14 3.2v1.6M14 7.4v1.2M15.8 10h1.4M19.2 10h1.6',
  // Garantie — le bouclier qui couvre un prêt : une part du risque reprise.
  garantie: 'M12 3l7 3v5.5c0 4.2-2.9 7.7-7 9-4.1-1.3-7-4.8-7-9V6l7-3zM9 12h6',
  // Crédit d'impôt — un pourcentage sur un formulaire.
  impot: 'M6 3h9l4 4v14H6zM15 3v4h4M9.5 17l5.5-6M10 11.5h.01M14.5 16.5h.01',
  // Bourse — le mortier : une aide versée à une personne en formation.
  bourse: 'M2.5 9 12 4.5 21.5 9 12 13.5 2.5 9zM6.5 11v5c1.5 1.4 3.5 2.1 5.5 2.1s4-.7 5.5-2.1v-5M21.5 9v5',
  // Prestation — une liste cochée : un service rendu.
  prestation: 'M9 3.5h6v3H9zM7 5H5.5v16h13V5H17M8.5 12l2 2 4-4M8.5 17h7',
  // Label — la rosette.
  label: 'M12 14a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM8.6 13 7 21l5-2.5 5 2.5-1.6-8',
  // Accompagnement — deux personnes, l'une derrière l'autre.
  accompagnement:
    'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20a6.5 6.5 0 0 1 13 0M16 4.3a3.5 3.5 0 0 1 0 6.4M18 14a6.5 6.5 0 0 1 3.5 6',

  /* ---- Financement : à qui le dispositif s'adresse ---- */
  doctorant: 'M12 3.5 5 6.5l7 3 7-3-7-3zM8 8.2V10a4 4 0 0 0 8 0V8.2M5.5 21a6.5 6.5 0 0 1 13 0',
  etablissement: 'M3 9 12 4l9 5H3zM5.5 9v9M10 9v9M14 9v9M18.5 9v9M3 20.5h18',
  tours: 'M4.5 21V4h7v17M11.5 9h8v12M2.5 21h19M7.5 8h1M7.5 12h1M7.5 16h1M15 13h1.5M15 17h1.5',

  /* ---- Financement : le calendrier ---- */
  // Continu — la boucle : on dépose quand on veut.
  continu: 'M4 12c0-2.2 1.8-4 4-4 4 0 4 8 8 8 2.2 0 4-1.8 4-4s-1.8-4-4-4c-4 0-4 8-8 8-2.2 0-4-1.8-4-4z',
  // Vagues — des relèves successives.
  vagues: 'M2.5 9.5c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2c1.2 0 1.7-.7 2.5-1.3M2.5 15.5c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2c1.2 0 1.7-.7 2.5-1.3',
  // Date limite — le calendrier marqué.
  echeance: 'M4 5.5h16V20H4zM4 10h16M8 3v4M16 3v4M12 12.5v3.5M12 18h.01',
  attention: 'M12 4 2.5 20h19L12 4zM12 10v4.5M12 17.5h.01',
  externe: 'M14 4h6v6M20 4l-9 9M18 14v6H4V6h6',

  /* ---- CVLab ---- */
  // Lettre — une newsletter.
  lettre: 'M3.5 6h17v12h-17zM3.5 6.5 12 13l8.5-6.5',
  // Groupe — deux personnes : l'échange, les ateliers.
  groupe: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M15.5 4.4a3.5 3.5 0 0 1 0 6.2M18 14.5c2 .8 3.5 2.8 3.5 5.5',
  // CV — une page, une photo, des lignes.
  cv: 'M6 3h12v18H6zM12 9.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM9 13c.5-1.3 1.6-2 3-2s2.5.7 3 2M9 16h6M9 18.5h4',
};
