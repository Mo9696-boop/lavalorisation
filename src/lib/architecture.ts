/**
 * L'arborescence du site — source unique de vérité.
 *
 * Quatre niveaux, comme spécifié :
 *   1. Menu principal   (Écosystème, Financement, Carrière, Conseil, Outils…)
 *   2. Catégorie        (les entrées du menu déroulant)
 *   3. Sous-catégorie   (les boutons de la page de catégorie)
 *   4. Fiche            (/organisation/<id>)
 *
 * Tout est déclaré ici : le menu, les routes, les titres de page et le filtre
 * de données de chaque grille. Un seul endroit à modifier pour ajouter une
 * branche — c'est ce qui empêche le menu et les pages de se désynchroniser.
 *
 * Les six catégories d'Écosystème suivent le document
 * « cartographie_valorisation_recherche_france.pdf ». La catégorie 7 du PDF
 * (synthèse TRL) est volontairement absente : c'est un contenu d'orientation,
 * pas une branche de navigation.
 */

/** Niveau 3 : une sous-catégorie, qui affiche une grille de fiches. */
export interface SousCategorie {
  slug: string;
  titre: string;
  /** Une phrase, affichée sous le titre. Jamais du remplissage. */
  chapo: string;
  /** Types d'organisation à afficher. Vide = pas encore de données. */
  types: string[];
  /** Teinte de la branche : une cle du spectre, pas une couleur ecrite. */
  accent: Teinte;
  /**
   * Des fiches d'un autre type, montrées en plus sous la grille : une fiche n'a
   * qu'un type, mais certaines structures font les deux métiers. Ni le compte
   * ni le menu ne les comptent.
   */
  aussi?: { titre: string; intro: string; ids: string[] };
}

/** Niveau 2 : une catégorie, qui affiche des boutons de sous-catégories. */
export interface Categorie {
  slug: string;
  titre: string;
  chapo: string;
  /** Texte sous le titre de la page, quand `chapo` (menus, cartes) est trop court pour expliquer. */
  intro?: string;
  accent: Teinte;
  sous: SousCategorie[];
  /** Langue du titre quand ce n'est pas le français (« Academia to Industry »). */
  lang?: 'en';
  /**
   * Quand cette catégorie n'a pas encore de sous-catégories de données, elle
   * peut présenter à la place les pages éditoriales MDX filles du menu. C'est
   * ce qui permet aux six pages de stade de /financement de rester atteignables
   * sans les redéclarer ici.
   */
  mdxEnfants?: boolean;
  /**
   * La catégorie présente la liste des métiers (src/lib/metiers.ts), famille
   * par famille, chaque métier menant à sa page /carriere/metiers/<slug>.
   */
  metiers?: boolean;
  /**
   * La catégorie présente les opérateurs et financeurs (organisations de type
   * financeur / investisseur, plus Bpifrance), rangés par famille selon
   * src/data/operateurs/page.yaml.
   */
  financeurs?: boolean;
  /**
   * La catégorie est un OUTIL servi par sa propre page
   * (src/pages/<menu>/<slug>.astro) : la route [...chemin].astro ne la
   * génère pas, et la page d'entrée du menu la présente à sa façon.
   */
  page?: boolean;
  /**
   * Adresse propre d'une catégorie `page` servie hors de l'arborescence de son
   * menu (« Qui contacter ? », servi à /qui-contacter mais rangé sous
   * Écosystème dans le menu).
   */
  lien?: string;
}

/** Niveau 1 : une entrée du menu principal. */
export interface Menu {
  slug: string;
  titre: string;
  chapo: string;
  accent: Teinte;
  categories: Categorie[];
  /** Texte sous le titre de la page, quand `chapo` (menus, cartes) est trop court pour expliquer. */
  intro?: string;
  /** Page éditoriale MDX existante, quand ce menu n'a pas encore d'arbre. */
  lienDirect?: string;
  /** Libellé de la barre du haut sur un écran moyen, quand le titre est long. */
  titreCourt?: string;
}

/**
 * Les accents sont des CLES de teinte, pas des couleurs ecrites.
 *
 * Une couleur seule ne suffit pas : il faut aussi savoir quelle couleur de
 * texte reste lisible DESSUS. Le blanc tombait a environ 2:1 sur l'ocre et
 * l'abricot du spectre, donc les monogrammes y devenaient illisibles. En
 * passant par une cle, chaque accent apporte son fond ET son « dessus ».
 */
export type Teinte =
  | 'stade-1'
  | 'stade-2'
  | 'stade-3'
  | 'stade-4'
  | 'stade-5'
  | 'stade-6'
  | 'carriere'
  | 'ressources';

export const fondDe = (t: Teinte) => `var(--${t})`;
export const surDe = (t: Teinte) => `var(--${t}-sur)`;

const S1: Teinte = 'stade-1';
const S2: Teinte = 'stade-2';
const S3: Teinte = 'stade-3';
const S4: Teinte = 'stade-4';
const S5: Teinte = 'stade-5';
const S6: Teinte = 'stade-6';
const CAR: Teinte = 'carriere';
const RES: Teinte = 'ressources';

export const ARCHITECTURE: Menu[] = [
  /* =============================== À PROPOS =============================== */
  /*
   * Demande du propriétaire (2026-10-12) : « À propos » en tête du menu, au
   * même niveau que les rubriques. Servi par src/pages/a-propos.astro.
   */
  {
    slug: 'a-propos',
    titre: 'À propos',
    chapo: 'Qui fait LaValorisation.com, et pourquoi.',
    accent: CAR,
    categories: [],
    lienDirect: '/a-propos',
  },

  /* ============================== ÉCOSYSTÈME ============================== */
  {
    slug: 'ecosysteme',
    titre: 'Écosystème',
    chapo: 'Les organismes qui aident à transformer une recherche en produit ou en entreprise.',
    intro:
      'Les organismes qui aident à transformer un résultat de laboratoire en produit, en licence ou en entreprise. Ils sont rangés par famille ; chacun a sa fiche, avec son adresse et son site.',
    accent: S2,
    categories: [
      /* L'annuaire complet : src/pages/ecosysteme/organisations.astro. */
      {
        slug: 'organisations',
        titre: 'Toutes les organisations',
        chapo: 'La carte et la liste complète, à filtrer par nom, région, type ou domaine.',
        accent: S2,
        sous: [],
        page: true,
      },
      {
        slug: 'acteurs-regionaux',
        titre: "Acteurs régionaux et d'établissement",
        chapo: 'SATT, pôles universitaires d’innovation, filiales et services de valorisation des universités et écoles.',
        accent: S2,
        sous: [
          {
            slug: 'satt',
            titre: 'SATT',
            chapo:
              "Sociétés d'accélération du transfert de technologie : détection, maturation, licence.",
            types: ['satt'],
            accent: S2,
          },
          {
            slug: 'pui',
            titre: "PUI — Pôles universitaires d'innovation",
            chapo:
              "Coordination territoriale des acteurs de l'innovation, au titre de France 2030.",
            types: ['pui'],
            accent: S2,
          },
          {
            slug: 'filiales-de-valorisation',
            titre: "Filiales de valorisation d'établissement",
            chapo:
              'Filiales ou associations adossées à une université, une école ou un établissement de santé, qui portent la recherche contractuelle et la valorisation.',
            types: ['filiale-valorisation'],
            accent: S3,
          },
          {
            slug: 'services-de-valorisation',
            titre: 'Services de valorisation intégrés',
            chapo:
              'Directions internes qui gèrent la propriété intellectuelle et les contrats industriels.',
            types: ['service-valorisation'],
            accent: S3,
          },
        ],
      },
      {
        slug: 'organismes-nationaux',
        titre: 'Organismes nationaux de recherche',
        chapo: 'Les structures de transfert des grands organismes, actives sur tout le territoire.',
        accent: S1,
        sous: [
          {
            slug: 'filiales-et-services-nationaux',
            titre: 'Filiales et services de transfert nationaux',
            chapo:
              "Valorisation et création d'entreprises issues des organismes nationaux de recherche.",
            types: ['onr'],
            accent: S1,
          },
        ],
      },
      {
        slug: 'sante-et-biotechnologies',
        titre: 'Santé et biotechnologies',
        chapo: 'Instituts hospitalo-universitaires, bioclusters et structures de recherche des hôpitaux.',
        accent: S3,
        sous: [
          {
            slug: 'bioclusters',
            titre: 'Bioclusters',
            chapo: 'Hubs intégrés réunissant recherche, clinique, industrie et investisseurs.',
            types: ['biocluster'],
            accent: S3,
          },
          {
            /* « IHU et RHU » jusqu'au 2026-10-11 : aucune fiche RHU n'existe,
               le titre promettait une liste qui n'est pas là. Ancienne
               adresse redirigée (netlify.toml). */
            slug: 'ihu',
            titre: 'IHU',
            chapo: 'Instituts hospitalo-universitaires : recherche translationnelle et soin.',
            types: ['ihu'],
            accent: S3,
          },
          {
            slug: 'structures-hospitalieres',
            titre: 'Structures hospitalières et CHU',
            chapo:
              'Groupements et centres de ressources qui portent essais cliniques et biobanques.',
            types: ['chu'],
            accent: S4,
          },
        ],
      },
      {
        slug: 'transfert-applique',
        titre: 'Transfert appliqué et partenariat industriel',
        chapo: "Instituts Carnot, IRT et ITE, centres techniques, technopoles et pôles de compétitivité.",
        accent: S4,
        sous: [
          {
            slug: 'instituts-carnot',
            titre: 'Instituts Carnot',
            chapo: "Label de l’État pour les laboratoires qui font de la recherche sous contrat avec des entreprises.",
            types: ['carnot'],
            accent: S4,
          },
          {
            slug: 'irt-et-ite',
            titre: 'IRT et ITE',
            chapo: "Infrastructures cofinancées par l'État et l'industrie, sur un même lieu.",
            types: ['irt', 'ite'],
            accent: S5,
          },
          {
            slug: 'critt-et-centres-techniques',
            titre: 'CRITT et centres techniques industriels',
            chapo: 'Appui technologique, essais et transfert opérationnel vers les PME et ETI.',
            types: ['critt'],
            accent: S6,
          },
          {
            /* Rangé sous « Incubateurs deeptech » jusqu'au 2026-10-11 : un pôle
               de compétitivité monte des projets de R&D entre laboratoires et
               entreprises, il n'incube pas. Ancienne adresse redirigée. */
            slug: 'technopoles-et-poles',
            titre: 'Technopoles et pôles de compétitivité',
            chapo:
              "Technopoles, CEEI et agences régionales qui animent l'innovation d'un territoire, pôles de compétitivité qui montent des projets collaboratifs de R&D.",
            types: ['technopole', 'pole-competitivite', 'agence-innovation'],
            accent: S5,
          },
        ],
      },
      {
        slug: 'incubateurs-deeptech',
        /* « … et écosystèmes territoriaux » désignait les technopoles et
           pôles, partis vers « Transfert appliqué » le 2026-10-11. */
        titre: 'Incubateurs deeptech et accélérateurs',
        chapo: 'Incubateurs de la recherche publique, autres incubateurs et accélérateurs de start-up.',
        accent: S4,
        sous: [
          {
            slug: 'incubateurs-de-la-recherche-publique',
            titre: 'Incubateurs de la recherche publique',
            chapo:
              "Adossés à une université, une école d'ingénieurs ou un organisme public de recherche, dédiés aux start-up issues de travaux de recherche.",
            types: ['incubateur'],
            accent: S4,
          },
          {
            slug: 'autres-incubateurs',
            /* 2026-10-29 : écoles de commerce, économie sociale et solidaire et
               généralistes retirés (donnees-retirees/incubateurs-non-scientifiques-2026-10-29). */
            titre: 'Autres incubateurs scientifiques et technologiques',
            chapo:
              "Incubateurs qui ne dépendent pas de la recherche publique, mais accompagnent des projets scientifiques, technologiques ou agricoles.",
            types: ['incubateur-autre'],
            accent: S4,
          },
          {
            slug: 'accelerateurs',
            titre: 'Accélérateurs',
            chapo: "Programmes courts et sélectifs, en aval de l'incubation.",
            types: ['accelerateur'],
            accent: S5,
            /* 2026-10-29 : structures scientifiques dont la fiche (mission, page
               officielle) cite un programme d'accélération. */
            aussi: {
              titre: 'Ils ont aussi un programme d’accélération',
              intro: 'Ces structures sont rangées ailleurs sur le site, parmi les incubateurs ou les pôles, mais elles accompagnent aussi des start-up déjà créées.',
              ids: [
                'incubateur-bio-incubateur-eurasante',
                'biocluster-bcf2i',
                'incubateur-da-vinci-labs',
                'incubateur-incubateur-centralesupelec',
                'incubateur-initium-universite-de-montpellier',
                'incubateur-ipeps',
                'incubateur-iterra',
                'technopole-lyonbiopole',
                'incubateur-nubbo',
                'incubateur-x-up',
              ],
            },
          },
        ],
      },
      {
        slug: 'animation-nationale',
        titre: 'Animation, cartographie et orientation',
        chapo: 'Réseaux professionnels de la valorisation, portails de données publiques et services d’orientation des docteurs.',
        accent: S6,
        sous: [
          {
            slug: 'reseaux-et-portails',
            titre: 'Réseaux professionnels nationaux',
            chapo:
              'Associations et têtes de réseau qui animent le métier : transfert, propriété intellectuelle, entrepreneuriat.',
            types: ['reseau-national'],
            accent: S6,
          },
          {
            slug: 'portails-et-orientation',
            titre: 'Portails, données et orientation',
            chapo:
              "Plateformes publiques qui cartographient la recherche, opérateurs nationaux et services d'orientation des docteurs.",
            types: ['organisme'],
            accent: S6,
          },
        ],
      },
    ],
  },

  /* ============================== FINANCEMENT ============================= */
  {
    slug: 'financement',
    titre: 'Financement',
    chapo: "Les aides pour payer un projet de recherche, à chaque étape.",
    intro:
      "Les aides publiques et privées qui paient un projet de recherche, de la première expérience à la création de l'entreprise. Pour chaque aide : qui peut la demander, combien, et jusqu'à quelle date.",
    accent: S5,
    categories: [
      {
        slug: 'par-stade',
        titre: 'Par stade de maturité',
        chapo: "Les aides prévues à chaque étape du projet, du laboratoire à l'usine.",
        intro:
          "Un projet passe par six étapes, de la recherche en laboratoire à la fabrication. Cliquez sur l'étape où en est votre projet : vous verrez les aides prévues pour cette étape.",
        accent: S5,
        sous: [],
        mdxEnfants: true,
      },
      {
        slug: 'operateurs',
        titre: 'Opérateurs et financeurs',
        chapo: 'Les organismes qui choisissent les projets et paient les aides.',
        intro:
          'Derrière chaque aide, il y a un organisme qui choisit les projets et un autre qui paie, parfois le même. Pour chacun : ce qu’il finance, et à quelle étape du projet.',
        accent: S5,
        sous: [],
        financeurs: true,
      },
      {
        slug: 'trouver',
        titre: 'Trouver mon financement',
        chapo: 'Répondez à trois questions, voyez les aides qui vous correspondent.',
        accent: S5,
        sous: [],
        page: true,
      },
      {
        slug: 'calendrier',
        titre: 'Calendrier des appels',
        chapo: 'Dates limites, ouvertures et résultats publiés par les financeurs, mois par mois.',
        accent: S5,
        sous: [],
        page: true,
      },
      {
        slug: 'investisseurs',
        titre: 'Investisseurs',
        chapo: 'Les fonds qui entrent au capital d’une jeune entreprise, par domaine, moment et région.',
        accent: S5,
        sous: [],
        page: true,
      },
      {
        slug: 'theses',
        titre: 'Financer une thèse',
        chapo: 'Les financements qui paient une thèse, rangés par organisme.',
        accent: S5,
        sous: [],
        page: true,
      },
      {
        slug: 'programmes-des-organismes',
        titre: 'Programmes des organismes de recherche',
        chapo: 'Ce que le CNRS, l’Inserm, INRAE, Inria et le CEA proposent à leurs chercheurs, de la prématuration à la start-up.',
        accent: S5,
        sous: [],
        page: true,
      },
      {
        slug: 'parcours',
        titre: 'Parcours types',
        chapo: 'Quatre exemples d’aides qui se suivent : santé, deeptech industrielle, numérique, doctorant.',
        accent: S5,
        sous: [],
        page: true,
      },
    ],
  },

  /* =============================== CARRIÈRE ============================== */
  {
    slug: 'carriere',
    titre: 'Carrière et orientation',
    titreCourt: 'Carrière',
    chapo: 'Créer son entreprise pendant ses études, travailler dans la valorisation, ou trouver un poste dans l’industrie.',
    intro:
      'Pour les étudiants et les docteurs : comment créer son entreprise pendant ses études, quels métiers existent entre le laboratoire et l’entreprise, et quels cabinets recrutent des docteurs.',
    accent: CAR,
    categories: [
      {
        slug: 'entrepreneuriat-etudiant',
        titre: 'Entrepreneuriat étudiant',
        chapo: 'Les Pépite accompagnent les étudiants qui créent leur entreprise et étudient les demandes de statut d’étudiant-entrepreneur.',
        accent: CAR,
        sous: [
          {
            slug: 'pepite',
            titre: 'Pépite',
            chapo: "Pôles étudiants pour l'innovation, le transfert et l'entrepreneuriat.",
            types: ['pepite'],
            accent: CAR,
          },
        ],
      },
      {
        slug: 'metiers-et-parcours',
        titre: 'Métiers et parcours',
        chapo: 'Ce que fait chaque métier au quotidien, et comment y entrer.',
        accent: CAR,
        sous: [],
        metiers: true,
      },
      /* Page à part : src/pages/carriere/se-former.astro. */
      {
        slug: 'se-former',
        titre: 'Se former à la valorisation',
        chapo: 'Masters, formations courtes et certification internationale RTTP.',
        accent: CAR,
        sous: [],
        page: true,
      },
      {
        slug: 'cabinets-de-recrutement',
        titre: 'Cabinets de recrutement',
        chapo: 'Les cabinets qui recrutent des docteurs et des profils scientifiques, avec leurs offres.',
        intro:
          'Les cabinets de recrutement qui placent des docteurs et des profils scientifiques, R&D ou data en entreprise. Pour chacun : ce qu’il fait, les secteurs qu’il couvre et, quand il en publie, un lien direct vers ses offres d’emploi.',
        accent: CAR,
        sous: [
          {
            slug: 'tous-les-cabinets',
            titre: 'Cabinets de recrutement',
            chapo:
              'Les cabinets de recrutement qui placent des docteurs et des profils scientifiques, R&D ou data en entreprise, rangés par famille. Pour chacun : ce qu’il fait, les secteurs qu’il couvre et, quand il en publie, un lien direct vers ses offres d’emploi. Les agences d’intérim n’y figurent pas.',
            types: ['cabinet-recrutement'],
            accent: CAR,
          },
        ],
      },
    ],
  },

  /* ================================ CONSEIL ============================== */
  {
    slug: 'conseil',
    titre: 'Conseil',
    chapo: 'Cabinets de conseil, intelligence économique et veille.',
    accent: S6,
    categories: [
      {
        slug: 'cabinets',
        titre: 'Cabinets de conseil',
        chapo: 'Stratégie, innovation, réglementaire, financement de la R&D.',
        accent: S6,
        sous: [
          {
            slug: 'tous-les-cabinets',
            titre: 'Cabinets de conseil',
            chapo:
              'Recensement des cabinets actifs auprès des acteurs de la recherche et de la santé.',
            types: ['cabinet-conseil'],
            accent: S6,
          },
        ],
      },
      {
        slug: 'intelligence-economique',
        titre: 'Intelligence économique et veille',
        chapo: 'Surveiller brevets, concurrents et marchés ; protéger ses résultats.',
        accent: S6,
        sous: [
          {
            slug: 'acteurs-et-cabinets',
            titre: 'Intelligence économique et veille',
            chapo:
              'Les services de l’État qui protègent laboratoires et start-up des ingérences, puis les cabinets qui font pour vous la veille brevets et marché.',
            types: ['acteur-public-ie', 'cabinet-ie'],
            accent: S6,
          },
        ],
      },
    ],
  },

  /* =============================== RESSOURCES ============================ */
  /*
   * Les outils gratuits du métier (src/data/ressources), expliqués en gestes.
   * Servi par ses propres pages (src/pages/ressources/) : `lienDirect` écarte
   * le menu de la route [...chemin].astro. Une catégorie par FAMILLE d'usage
   * du schéma (champ `famille`) : son slug EST la clé de famille, et
   * /ressources/<famille> présente le même choix pré-filtré.
   */
  {
    slug: 'ressources',
    titre: 'Ressources',
    chapo: 'Les sites pour chercher un brevet, une aide, un essai clinique ou un partenaire. Les outils payants sont signalés.',
    accent: RES,
    lienDirect: '/ressources',
    categories: [
      { slug: 'brevets-pi', titre: 'Brevets et propriété intellectuelle', chapo: 'Chercher, lire, surveiller les brevets.', accent: RES, sous: [], page: true },
      { slug: 'publications-donnees', titre: 'Publications et données', chapo: 'Trouver les articles et les chercheurs d’un domaine.', accent: RES, sous: [], page: true },
      { slug: 'financement', titre: 'Aides et financements', chapo: 'Les annuaires publics des aides et des conseillers, le portail des financements européens, les points de contact nationaux et CORDIS.', accent: RES, sous: [], page: true },
      { slug: 'reglementation', titre: 'Réglementation', chapo: 'Légifrance pour les textes de loi, l’ANSM pour les produits de santé.', accent: RES, sous: [], page: true },
      { slug: 'sante-clinique', titre: 'Santé et essais cliniques', chapo: 'Les registres des essais cliniques : ClinicalTrials.gov et CTIS (Union européenne).', accent: RES, sous: [], page: true },
      { slug: 'entreprises-marches', titre: 'Entreprises et marchés', chapo: 'Les entreprises déjà présentes sur un marché.', accent: RES, sous: [], page: true },
      { slug: 'reseaux-communautes', titre: 'Réseaux et communautés', chapo: 'Réseau SATT, France Biotech, Deeptech Tandem, Valodeck et EURAXESS.', accent: RES, sous: [], page: true },
      /* Pas des familles d'outils : des pages à part (src/pages/ressources/*.astro). */
      { slug: 'chiffres', titre: 'La valorisation en chiffres', chapo: 'Soutien public, brevets, licences, spin-off et la carte des start-up de la recherche, chaque chiffre avec sa source.', accent: RES, sous: [], lien: '/ressources/chiffres' },
      { slug: 'prime-inventeur', titre: 'Combien touche l’inventeur ?', chapo: 'Simulateur de la prime d’intéressement et de la prime au brevet d’un agent public inventeur.', accent: RES, sous: [], lien: '/ressources/prime-inventeur' },
      { slug: 'start-up-de-la-recherche', titre: 'Start-up de la recherche', chapo: 'La liste du ministère, par établissement, région, résultat transféré et état.', accent: RES, sous: [], lien: '/ressources/start-up-de-la-recherche' },
      { slug: 'trouver-un-partenaire', titre: 'Trouver un partenaire', chapo: 'Une entreprise en Europe, une technologie issue d’un laboratoire, ou une équipe pour un projet de recherche.', accent: RES, sous: [], lien: '/ressources/trouver-un-partenaire' },
      { slug: 'evenements', titre: 'Événements', chapo: 'Les salons, congrès et ateliers pour rencontrer une entreprise, un investisseur ou un professionnel du transfert.', accent: RES, sous: [], lien: '/ressources/evenements' },
      { slug: 'contrats-types', titre: 'Contrats-types', chapo: 'Les modèles officiels pour collaborer avec une entreprise, protéger un échange, concéder une licence ou monter un consortium.', accent: RES, sous: [], lien: '/ressources/contrats-types' },
      { slug: 'formation', titre: 'Se former', chapo: 'Les cours gratuits de l’Académie de l’OMPI et les formations du Réseau C.U.R.I.E.', accent: RES, sous: [], page: true },
    ],
  },

  /* OUTILS : retiré du site pour le moment (demande du propriétaire, 2026-10-10).
   Pour le remettre, décommenter ce bloc et le bloc 06 de src/pages/index.astro.
  /* ================================= OUTILS ============================== * /
  {
    slug: 'outils',
    titre: 'Outils',
    chapo: 'De quoi se repérer soi-même.',
    accent: S1,
    categories: [
      {
        slug: 'orientation',
        titre: 'Orientation',
        chapo: 'Se situer dans le parcours de valorisation.',
        accent: S1,
        sous: [],
        mdxEnfants: true,
      },
    ],
  },

*/

  /* =============================== NEWSLETTER ============================ */
  {
    slug: 'newsletters',
    titre: 'Newsletter',
    chapo: 'Tous les articles des trois newsletters LinkedIn du site, au même endroit.',
    accent: CAR,
    /* Une entrée par newsletter, servie par src/pages/newsletters/[id].astro
       (`page: true` : pas de page générique). Les slugs = ids des YAML. */
    categories: [
      { slug: 'la-valorisation', titre: 'La Valorisation', chapo: 'La valorisation de la recherche publique en France.', accent: CAR, sous: [], page: true },
      { slug: 'academia-to-industry', titre: 'Academia to Industry: How to Win', lang: 'en', chapo: 'Du doctorat à l’industrie.', accent: CAR, sous: [], page: true },
      { slug: 'atelier', titre: 'La Valorisation : l’Atelier', chapo: 'Des outils concrets pour la recherche.', accent: CAR, sous: [], page: true },
    ],
    lienDirect: '/newsletters',
  },

  /* ================================= CVLAB =============================== */
  /*
   * Le projet du propriétaire (remplace « Services », 2026-10-10). Servi par
   * sa propre page, src/pages/cvlab.astro : `lienDirect` écarte le menu de la
   * route [...chemin].astro. Pas de catégories, donc pas de tiroir.
   */
  {
    slug: 'cvlab',
    titre: 'CVLab',
    chapo: 'Aider les chercheurs à voir la valeur de leur expertise et à trouver leur voie.',
    accent: CAR,
    categories: [],
    lienDirect: '/cvlab',
  },

  /* =========================== QUI CONTACTER ? ============================ */
  /* Demande du propriétaire (2026-10-19) : l'outil d'orientation visible dans
     la barre du haut, au même niveau que les rubriques, après CVLab. Servi par
     src/pages/qui-contacter.astro. */
  {
    slug: 'qui-contacter',
    titre: 'Qui contacter ?',
    chapo: 'Quelques questions, puis la structure à contacter, pourquoi, et où trouver son contact.',
    accent: S2,
    categories: [],
    lienDirect: '/qui-contacter',
  },

  /* ======================= CRÉER VOTRE ENTREPRISE ========================= */
  /* L'atelier interactif (2026-12-23) : src/pages/creer-votre-entreprise.astro
     et src/entreprise/. */
  {
    slug: 'creer-votre-entreprise',
    titre: 'Créer votre entreprise',
    titreCourt: 'Créer',
    chapo: 'Construire son projet, simuler sa trésorerie et préparer son dossier, dans le navigateur.',
    accent: S2,
    categories: [],
    lienDirect: '/creer-votre-entreprise',
  },
];

/* ------------------------------------------------------------------ */
/* Aides de résolution                                                 */
/* ------------------------------------------------------------------ */

export const menuParSlug = (slug: string) => ARCHITECTURE.find((m) => m.slug === slug) ?? null;

/*
 * Pas de page intermédiaire à une seule porte (étape 2, 2026-10-11).
 *
 * Dans les menus ci-dessous, une catégorie qui n'a qu'UNE sous-catégorie
 * montre directement sa liste à sa propre adresse, et un menu qui n'a qu'une
 * catégorie de ce genre la montre à la sienne : /conseil affiche les cabinets,
 * /ecosysteme/organismes-nationaux affiche ses structures. Les anciennes
 * adresses profondes sont redirigées (netlify.toml).
 *
 * Toute adresse de catégorie ou de sous-catégorie passe par ces deux
 * fonctions : le menu, le pied de page, les fils d'Ariane et les fiches ne
 * peuvent donc pas pointer vers une page qui n'existe plus.
 */
const MENUS_SANS_PAGE_A_UNE_PORTE = new Set(['ecosysteme', 'conseil']);

/** La sous-catégorie unique qu'une catégorie montre directement, sinon null. */
export function sousUnique(menu: Menu, categorie: Categorie): SousCategorie | null {
  /* Cabinets de recrutement (Carrière, 2026-10-18) : la liste tout de suite,
     sans page intermédiaire à une seule porte. */
  const directe = categorie.sous.length === 1 && categorie.sous[0].types.includes('cabinet-recrutement');
  return (MENUS_SANS_PAGE_A_UNE_PORTE.has(menu.slug) || directe) && categorie.sous.length === 1
    ? categorie.sous[0]
    : null;
}

/** La catégorie unique qu'un menu montre directement (elle-même à une porte). */
export function categorieUnique(menu: Menu): Categorie | null {
  return menu.categories.length === 1 && sousUnique(menu, menu.categories[0])
    ? menu.categories[0]
    : null;
}

export function urlCategorie(menu: Menu, categorie: Categorie): string {
  if (categorie.lien) return categorie.lien;
  return categorieUnique(menu) === categorie ? `/${menu.slug}` : `/${menu.slug}/${categorie.slug}`;
}

export function urlSous(menu: Menu, categorie: Categorie, sous: SousCategorie): string {
  return sousUnique(menu, categorie) === sous
    ? urlCategorie(menu, categorie)
    : `/${menu.slug}/${categorie.slug}/${sous.slug}`;
}

/** Toutes les sous-catégories, avec le chemin complet et leurs parents. */
export function toutesLesSousCategories() {
  const out: { menu: Menu; categorie: Categorie; sous: SousCategorie; chemin: string }[] = [];
  for (const menu of ARCHITECTURE) {
    for (const categorie of menu.categories) {
      for (const sous of categorie.sous) {
        out.push({
          menu,
          categorie,
          sous,
          /* L'adresse RÉELLE de la liste (voir urlSous), sans le « / » initial. */
          chemin: urlSous(menu, categorie, sous).slice(1),
        });
      }
    }
  }
  return out;
}

/** Toutes les catégories, avec leur chemin. */
export function toutesLesCategories() {
  const out: { menu: Menu; categorie: Categorie; chemin: string }[] = [];
  for (const menu of ARCHITECTURE) {
    for (const categorie of menu.categories) {
      out.push({ menu, categorie, chemin: urlCategorie(menu, categorie).slice(1) });
    }
  }
  return out;
}

/* ---------------------------------------------------------------- */
/* Comment nommer un type d'organisation                             */
/* ---------------------------------------------------------------- */

/**
 * Les trois formes dont un type a besoin.
 *
 * `fiche` est la forme descriptive, employée sur la page d'une organisation
 * (« Pôle universitaire d'innovation »). `un` et `des` sont les formes COURTES
 * qui accompagnent un compte : personne ne lit « 29 pôles universitaires
 * d'innovation » sur une pastille, tout le monde lit « 29 PUI ».
 *
 * Les sigles sont invariables : « 13 SATT », jamais « 13 SATTs ».
 */
export interface LibelleType {
  fiche: string;
  un: string;
  des: string;
}

/**
 * Une entrée par valeur de l'énumération `type` du schéma des organisations.
 * Un type absent d'ici ferait afficher son identifiant brut — d'où le repli
 * de `compteEnClair`, qui retombe sur un mot générique plutôt que sur un slug.
 */
export const LIBELLES_TYPE: Record<string, LibelleType> = {
  satt: { fiche: 'SATT', un: 'SATT', des: 'SATT' },
  pui: { fiche: "Pôle universitaire d'innovation", un: 'PUI', des: 'PUI' },
  'service-valorisation': {
    fiche: 'Service de valorisation',
    un: 'service de valorisation',
    des: 'services de valorisation',
  },
  'filiale-valorisation': {
    fiche: "Filiale de valorisation d'établissement",
    un: 'filiale de valorisation',
    des: 'filiales de valorisation',
  },
  /* Ce type regroupe des FILIALES et SERVICES de transfert, pas les organismes
     eux-memes : afficher « Organisme national de recherche » au-dessus d'une
     ligne « Nature : filiale de... » se contredisait sur la meme page. */
  onr: {
    fiche: "Filiale ou service de transfert d'un organisme national",
    un: 'structure de transfert nationale',
    des: 'structures de transfert nationales',
  },
  'pole-competitivite': {
    fiche: 'Pôle de compétitivité',
    un: 'pôle de compétitivité',
    des: 'pôles de compétitivité',
  },
  technopole: { fiche: 'Technopole ou cluster', un: 'technopole', des: 'technopoles' },
  'agence-innovation': {
    fiche: "Agence régionale d'innovation",
    un: "agence régionale d'innovation",
    des: "agences régionales d'innovation",
  },
  biocluster: { fiche: 'Biocluster', un: 'biocluster', des: 'bioclusters' },
  carnot: { fiche: 'Institut Carnot', un: 'institut Carnot', des: 'instituts Carnot' },
  irt: { fiche: 'Institut de recherche technologique', un: 'IRT', des: 'IRT' },
  ite: { fiche: 'Institut pour la transition énergétique', un: 'ITE', des: 'ITE' },
  ihu: { fiche: 'Institut hospitalo-universitaire', un: 'IHU', des: 'IHU' },
  chu: {
    fiche: 'Structure hospitalière',
    un: 'structure hospitalière',
    des: 'structures hospitalières',
  },
  critt: { fiche: 'CRITT ou centre technique industriel', un: 'CRITT ou CTI', des: 'CRITT et CTI' },
  pepite: { fiche: 'Pépite', un: 'Pépite', des: 'Pépite' },
  /* Même libellé pour les deux types d'incubateurs : c'est la page qui dit
     « recherche publique » ou non, et plusieurs fiches `incubateur` attendent
     encore la vérification de leur adossement (voir
     scripts/triage-incubateurs-2026-09-29.json). */
  incubateur: { fiche: 'Incubateur', un: 'incubateur', des: 'incubateurs' },
  'incubateur-autre': { fiche: 'Incubateur', un: 'incubateur', des: 'incubateurs' },
  accelerateur: { fiche: 'Accélérateur', un: 'accélérateur', des: 'accélérateurs' },
  'cabinet-conseil': {
    fiche: 'Cabinet de conseil',
    un: 'cabinet de conseil',
    des: 'cabinets de conseil',
  },
  'acteur-public-ie': {
    fiche: 'Service public d’intelligence économique',
    un: 'service public',
    des: 'services publics',
  },
  'cabinet-ie': {
    fiche: 'Cabinet d’intelligence économique et de veille',
    un: 'cabinet de veille',
    des: 'cabinets de veille',
  },
  'cabinet-recrutement': {
    fiche: 'Cabinet de recrutement',
    un: 'cabinet de recrutement',
    des: 'cabinets de recrutement',
  },
  'firme-transition-docteurs': {
    fiche: 'Cabinet de transition pour docteurs',
    un: 'cabinet de transition',
    des: 'cabinets de transition',
  },
  organisme: {
    fiche: 'Portail ou opérateur national',
    un: 'portail ou opérateur national',
    des: 'portails et opérateurs nationaux',
  },
  'reseau-national': {
    fiche: 'Réseau professionnel national',
    un: 'réseau professionnel',
    des: 'réseaux professionnels',
  },
  financeur: { fiche: 'Financeur', un: 'financeur', des: 'financeurs' },
  investisseur: { fiche: 'Investisseur', un: 'investisseur', des: 'investisseurs' },
  autre: { fiche: 'Autre', un: 'organisation', des: 'organisations' },
};

/**
 * Le compte d'un bouton, dit avec le mot juste : « 13 SATT », « 29 PUI »,
 * « 8 IRT et ITE ».
 *
 * « fiches » disait ce que le SITE contient ; ces libellés disent ce que le
 * MONDE contient — et c'est cette information-là que le lecteur cherche.
 *
 * Au-delà de deux types, le bouton agrège des natures différentes : c'est le
 * cas au premier niveau, où une catégorie rassemble plusieurs sous-rubriques.
 * Aucun nom précis ne serait vrai, on retombe donc sur « organisations ».
 */
export function compteEnClair(types: string[], compte: number): string {
  if (compte === 0) return 'aucune organisation';

  const distincts = [...new Set(types)];
  if (distincts.length === 0 || distincts.length > 2) {
    return `${compte} ${compte === 1 ? 'organisation' : 'organisations'}`;
  }

  const forme = (t: string) => {
    const l = LIBELLES_TYPE[t];
    if (!l) return compte === 1 ? 'organisation' : 'organisations';
    return compte === 1 ? l.un : l.des;
  };
  return `${compte} ${distincts.map(forme).join(' et ')}`;
}
