/**
 * Les métiers de la valorisation, rangés en six familles.
 *
 * Familles et intitulés suivent le « Référentiel des métiers de la valorisation
 * de la recherche publique » du Réseau C.U.R.I.E. (six familles, quinze fiches),
 * plus deux entrées vérifiées ailleurs : l’emploi-type générique REFERENS J2B43
 * et la profession de conseil en propriété industrielle, posée comme évolution
 * de carrière (voir TODO-DONNEES-metiers-2026-10-02.md).
 *
 * Source unique de la LISTE, lue par Carrieres.astro (l’accordéon), par
 * l’accueil (le compte « métiers » de la Découverte) et par la page
 * /carriere/metiers-et-parcours. Le détail de chaque métier (missions,
 * compétences, formations, sources) vit dans sa fiche YAML,
 * src/data/metiers/<slug>.yaml, et s’affiche sur /carriere/metiers/<slug>.
 * Aucun chiffre n’est recopié à la main : ajouter un métier ici met tout à jour.
 */
export interface Metier {
  /** Le nom du fichier src/data/metiers/<slug>.yaml, et la fin de l’adresse de la page. */
  slug: string;
  titre: string;
  mission: string;
  /**
   * Une étape de carrière plutôt qu’un poste d’entrée : la fiche C.U.R.I.E.
   * d’un autre métier la cite parmi ses passerelles. Affichée avec la mention
   * « Évolution ».
   */
  evolution?: boolean;
}

export interface Famille {
  id: string;
  label: string;
  /*
   * Aucune couleur : une famille de métiers n’est pas un stade. Les teintes
   * de stade sont réservées aux stades (DESIGN.md) ; les familles sont à
   * l’encre, et c’est l’ouverture qui les distingue, pas une couleur.
   */
  metiers: Metier[];
}

/** L’adresse de la page d’un métier. */
export const urlMetier = (slug: string) => `/carriere/metiers/${slug}`;

/*
 * Libellés de famille : ceux du référentiel C.U.R.I.E. (pages de titre 2, 5, 9,
 * 13, 17 et 20 du PDF), alignés le 2026-10-02. Les `id` restent ceux d’avant
 * l’alignement : ce sont des clés internes (ancres de l’accordéon).
 */
export const FAMILLES: Famille[] = [
  {
    id: 'sensibilisation-detection',
    label: 'Détection et sensibilisation',
    metiers: [
      {
        slug: 'detection-innovation',
        titre: "Chargé·e de détection de l’innovation",
        mission: 'Repère les résultats de recherche à potentiel et oriente les projets.',
      },
      {
        slug: 'sensibilisation-valorisation',
        titre: 'Chargé·e de sensibilisation à la valorisation',
        mission: 'Conçoit des formations sur la valorisation pour les personnels de recherche.',
      },
    ],
  },
  {
    id: 'juridique-pi',
    label: 'Protection et contractualisation',
    metiers: [
      {
        slug: 'juriste-contrat-pi',
        titre: 'Juriste contrat – PI',
        mission: 'Rédige et négocie les contrats de recherche et les cessions de droits.',
      },
      {
        slug: 'ingenieur-brevet-pi',
        titre: 'Ingénieur·e brevet / PI',
        mission: "Évalue la brevetabilité d’une invention et suit les dépôts.",
      },
      {
        slug: 'gestionnaire-pi',
        titre: 'Gestionnaire PI',
        mission: 'Administre le portefeuille de titres et leurs échéances.',
      },
      {
        /* Mission : définition de l’INPI, reformulée court (voir la fiche YAML). */
        slug: 'conseil-propriete-industrielle',
        titre: 'Conseil en propriété industrielle',
        mission:
          'Conseille, assiste ou représente ses clients pour obtenir, maintenir, exploiter ou défendre des droits de propriété industrielle.',
        evolution: true,
      },
    ],
  },
  {
    id: 'ingenierie-projets',
    label: 'Ingénierie de projet',
    metiers: [
      {
        slug: 'contrats-partenariaux-industriels',
        titre: 'Chargé·e de contrats partenariaux industriels',
        mission: 'Monte et suit les collaborations de recherche avec les entreprises.',
      },
      {
        slug: 'montage-projets-anr',
        titre: 'Chargé·e de montage de projets collaboratifs ANR',
        mission: 'Accompagne les équipes dans la préparation des dossiers nationaux.',
      },
      {
        slug: 'montage-projets-europeens',
        titre: 'Chargé·e de montage de projets européens',
        mission: 'Prépare et coordonne les candidatures aux programmes européens.',
      },
      {
        /* Mission : la « mission » de l’emploi-type REFERENS J2B43, mot pour mot
           au verbe près. */
        slug: 'partenariat-valorisation',
        titre: 'Chargé·e de partenariat et de valorisation',
        mission: 'Propose et réalise des opérations de partenariat et de valorisation.',
      },
    ],
  },
  {
    id: 'transfert-technologie',
    label: 'Transfert de technologie',
    metiers: [
      {
        slug: 'maturation',
        titre: 'Chargé·e de maturation',
        mission: "Fait mûrir une innovation issue de la recherche jusqu’à son transfert ou à la création d’entreprise.",
      },
      {
        slug: 'transfert-de-technologie',
        titre: 'Chargé·e de transfert de technologie',
        mission: "Organise le passage d’une technologie vers un acteur économique.",
      },
      {
        slug: 'exploitation-licensing',
        titre: "Chargé·e d’exploitation (licensing)",
        mission: "Suit l’exécution des licences signées et l’encaissement des redevances.",
      },
    ],
  },
  {
    id: 'developpement-commercial',
    label: 'Développement commercial',
    metiers: [
      {
        slug: 'developpement-partenariats',
        titre: 'Chargé·e de développement des partenariats',
        mission: 'Identifie les partenaires industriels et construit la relation.',
      },
      {
        slug: 'etudes-marketing-veille',
        titre: 'Chargé·e d’études marketing / veille stratégique',
        mission: "Analyse les marchés et la concurrence autour d’une technologie.",
      },
    ],
  },
  {
    id: 'accompagnement-entrepreneuriat',
    label: "Accompagnement à l’entrepreneuriat",
    metiers: [
      {
        slug: 'accompagnement-entrepreneuriat',
        titre: "Chargé·e d’accompagnement à l’entrepreneuriat",
        mission: 'Accompagne les porteurs de projet jusqu’à la création de leur société.',
      },
      {
        slug: 'gestion-participations',
        titre: 'Chargé·e de gestion des participations',
        mission: 'Suit les prises de participation de l’établissement dans les start-up.',
      },
    ],
  },
];

/** Tous les métiers, dans l’ordre d’affichage, avec leur famille. */
export const TOUS_LES_METIERS = FAMILLES.flatMap((f) => f.metiers.map((m) => ({ ...m, famille: f })));

/** Nombre total de métiers, toutes familles confondues (évolutions comprises). */
export const NOMBRE_METIERS = TOUS_LES_METIERS.length;
