/**
 * Se former à la valorisation (page /carriere/se-former, 2026-11-29).
 * Chaque formation a été lue sur sa page officielle le 29 novembre 2026 :
 *  - universite-paris-saclay.fr : M2 IVR (présentiel) et M2 IVR EAD ;
 *  - curie.asso.fr : catalogue de formations, VAE du M2 IVR, MOOC ;
 *  - sfc.unistra.fr : M2 Knowledge and Technology Transfer (KTT) ;
 *  - astp4kt.eu : cours Knowledge Transfer Fundamentals, page « Accreditation »
 *    et article du 10 avril 2026 sur les conditions du RTTP.
 * Non cités : le tarif du M2 KTT (seulement dans une brochure non ouverte) et
 * le site d'ATTP (attp.info renvoie aujourd'hui vers un autre site).
 * Les dates de session vieillissent  : la routine les relit le premier jeudi du mois et les signale, sans les modifier.
 */

export interface Formation {
  titre: string;
  par: string;
  /** Format, durée, langue, prix : ce que la page officielle affiche. */
  faits: string[];
  ce: string;
  href: string;
  /** Page du site, quand elle existe. */
  interne?: boolean;
}
export interface Voie {
  id: string;
  titre: string;
  intro: string;
  formations: Formation[];
}

export const VOIES: Voie[] = [
  {
    id: 'diplome',
    titre: 'Un diplôme',
    intro: 'Pour entrer dans le métier, ou faire reconnaître une expérience déjà acquise.',
    formations: [
      {
        titre: 'M2 Innovation et valorisation de la recherche (IVR)',
        par: 'Université Paris-Saclay',
        faits: ['Formation initiale, contrat de professionnalisation ou formation continue', 'Cours de fin septembre à fin mars ; stage possible dès février', 'En français'],
        ce: 'Preuve de concept et étude de marché, maturation, recherche de financements, brevets et licences, négociation d’accords, création de start-up. Le master existe depuis 2004.',
        href: 'https://www.universite-paris-saclay.fr/formation/master/innovation-entreprise-et-societe/m2-innovation-et-valorisation-de-la-recherche-ivr',
      },
      {
        titre: 'Le même M2, en partie à distance (EAD)',
        par: 'Université Paris-Saclay',
        faits: ['Cours universitaires à distance', 'Cours des professionnels sur place, le vendredi et le samedi, sur 16 semaines'],
        ce: 'Le programme du M2 IVR, avec une partie des cours en ligne.',
        href: 'https://www.universite-paris-saclay.fr/formation/master/innovation-entreprise-et-societe/m2-innovation-et-valorisation-de-la-recherche-ivr-ead',
      },
      {
        titre: 'Le même M2, par validation des acquis (VAE)',
        par: 'Université Paris-Saclay, relayée par le Réseau C.U.R.I.E.',
        faits: ['Au moins trois ans d’expérience dans le métier'],
        ce: 'Obtenir le diplôme à partir de son expérience de chargé de valorisation. Modalités et tarif sur demande au contact indiqué par le Réseau.',
        href: 'https://www.curie.asso.fr/valorisation/formation/validation-des-acquis-de-lexperience',
      },
      {
        titre: 'M2 Knowledge and Technology Transfer (KTT)',
        par: 'Université de Strasbourg, avec l’IEEPI',
        faits: ['Formation continue', 'Du 28 septembre 2026 au 30 septembre 2027', 'Entièrement en anglais (niveau B2 minimum)'],
        ce: 'Pour des professionnels déjà en poste : transfert de technologie, propriété intellectuelle, développement d’affaires, conseil.',
        href: 'https://sfc.unistra.fr/formations/strategie_-_management-strategique_-_master-2-knowledge-and-technology-transfer-ktt_-_6752/',
      },
    ],
  },
  {
    id: 'courtes',
    titre: 'Des formations courtes',
    intro: 'Un à trois jours sur un sujet précis, ou un cours en ligne pour découvrir la valorisation.',
    formations: [
      {
        titre: 'Le catalogue du Réseau C.U.R.I.E.',
        par: 'Réseau C.U.R.I.E. (certifié Qualiopi)',
        faits: ['Modules d’une journée (6,5 h) ou de deux jours (13 h)', 'Sur place ou à distance, selon la session'],
        ce: 'Du niveau débutant au niveau expert : négociation, passerelles public-privé, transfert de logiciels et de systèmes d’IA, rémunération du transfert, projets européens, maturation, propriété intellectuelle.',
        href: 'https://www.curie.asso.fr/valorisation/les-formations/le-catalogue-de-formations',
      },
      {
        titre: 'MOOC « Innover avec la recherche publique »',
        par: 'Réseau C.U.R.I.E.',
        faits: ['Gratuit et certifiant', 'Dernière session : du 30 novembre au 20 décembre 2026'],
        ce: 'Six séquences : innover, valoriser, protéger, collaborer, transférer, créer une entreprise. Pour chercheurs, doctorants et personnels d’appui à la recherche.',
        href: 'https://www.curie.asso.fr/recherche/sensibilisation-aux-chercheurs/mooc-innover-avec-la-recherche-publique',
      },
      {
        titre: 'Knowledge Transfer Fundamentals',
        par: 'ASTP',
        faits: ['Trois jours','Prochaine session : du 7 au 9 avril 2027, en Sardaigne (Italie) ; 1 290 € pour les membres, 1 940 € sinon', 'Donne 17 points de formation continue pour le RTTP'],
        ce: 'Évaluer une invention, breveter, concéder une licence, négocier, créer et financer une spin-off.',
        href: 'https://astp4kt.eu/events/courses/knowledge-transfer-fundamentals',
      },
      {
        titre: 'L’Académie de l’OMPI, mode d’emploi',
        par: 'Sur ce site',
        faits: [],
        ce: 'Les cours en ligne gratuits de l’Organisation mondiale de la propriété intellectuelle.',
        href: '/ressources/academie-ompi',
        interne: true,
      },
    ],
  },
  {
    id: 'rttp',
    titre: 'Une certification internationale : le RTTP',
    intro:
      'Le RTTP (Registered Technology Transfer Professional) est la seule reconnaissance internationale des professionnels du transfert de technologie. Il est délivré par ATTP ; les membres de l’ASTP peuvent le demander.',
    formations: [
      {
        titre: 'Les conditions pour devenir RTTP',
        par: 'ASTP, article du 10 avril 2026',
        faits: ['Au moins trois ans d’expérience dans le transfert', '60 points de formation continue, obtenus dans des formations reconnues par ATTP', 'Candidatures par vagues ; l’une d’elles fermait le 5 mai 2026'],
        ce: 'Le dossier décrit l’expérience, les compétences et les résultats obtenus : licences, partenariats, créations de spin-off. Un statut « Candidate RTTP » existe aussi.',
        href: 'https://astp4kt.eu/news/rttp-apply-by-5-may-2026-for-global-professional-recognition',
      },
      {
        titre: 'Les formations qui comptent pour le RTTP',
        par: 'ASTP',
        faits: [],
        ce: 'Tous les cours, masterclasses et la conférence annuelle de l’ASTP donnent des points reconnus par ATTP.',
        href: 'https://astp4kt.eu/accreditation',
      },
    ],
  },
];

export const NB_FORMATIONS = VOIES.reduce((n, v) => n + v.formations.length, 0);
