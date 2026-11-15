/**
 * Les explications en tête des rubriques Écosystème et Conseil, pour
 * un lecteur qui ne connaît rien à l’écosystème. Même forme que celles de la
 * rubrique Carrière (src/lib/carriere.ts), même composant (CestQuoi).
 *
 * Règle zéro : chaque phrase se lit sur la source citée à côté, ouverte le
 * 11 octobre 2026 (`consulte_le`). Le détail, phrase par phrase, et ce qui
 * n’a pas pu être sourcé : TODO-DONNEES-cestquoi-ecosysteme-conseil-2026-10-11.md.
 *
 * Le site du ministère de l’Enseignement supérieur et de la Recherche
 * refusait la lecture automatique ce jour-là, sauf sa fiche sur les
 * incubateurs de la recherche publique : seule celle-ci est citée.
 *
 * Insécables : ` ` avant « : », « ? », « ! », « ; ».
 */
import type { Explication, Source } from './carriere';
import { FAMILLES } from './familles-conseil';

/** Une source citée ici porte la date où elle a été lue. */
type SourceLue = Source & { consulte_le: string };

const LU = '2026-10-11';

const CURIE_VALORISATION: SourceLue = {
  titre: 'Réseau C.U.R.I.E. — Qu’est-ce que la valorisation ?',
  url: 'https://www.curie.asso.fr/reseau-curie/valorisation/quest-ce-que-la-valorisation',
  court: 'curie.asso.fr, la valorisation',
  consulte_le: LU,
};
const SATT_RESEAU: SourceLue = {
  titre: 'Réseau SATT — les sociétés d’accélération du transfert de technologies',
  url: 'https://www.satt.fr/societe-acceleration-transfert-technologies/',
  court: 'satt.fr, les SATT',
  consulte_le: LU,
};
const SATT_CHERCHEURS: SourceLue = {
  titre: 'Réseau SATT — pour les chercheurs',
  url: 'https://www.satt.fr/chercheurs/',
  court: 'satt.fr, chercheurs',
  consulte_le: LU,
};
const CURIE_PUI: SourceLue = {
  titre: 'Réseau C.U.R.I.E. — l’accompagnement des pôles universitaires d’innovation',
  url: 'https://www.curie.asso.fr/reseau-curie/valorisation/laccompagnement-des-poles-universitaires-dinnovation-pui',
  court: 'curie.asso.fr, les PUI',
  consulte_le: LU,
};
const INSERM_TRANSFERT: SourceLue = {
  titre: 'Inserm Transfert — accueil',
  url: 'https://www.inserm-transfert.fr/',
  court: 'inserm-transfert.fr',
  consulte_le: LU,
};
const CNRS_INNOVATION: SourceLue = {
  titre: 'CNRS Innovation — accueil',
  url: 'https://www.cnrsinnovation.com/',
  court: 'cnrsinnovation.com',
  consulte_le: LU,
};
const ANR_IHU: SourceLue = {
  titre: 'ANR — Instituts hospitalo-universitaires (IHU), appel à projets 2022',
  url: 'https://anr.fr/fr/france-2030/france2030/call/instituts-hospitalo-universitaires-ihu-3-appel-a-projets-2022/',
  court: 'anr.fr, les IHU',
  consulte_le: LU,
};
const GOUV_BIOCLUSTER: SourceLue = {
  titre: 'info.gouv.fr — France 2030 : premier lauréat de l’AMI « Biocluster » (5 décembre 2022)',
  url: 'https://www.info.gouv.fr/actualite/france-2030-paris-saclay-cancer-cluster-premier-laureat-de-l-ami-biocluster',
  court: 'info.gouv.fr, les bioclusters',
  consulte_le: LU,
};
const ANR_CARNOT: SourceLue = {
  titre: 'ANR — appel à candidatures du programme Carnot 2026',
  url: 'https://anr.fr/fr/detail/call/appel-a-candidatures-programme-carnot-2026/',
  court: 'anr.fr, le programme Carnot',
  consulte_le: LU,
};
const ENTREPRISES_IRT_ITE: SourceLue = {
  titre: 'entreprises.gouv.fr — l’articulation des pôles avec les partenaires des écosystèmes d’innovation',
  url: 'https://www.entreprises.gouv.fr/fr/innovation/poles-de-competitivite/l-articulation-avec-partenaires-des-ecosystemes-d-innovation',
  court: 'entreprises.gouv.fr, IRT et ITE',
  consulte_le: LU,
};
const ENTREPRISES_POLES: SourceLue = {
  titre: 'entreprises.gouv.fr — présentation des pôles de compétitivité',
  url: 'https://www.entreprises.gouv.fr/priorites-et-actions/autonomie-strategique/soutenir-linnovation-dans-les-secteurs-strategiques-de-5',
  court: 'entreprises.gouv.fr, les pôles',
  consulte_le: LU,
};
const BPI_INCUBATEURS: SourceLue = {
  titre: 'Bpifrance Création — les incubateurs',
  url: 'https://bpifrance-creation.fr/encyclopedie/se-faire-accompagner/lieux-dhebergement-accompagnement/incubateurs',
  court: 'bpifrance-creation.fr, incubateurs',
  consulte_le: LU,
};
const MESR_INCUBATEURS: SourceLue = {
  titre: 'Ministère de l’Enseignement supérieur et de la Recherche — les incubateurs de la recherche publique',
  url: 'https://www.enseignementsup-recherche.gouv.fr/fr/les-incubateurs-de-la-recherche-publique-47687',
  court: 'enseignementsup-recherche.gouv.fr (ministère)',
  consulte_le: LU,
};
const CURIE_ACCUEIL: SourceLue = {
  titre: 'Réseau C.U.R.I.E. — accueil',
  url: 'https://www.curie.asso.fr/',
  court: 'curie.asso.fr',
  consulte_le: LU,
};
const CURIE_ACTIONS: SourceLue = {
  titre: 'Réseau C.U.R.I.E. — nos actions',
  url: 'https://www.curie.asso.fr/reseau-curie/qui-sommes-nous/nos-actions',
  court: 'curie.asso.fr, nos actions',
  consulte_le: LU,
};
const INPI_CPI: SourceLue = {
  titre: 'INPI — le conseil en propriété industrielle',
  url: 'https://www.inpi.fr/annuaire-activites-et-professions/conseil-en-propriete-industrielle',
  court: 'inpi.fr, conseil en propriété industrielle',
  consulte_le: LU,
};

/** /ecosysteme */
export const ECOSYSTEME: Explication = {
  phrases: [
    'Valoriser la recherche publique, c’est rendre ses résultats utilisables ou commercialisables : par une start-up, une licence accordée à une entreprise, une collaboration avec l’industrie.',
    'Des structures font ce travail à côté des laboratoires. Une SATT, par exemple, détecte les inventions, les évalue, les protège et les conduit jusqu’au marché.',
    'Cette rubrique range ces structures en six familles.',
  ],
  sources: [CURIE_VALORISATION, SATT_RESEAU],
};

/**
 * Les catégories de /ecosysteme, par slug (src/lib/architecture.ts).
 *
 * Retour du propriétaire (2026-10-13) : une page commence par dire ce qu’est
 * la famille, avec des mots simples, AVANT tout sigle ; puis elle dit ce que le
 * site en présente (« 13 SATT, 29 PUI… », phrase calculée par la page depuis
 * les fiches, jamais écrite ici) ; puis elle définit les sigles.
 *
 * `intro` : la phrase d’ouverture, qui décrit le classement du site lui-même
 * (pas de source extérieure à citer). Elle finit sur « structures » : la
 * phrase de composition qui suit (« Voici les principales… ») s’y accorde.
 * `phrases` : les définitions, chacune lisible sur les sources citées.
 */
export type ExplicationFamille = Explication & { intro: string };

export const CATEGORIES_ECOSYSTEME: Record<string, ExplicationFamille> = {
  'acteurs-regionaux': {
    intro:
      'Les acteurs régionaux et d’établissement sont les structures de valorisation les plus proches des laboratoires : elles travaillent pour une université, une école ou un groupe d’établissements d’une même région.',
    phrases: [
      'Une SATT, société d’accélération du transfert de technologies, protège les inventions de la recherche publique et les conduit jusqu’au marché. Pour un chercheur, elle peut financer un prototype ou une preuve de concept, et guider le projet jusqu’à la création d’une start-up.',
      'Un PUI, pôle universitaire d’innovation, organise autour d’une université la valorisation, le transfert de technologies et la création de start-up deeptech.',
    ],
    sources: [SATT_RESEAU, SATT_CHERCHEURS, CURIE_PUI],
  },
  'organismes-nationaux': {
    intro:
      'Les grands organismes nationaux de recherche, comme l’Inserm ou le CNRS, ont leurs propres structures pour valoriser les travaux de leurs laboratoires.',
    phrases: [
      'Inserm Transfert, par exemple, est la filiale privée de l’Inserm : elle accompagne les chercheurs de l’Inserm pour valoriser leurs travaux.',
      'CNRS Innovation protège des inventions, accompagne des projets innovants et aide à créer des start-up.',
    ],
    sources: [INSERM_TRANSFERT, CNRS_INNOVATION],
  },
  'sante-et-biotechnologies': {
    intro:
      'Cette famille réunit les structures propres au biomédical, du laboratoire au lit du patient : instituts, bioclusters et structures hospitalières.',
    phrases: [
      'Un IHU, institut hospitalo-universitaire, associe une université, un établissement de santé et un ou plusieurs organismes de recherche. Il mène à la fois recherche, soin, prévention, formation et transfert de technologies.',
      'Un biocluster regroupe des laboratoires, des centres de recherche, des centres de soins et des entreprises de la santé.',
    ],
    sources: [ANR_IHU, GOUV_BIOCLUSTER],
  },
  'transfert-applique': {
    intro:
      'Ici, laboratoires publics et entreprises travaillent ensemble, sur des projets de recherche communs.',
    phrases: [
      'Le programme Carnot aide les laboratoires à signer plus de contrats de recherche avec les entreprises.',
      'Les IRT et les ITE reposent sur un partenariat public-privé entre établissements académiques et entreprises. Ils mènent leurs projets sur place.',
      'Un pôle de compétitivité rassemble, sur un territoire et un thème, des entreprises, des laboratoires et des établissements de formation, autour de projets de R&D en commun.',
    ],
    sources: [ANR_CARNOT, ENTREPRISES_IRT_ITE, ENTREPRISES_POLES],
  },
  'incubateurs-deeptech': {
    intro:
      'Quand un projet de recherche doit devenir une entreprise, des incubateurs et des accélérateurs l’accompagnent.',
    phrases: [
      'Un incubateur aide à transformer une idée innovante en entreprise. Il intervient tôt, quand le projet émerge.',
      'Les incubateurs de la recherche publique sont nés de la loi sur la recherche et l’innovation de juillet 1999. Leur mission : faire passer les technologies des laboratoires publics vers l’économie, en créant des entreprises innovantes.',
      'Un accélérateur vient ensuite : il s’adresse à des entreprises déjà créées ou proches de leur mise sur le marché.',
    ],
    sources: [BPI_INCUBATEURS, MESR_INCUBATEURS],
  },
  'animation-nationale': {
    intro:
      'Le métier de la valorisation a ses réseaux et ses portails, à l’échelle du pays.',
    phrases: [
      'Le Réseau C.U.R.I.E., par exemple, est l’association française des professionnels de la valorisation de la recherche publique. Il propose des formations aux métiers de la valorisation et organise un congrès.',
    ],
    sources: [CURIE_ACCUEIL, CURIE_ACTIONS],
  },
};

/** /conseil */
export const CONSEIL: Explication = {
  phrases: [
    'Un cabinet de conseil est une entreprise privée, payée pour une mission précise : protéger une invention, monter un dossier d’aide publique, préparer un dossier réglementaire ou bâtir une stratégie. Une SATT, elle, appartient à des établissements publics de recherche : elle repère, protège et transfère les inventions de leurs laboratoires.',
    `Ce site range les cabinets en ${FAMILLES.length === 7 ? 'sept' : FAMILLES.length} familles, d’après le métier qu’ils exercent.`,
    'Certains montent des dossiers d’aide : crédit d’impôt recherche, projets européens. D’autres protègent et transfèrent des inventions, ou préparent les dossiers d’un produit de santé.',
    'Pour les brevets et les marques, le titre de conseil en propriété industrielle est réservé : seuls les professionnels inscrits sur une liste tenue par l’INPI le portent.',
  ],
  sources: [SATT_RESEAU, INPI_CPI],
};

/** Le schéma de /conseil : quatre besoins, chacun mène à sa famille dans la liste. */
export const BESOINS_CONSEIL: { cle: string; titre: string; note: string; icone: 'impot' | 'tours' | 'brevet' | 'fiole' }[] = [
  { cle: 'financement-cir', titre: 'Un dossier d’aide', note: 'CIR, CII, JEI', icone: 'impot' },
  { cle: 'europe', titre: 'Un projet européen', note: 'Horizon Europe', icone: 'tours' },
  { cle: 'valorisation-pi', titre: 'Une invention', note: 'brevets, licences', icone: 'brevet' },
  { cle: 'life-sciences-operations', titre: 'Un produit de santé', note: 'qualité, réglementaire', icone: 'fiole' },
];
