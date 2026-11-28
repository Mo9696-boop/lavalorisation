/**
 * Où trouver un partenaire ou une technologie (page /ressources/trouver-un-partenaire,
 * 2026-11-28). Une page qui oriente : elle ne recopie aucune annonce.
 * Pages officielles lues le 28 novembre 2026 :
 *  - een.ec.europa.eu : la base « Partnering opportunities » (filtres par type
 *    de profil, de partenaire, de partenariat, stade de développement) et la
 *    carte des points de contact en France ; l'article de blog du 29 septembre
 *    2026 dit que l'appui du réseau est gratuit pour les PME. Le site national
 *    een-france.fr montrait une vérification anti-robot : non lu, non cité.
 *  - tech-365.fr : place de marché du Réseau SATT, sur abonnement annuel,
 *    « plus de 800 références (Technologies, Start Ups, Plateformes) ».
 */

export interface Piste {
  titre: string;
  /** Qui tient le service. */
  par: string | null;
  /** Gratuit, payant, ou page du site. */
  acces: string;
  ce: string;
  href: string;
  /** true : une page de LaValorisation.com. */
  interne?: boolean;
}
export interface Besoin {
  id: string;
  question: string;
  pistes: Piste[];
}

export const BESOINS: Besoin[] = [
  {
    id: 'europe',
    question: 'Je cherche une entreprise partenaire, en France ou en Europe',
    pistes: [
      {
        titre: 'Enterprise Europe Network : les offres de partenariat',
        par: 'Commission européenne (agence EISMEA)',
        acces: 'Consultation libre ; appui gratuit pour les PME',
        ce: 'Une base d’offres et de demandes de technologie, de demandes de R&D et d’offres commerciales, à filtrer notamment par type de partenaire (université, institut de recherche…) et par stade de développement.',
        href: 'https://een.ec.europa.eu/partnering-opportunities',
      },
      {
        titre: 'Les points de contact du réseau en France',
        par: 'Enterprise Europe Network',
        acces: 'Carte des contacts',
        ce: 'Les membres du réseau dans de nombreuses villes de France, pour être accompagné dans une recherche de partenaire.',
        href: 'https://een.ec.europa.eu/local-contact-points/fr',
      },
    ],
  },
  {
    id: 'technologie',
    question: 'Je cherche une technologie de la recherche publique à exploiter',
    pistes: [
      {
        titre: 'Tech-365 : la place de marché du Réseau SATT',
        par: 'Réseau SATT',
        acces: 'Payant : abonnement annuel',
        ce: 'Plus de 800 références issues de la recherche publique (technologies, start-up, plateformes), qualifiées par une SATT ou un autre organisme de transfert, avec un accompagnement par des experts.',
        href: 'https://tech-365.fr/',
      },
      {
        titre: 'Les SATT',
        par: null,
        acces: 'Sur ce site',
        ce: 'Chaque SATT avec sa ville ; sa fiche mène à son site.',
        href: '/ecosysteme/acteurs-regionaux/satt',
        interne: true,
      },
      {
        titre: 'Les structures de transfert des organismes nationaux',
        par: null,
        acces: 'Sur ce site',
        ce: 'CNRS Innovation, Inserm Transfert, INRAE Transfert… : la fiche de chaque structure, avec son site.',
        href: '/ecosysteme/organismes-nationaux',
        interne: true,
      },
      {
        titre: 'Google Patents, mode d’emploi',
        par: null,
        acces: 'Sur ce site',
        ce: 'Chercher les brevets d’un domaine : chacun indique son titulaire, pour savoir à quelle structure s’adresser.',
        href: '/ressources/google-patents',
        interne: true,
      },
    ],
  },
  {
    id: 'laboratoire',
    question: 'Je cherche un laboratoire pour un projet de recherche',
    pistes: [
      {
        titre: 'Les instituts Carnot',
        par: null,
        acces: 'Sur ce site',
        ce: 'Des laboratoires labellisés pour la recherche menée avec des entreprises, avec leur ville et leurs secteurs.',
        href: '/ecosysteme/transfert-applique/instituts-carnot',
        interne: true,
      },
      {
        titre: 'scanR, mode d’emploi',
        par: null,
        acces: 'Sur ce site',
        ce: 'Les laboratoires qui publient sur un sujet, et leurs établissements.',
        href: '/ressources/scanr',
        interne: true,
      },
      {
        titre: 'Plug in labs',
        par: null,
        acces: 'Sur ce site',
        ce: 'Un annuaire en ligne, par mots-clés, des laboratoires et plateformes de recherche publique : Ouest, Paris-Saclay, Lorraine, Hauts-de-France, Réunion.',
        href: '/organisation/organisme-plug-in-labs',
        interne: true,
      },
    ],
  },
];

/** Nombre de pistes, affiché dans le choix des ressources. */
export const NB_PISTES = BESOINS.reduce((n, b) => n + b.pistes.length, 0);
