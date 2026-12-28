/**
 * Les investisseurs en capital (page /financement/investisseurs, 2026-12-28,
 * demande du propriétaire).
 *
 * Règle zéro : chaque ligne reprend ce que le fonds écrit sur sa page
 * officielle, ouverte le 28 décembre 2026 (`source`). Un montant ou un stade
 * que le site du fonds ne donne pas reste absent : `ticket` à null, `stades`
 * vide, et de même pour `secteurs`. Rien ne vient d'un agrégateur ou d'un article de presse.
 *
 * Écartés ce jour-là, faute de page officielle lisible : Pertinence Invest,
 * Polytechnique Ventures, Advent France Biotechnology, MBiotech, UI
 * Investissement (page innovation introuvable). Écartés parce qu'ils visent
 * surtout des entreprises déjà installées : Jeito, Turenne, InnovaFonds.
 */

export const LU_LE = '28 décembre 2026';

export const SECTEURS = {
  sante: 'Santé et biotechnologies',
  climat: 'Climat, énergie et agriculture',
  industrie: 'Industrie, physique et espace',
  numerique: 'Numérique et IA',
} as const;
export type Secteur = keyof typeof SECTEURS;

export const STADES_INVEST = {
  creation: 'Création de l’entreprise',
  amorcage: 'Amorçage',
  suite: 'Série A et suivantes',
} as const;
export type StadeInvest = keyof typeof STADES_INVEST;

export interface Investisseur {
  id: string;
  nom: string;
  /** Ce qu'il finance, en une ou deux phrases. */
  ce: string;
  secteurs: Secteur[];
  /** true : le fonds dit investir dans tous les secteurs. */
  tousSecteurs?: boolean;
  stades: StadeInvest[];
  /** Montant investi, tel que le fonds l'écrit. */
  ticket: string | null;
  /** Régions où il investit ; vide : pas de limite à une région française. */
  regions: string[];
  /** true : le fonds dit travailler avec des laboratoires, ou créer des sociétés à partir de leurs résultats. */
  recherche?: boolean;
  site: string;
  source: string;
}

export const INVESTISSEURS: Investisseur[] = [
  /* ---------------------------- Fonds régionaux --------------------------- */
  {
    id: 'aquiti',
    nom: 'Aquiti Gestion',
    ce: 'Investit dès l’amorçage dans des start-up technologiques du Grand Sud-Ouest, souvent avant la création de la société.',
    secteurs: [],
    tousSecteurs: true,
    stades: ['creation', 'amorcage'],
    ticket: 'jusqu’à 2 M€ au premier tour',
    regions: ['Nouvelle-Aquitaine'],
    site: 'https://www.aquiti.fr/',
    source: 'https://www.aquiti.fr/metiers/capital-innovation',
  },
  {
    id: 'capital-grand-est',
    nom: 'Capital Grand Est',
    ce: 'Entre au capital d’entreprises du Grand Est, à différents stades de maturité, aux côtés d’autres investisseurs.',
    secteurs: [],
    tousSecteurs: true,
    stades: [],
    ticket: 'de 150 000 € à 4 M€',
    regions: ['Grand Est'],
    site: 'https://www.capitalgrandest.eu/',
    source: 'https://www.capitalgrandest.eu/politique-dinvestissement/',
  },
  {
    id: 'finovam',
    nom: 'Finovam Gestion',
    ce: 'Son fonds Finovam prend des parts minoritaires dans de jeunes entreprises technologiques des Hauts-de-France. Il peut intervenir seul.',
    secteurs: ['sante', 'climat', 'industrie', 'numerique'],
    stades: ['amorcage'],
    ticket: 'de 250 000 à 500 000 €',
    regions: ['Hauts-de-France'],
    site: 'https://finovamgestion.fr/',
    source: 'https://entreprises.hautsdefrance.fr/FINOVAM-Gestion',
  },
  {
    id: 'go-capital',
    nom: 'GO Capital',
    ce: 'Finance l’innovation dans l’Ouest avec des fonds d’amorçage et de capital-risque : santé, numérique, environnement et industrie.',
    secteurs: ['sante', 'climat', 'industrie', 'numerique'],
    stades: ['amorcage', 'suite'],
    ticket: null,
    regions: ['Bretagne', 'Normandie', 'Pays de la Loire'],
    site: 'https://www.gocapital.fr/',
    source: 'https://www.gocapital.fr/fonds/',
  },
  {
    id: 'irdi',
    nom: 'IRDI Capital Investissement',
    ce: 'Son fonds IRDInov 3 vise les entreprises à forte intensité technologique, avec une propriété industrielle solide, du prototype à la première usine.',
    secteurs: [],
    tousSecteurs: true,
    stades: ['amorcage'],
    ticket: 'de 300 000 € à 6 M€, et quelques pré-amorçages de 150 000 €',
    regions: ['Nouvelle-Aquitaine', 'Occitanie'],
    site: 'https://www.irdi.fr/',
    source: 'https://www.irdi.fr/innovation/irdinov-irdinov-2-irdinov-3/',
  },
  {
    id: 'kreaxi',
    nom: 'Kreaxi',
    ce: 'Intervient au premier tour de table de start-up technologiques, avec des fonds régionaux et des fonds nationaux. La société se rapproche d’UI Investissement.',
    secteurs: [],
    tousSecteurs: true,
    stades: ['amorcage'],
    ticket: 'de 100 000 € à 2 M€',
    regions: ['Auvergne-Rhône-Alpes'],
    site: 'https://www.kreaxi.com/',
    source: 'https://www.kreaxi.com/',
  },
  {
    id: 'nord-france-amorcage',
    nom: 'Nord France Amorçage',
    ce: 'Le fonds de la Région Hauts-de-France pour les start-up innovantes, géré par XAnge.',
    secteurs: [],
    tousSecteurs: true,
    stades: ['amorcage'],
    ticket: 'jusqu’à 3,5 M€ par entreprise, en plusieurs tours',
    regions: ['Hauts-de-France'],
    site: 'https://www.siparex.com/',
    source: 'https://www.siparex.com/nord-france-amorcage-une-nouvelle-ambition-avec-une-capacite-portee-a-50-me/',
  },
  {
    id: 'normandie-participations',
    nom: 'Normandie Participations',
    ce: 'Investit dans des entreprises normandes innovantes dès leurs premiers stades, avec des business angels, d’autres fonds ou des banques.',
    secteurs: [],
    tousSecteurs: true,
    stades: ['amorcage'],
    ticket: 'de 150 000 € à 1 M€ au premier investissement',
    regions: ['Normandie'],
    site: 'https://normandieparticipations.fr/',
    source: 'https://normandieparticipations.fr/amorcage-innovation/',
  },
  {
    id: 'region-sud-investissement',
    nom: 'Région Sud Investissement',
    ce: 'Investit de l’amorçage au développement, juste après une preuve de concept et un premier client. Un investisseur privé doit entrer en même temps.',
    secteurs: [],
    tousSecteurs: true,
    stades: ['amorcage', 'suite'],
    ticket: 'de 150 000 € à 2 M€',
    regions: ['Provence-Alpes-Côte d’Azur'],
    site: 'https://www.regionsudinvestissement.com/',
    source: 'https://www.regionsudinvestissement.com/strategie-investissement',
  },

  /* ------------------------- Sans limite de région ------------------------ */
  {
    id: 'adbio',
    nom: 'AdBio partners',
    ce: 'Crée et finance de jeunes sociétés des sciences de la vie, à partir d’innovations venues de la recherche académique.',
    secteurs: ['sante'],
    stades: ['creation', 'amorcage'],
    ticket: null,
    regions: [],
    recherche: true,
    site: 'https://adbio.partners/',
    source: 'https://adbio.partners/',
  },
  {
    id: 'angelor',
    nom: 'Angelor',
    ce: 'Finance les innovations françaises en santé au moment de passer à l’échelle clinique, industrielle et commerciale.',
    secteurs: ['sante'],
    stades: ['suite'],
    ticket: 'de 500 000 € à 3 M€, en une ou plusieurs fois',
    regions: [],
    site: 'https://angelor.fr/',
    source: 'https://angelor.fr/strategie-dinvestissement/',
  },
  {
    id: 'argobio',
    nom: 'Argobio Studio',
    ce: 'Fonde des sociétés de biotechnologie avec des équipes académiques européennes, y investit et y place sa propre équipe.',
    secteurs: ['sante'],
    stades: ['creation'],
    ticket: null,
    regions: [],
    recherche: true,
    site: 'https://www.argobiostudio.com/en/',
    source: 'https://www.argobiostudio.com/en/',
  },
  {
    id: 'asterion',
    nom: 'Asterion Ventures',
    ce: 'Investit dans des start-up deeptech et numériques européennes utiles à la transition écologique.',
    secteurs: ['climat', 'numerique'],
    stades: ['amorcage', 'suite'],
    ticket: null,
    regions: [],
    site: 'https://www.asterionventures.com/',
    source: 'https://www.asterionventures.com/en/model',
  },
  {
    id: 'axeleo',
    nom: 'Axeleo Capital',
    ce: 'Deux stratégies : le numérique dès le pré-amorçage, et l’industrie verte à partir de la série A.',
    secteurs: ['numerique', 'climat'],
    stades: ['amorcage', 'suite'],
    ticket: null,
    regions: [],
    site: 'https://www.axc.vc/',
    source: 'https://www.axc.vc/',
  },
  {
    id: 'caphorn',
    nom: 'CapHorn',
    ce: 'Accompagne des entreprises du climat, de la santé et de la transformation numérique, de l’amorçage à l’entrée en Bourse.',
    secteurs: ['climat', 'sante', 'numerique'],
    stades: ['amorcage', 'suite'],
    ticket: 'de 1 à 20 M€',
    regions: [],
    site: 'https://caphorn.vc/',
    source: 'https://caphorn.vc/',
  },
  {
    id: 'demea',
    nom: 'Demea Invest',
    ce: 'Spécialiste de la transition écologique et de l’agroalimentaire (ex-Demeter et Cerea). Gère un fonds d’amorçage industriel pour Lyon et Saint-Étienne.',
    secteurs: ['climat', 'industrie'],
    stades: ['amorcage', 'suite'],
    ticket: null,
    regions: [],
    site: 'https://www.demea-si.com/fr',
    source: 'https://www.demea-si.com/fr/expertises',
  },
  {
    id: 'elaia',
    nom: 'Elaia',
    ce: 'Investit du pré-amorçage à l’avant-Bourse, souvent quand l’innovation prend encore forme au laboratoire.',
    secteurs: [],
    stades: ['amorcage', 'suite'],
    ticket: null,
    regions: [],
    recherche: true,
    site: 'https://elaia.com/',
    source: 'https://elaia.com/',
  },
  {
    id: 'hcvc',
    nom: 'HCVC',
    ce: 'Soutient les fondateurs qui passent d’un résultat de laboratoire au prototype, puis à l’usine, en Europe et aux États-Unis.',
    secteurs: ['industrie', 'climat', 'sante'],
    stades: ['creation', 'amorcage'],
    ticket: null,
    regions: [],
    site: 'https://www.hcvc.co/',
    source: 'https://www.hcvc.co/',
  },
  {
    id: 'innovacom',
    nom: 'Innovacom',
    ce: 'Finance l’innovation industrielle en Europe depuis 1988 : technologies de rupture, numérique et infrastructures.',
    secteurs: ['industrie', 'numerique'],
    stades: [],
    ticket: null,
    regions: [],
    site: 'https://www.innovacom.com/',
    source: 'https://www.innovacom.com/',
  },
  {
    id: 'karista',
    nom: 'Karista',
    ce: 'Fonds européen de premiers stades : santé, spatial, défense et numérique.',
    secteurs: ['sante', 'industrie', 'numerique'],
    stades: ['amorcage', 'suite'],
    ticket: null,
    regions: [],
    site: 'https://www.karista.vc/',
    source: 'https://www.karista.vc/',
  },
  {
    id: 'kurma',
    nom: 'Kurma Partners',
    ce: 'Crée et finance des sociétés de biotechnologie et de diagnostic. Plusieurs sont nées avec des instituts de recherche partenaires.',
    secteurs: ['sante'],
    stades: ['creation', 'amorcage', 'suite'],
    ticket: null,
    regions: [],
    recherche: true,
    site: 'https://www.kurmapartners.com/',
    source: 'https://www.kurmapartners.com/en/our-funds',
  },
  {
    id: 'newfund',
    nom: 'Newfund',
    ce: 'Plusieurs stratégies de premiers stades : logiciel et deeptech, santé du cerveau, défense, et start-up de Nouvelle-Aquitaine.',
    secteurs: ['numerique', 'sante', 'industrie'],
    stades: ['amorcage', 'suite'],
    ticket: null,
    regions: [],
    site: 'https://newfundcap.com/',
    source: 'https://newfundcap.com/',
  },
  {
    id: 'omnes',
    nom: 'Omnes Capital',
    ce: 'Investit dans la deeptech au début de la croissance : transition énergétique, souveraineté et intelligence artificielle.',
    secteurs: ['climat', 'industrie', 'numerique'],
    stades: ['suite'],
    ticket: null,
    regions: [],
    site: 'https://www.omnescapital.com/',
    source: 'https://www.omnescapital.com/expertise/venture-capital-growth',
  },
  {
    id: 'quantonation',
    nom: 'Quantonation',
    ce: 'Fonds spécialisé dans les technologies issues de la physique : calcul quantique, communications sécurisées, capteurs.',
    secteurs: ['industrie', 'numerique'],
    stades: [],
    ticket: null,
    regions: [],
    site: 'https://www.quantonation.com/',
    source: 'https://www.quantonation.com/',
  },
  {
    id: 'sofinnova',
    nom: 'Sofinnova Partners',
    ce: 'Sciences de la vie. Biovelocita crée des sociétés de biotechnologie avec des organismes de recherche, MD Start des sociétés de dispositifs médicaux.',
    secteurs: ['sante'],
    stades: ['creation', 'amorcage', 'suite'],
    ticket: null,
    regions: [],
    recherche: true,
    site: 'https://sofinnovapartners.com/',
    source: 'https://sofinnovapartners.com/strategy/biovelocita',
  },
  {
    id: 'starquest',
    nom: 'Starquest Capital',
    ce: 'Technologies vertes. Son fonds CCR finance l’adaptation au climat et la prévention des catastrophes naturelles, dès l’amorçage.',
    secteurs: ['climat', 'industrie'],
    stades: ['amorcage', 'suite'],
    ticket: 'de 500 000 € à 5 M€ pour le fonds CCR',
    regions: [],
    site: 'https://www.starquest-capital.com/',
    source: 'https://www.starquest-capital.com/',
  },
  {
    id: 'supernova',
    nom: 'Supernova Invest',
    ce: 'Né en 2017 de l’alliance d’Amundi et du CEA. Finance la deeptech de la création à la maturité.',
    secteurs: ['industrie', 'sante', 'numerique', 'climat'],
    stades: ['creation', 'amorcage', 'suite'],
    ticket: null,
    regions: [],
    site: 'https://supernovainvest.com/',
    source: 'https://supernovainvest.com/about',
  },
  {
    id: 'technofounders',
    nom: 'Technofounders',
    ce: 'Crée des entreprises à partir de la recherche scientifique française, puis les accompagne et les finance.',
    secteurs: ['industrie', 'sante', 'climat', 'numerique'],
    stades: ['creation', 'amorcage'],
    ticket: null,
    regions: [],
    recherche: true,
    site: 'https://technofounders.com/',
    source: 'https://technofounders.com/fr/a-propos/',
  },
  {
    id: 'xange',
    nom: 'XAnge',
    ce: 'Investit dans la technologie européenne : intelligence artificielle, spatial, robotique, climat et santé.',
    secteurs: ['numerique', 'industrie', 'climat', 'sante'],
    stades: ['amorcage', 'suite'],
    ticket: null,
    regions: [],
    site: 'https://www.xange.vc/',
    source: 'https://www.xange.vc/funds',
  },
];

export const NB_INVESTISSEURS = INVESTISSEURS.length;
export const REGIONAUX = INVESTISSEURS.filter((i) => i.regions.length > 0);
export const NATIONAUX = INVESTISSEURS.filter((i) => i.regions.length === 0);
export const REGIONS_COUVERTES = [...new Set(REGIONAUX.flatMap((i) => i.regions))].sort((a, b) => a.localeCompare(b, 'fr'));
