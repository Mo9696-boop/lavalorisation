import { defineCollection, z } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { parse as parseYaml } from 'yaml';

/* ------------------------------------------------------------------ */
/* Vocabulaires partagés                                               */
/* ------------------------------------------------------------------ */

/** L'échelle des stades — l'axe d'organisation de /financement. */
export const STADES = [
  'recherche',
  'detection-protection',
  'maturation',
  'incubation',
  'creation-amorcage',
  'industrialisation',
] as const;

export const SECTIONS = [
  'valorisation',
  'innovation',
  'financement',
  'incubateurs',
  'academie-industrie',
  'cvlab',
  'newsletters',
  'outils',
  'ressources',
] as const;

const stade = z.enum(STADES);
const sectionEnum = z.enum(SECTIONS);

/**
 * YAML interprète `2026-09-01` non quoté comme une DATE, pas une chaîne.
 * Exiger une chaîne obligeait donc à écrire `'2026-09-01'` avec des quotes dans
 * chaque fiche — un piège que tout éditeur humain retrouvera. On normalise donc
 * ici : une vraie date est ramenée à sa forme ISO avant validation.
 */
const versChaineIso = (v: unknown) =>
  v instanceof Date ? v.toISOString().slice(0, 10) : v;

/** Date partielle autorisée : "2012", "2012-03" ou "2012-03-15". */
const datePartielle = z.preprocess(
  versChaineIso,
  z.string().regex(/^\d{4}(-\d{2}(-\d{2})?)?$/, 'Date attendue : AAAA, AAAA-MM ou AAAA-MM-JJ'),
);

/** Date complète ISO, pour les vérifications et consultations. */
const dateComplete = z.preprocess(
  versChaineIso,
  z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Date attendue : AAAA-MM-JJ'),
);

/**
 * Règle zéro : chaque champ factuel remonte à une source citée.
 *
 * Une source n'est pas toujours une page web. Un tableur transmis, un PDF, un
 * rapport imprimé sont des sources légitimes — et les exclure poussait à laisser
 * `sources` vide, c'est-à-dire à perdre la traçabilité justement quand elle
 * compte. On accepte donc `url` OU `document`, mais jamais aucun des deux.
 */
const source = z
  .object({
    url: z.string().url().nullable().default(null),
    /** Référence hors ligne : nom de fichier, rapport, feuille de calcul. */
    document: z.string().min(1).nullable().default(null),
    titre: z.string().min(1),
    consulte_le: dateComplete,
  })
  .refine((s) => s.url !== null || s.document !== null, {
    message: 'Une source doit porter une url ou un document',
  });

const statutDonnees = z.enum(['complet', 'incomplet', 'a-verifier']);

/** Tiers de maintenance : 1 trimestriel, 2 annuel, 3 au fil de l'eau. */
const tier = z.union([z.literal(1), z.literal(2), z.literal(3)]);

const slug = z
  .string()
  .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'Slug attendu : minuscules-et-tirets, stable, devient l’URL');

/* ------------------------------------------------------------------ */
/* organisations — fichiers YAML dans src/data/organisations             */
/* ------------------------------------------------------------------ */

const organisations = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/data/organisations' }),
  schema: z
    .object({
      id: slug,
      nom: z.string().nullable().default(null),
      nom_complet: z.string().nullable().default(null),
      sigle: z.string().nullable().default(null),

      type: z.enum([
        'satt',
        'pui',
        'service-valorisation',
        // Types ajoutes pour l'arborescence en six categories : sans eux, les
        // organismes nationaux, IHU, CHU, CRITT et technopoles etaient tous
        // ranges sous `service-valorisation` et donc introuvables.
        'onr',
        'filiale-valorisation',
        'chu',
        'critt',
        'technopole',
        'pole-competitivite',
        // Agences régionales de développement et d'innovation (ex. Grand Est
        // Développement) : ni incubateur, ni technopole.
        'agence-innovation',
        // Associations et têtes de réseau qui animent le métier (Réseau C.U.R.I.E., Réseau SATT…).
        'reseau-national',
        'biocluster',
        'carnot',
        'irt',
        'ite',
        'ihu',
        'pepite',
        'incubateur',
        // Incubateurs hors recherche publique, scientifiques ou technologiques
        // (écoles de commerce, ESS et généralistes retirés le 2026-10-29). Séparés
        // d'`incubateur` pour que la page « recherche publique » ne liste que
        // des structures adossées à un établissement ou organisme public.
        'incubateur-autre',
        'accelerateur',
        'cabinet-conseil',
        // Intelligence économique et veille (Conseil, lot C, 2026-10-23) :
        // services publics (SISSE, INPI, CCI…) et cabinets spécialisés.
        'acteur-public-ie',
        'cabinet-ie',
        // Cabinets qui recrutent des docteurs et des profils scientifiques,
        // R&D ou data (rubrique Carrière, 2026-10-18).
        'cabinet-recrutement',
        'firme-transition-docteurs',
        'financeur',
        'investisseur',
        'organisme',
        'autre',
      ]),
      /*
       * Un cabinet fait souvent PLUSIEURS metiers a la fois : une meme maison
       * peut accompagner une levee de fonds et deposer des brevets. L'ancien
       * `sous_type`, unique et exclusif, forcait a n'en retenir qu'un — ce
       * champ-ci est donc une liste.
       *
       * Valeurs sans accent, comme tous les autres enums du projet : elles
       * servent de cle de filtre et d'attribut HTML, ou un accent se transporte
       * mal. Les libelles affiches, eux, sont accentues (voir Conseil.astro).
       */
      expertise: z
        .array(z.enum(['strategie', 'financement-public', 'pi', 'reglementaire']))
        .default([]),
      /* Facultatif : tous les cabinets ne se rattachent pas a un secteur. */
      secteur: z.array(z.enum(['life-science', 'deeptech', 'industrie', 'multi'])).default([]),
      section: sectionEnum,

      statut: z.enum(['active', 'dissoute', 'fusionnee']).default('active'),
      siren: z
        .string()
        .regex(/^\d{9}$/, 'SIREN : 9 chiffres')
        .nullable()
        .default(null),
      date_creation: datePartielle.nullable().default(null),
      /*
       * Le SIRET identifie un ETABLISSEMENT, le SIREN une entreprise. Celui-ci
       * est donc toujours celui du siege : les deux ne sont pas
       * interchangeables, et confondre les deux fait pointer vers le mauvais
       * etablissement dans les registres.
       */
      siret: z
        .string()
        .regex(/^\d{14}$/, 'SIRET : 14 chiffres')
        .nullable()
        .default(null),
      remplace_par: slug.nullable().default(null),

      region: z.string().nullable().default(null),
      departement: z.string().nullable().default(null),
      /*
       * L'adresse du siege, telle qu'un registre l'ecrit. Distincte de
       * `ville` : une organisation peut avoir plusieurs implantations mais
       * un seul siege, et c'est le siege qui fait foi juridiquement.
       */
      adresse: z.string().nullable().default(null),
      /*
       * Qui porte la structure quand elle n'a pas d'existence juridique
       * propre. Un PUI, par exemple, est un consortium territorial : il n'est
       * pas immatricule, donc pas de SIREN, et c'est son etablissement chef de
       * file qui repond pour lui. Renseigner ce champ fait disparaitre la
       * ligne SIREN de la fiche (voir organisation/[id].astro) : afficher
       * « non verifie » laisserait croire qu'on n'a pas trouve un numero qui
       * n'existe pas.
       */
      chef_de_file: z.string().nullable().default(null),
      /*
       * L'etablissement auquel la structure est adossee. A ne pas confondre
       * avec `chef_de_file` : une filiale EST une personne morale (elle a son
       * SIREN), elle est seulement rattachee a une universite ou une ecole.
       */
      rattachement: z.string().nullable().default(null),
      /*
       * Ce que la structure est, dans les mots de la source : « SAS, filiale de
       * valorisation », « association », « filiale privee d'ingenierie »... La
       * categorie du site les range ensemble ; ce champ garde la difference,
       * qui compte — une association n'est pas une filiale.
       */
      nature: z.string().nullable().default(null),
      /* Liste : une maison peut avoir plusieurs implantations, et l'ancienne
         chaine « Paris/Lyon/Toulouse » ne se filtrait ni ne se lisait. */
      ville: z.array(z.string()).default([]),

      site_web: z.string().url().nullable().default(null),
      page_utile: z.string().url().nullable().default(null),
      email: z.string().email().nullable().default(null),
      telephone: z.string().nullable().default(null),
      linkedin: z.string().url().nullable().default(null),

      perimetre: z.array(z.string()).default([]),
      /*
       * Ce que l'organisation fait, en une phrase, reprise de sa propre
       * documentation. Ce n'est pas un resume redige par le site : une
       * paraphrase glisserait vers l'appreciation, et le site ne juge pas les
       * organisations qu'il recense.
       */
      mission: z.string().nullable().default(null),
      /* Avec qui elle travaille : etablissements actionnaires, laboratoires,
         partenaires. Prose, parce que la forme varie trop d'un cas a l'autre
         pour tenir dans une liste normalisee. */
      ecosysteme: z.string().nullable().default(null),
      /* Les voies par lesquelles la valorisation passe chez elle : detection,
         maturation, licence, creation de start-up... Une liste, parce que
         c'est ainsi que les organisations les enumerent elles-memes. */
      voies_valorisation: z.array(z.string()).default([]),
      /* Cabinets de recrutement seulement (type `cabinet-recrutement`).
         `famille_recrutement` range la page en trois groupes ; `offres_url`
         est la page officielle des offres (du département, pour un grand
         cabinet) ; `cible_docteurs` vaut true quand le cabinet dit viser les
         docteurs. Tout vient de la page officielle, sinon null. */
      famille_recrutement: z
        .enum(['specialiste-docteurs', 'scientifique-rd', 'departement-grand-cabinet'])
        .nullable()
        .default(null),
      offres_url: z.string().url().nullable().default(null),
      secteurs_recrutement: z
        .array(
          z.enum([
            'sante-sciences-vie',
            'ingenierie-industrie',
            'numerique-donnees',
            'chimie-materiaux',
            'energie-environnement',
          ]),
        )
        .default([]),
      cible_docteurs: z.boolean().nullable().default(null),
      stades: z.array(stade).default([]),
      domaines: z.array(z.string()).default([]),
      effectif: z.number().int().positive().nullable().default(null),

      label: z.string().nullable().default(null),
      label_valide_jusqu_a: datePartielle.nullable().default(null),

      chiffres: z
        .array(
          z.object({
            indicateur: z.string(),
            valeur: z.number(),
            annee: z.number().int().min(1900).max(2100),
            unite: z.string().nullable().default(null),
            source: z.string().url(),
          }),
        )
        .default([]),
      direction: z
        .array(
          z.object({
            nom: z.string(),
            fonction: z.string(),
            source: z.string().url(),
          }),
        )
        .default([]),

      sources: z.array(source).default([]),
      derniere_verification: dateComplete.nullable().default(null),
      statut_donnees: statutDonnees.default('incomplet'),
      tier: tier.default(1),
      /* Notes de travail du mainteneur (sources consultées, fusions de
         fiches, ce qui reste à reprendre). INTERNES : jamais affichées. */
      notes: z.string().nullable().default(null),
      /* Ce que le lecteur gagne à savoir et qui n'a pas de champ à soi
         (pourquoi pas de SIREN, contexte d'un label, périmètre réel). Une à
         deux phrases, tirées de `notes` sans rien y ajouter. Seule note
         affichée sur la fiche. */
      note_publique: z.string().nullable().default(null),
    })
    .refine((o) => o.statut !== 'fusionnee' || o.remplace_par !== null, {
      message: 'Une organisation fusionnée doit indiquer remplace_par',
    })
    .refine((o) => o.chiffres.length === 0 || o.sources.length > 0, {
      message: 'Des chiffres sans aucune source dans le record — règle zéro',
    })
    .refine((o) => o.type !== 'cabinet-recrutement' || (o.famille_recrutement !== null && o.sources.length > 0), {
      message: 'Un cabinet de recrutement doit avoir sa famille et au moins une source',
      path: ['famille_recrutement'],
    }),
});

/* ------------------------------------------------------------------ */
/* dispositifs — fichiers YAML dans src/data/dispositifs                 */
/* (le corps explicatif MDX vit dans src/content/pages, séparé)        */
/* ------------------------------------------------------------------ */

const dispositifs = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/data/dispositifs' }),
  schema: z.object({
    id: slug,
    nom: z.string().nullable().default(null),
    nom_complet: z.string().nullable().default(null),

    categorie: z.enum([
      'subvention',
      'avance-recuperable',
      'pret',
      'equity',
      // Obligations convertibles, prêts participatifs : entre le prêt et le capital.
      'quasi-fonds-propres',
      // Garantie d'un prêt bancaire ou d'un investissement : rien n'est versé.
      'garantie',
      'credit-impot',
      'bourse',
      'prestation',
      'label',
      'accompagnement',
    ]),
    niveau: z.enum(['regional', 'national', 'europeen']),
    operateur: slug.nullable().default(null),
    financeurs: z.array(slug).default([]),
    /* Noms lisibles, tant que l'opérateur ou le financeur n'a pas de fiche
       dans l'annuaire (sinon `operateur` / `financeurs` portent l'id). */
    operateur_nom: z.string().nullable().default(null),
    financeurs_noms: z.array(z.string()).default([]),
    /** Une phrase (≤ 18 mots) : ce que finance le dispositif. Pour les tuiles. */
    resume: z.string().nullable().default(null),
    /** Pour un dispositif régional : le nom officiel de la région. */
    region: z.string().nullable().default(null),

    stades: z.array(stade).default([]),
    beneficiaires: z
      .array(
        z.enum([
          'doctorant',
          'postdoc',
          'chercheur',
          'laboratoire',
          'etablissement',
          'startup',
          'pme',
          'eti',
          'grande-entreprise',
        ]),
      )
      .default([]),
    domaines: z.array(z.string()).default([]),

    montant_min: z.number().nullable().default(null),
    montant_max: z.number().nullable().default(null),
    taux_financement: z.number().min(0).max(100).nullable().default(null),
    duree_mois: z.number().int().positive().nullable().default(null),
    eligibilite: z.string().nullable().default(null),

    calendrier: z
      .object({
        type: z.enum(['continu', 'vagues', 'date-limite']).nullable().default(null),
        // Prose décrivant le rythme — jamais une date en dur affichée comme actuelle.
        note: z.string().nullable().default(null),
        // Ouverture du prochain appel, seulement si la page officielle l'annonce
        // (ex. « mai 2027 »). Affichée sur les fiches closes à la place de « Clos ».
        prochain_appel: z.string().nullable().default(null),
      })
      .default({ type: null, note: null, prochain_appel: null }),

    /* Dates publiées par la page officielle, pour le calendrier « Ouvert
       maintenant / Bientôt ». Seulement des dates écrites sur la source ;
       `precision: mois` quand seul le mois est annoncé (date = 1er du mois). */
    echeances: z
      .array(
        z.object({
          type: z.enum(['ouverture', 'cloture', 'resultats']),
          date: dateComplete,
          precision: z.enum(['jour', 'mois']).default('jour'),
          /** Ex. « vague 2 », « étape 1 (pré-proposition) ». */
          libelle: z.string().nullable().default(null),
          source: z.string().url(),
          /** Date limite réservée aux présélectionnés (lue par estEtape2). */
          etape2: z.boolean().optional(),
        }),
      )
      .default([]),

    /* Part des dossiers financés, telle que publiée par l'opérateur. */
    taux_reussite: z
      .object({
        valeur: z.number().min(0).max(100),
        /** Ce que couvre le chiffre : « appel 2025 », « moyenne 2021-2024 ». */
        perimetre: z.string(),
        source: z.string().url(),
        consulte_le: dateComplete,
      })
      .nullable()
      .default(null),

    /* Ce que l'aide paie, tel que la page officielle l'écrit (lot B, 2026-10-22).
       Vide : la page ne le dit pas. */
    depenses: z
      .array(
        z.enum([
          'salaire-doctorant',
          'salaire-postdoc',
          'salaire-ingenieur',
          'salaire-porteur',
          'equipement',
          'fonctionnement',
          'frais-pi',
          'prestations',
          'mobilite',
          'creation-entreprise',
          'investissement',
        ]),
      )
      .default([]),

    /* Conditions publiées sur le porteur, en phrases courtes (« au plus 2 ans
       après la thèse », « laboratoire en Bretagne »). Seulement ce qui est écrit. */
    conditions: z.array(z.string().min(3)).default([]),

    /* Les étapes de sélection publiées, dans l'ordre (lot B, 2026-10-22). */
    selection: z
      .object({
        etapes: z
          .array(
            z.object({
              etape: z.enum(['pre-proposition', 'dossier', 'eligibilite', 'preselection', 'audition', 'comite', 'resultats', 'contractualisation']),
              /** Le nom que lui donne la page (« lettre d'intention », « jury »). */
              libelle: z.string().nullable().default(null),
              /** Le délai publié, en clair (« 3 mois après la clôture »). */
              delai: z.string().nullable().default(null),
            }),
          )
          .min(1),
        /** true : une audition orale du porteur est prévue ; false : sur dossier seul ; null : non dit. */
        audition: z.boolean().nullable().default(null),
        source: z.string().url(),
        consulte_le: dateComplete,
      })
      .nullable()
      .default(null),

    /* Délai publié entre le dépôt (ou la clôture) et la décision. */
    delai_decision: z
      .object({
        mois: z.number().positive(),
        /** Ex. « entre la clôture et les résultats ». */
        libelle: z.string(),
        source: z.string().url(),
        consulte_le: dateComplete,
      })
      .nullable()
      .default(null),

    site_web: z.string().url().nullable().default(null),
    page_officielle: z.string().url().nullable().default(null),

    statut: z.enum(['actif', 'suspendu', 'clos']).default('actif'),
    sources: z.array(source).default([]),
    derniere_verification: dateComplete.nullable().default(null),
    statut_donnees: statutDonnees.default('incomplet'),
    tier: tier.default(1),
  }),
});

/* ------------------------------------------------------------------ */
/* ressources — fichiers YAML dans src/data/ressources                   */
/* ------------------------------------------------------------------ */

/*
 * LV_RESSOURCES_FIXTURE (développement seulement) : un dossier de fiches
 * d'essai, relatif à la racine du projet, pour travailler la section avant
 * que les vraies fiches n'existent. Jamais posé au build de production.
 */
const baseRessources = process.env.LV_RESSOURCES_FIXTURE || './src/data/ressources';

const ressources = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: baseRessources }),
  schema: z.object({
    id: slug,
    titre: z.string(),
    type: z.enum(['rapport', 'guide', 'texte-legal', 'dataset', 'formation', 'outil', 'autre']),
    organisme: z.string().nullable().default(null),
    date_publication: datePartielle.nullable().default(null),
    url: z.string().url(),
    langue: z.enum(['fr', 'en']).default('fr'),
    resume: z
      .string()
      .refine((s) => s.trim().split(/\s+/).length <= 40, 'Résumé : 40 mots maximum, prose originale')
      .nullable()
      .default(null),
    section: sectionEnum,
    stades: z.array(stade).default([]),

    /* --- Section « Ressources » : outils gratuits expliqués en images --- */
    /** Famille d'usage, pour les filtres et le « bon outil pour… ». */
    famille: z
      .enum([
        'brevets-pi',
        'publications-donnees',
        'financement',
        'reglementation',
        'sante-clinique',
        'entreprises-marches',
        'reseaux-communautes',
        'formation',
      ])
      .nullable()
      .default(null),
    /** Ex. « Chercheur », « Chargé de valorisation », « Startup ». */
    publics: z.array(z.string()).default([]),
    acces: z.enum(['libre', 'compte-gratuit', 'freemium', 'adhesion', 'payant']).nullable().default(null),
    langues: z.array(z.enum(['fr', 'en', 'multi'])).default([]),
    /** La question à laquelle l'outil répond, ≤ 12 mots : « Mon invention existe-t-elle déjà ? ». */
    question: z.string().nullable().default(null),
    /** Mode d'emploi visuel : 3 à 5 gestes, chacun vérifié sur l'outil. */
    etapes: z
      .array(
        z.object({
          geste: z.enum(['ouvrir', 'taper', 'filtrer', 'cliquer', 'lire', 'comparer', 'exporter', 'alerter', 'contacter']),
          /** ≤ 8 mots. */
          titre: z.string(),
          /** Libellé exact du bouton / champ / onglet tel qu'il apparaît sur l'outil. */
          cible: z.string().nullable().default(null),
          /** Texte tapé ou valeur choisie, pour l'animation. */
          saisie: z.string().nullable().default(null),
          /** Ce que l'écran montre ensuite, ≤ 14 mots. */
          resultat: z.string().nullable().default(null),
          /** Adresse affichée dans la fenêtre dessinée pour ce geste, quand
              il se passe sur un autre site que l'outil (ex. « pulsalys.fr »). */
          adresse: z.string().nullable().default(null),
        }),
      )
      .default([]),
    /** Pourquoi la fiche n'a pas de mode d'emploi (lot E, 2026-10-23) :
        l'outil exige un compte, ou il a bloqué notre essai (test anti-robot). */
    sans_etapes: z.enum(['compte', 'blocage']).nullable().default(null),
    /** Cas d'usage, ≤ 10 mots chacun. */
    cas_usage: z.array(z.string()).default([]),
    forces: z.array(z.string()).default([]),
    limites: z.array(z.string()).default([]),
    /** Chiffres publiés par l'outil lui-même. */
    chiffres: z
      .array(
        z.object({
          valeur: z.number(),
          unite: z.string().nullable().default(null),
          libelle: z.string(),
          source: z.string().url(),
          consulte_le: dateComplete,
        }),
      )
      .default([]),
    /** Ids de ressources qui s'enchaînent bien avec celle-ci. */
    liens: z.array(slug).default([]),
    /** Organisation de l'annuaire qui édite l'outil, si elle a une fiche. */
    organisation: slug.nullable().default(null),
    logo: z.string().nullable().default(null),

    sources: z.array(source).default([]),
    derniere_verification: dateComplete.nullable().default(null),
  }),
});

/* ------------------------------------------------------------------ */
/* pages — prose éditoriale MDX (blocs 1–4 du gabarit)                 */
/* Le propriétaire du site écrit ici. Frontmatter minimal :            */
/* l'annuaire (bloc 5) et les liens (bloc 6) sont déclarés, pas écrits.*/
/* ------------------------------------------------------------------ */

const pages = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/pages' }),
  schema: z.object({
    titre: z.string(),
    description: z.string().min(1), // meta description réelle, par page
    section: sectionEnum,
    /** a-rediger => le gabarit affiche l'état « À rédiger » visible. */
    statut_contenu: z.enum(['a-rediger', 'partiel', 'redige']).default('a-rediger'),
    /** Bloc 5 : quel annuaire générer sous la prose. null = pas d'annuaire. */
    annuaire: z
      .object({
        collection: z.enum(['organisations', 'dispositifs']),
        types: z.array(z.string()).default([]),
        /** Filtre supplementaire : ne garder que les records touchant ces stades. */
        stades: z.array(stade).default([]),
      })
      .nullable()
      .default(null),
    /** Bloc 6 : Pour aller plus loin. */
    liens_utiles: z
      .array(z.object({ titre: z.string(), url: z.string().url() }))
      .default([]),
    ordre: z.number().int().default(0),
  }),
});

/* ------------------------------------------------------------------ */
/* metiers — une fiche YAML par métier dans src/data/metiers             */
/* La liste affichée (familles, ordre, phrase de mission) vit dans      */
/* src/lib/metiers.ts ; chaque métier y porte le slug de sa fiche, et   */
/* la page /carriere/metiers/[slug] vérifie que les deux concordent.    */
/* ------------------------------------------------------------------ */

const metiers = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/data/metiers' }),
  schema: z.object({
    id: slug,
    /** Titre exact, identique à celui de src/lib/metiers.ts. */
    metier: z.string().min(1),
    appellations: z.array(z.string().min(1)).default([]),
    fiches_officielles: z
      .array(
        z.object({
          organisme: z.string().min(1),
          code: z.string().nullable().default(null),
          intitule: z.string().min(1),
          url: z.string().url(),
        }),
      )
      .default([]),
    missions: z.array(z.string().min(1)).default([]),
    competences: z.array(z.string().min(1)).default([]),
    /**
     * Niveaux d'accès publiés (prérequis REFERENS, ROME, APEC, ONISEP…). Chaque
     * niveau porte sa source à l'écran (`source`) : deux sources peuvent
     * demander des niveaux différents, la page ne doit pas sembler se contredire.
     */
    formations_acces: z
      .array(
        z.union([
          z.string().min(1),
          z.object({ source: z.string().min(1), niveau: z.string().min(1) }),
        ]),
      )
      .default([]),
    formations_exemples: z
      .array(
        z.object({
          nom: z.string().min(1),
          etablissement: z.string().min(1),
          niveau: z.string().min(1),
          rncp: z
            .string()
            .regex(/^RNCP\d+$/, 'Code RNCP attendu : RNCP suivi de chiffres')
            .nullable()
            .default(null),
          url: z.string().url(),
        }),
      )
      .default([]),
    employeurs_types: z.array(z.string().min(1)).default([]),
    /* Règle zéro : une rémunération n'existe qu'avec son enquête. Valeur sans
       source, ou source sans valeur : le build échoue. */
    remuneration: z
      .object({
        valeur: z.string().nullable().default(null),
        annee: z.number().int().min(1900).max(2100).nullable().default(null),
        population: z.string().nullable().default(null),
        source: z.string().url().nullable().default(null),
      })
      .refine((r) => (r.valeur === null) === (r.source === null), {
        message: 'Rémunération : une valeur exige sa source, et inversement',
      })
      .default({ valeur: null, annee: null, population: null, source: null }),
    /** Passerelles de la fiche C.U.R.I.E. ; `metier` = slug d'une autre fiche, ou null. */
    passerelles: z
      .array(z.object({ libelle: z.string().min(1), metier: slug.nullable().default(null) }))
      .default([]),
    sources: z.array(source).min(1, 'Une fiche métier sans source — règle zéro'),
    notes: z.string().nullable().default(null),
  }),
});

/* ------------------------------------------------------------------ */
/* stades — le contenu court et sourcé de chaque page de stade          */
/* (/financement/<stade>). Un fichier par stade : src/data/stades/<cle>.yaml */
/* Le nom du fichier EST la clé du stade (voir STADES).                 */
/* ------------------------------------------------------------------ */

const stadesContenu = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/data/stades' }),
  schema: z.object({
    /** Une ligne : ce que ce stade finance. */
    accroche: z.string().min(1),
    /**
     * La plage TRL du stade : une LECTURE ÉDITORIALE de LaValorisation (ce que
     * le stade est), pas une règle officielle par stade — d'où le drapeau
     * `lecture_editoriale`, obligatoire. Les intitulés des neuf niveaux, eux,
     * sont officiels (src/data/trl.yaml). D'un stade au suivant, la plage
     * ne recule jamais ; les voisins se chevauchent (vérifié par src/lib/trl.ts).
     */
    trl: z
      .object({
        de: z.number().int().min(1).max(9),
        a: z.number().int().min(1).max(9),
        /** Une phrase, 20 mots au plus : pourquoi cette plage. */
        pourquoi: z
          .string()
          .min(1)
          .refine((t) => t.trim().split(/\s+/).length <= 20, { message: 'TRL : 20 mots au plus' }),
        lecture_editoriale: z.literal(true),
      })
      .refine((t) => t.de <= t.a, { message: 'TRL : « de » doit précéder « a »' }),
    /** Ce qu'on a en main en sortant du stade. */
    sortie: z.string().nullable().default(null),
    /* Règle zéro : chaque chiffre porte SA source. */
    chiffres_cles: z
      .array(
        z.object({
          valeur: z.number(),
          unite: z.string().nullable().default(null),
          libelle: z.string().min(1),
          source: z.string().url(),
          annee: z.number().int().min(1900).max(2100).nullable().default(null),
        }),
      )
      .default([]),
    /** Qui finance : familles de financeurs, rôle court, exemples (id de dispositif ou d'organisation, ou nom). */
    acteurs: z
      .array(
        z.object({
          famille: z.string().min(1),
          role: z.string().min(1),
          exemples: z.array(z.string().min(1)).default([]),
        }),
      )
      .default([]),
    points_attention: z
      .array(z.object({ texte: z.string().min(1), source: z.string().url() }))
      .default([]),
    suite: z.string().nullable().default(null),
    liens_utiles: z.array(z.object({ titre: z.string(), url: z.string().url() })).default([]),
    sources: z.array(source).min(1, 'Une page de stade sans source — règle zéro'),
  }),
});

/* ------------------------------------------------------------------ */
/* operateurs — le contenu court de /financement/operateurs             */
/* (src/data/operateurs/page.yaml). Les fiches elles-mêmes sont des     */
/* organisations de type financeur / investisseur.                      */
/* ------------------------------------------------------------------ */

const operateurs = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/data/operateurs' }),
  schema: z.object({
    accroche: z.string().min(1),
    familles: z
      .array(
        z.object({
          famille: z.string().min(1),
          role: z.string().min(1),
          /** Indicatif : le nombre affiché est recompté depuis `ids`. */
          nombre: z.number().int().nullable().default(null),
          ids: z.array(slug).default([]),
          /* Financeurs sans fiche dans l'annuaire, nommés exactement comme
             les dispositifs les nomment (`operateur_nom`, `financeurs_noms`). */
          noms: z.array(z.string()).default([]),
        }),
      )
      .default([]),
    /* Valeurs en clair (« plus de 1,4 Md€ ») : écrites comme la source les donne. */
    chiffres_cles: z
      .array(
        z.object({
          libelle: z.string().min(1),
          valeur: z.string().min(1),
          annee: z.number().int().min(1900).max(2100).nullable().default(null),
          precision: z.string().nullable().default(null),
          source: z.string().url(),
        }),
      )
      .default([]),
    sources: z.array(source).min(1),
  }),
});

/* ------------------------------------------------------------------ */
/* echelleTrl — les neuf niveaux TRL et leurs intitulés officiels       */
/* (src/data/trl.yaml, une seule entrée « echelle »).                   */
/* ------------------------------------------------------------------ */

const echelleTrl = defineCollection({
  loader: file('src/data/trl.yaml', {
    parser: (texte) => [{ id: 'echelle', ...(parseYaml(texte) as Record<string, unknown>) }],
  }),
  schema: z.object({
    niveaux: z
      .array(
        z.object({
          niveau: z.number().int().min(1).max(9),
          titre: z.string().min(1),
          titre_en: z.string().min(1),
          precision_en: z.string().min(1).nullable().default(null),
        }),
      )
      .length(9, 'L’échelle TRL compte neuf niveaux')
      .refine((n) => n.every((x, i) => x.niveau === i + 1), { message: 'Niveaux 1 à 9, dans l’ordre' }),
    autre_formulation: z
      .object({ source, titres: z.array(z.string().min(1)).length(9) })
      .nullable()
      .default(null),
    note: z.string().nullable().default(null),
    sources: z.array(source).min(1, 'Échelle TRL sans source — règle zéro'),
  }),
});

/* ------------------------------------------------------------------ */
/* parcours — des enchaînements types de dispositifs, stade par stade   */
/* (src/data/parcours/<id>.yaml). ILLUSTRATION éditoriale : la page dit */
/* « Exemple de parcours — chaque projet est différent ».                */
/* Chaque étape nomme l'id d'une fiche de dispositif ; src/lib/parcours.ts */
/* fait échouer le build si la fiche n'existe pas ou ne couvre pas le   */
/* stade de l'étape. Aucun montant ici : ils sont lus dans la fiche.     */
/* ------------------------------------------------------------------ */

const parcours = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/data/parcours' }),
  schema: z.object({
    id: slug,
    titre: z.string().min(1),
    pictogramme: z.enum(['sante', 'deeptech', 'numerique', 'doctorant']),
    ordre: z.number().int().default(0),
    etapes: z
      .array(
        z.object({
          stade,
          dispositif: slug,
          pourquoi: z
            .string()
            .min(1)
            .refine((t) => t.trim().split(/\s+/).length <= 12, { message: 'Pourquoi : 12 mots au plus' }),
        }),
      )
      .min(2, 'Un parcours compte au moins deux étapes')
      .refine(
        (e) => e.every((x, i) => i === 0 || STADES.indexOf(x.stade) >= STADES.indexOf(e[i - 1].stade)),
        { message: 'Les étapes suivent l’ordre des stades (jamais de retour en arrière)' },
      ),
  }),
});

/* ------------------------------------------------------------------ */
/* Newsletters — une fiche par newsletter (src/data/newsletters).      */
/* Chaque article : son titre, son illustration, et son lien quand le  */
/* propriétaire l'a donné. lien = null → la carte n'est pas un lien.   */
/* ------------------------------------------------------------------ */

const newsletters = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/data/newsletters' }),
  schema: z.object({
    id: slug,
    nom: z.string().min(1),
    accroche: z
      .string()
      .min(1)
      .refine((t) => t.trim().split(/\s+/).length <= 15, { message: 'Accroche : 15 mots au plus' })
      .nullable(),
    /** Langue du nom (`lang` posé sur le titre quand il n’est pas en français). */
    langue_nom: z.enum(['fr', 'en']).default('fr'),
    ordre: z.number().int().default(0),
    articles: z
      .array(
        z.object({
          titre: z.string().min(1),
          /** Langue du titre de l’article : `en` pose lang="en" sur le titre. */
          langue: z.enum(['fr', 'en']).default('fr'),
          image: z.string().regex(/^\/newsletters\/[a-z0-9-]+\/[a-z0-9-]+\.webp$/, 'Image attendue : /newsletters/<newsletter>/<NN>.webp'),
          lien: z.string().url().nullable().default(null),
        }),
      )
      .min(1),
  }),
});

/* ------------------------------------------------------------------ */
/* quiContacter — l'outil d'orientation /qui-contacter                  */
/* (src/data/qui-contacter.yaml, une seule entrée « outil »).           */
/* Les renvois (ids d'organisations, types, listes, ressources, pages,  */
/* mots des Bases) sont vérifiés au build par src/lib/qui-contacter.ts. */
/* ------------------------------------------------------------------ */

/** Une condition : question → valeur ou liste de valeurs (toutes doivent correspondre). */
const conditionQC = z.record(z.string(), z.union([z.string(), z.array(z.string()).min(1)]));
/** Un texte, affiché toujours (chaîne) ou seulement si les réponses correspondent. */
const texteQC = z.union([z.string().min(1), z.object({ texte: z.string().min(1), si: conditionQC })]);
/** Un renvoi : exactement une destination, toujours une donnée du site. */
const lienQC = z
  .object({
    organisation: slug.optional(),
    /** Le champ officiel de la fiche à montrer (page_utile retombe sur site_web). */
    champ: z.enum(['site_web', 'page_utile']).default('site_web'),
    ressource: slug.optional(),
    page: z.string().regex(/^\/[a-z0-9/-]*$/, 'Page : une adresse interne, ex. /financement/trouver').optional(),
    liste: slug.optional(),
    situation: slug.optional(),
    texte: z.string().min(1),
    si: conditionQC.optional(),
  })
  .refine((l) => [l.organisation, l.ressource, l.page, l.liste, l.situation].filter(Boolean).length === 1, {
    message: 'Un renvoi a exactement une destination : organisation, ressource, page, liste ou situation',
  });
/** Un message prêt à copier : destinataire, objet, lignes (chacune peut être conditionnelle). */
const messageQC = z.object({
  si: conditionQC.optional(),
  a: z.string().min(1),
  objet: z.string().min(1),
  lignes: z.array(texteQC).min(2),
});
const groupeQC = z.object({
  titre: z.string().min(1),
  /* Titre et message vide quand le visiteur n'a pas choisi de secteur
     (« Plusieurs secteurs, ou un autre ») : jamais « de votre secteur ». */
  titre_sans_secteur: z.string().min(1).nullable().default(null),
  vide_sans_secteur: z.string().min(1).nullable().default(null),
  intro: z.string().nullable().default(null),
  si: conditionQC.optional(),
  types: z.array(z.string()).min(1),
  filtres: z.array(z.enum(['region', 'secteur'])).default([]),
  lien: z.enum(['site_web', 'page_utile']).default('site_web'),
  mention: z.enum(['perimetre', 'ville', 'rattachement', 'chef_de_file', 'domaines']).nullable().default(null),
  liste: slug,
  vide: z.string().min(1),
  /* Titre de la sous-liste repliée « même secteur, autres régions » (filtres région ET secteur). */
  ailleurs: z.string().min(1).nullable().default(null),
});
const quiContacter = defineCollection({
  loader: file('src/data/qui-contacter.yaml', {
    parser: (texte) => [{ id: 'outil', ...(parseYaml(texte) as Record<string, unknown>) }],
  }),
  schema: z.object({
    intro: z.string().min(1),
    precaution: z.string().min(1),
    mail_erreur: z.string().email(),
    /** Sites officiels hors service : l'outil montre la page_utile de la fiche à la place, ou aucun lien. */
    liens_hors_service: z
      .array(z.object({ url: z.string().url(), constate_le: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), etat: z.string().min(1) }))
      .default([]),
    /** Délégations et centres régionaux des organismes nationaux (page officielle, date de consultation). */
    delegations: z
      .array(
        z.object({
          organisme: z.string().min(1),
          nom: z.string().min(1),
          service: z.string().min(1).nullable(),
          regions: z.array(z.string().min(1)).min(1),
          perimetre: z.string().min(1).nullable(),
          url: z.string().url(),
          source: z.string().url(),
          consulte_le: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
        }),
      )
      .default([]),
    questions: z
      .array(
        z.object({
          cle: slug,
          legende: z.string().min(1),
          /** Options générées par le site : régions, stades, familles de métiers. */
          source: z.enum(['region', 'stade', 'famille_metier']).nullable().default(null),
          options: z
            .array(
              z.object({
                cle: slug,
                libelle: z.string().min(1),
                aide: z.string().nullable().default(null),
                /** Mots ENTIERS cherchés dans les domaines des fiches (jamais une partie de mot). */
                mots_cles: z.array(z.string().min(2)).default([]),
                /** Libellés EXACTS du champ `domaines` des fiches rangés dans ce secteur. */
                domaines: z.array(z.string().min(1)).default([]),
                /** Surcharge par fiche : ids rangés dans ce secteur quoi que disent leurs domaines. */
                fiches: z.array(slug).default([]),
                types: z.array(z.string()).default([]),
              }),
            )
            .default([]),
        }),
      )
      .min(1),
    situations: z
      .array(
        z.object({
          cle: slug,
          choix: z.string().min(1),
          resume: z.string().min(1),
          /** Deux à quatre questions en tout : la situation, puis trois au plus. */
          questions: z.array(slug).max(3),
          /** Une question sautée quand les réponses précédentes la rendent inutile : question → condition. */
          sauter: z.record(slug, conditionQC).default({}),
          /** Les réponses du cas le plus courant : le résultat montré sans JavaScript. */
          defaut: z.record(z.string(), z.string()).default({}),
          recherche: z.string().min(1),
          chercher_etablissement: z.boolean().default(false),
          special: z.enum(['financement', 'metiers', 'carte']).nullable().default(null),
          /** « Votre première action » : des étapes numérotées, chacune conditionnelle. */
          action: z.array(texteQC).default([]),
          /** Le message à copier : la première variante qui correspond aux réponses. */
          message: z.array(messageQC).default([]),
          interlocuteur: z.array(texteQC).default([]),
          precision: z.array(texteQC).default([]),
          pourquoi: z.array(texteQC).default([]),
          rappel: z.array(texteQC).default([]),
          peut_faire: z.array(texteQC).default([]),
          avant: z.array(texteQC).default([]),
          groupes: z.array(groupeQC).default([]),
          /** Le groupe des délégations régionales (données `delegations`), placé avant les structures nationales. */
          groupe_delegations: z
            .object({ titre: z.string().min(1), intro: z.string().nullable().default(null), si: conditionQC.optional(), vide: z.string().min(1) })
            .nullable()
            .default(null),
          ou_trouver: z.array(lienQC).default([]),
          autres_pistes: z.array(lienQC).max(3).default([]),
          depend: z.array(texteQC).default([]),
        }),
      )
      .length(8, 'Huit situations sur la page d’accueil de l’outil (lot C, 2026-10-28)'),
  }),
});

export const collections = {
  quiContacter,
  operateurs,
  organisations,
  dispositifs,
  ressources,
  pages,
  metiers,
  stades: stadesContenu,
  echelleTrl,
  parcours,
  newsletters,
};
