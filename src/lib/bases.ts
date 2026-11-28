/**
 * « Les bases » — les DONNÉES du glossaire du transfert : les mots, leurs
 * familles, et le vocabulaire des figures.
 *
 * Le composant src/components/Bases.astro les affiche (grille, onglets,
 * compteurs, tirage au sort) ; l’outil « Qui contacter ? »
 * (src/lib/qui-contacter.ts) y lit les mots qu’il lie et leur définition,
 * qu’il montre sur place dans une bulle. Une seule source pour les deux :
 * la définition affichée dans l’outil est celle de la carte, mot pour mot.
 *
 * Les vingt premiers mots (en tête de chacune des quatre premières familles)
 * ont leur définition REPRISE TELLE QUELLE du document de référence fourni
 * (« Transfert de technologie & Deeptech — Connaissances fondamentales ») :
 * aucune n'a été reformulée, résumée ni complétée de mémoire.
 *
 * Les mots ajoutés ensuite (enrichissement d'octobre 2026) sont rédigés pour
 * le site, en phrases courtes, pour un lecteur qui ne connaît rien au sujet.
 * Les notions juridiques ou officielles (CIR, JEI, BSPCE, CIFRE, PCT,
 * mandataire unique, intéressement, dispositifs du Code de la recherche…)
 * ont été vérifiées sur les sources officielles ; aucun seuil, taux, délai
 * ou montant n'y figure, car ces chiffres changent avec les lois de finances
 * et les décrets. Mieux vaut pas de chiffre qu'un chiffre périmé.
 */

export interface Terme {
  terme: string;
  definition: string;
  theme: string;
  /**
   * Article de référence, quand il en existe un. `null` sinon — la carte
   * bascule alors sur une recherche web (voir `recherche`).
   *
   * Chaque adresse a été vérifiée une par une via l'API de Wikipédia avant
   * d'être écrite : l'article existe, ET il parle bien du bon sujet. Les deux
   * conditions comptent — Wikipédia héberge des articles nommés
   * « Maturation », « Sourcing » ou « Copropriété », mais ils traitent
   * respectivement du mûrissement des aliments, des achats et du droit
   * immobilier. Aucun n'est utilisé : un lien plausible qui mène ailleurs est
   * pire que pas de lien, il a l'air de fonctionner.
   */
  lien?: string | null;
  /**
   * Requête envoyée au moteur quand `lien` vaut `null`.
   *
   * Par défaut c'est l'intitulé du terme, tel quel. Ce champ n'existe que
   * pour les cas où l'intitulé seul part dans le décor : cherché mot pour
   * mot, « Copropriété Publique / Privée » ramène du droit immobilier et du
   * domaine public, pas un mot sur la propriété industrielle. Deux mots de
   * contexte suffisent à remettre la recherche sur ses rails.
   */
  recherche?: string;
  /** Page du site où trouver le modèle officiel de ce contrat (2026-11-28). */
  modele?: string;
  /**
   * Petite figure au trait, avec son petit mouvement. Chaque terme en a une :
   * un dessin à l'encre, un seul accent bleu, et des étiquettes qui sont des
   * mots REPRIS de la définition — rien d'inventé. La figure est décorative
   * (`aria-hidden`) : c'est la définition qui porte le sens.
   *
   * Pour changer une étiquette, il suffit de changer le mot entre
   * guillemets. Le dessin et son mouvement suivent le `type`.
   */
  figure?: Figure;
}

/*
 * Le vocabulaire des figures, décrit par des données. Le gabarit dessine
 * chaque type une fois, avec son mouvement ; ajouter une figure à un terme
 * ne demande que ce champ. Les étiquettes sont courtes (une quinzaine de
 * lettres au plus) : le cadre ne fait que 220 de large.
 *
 * Mouvement de chaque type, joué une fois quand la carte entre dans l'écran,
 * rejoué au survol ou au focus de la carte, et à l'ouverture au téléphone.
 */
export type Figure =
  /* Une règle graduée ; `saut` marque un passage d'un cran à une plage.
     Mouvement : la règle se trace, les crans s'allument de 1 à 9 (ou l'arc
     saute du cran de départ à la plage d'arrivée). */
  | { type: 'echelle'; prefixe: string; de: number; a: number; saut?: { depuis: number; vers: number[] } }
  /* Une liste de critères cochés. Mouvement : les coches, une par une. */
  | { type: 'criteres'; criteres: string[] }
  /* A → B, la flèche porte ce qui fait passer de l'un à l'autre.
     Mouvement : un point parcourt la flèche, puis B se dessine. */
  | { type: 'opposition'; de: string; vers: string; par: string }
  /* Deux ensembles qui se recouvrent. Mouvement : ils glissent l'un vers
     l'autre, la zone commune apparaît. */
  | { type: 'ensembles'; a: string; b: string }
  /* La société en disque : entière, ou avec une part cédée. Mouvement : une
     pièce tombe dans le disque qui reste entier, ou la part se détache. */
  | { type: 'part'; cede: boolean; legende: string }
  /* Un cadran : l'aiguille monte et se pose dans la zone bleue.
     `haut` : le mot au-dessus ; `valide` : le mot coché. */
  | { type: 'jauge'; haut: string; valide: string }
  /* Une maison : le point grandit dedans, puis sort par la porte.
     `lieu` : ce que la maison offre ; `sortie` : ce que le point devient. */
  | { type: 'incubateur'; lieu: string; sortie: string }
  /* Une loupe balaie une grille de points et s'arrête sur l'un d'eux.
     `lieu` : où l'on cherche ; `trouve` : ce qu'on trouve. */
  | { type: 'loupe'; lieu: string; trouve: string }
  /* Un chemin se fraie un passage entre des cases barrées.
     `obstacles` : ce que sont les cases ; `sortie` : ce qui passe. */
  | { type: 'passage'; obstacles: string; sortie: string }
  /* Une clé va de `de` à `vers` ; une flèche revient, portant `retour`. */
  | { type: 'cle'; de: string; vers: string; retour: string }
  /* Un document dont les lignes se masquent, puis un cadenas se ferme. */
  | { type: 'secret'; haut: string; bas: string }
  /* Des couches ; une flèche les traverse jusqu'à la plus profonde.
     `haut` : la surface ; `fond` : la couche du fond. */
  | { type: 'strates'; haut: string; fond: string }
  /* Un petit cercle se détache d'un grand et s'éloigne. */
  | { type: 'essaimage'; parent: string; enfant: string }
  /* Deux pièces qui s'emboîtent : `a` à gauche, `b` vient s'y loger. */
  | { type: 'emboitement'; a: string; b: string }
  /* Un document fait l'aller-retour entre `de` et `vers`, puis se signe. */
  | { type: 'echange'; de: string; vers: string }
  /* Un point unique envoie des jetons ; la barre de `cible` monte. */
  | { type: 'apport'; source: string; cible: string }
  /* Beaucoup de points entrent dans un entonnoir, un seul sort, et les
     marches montent. */
  | { type: 'entonnoir'; entree: string; sortie: string }
  /* Une graine tombe en terre et une pousse sort. */
  | { type: 'graine'; haut: string; bas: string };

export interface Theme {
  cle: string;
  label: string;
}

/*
 * Les familles ne portent AUCUNE couleur de stade : le spectre est réservé
 * aux six stades de maturation (DESIGN.md, « Couleur »). Elles sont à
 * l'encre, comme tout ce qui n'est pas un stade.
 */
export const THEMES: Theme[] = [
  { cle: 'processus', label: 'Processus & maturité' },
  { cle: 'pi', label: 'PI & juridique' },
  { cle: 'modeles', label: 'Modèles économiques' },
  { cle: 'financement', label: 'Financement' },
  { cle: 'acteurs', label: 'Acteurs & structures' },
  { cle: 'chercheurs', label: 'Chercheurs & carrières' },
];

export const TERMES: Terme[] = [
  /* --- 1. Processus & maturité technologique --------------------------- */
  {
    terme: 'TRL (Technology Readiness Level)',
    definition:
      "Échelle de 1 à 9, reprise par la Commission européenne, qui classe la maturité d'une technologie : des principes de base observés (TRL 1) au système réel éprouvé dans un environnement opérationnel (TRL 9).",
    theme: 'processus',
    lien: 'https://fr.wikipedia.org/wiki/Technology_readiness_level',
    figure: { type: 'echelle', prefixe: 'TRL', de: 1, a: 9 },
  },
  {
    terme: 'Maturation',
    definition:
      "Phase d'investissement technique, juridique et marché visant à faire passer une technologie validée en laboratoire (en général TRL 4) à une technologie démontrée dans un environnement pertinent (en général TRL 6).",
    theme: 'processus',
    /* Ni Wikipédia ni page du site : l'intitulé seul ramène le mûrissement
       biologique et alimentaire. La recherche est donc recadrée. */
    lien: null,
    recherche: 'maturation technologique transfert de technologie laboratoire',
    figure: { type: 'echelle', prefixe: 'TRL', de: 1, a: 9, saut: { depuis: 4, vers: [5, 6] } },
  },
  {
    terme: 'Preuve de Concept (PoC / Proof of Concept)',
    definition:
      "Démonstration pratique et concrète validant la faisabilité théorique et le potentiel fonctionnel d'une invention scientifique.",
    theme: 'processus',
    lien: 'https://fr.wikipedia.org/wiki/Preuve_de_concept',
    figure: { type: 'jauge', haut: 'démonstration', valide: 'faisabilité' },
  },
  {
    terme: 'Incubation',
    definition:
      'Structure et phase d’accompagnement du porteur de projet (conseil, hébergement, réseau) pour transformer une technologie mûre en entreprise viable.',
    theme: 'processus',
    /* « Incubation » seul ramène la période d'incubation médicale. */
    lien: null,
    recherche: 'incubateur entreprise innovation accompagnement projet',
    figure: { type: 'incubateur', lieu: 'hébergement', sortie: 'entreprise' },
  },
  {
    terme: 'Sourcing / Détection',
    definition:
      "Démarche proactive menée par les équipes de transfert au sein des laboratoires pour identifier les découvertes à potentiel d'exploitation.",
    theme: 'processus',
    /* « Sourcing » seul désigne l'approvisionnement et les achats, pas la
       détection de résultats en laboratoire. */
    lien: null,
    recherche: 'détection innovation laboratoire valorisation recherche',
    figure: { type: 'loupe', lieu: 'laboratoires', trouve: 'découvertes' },
  },
  {
    terme: 'Invention vs Innovation',
    definition:
      'Une invention est une solution technique nouvelle à un problème, pas encore commercialisée ; une innovation est une invention qui a trouvé son marché et ses utilisateurs.',
    theme: 'processus',
    /* Sans lien : la carte OPPOSE deux notions, et Wikipédia leur consacre deux
       articles distincts. N'en désigner qu'un déséquilibrerait la comparaison. */
    lien: null,
    figure: { type: 'opposition', de: 'invention', vers: 'innovation', par: 'marché' },
  },
  {
    terme: 'Valorisation de la recherche',
    definition:
      "Tout ce qui donne une utilité économique ou sociale aux résultats d'un laboratoire : brevets, licences, contrats avec des entreprises, création de start-up.",
    theme: 'processus',
    lien: 'https://fr.wikipedia.org/wiki/Valorisation_de_la_recherche',
    figure: { type: 'opposition', de: 'résultats', vers: 'utilité', par: 'brevets' },
  },
  {
    terme: 'Transfert de technologie',
    definition:
      "Passage d'une technologie du laboratoire vers une entreprise, qui en fait un produit ou un service. Il se fait le plus souvent par une licence ou par la création d'une start-up.",
    theme: 'processus',
    lien: 'https://fr.wikipedia.org/wiki/Transfert_de_technologie',
    figure: { type: 'opposition', de: 'laboratoire', vers: 'entreprise', par: 'licence' },
  },
  {
    terme: "Déclaration d'invention",
    definition:
      "Document confidentiel par lequel un chercheur signale une invention à son employeur, comme la loi l'y oblige s'il est salarié ou agent public. Elle se fait avant toute publication ou présentation, et ouvre l'étude d'une protection.",
    theme: 'processus',
    /* Pas d'article Wikipédia sur cette démarche interne aux établissements. */
    lien: null,
    recherche: "déclaration d'invention chercheur établissement valorisation",
    figure: { type: 'graine', haut: 'point de départ', bas: 'résultat' },
  },
  {
    terme: 'Science ouverte (Open Science)',
    definition:
      "Mouvement qui rend publications, données et codes de recherche librement accessibles. Elle se concilie avec la valorisation : il suffit souvent de déposer une demande de brevet avant de publier.",
    theme: 'processus',
    lien: 'https://fr.wikipedia.org/wiki/Science_ouverte',
    figure: { type: 'ensembles', a: 'publier', b: 'breveter' },
  },
  {
    terme: 'Essai clinique (phases)',
    definition:
      "Étude menée chez l'humain pour vérifier qu'un traitement est sûr, puis qu'il est efficace. Elle avance par phases successives, d'un petit groupe de volontaires à de larges groupes de patients.",
    theme: 'processus',
    lien: 'https://fr.wikipedia.org/wiki/Essai_clinique',
    figure: { type: 'echelle', prefixe: 'phase', de: 1, a: 4 },
  },
  {
    terme: 'Marquage CE (dispositif médical)',
    definition:
      "Marque obligatoire pour vendre un dispositif médical dans l'Union européenne. Elle atteste, après évaluation, que le produit respecte les exigences de sécurité et de performance.",
    theme: 'processus',
    lien: 'https://fr.wikipedia.org/wiki/Marquage_CE',
    figure: { type: 'criteres', criteres: ['sécurité', 'performance'] },
  },

  /* --- 2. Propriété intellectuelle & aspects juridiques ---------------- */
  {
    terme: 'Brevetabilité',
    definition:
      "Critères légaux stricts qu'une invention doit respecter pour être protégée : nouveauté, activité inventive non évidente et application industrielle.",
    theme: 'pi',
    lien: 'https://fr.wikipedia.org/wiki/Brevet_d%27invention',
    figure: {
      type: 'criteres',
      criteres: ['nouveauté', 'activité inventive', 'application industrielle'],
    },
  },
  {
    terme: "Liberté d'Exploitation (FTO / Freedom to Operate)",
    definition:
      'Étude juridique et documentaire préalable vérifiant que la commercialisation du produit ne violera aucun brevet ou droit tiers préexistant.',
    theme: 'pi',
    /* Sans lien : ni « Liberté d'exploitation » ni « Freedom to operate »
       n'existent sur Wikipédia en français, et aucune page du site ne traite
       la notion. Mieux vaut rien qu'un à-peu-près. */
    lien: null,
    figure: { type: 'passage', obstacles: 'brevets tiers', sortie: 'produit' },
  },
  /* Lot C (2026-10-23) : les deux mots de l'intelligence économique. Articles
     Wikipédia vérifiés par l'API le 23 octobre 2026 : ils existent et traitent
     bien du sujet. */
  {
    terme: 'Veille technologique',
    definition:
      "Surveillance suivie des brevets, publications et produits d'un domaine pour repérer à temps les nouveautés, les concurrents et les partenaires possibles.",
    theme: 'pi',
    lien: 'https://fr.wikipedia.org/wiki/Veille_technologique',
    figure: { type: 'loupe', lieu: 'brevets', trouve: 'nouveautés' },
  },
  {
    terme: 'Intelligence économique',
    definition:
      "Collecter et analyser légalement l'information utile sur un marché, protéger la sienne et s'en servir pour décider. Elle se distingue de l'espionnage.",
    theme: 'pi',
    lien: 'https://fr.wikipedia.org/wiki/Intelligence_%C3%A9conomique',
    figure: { type: 'criteres', criteres: ['collecter', 'protéger', 'décider'] },
  },
  {
    terme: "Licence d'Exploitation",
    modele: '/ressources/contrats-types#licence',
    definition:
      "Contrat par lequel le propriétaire d'une technologie (ex. Université) autorise un tiers à l'exploiter en échange de redevances (royalties).",
    theme: 'pi',
    lien: 'https://fr.wikipedia.org/wiki/Licence_(juridique)',
    figure: { type: 'cle', de: 'université', vers: 'tiers', retour: 'redevances' },
  },
  {
    terme: 'Accord de Confidentialité (NDA)',
    modele: '/ressources/contrats-types#confidentialite',
    definition:
      'Contrat juridique préalable protégeant la confidentialité des informations et secrets technologiques partagés lors d’échanges partenariaux.',
    theme: 'pi',
    lien: 'https://fr.wikipedia.org/wiki/Accord_de_non-divulgation',
    figure: { type: 'secret', haut: 'informations', bas: 'confidentialité' },
  },
  {
    terme: 'Copropriété Publique / Privée',
    modele: '/ressources/contrats-types#collaboration',
    definition:
      "Régime juridique organisant la gestion et le partage des droits de propriété intellectuelle quand plusieurs entités ont contribué à l'invention.",
    theme: 'pi',
    /* Sans lien : « Copropriété » et « Indivision » relèvent du droit des biens
       immobiliers, pas de la copropriété de titres de propriété industrielle.
       La recherche est donc recadrée — l'intitulé seul ramène des copropriétés
       d'immeubles (vérifié). */
    lien: null,
    recherche: 'copropriété brevet propriété intellectuelle recherche publique',
    figure: { type: 'ensembles', a: 'publique', b: 'privée' },
  },
  {
    terme: 'Brevet',
    definition:
      "Titre qui permet à son titulaire d'interdire aux autres d'exploiter son invention, sur un territoire et pour une durée limitée. En échange, l'invention est rendue publique.",
    theme: 'pi',
    lien: 'https://fr.wikipedia.org/wiki/Brevet_d%27invention',
    figure: { type: 'criteres', criteres: ['territoire', 'durée limitée', 'rendue publique'] },
  },
  {
    terme: 'Demande prioritaire (droit de priorité)',
    definition:
      "Premier dépôt d'une invention. Sa date sert de référence : pendant un délai limité, on peut étendre la protection à l'étranger en gardant cette date.",
    theme: 'pi',
    lien: 'https://fr.wikipedia.org/wiki/Droit_de_priorit%C3%A9',
    figure: { type: 'graine', haut: 'premier dépôt', bas: 'étranger' },
  },
  {
    terme: 'Extension PCT',
    definition:
      "Procédure internationale (Traité de coopération en matière de brevets) : une seule demande permet de viser ensuite de nombreux pays. Elle donne du temps pour choisir les pays et repousse les frais.",
    theme: 'pi',
    lien: 'https://fr.wikipedia.org/wiki/Trait%C3%A9_de_coop%C3%A9ration_sur_les_brevets',
    figure: { type: 'opposition', de: 'une demande', vers: 'pays', par: 'PCT' },
  },
  {
    terme: 'État de la technique',
    definition:
      "Tout ce qui a été rendu public avant le dépôt, partout et sous toute forme : articles, thèses, conférences, brevets. Une invention déjà divulguée n'est plus nouvelle.",
    theme: 'pi',
    /* « État de l'art » existe sur Wikipédia, mais au sens d'une revue de
       littérature, pas au sens juridique du brevet. */
    lien: null,
    recherche: 'état de la technique brevet nouveauté définition',
    figure: { type: 'loupe', lieu: 'articles', trouve: 'déjà divulguée' },
  },
  {
    terme: 'Revendication',
    definition:
      "Phrase numérotée d'un brevet qui délimite exactement ce qui est protégé. Ce sont les revendications qui fixent l'étendue du droit ; la description aide à les lire.",
    theme: 'pi',
    /* « Revendication » sur Wikipédia traite de l'action en justice du droit
       civil, pas des revendications d'un brevet. */
    lien: null,
    recherche: 'revendications brevet étendue de la protection',
    figure: { type: 'criteres', criteres: ['revendication 1', 'revendication 2'] },
  },
  {
    terme: 'Savoir-faire (Know-how)',
    definition:
      "Connaissances pratiques non brevetées et gardées secrètes : réglages, tours de main, procédés. Il se protège par la confidentialité et peut être transmis par contrat.",
    theme: 'pi',
    /* L'article « Savoir-faire » traite de la notion générale, pas du
       savoir-faire comme actif protégé et transmis par contrat. */
    lien: null,
    recherche: 'savoir-faire know-how protection contrat propriété intellectuelle',
    figure: { type: 'secret', haut: 'connaissances', bas: 'gardées secrètes' },
  },
  {
    terme: 'Logiciel et dépôt APP',
    definition:
      "Un logiciel est protégé par le droit d'auteur, sans formalité. Un dépôt auprès de l'APP (Agence pour la protection des programmes) sert à prouver sa date et son auteur.",
    theme: 'pi',
    lien: 'https://fr.wikipedia.org/wiki/Agence_pour_la_protection_des_programmes',
    figure: { type: 'secret', haut: 'logiciel', bas: 'prouver sa date' },
  },
  {
    terme: 'Inventeur vs Titulaire',
    definition:
      "L'inventeur est la personne qui a conçu l'invention ; son nom figure sur le brevet. Le titulaire est celui qui possède le brevet : pour un chercheur, en général son employeur.",
    theme: 'pi',
    /* Sans lien : la carte oppose deux notions, comme « Invention vs
       Innovation ». */
    lien: null,
    recherche: 'inventeur titulaire brevet chercheur employeur',
    figure: { type: 'opposition', de: 'inventeur', vers: 'titulaire', par: 'brevet' },
  },
  {
    terme: 'Mandataire unique',
    definition:
      "Quand plusieurs établissements publics de recherche possèdent ensemble un résultat, un seul gestionnaire est désigné, souvent l'un d'eux, pour le protéger, le gérer et négocier les licences au nom de tous.",
    theme: 'pi',
    lien: null,
    recherche: 'mandataire unique copropriété résultats recherche publique code de la recherche',
    figure: { type: 'criteres', criteres: ['protéger', 'gérer', 'valoriser'] },
  },
  {
    terme: 'Licence exclusive / non exclusive',
    definition:
      "Exclusive : une seule entreprise peut exploiter la technologie, souvent dans un domaine ou un pays donné. Non exclusive : plusieurs entreprises peuvent l'exploiter en même temps.",
    theme: 'pi',
    lien: null,
    recherche: 'licence exclusive non exclusive brevet transfert de technologie',
    figure: { type: 'opposition', de: 'une seule', vers: 'plusieurs', par: 'licence' },
  },
  {
    terme: 'Option de licence',
    definition:
      "Droit réservé à une entreprise, pour une durée limitée, d'obtenir plus tard une licence sur une technologie. Elle lui laisse le temps de l'évaluer avant de s'engager.",
    theme: 'pi',
    lien: null,
    recherche: 'option de licence brevet transfert de technologie',
    figure: { type: 'jauge', haut: "l'évaluer", valide: "s'engager" },
  },

  /* --- 3. Modèles économiques & création de valeur --------------------- */
  {
    terme: 'Deeptech',
    definition:
      'Start-up fondée sur une rupture technologique majeure issue de la recherche scientifique fondamentale, caractérisée par une forte intensité R&D et des barrières à l’entrée élevées.',
    theme: 'modeles',
    lien: 'https://fr.wikipedia.org/wiki/Entreprise_de_technologie_profonde',
    figure: { type: 'strates', haut: 'start-up', fond: 'fondamentale' },
  },
  {
    terme: 'Spinoff / Spin-out',
    definition:
      "Entreprise créée spécifiquement pour exploiter et commercialiser une technologie ou un brevet issu d'un laboratoire ou d'un organisme parent.",
    theme: 'modeles',
    /* « Essaimage » et non « Scission » : la scission décrit une séparation
       d'entreprises, l'essaimage la création d'une société à partir d'une
       structure mère — ce dont il s'agit ici. */
    lien: 'https://fr.wikipedia.org/wiki/Essaimage_(entreprise)',
    figure: { type: 'essaimage', parent: 'parent', enfant: 'entreprise' },
  },
  {
    terme: 'Proposition de Valeur (Value Proposition)',
    definition:
      'Définition synthétique et claire du problème marché résolu par la technologie et du bénéfice concret apporté aux clients cibles.',
    theme: 'modeles',
    /* Sans lien : aucun article français sur la notion, aucune page du site. */
    lien: null,
    figure: { type: 'emboitement', a: 'problème', b: 'technologie' },
  },
  {
    terme: 'Recherche Contractuelle & Partenariale',
    definition:
      'Collaboration de recherche financée directement par une entreprise privée pour résoudre une problématique scientifique précise avec un laboratoire public.',
    theme: 'modeles',
    lien: null,
    figure: { type: 'echange', de: 'laboratoire', vers: 'entreprise' },
  },
  {
    terme: 'Contrat de collaboration de recherche',
    modele: '/ressources/contrats-types#collaboration',
    definition:
      "Projet mené ensemble par un laboratoire et une entreprise, chacun apportant ses moyens et ses compétences. Le contrat fixe à l'avance qui possède les résultats et qui peut les exploiter.",
    theme: 'modeles',
    lien: null,
    recherche: 'contrat de collaboration de recherche laboratoire public entreprise propriété des résultats',
    figure: { type: 'emboitement', a: 'moyens', b: 'compétences' },
  },
  {
    terme: 'Prestation de recherche',
    definition:
      "Travail commandé et payé par une entreprise à un laboratoire, sur un cahier des charges précis : essai, mesure, analyse ou expertise. Les données et rapports livrés reviennent en principe à l'entreprise ; si une invention en sort, sa propriété se négocie à part.",
    theme: 'modeles',
    lien: null,
    recherche: 'prestation de recherche laboratoire public entreprise contrat',
    figure: { type: 'apport', source: 'entreprise', cible: 'laboratoire' },
  },
  {
    terme: 'Accord de consortium',
    definition:
      "Contrat signé par tous les partenaires d'un projet collectif, par exemple européen. Il règle la gouvernance, le partage des tâches et la propriété des résultats.",
    theme: 'modeles',
    lien: null,
    recherche: 'accord de consortium projet de recherche collaboratif',
    figure: { type: 'criteres', criteres: ['gouvernance', 'tâches', 'propriété'] },
  },
  {
    terme: 'MTA (accord de transfert de matériel)',
    definition:
      "Contrat qui encadre l'envoi d'échantillons, de souches ou de molécules à un autre laboratoire. Il précise l'usage autorisé et à qui reviennent les résultats obtenus avec.",
    theme: 'modeles',
    lien: null,
    recherche: 'MTA material transfer agreement accord de transfert de matériel recherche',
    figure: { type: 'echange', de: 'échantillons', vers: 'laboratoire' },
  },
  {
    terme: 'MVP (produit minimum viable)',
    definition:
      "Première version d'un produit, réduite à l'essentiel, mise vite entre les mains de vrais utilisateurs. Elle sert à apprendre ce qui marche avant d'investir davantage.",
    theme: 'modeles',
    lien: 'https://fr.wikipedia.org/wiki/Produit_minimum_viable',
    figure: { type: 'graine', haut: 'première version', bas: 'utilisateurs' },
  },
  {
    terme: 'Pivot',
    definition:
      "Changement de cap d'une start-up quand ses premiers tests montrent que le marché visé ne répond pas. On garde la technologie, on change la cible ou l'usage.",
    theme: 'modeles',
    /* « Pivot » seul ramène la mécanique, le basket ou le tableur. */
    lien: null,
    recherche: 'pivot start-up changement de stratégie',
    figure: { type: 'passage', obstacles: 'premiers tests', sortie: 'cible' },
  },
  {
    terme: 'Marché adressable',
    definition:
      "Ensemble des clients qui pourraient acheter le produit, chiffré en nombre ou en euros. On distingue le marché total, la part réellement accessible et la part visée en premier.",
    theme: 'modeles',
    lien: null,
    recherche: 'marché adressable TAM SAM SOM start-up',
    figure: { type: 'entonnoir', entree: 'marché total', sortie: 'part visée' },
  },

  /* --- 4. Financement & capital-risque --------------------------------- */
  {
    terme: 'Financement Non-Dilutif',
    definition:
      'Subventions, avances remboursables et concours publics (ex. Bpifrance, Bourse French Tech) permettant de financer le projet sans céder de parts de l’entreprise.',
    theme: 'financement',
    lien: null,
    figure: { type: 'part', cede: false, legende: 'sans céder de parts' },
  },
  {
    terme: 'Capital-Dilutif (Equity)',
    definition:
      "Levée de fonds impliquant l'émission et la cession d'actions du capital de la société en contrepartie d'un investissement financier.",
    theme: 'financement',
    lien: 'https://fr.wikipedia.org/wiki/Lev%C3%A9e_de_fonds',
    figure: { type: 'part', cede: true, legende: "cession d'actions" },
  },
  {
    terme: 'Business Angels',
    definition:
      'Investisseurs individuels apportant leur propre capital financier, leur expérience et leur réseau personnel pour soutenir la jeune pousse à ses débuts.',
    theme: 'financement',
    lien: 'https://fr.wikipedia.org/wiki/Business_angel',
    figure: { type: 'apport', source: 'investisseur', cible: 'jeune pousse' },
  },
  {
    terme: 'Venture Capital (VC / Capital-Risque)',
    definition:
      "Fonds d'investissement professionnels ciblant les entreprises à très forte croissance potentielle en échange d'une participation au capital.",
    theme: 'financement',
    lien: 'https://fr.wikipedia.org/wiki/Capital_risque',
    figure: { type: 'entonnoir', entree: 'entreprises', sortie: 'croissance' },
  },
  {
    terme: "Financement d'Amorçage (Seed)",
    definition:
      'Tout premier tour de table financier permettant de finaliser l’équipe, de valider le modèle économique et de lancer les premiers essais marché.',
    theme: 'financement',
    lien: 'https://fr.wikipedia.org/wiki/Capital_d%27amor%C3%A7age',
    figure: { type: 'graine', haut: 'premier tour de table', bas: 'essais marché' },
  },
  {
    terme: 'Valorisation pré-money',
    definition:
      "Valeur donnée à une start-up juste avant qu'une levée de fonds n'apporte de l'argent. Elle détermine la part du capital que reçoivent les nouveaux investisseurs.",
    theme: 'financement',
    /* « Valorisation (finance) » existe, mais traite de l'évaluation des actifs
       en général, pas de la valeur avant une levée. */
    lien: null,
    recherche: 'valorisation pré-money post-money levée de fonds start-up',
    figure: { type: 'part', cede: true, legende: 'part du capital' },
  },
  {
    terme: 'Term sheet (lettre d’intention)',
    definition:
      "Document court qui résume les conditions proposées par un investisseur : montant, valorisation, droits demandés. Il précède les contrats définitifs et n'engage en général que sur quelques points.",
    theme: 'financement',
    lien: null,
    recherche: 'term sheet levée de fonds start-up investisseur',
    figure: { type: 'echange', de: 'investisseur', vers: 'contrats' },
  },
  {
    terme: 'BSPCE',
    definition:
      "Bons de souscription de parts de créateur d'entreprise : ils permettent aux salariés et dirigeants d'une jeune société d'acheter plus tard des actions, à un prix fixé dès leur attribution.",
    theme: 'financement',
    lien: null,
    recherche: 'BSPCE bons de souscription de parts de créateur d’entreprise',
    figure: { type: 'jauge', haut: 'prix fixé', valide: 'actions' },
  },
  {
    terme: "Prêt d'honneur",
    definition:
      "Prêt personnel, en général sans intérêt et sans garantie, accordé au créateur et non à son entreprise. Il renforce ses apports et aide ensuite à obtenir un prêt bancaire.",
    theme: 'financement',
    lien: 'https://fr.wikipedia.org/wiki/Associations_de_pr%C3%AAts_d%27honneur',
    figure: { type: 'apport', source: 'prêt', cible: 'créateur' },
  },
  {
    terme: 'Subvention vs Avance remboursable',
    definition:
      "Une subvention est acquise : rien à rendre. Une avance remboursable se rembourse si le projet réussit ; en cas d'échec constaté, elle n'est remboursée qu'en partie, voire pas du tout.",
    theme: 'financement',
    /* Sans lien : deux notions opposées, et pas d'article sur l'avance
       remboursable. */
    lien: null,
    recherche: 'subvention avance remboursable différence innovation Bpifrance',
    figure: { type: 'opposition', de: 'subvention', vers: 'avance', par: 'réussit' },
  },
  {
    terme: 'Appel à projets',
    definition:
      "Concours ouvert par un financeur, public ou privé : un thème, un calendrier, des critères. Les dossiers sont évalués et seuls les mieux classés sont financés.",
    theme: 'financement',
    /* L'article Wikipédia traite d'abord des autorisations du secteur
       médico-social : la recherche est recadrée sur la recherche. */
    lien: null,
    recherche: 'appel à projets recherche innovation financement',
    figure: { type: 'entonnoir', entree: 'dossiers', sortie: 'financés' },
  },
  {
    terme: 'CIR (Crédit d’impôt recherche)',
    definition:
      "Réduction d'impôt pour les entreprises qui font de la R&D, calculée sur une partie de leurs dépenses. Les travaux confiés à un laboratoire public peuvent y entrer, sous conditions.",
    theme: 'financement',
    lien: 'https://fr.wikipedia.org/wiki/Cr%C3%A9dit_d%27imp%C3%B4t_recherche',
    figure: { type: 'part', cede: false, legende: "réduction d'impôt" },
  },
  {
    terme: 'JEI (Jeune entreprise innovante)',
    definition:
      "Statut réservé aux jeunes PME qui consacrent une part importante de leurs dépenses à la recherche. Il ouvre droit à des allègements de cotisations sociales.",
    theme: 'financement',
    lien: 'https://fr.wikipedia.org/wiki/Jeune_entreprise_innovante',
    figure: { type: 'criteres', criteres: ['jeunes PME', 'recherche'] },
  },
  {
    terme: 'Concours i-Lab',
    definition:
      "Concours d'innovation de l'État, opéré par Bpifrance, pour créer des entreprises de technologies innovantes, souvent issues de la recherche. Les lauréats reçoivent une aide financière et un accompagnement.",
    theme: 'financement',
    lien: null,
    recherche: 'concours i-Lab innovation Bpifrance France 2030',
    figure: { type: 'incubateur', lieu: 'accompagnement', sortie: 'entreprises' },
  },

  /* --- 5. Acteurs & structures ------------------------------------------ */
  {
    terme: 'SATT',
    definition:
      "Société d'accélération du transfert de technologies : créée par des universités et organismes de recherche pour détecter leurs inventions, les protéger, financer leur maturation, puis les transférer aux entreprises.",
    theme: 'acteurs',
    lien: 'https://fr.wikipedia.org/wiki/Soci%C3%A9t%C3%A9_d%27acc%C3%A9l%C3%A9ration_du_transfert_de_technologies',
    figure: { type: 'criteres', criteres: ['détecter', 'protéger', 'transférer'] },
  },
  {
    terme: 'PUI (Pôle universitaire d’innovation)',
    definition:
      "Regroupement, autour d'une université, des acteurs locaux de l'innovation, pour mieux coordonner détection, maturation et création de start-up. Financé par France 2030.",
    theme: 'acteurs',
    /* Le seul article Wikipédia à ce nom parle d'un centre au Togo. */
    lien: null,
    recherche: 'pôles universitaires d’innovation PUI France 2030',
    figure: { type: 'ensembles', a: 'université', b: 'acteurs' },
  },
  {
    terme: 'Institut Carnot',
    definition:
      "Label donné à des laboratoires publics qui mènent beaucoup de recherche en partenariat avec des entreprises. Il leur apporte un financement complémentaire, lié au volume de ces contrats.",
    theme: 'acteurs',
    lien: 'https://fr.wikipedia.org/wiki/Label_Carnot',
    figure: { type: 'jauge', haut: 'partenariat', valide: 'label' },
  },
  {
    terme: 'IRT (Institut de recherche technologique)',
    definition:
      "Institut thématique où l'industrie et la recherche publique travaillent ensemble, sur des programmes cofinancés, pour amener des technologies jusqu'au stade industriel.",
    theme: 'acteurs',
    lien: 'https://fr.wikipedia.org/wiki/Institut_de_recherche_technologique',
    figure: { type: 'ensembles', a: 'industrie', b: 'recherche' },
  },
  /* Les cinq mots suivants (19 octobre 2026) viennent des textes de l'outil
     « Qui contacter ? ». Chaque définition reprend une page officielle lue ce
     jour-là, citée au-dessus du mot ; chaque lien Wikipédia a été vérifié par
     l'API (l'article existe et traite bien de ce sujet). */
  /* entreprises.gouv.fr, « l'articulation avec les partenaires des
     écosystèmes d'innovation » : partenariat public-privé de recherche entre
     établissements académiques et entreprises ; créés en 2010 et 2011 par le
     premier PIA ; soutenus par l'État via France 2030. Pas d'article
     Wikipédia à ce nom. */
  {
    terme: 'ITE (Institut pour la transition énergétique)',
    definition:
      "Institut consacré à la transition énergétique, où établissements académiques et entreprises font de la recherche en partenariat. Les ITE ont été labellisés par l'État dans le cadre des Investissements d'avenir.",
    theme: 'acteurs',
    lien: null,
    recherche: 'institut pour la transition énergétique ITE recherche partenariale',
    figure: { type: 'ensembles', a: 'académiques', b: 'entreprises' },
  },
  /* entreprises.gouv.fr, « Soutenir l'innovation dans les secteurs
     stratégiques » (présentation des pôles) : un pôle rassemble, sur un
     territoire bien identifié et une thématique ciblée, entreprises,
     laboratoires et établissements de formation ; il a vocation à soutenir
     l'innovation ; partenaire de l'État par un label national. */
  {
    terme: 'Pôle de compétitivité',
    definition:
      "Regroupement, sur un territoire et un thème précis, d'entreprises de toutes tailles, de laboratoires et d'établissements de formation, pour soutenir l'innovation. Chaque pôle porte un label national de l'État.",
    theme: 'acteurs',
    lien: 'https://fr.wikipedia.org/wiki/P%C3%B4le_de_comp%C3%A9titivit%C3%A9_en_France',
    figure: { type: 'criteres', criteres: ['entreprises', 'laboratoires', 'formation'] },
  },
  /* entreprises.gouv.fr, « Les centres techniques industriels (CTI) » :
     missions d'intérêt général ; mutualisation de moyens et de compétences au
     profit des TPE et PME industrielles ; aide à innover. */
  {
    terme: 'CTI (Centre technique industriel)',
    definition:
      "Organisme chargé de missions d'intérêt général pour l'industrie : il met en commun des moyens et des compétences au profit des TPE et PME industrielles, pour les aider à innover.",
    theme: 'acteurs',
    lien: 'https://fr.wikipedia.org/wiki/Centre_technique_industriel',
    figure: { type: 'apport', source: 'moyens', cible: 'PME' },
  },
  /* culture.gouv.fr, « Les UMR » : structure réunissant des chercheurs dans
     le cadre d'un partenariat entre le CNRS et un laboratoire ou un organisme
     (université…) ; créée par un contrat signé entre eux. */
  {
    terme: 'Unité mixte de recherche (UMR)',
    definition:
      "Laboratoire qui réunit des chercheurs dans le cadre d'un partenariat entre plusieurs établissements, par exemple le CNRS et une université. Il est créé par un contrat signé entre eux.",
    theme: 'acteurs',
    lien: 'https://fr.wikipedia.org/wiki/Unit%C3%A9_mixte_de_recherche',
    figure: { type: 'ensembles', a: 'CNRS', b: 'université' },
  },
  /* insee.fr, définition c2034 : catégorie intermédiaire entre les PME et
     les grandes entreprises, fixée par le décret n° 2008-1354, selon le
     nombre de salariés, le chiffre d'affaires et le total de bilan. Les
     seuils ne sont pas repris (règle du fichier : pas de chiffre). */
  {
    terme: 'ETI (Entreprise de taille intermédiaire)',
    definition:
      "Entreprise de 250 à 4 999 salariés, avec au plus 1,5 milliard d'euros de chiffre d'affaires ou 2 milliards de total de bilan. Catégorie fixée par le décret n° 2008-1354.",
    theme: 'acteurs',
    lien: 'https://fr.wikipedia.org/wiki/Entreprise_de_taille_interm%C3%A9diaire',
    figure: { type: 'criteres', criteres: ['salariés', 'chiffre d’affaires', 'total de bilan'] },
  },
  {
    terme: 'Pépite',
    definition:
      "Pôle étudiant pour l'innovation, le transfert et l'entrepreneuriat : il accompagne les étudiants et jeunes diplômés qui veulent créer une entreprise. C'est son comité d'engagement qui examine, pour le ministère, les demandes de statut national d'étudiant-entrepreneur.",
    theme: 'acteurs',
    lien: null,
    recherche: 'Pépite pôle étudiant innovation transfert entrepreneuriat',
    figure: { type: 'incubateur', lieu: 'étudiants', sortie: 'entreprise' },
  },
  {
    terme: 'Service de valorisation',
    definition:
      "Équipe interne d'une université ou d'un organisme, qui gère les contrats avec les entreprises et la propriété intellectuelle des laboratoires. Selon les sites, ce rôle est partagé avec une SATT.",
    theme: 'acteurs',
    lien: null,
    recherche: 'service de valorisation université contrats propriété intellectuelle',
    figure: { type: 'echange', de: 'laboratoires', vers: 'entreprises' },
  },
  {
    terme: 'Bpifrance',
    definition:
      "Banque publique d'investissement. Elle finance les entreprises à chaque étape (subventions, avances remboursables, prêts, entrée au capital) et gère de nombreux programmes de l'État.",
    theme: 'acteurs',
    lien: 'https://fr.wikipedia.org/wiki/Bpifrance',
    figure: { type: 'apport', source: 'banque', cible: 'entreprises' },
  },
  {
    terme: 'ANR (Agence nationale de la recherche)',
    definition:
      "Agence publique qui finance des projets de recherche, y compris en partenariat avec des entreprises. Les projets sont retenus sur appel, après évaluation par des experts.",
    theme: 'acteurs',
    lien: 'https://fr.wikipedia.org/wiki/Agence_nationale_de_la_recherche',
    figure: { type: 'entonnoir', entree: 'projets', sortie: 'choisis' },
  },
  {
    terme: 'France 2030',
    definition:
      "Plan d'investissement de l'État lancé en 2021 pour soutenir l'innovation et l'industrie. Il finance de nombreux appels à projets, dont plusieurs pour le transfert et la deeptech.",
    theme: 'acteurs',
    lien: 'https://fr.wikipedia.org/wiki/France_2030',
    figure: { type: 'apport', source: 'État', cible: 'innovation' },
  },
  {
    terme: 'EIC (Conseil européen de l’innovation)',
    definition:
      "Programme de l'Union européenne qui finance les innovations de rupture, de l'idée sortie du laboratoire jusqu'à la croissance de la start-up, par des subventions et des prises de participation.",
    theme: 'acteurs',
    lien: null,
    recherche: 'European Innovation Council EIC Pathfinder Transition Accelerator',
    figure: { type: 'opposition', de: 'idée', vers: 'start-up', par: 'rupture' },
  },
  {
    terme: 'ERC (Conseil européen de la recherche)',
    definition:
      "Finance des chercheurs pour des projets ambitieux, sur le seul critère de l'excellence scientifique. Ses lauréats peuvent ensuite demander un financement « Proof of Concept » pour explorer une application.",
    theme: 'acteurs',
    lien: 'https://fr.wikipedia.org/wiki/Conseil_europ%C3%A9en_de_la_recherche',
    figure: { type: 'loupe', lieu: 'chercheurs', trouve: 'excellence' },
  },

  /* --- 6. Chercheurs & carrières ---------------------------------------- */
  {
    terme: 'CIFRE',
    definition:
      "Convention industrielle de formation par la recherche : une entreprise embauche un doctorant, dont la thèse se fait avec un laboratoire public. L'État aide l'entreprise à financer ce poste.",
    theme: 'chercheurs',
    lien: 'https://fr.wikipedia.org/wiki/Convention_industrielle_de_formation_par_la_recherche',
    figure: { type: 'ensembles', a: 'entreprise', b: 'laboratoire' },
  },
  {
    terme: "Statut national d'étudiant-entrepreneur",
    definition:
      "Statut qui permet à un étudiant ou un jeune diplômé de mener un projet de création d'entreprise, avec l'appui d'un Pépite : accompagnement, mentor, accès à des ressources.",
    theme: 'chercheurs',
    lien: 'https://fr.wikipedia.org/wiki/Statut_national_%C3%A9tudiant-entrepreneur',
    figure: { type: 'graine', haut: 'projet', bas: 'mentor' },
  },
  {
    terme: "Chercheur créateur d'entreprise",
    definition:
      "Dispositif du Code de la recherche qui permet à un chercheur public de créer une entreprise valorisant ses travaux et d'y travailler, avec l'autorisation de son établissement.",
    theme: 'chercheurs',
    lien: null,
    recherche: 'chercheur public création d’entreprise code de la recherche L531-1',
    figure: { type: 'essaimage', parent: 'public', enfant: 'entreprise' },
  },
  {
    terme: 'Concours scientifique',
    definition:
      "Autorisation pour un chercheur public d'apporter son expertise à une entreprise qui valorise ses travaux, tout en restant dans son laboratoire. Il peut aussi détenir une part de son capital, dans une limite légale.",
    theme: 'chercheurs',
    /* L'intitulé seul ramène les concours de sciences pour élèves. */
    lien: null,
    recherche: 'concours scientifique chercheur public entreprise code de la recherche L531-8',
    figure: { type: 'echange', de: 'chercheur', vers: 'entreprise' },
  },
  {
    terme: 'Intéressement des inventeurs',
    definition:
      "Les agents de l'État et de ses établissements publics qui sont inventeurs touchent une part des revenus que leur établissement tire de leur invention, plus une prime liée au brevet. Le calcul est fixé par la réglementation.",
    theme: 'chercheurs',
    lien: null,
    recherche: 'prime d’intéressement inventeur agent public revenus invention',
    figure: { type: 'apport', source: 'revenus', cible: 'inventeurs' },
  },
  {
    terme: 'Chargé de valorisation',
    definition:
      "Professionnel qui fait le lien entre laboratoires et entreprises : il repère les résultats prometteurs, organise leur protection et négocie les contrats de transfert.",
    theme: 'chercheurs',
    lien: null,
    recherche: 'chargé de valorisation métier transfert de technologie',
    figure: { type: 'loupe', lieu: 'laboratoires', trouve: 'prometteurs' },
  },
];
