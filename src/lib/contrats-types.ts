/**
 * Les contrats-types et guides officiels (page /ressources/contrats-types).
 * Chaque document a été ouvert sur sa page officielle le 28 novembre 2026.
 */
export interface Doc {
  titre: string;
  editeur: string;
  date: string;
  sert: string;
  fichier: string;
  format: string;
  page: string;
}
export interface Groupe {
  id: string;
  question: string;
  intro: string;
  docs: Doc[];
}

const MESRE = 'https://www.enseignementsup-recherche.gouv.fr/fr/recherche-publique-privee-le-ministere-deploie-des-contrats-types-pour-accelerer-l-innovation-101096';
const INPI_LICENCE = 'https://www.inpi.fr/ressources/propriete-intellectuelle/guide-de-preparation-negociation';

export const GROUPES: Groupe[] = [
  {
    id: 'collaboration',
    question: 'Travailler avec une entreprise sur un projet de recherche',
    intro:
      'Trois modèles du ministère, publiés en mars 2026 pour raccourcir la négociation. Ils ne s’imposent pas aux collaborations en cours ni aux accords-cadres déjà en place.',
    docs: [
      {
        titre: 'Contrat de collaboration de recherche : copropriété des résultats',
        editeur: 'Ministère de l’Enseignement supérieur, de la Recherche et de l’Espace',
        date: 'mars 2026',
        sert: 'Le laboratoire et l’entreprise partagent la propriété des résultats et règlent d’avance leur exploitation.',
        fichier: 'https://www.enseignementsup-recherche.gouv.fr/sites/default/files/2026-03/mod-le-de-contrat-copropri-t-des-r-sultats-39628.docx',
        format: 'Word, 86 Ko',
        page: MESRE,
      },
      {
        titre: 'Contrat de collaboration de recherche : cession des résultats à la société',
        editeur: 'Ministère de l’Enseignement supérieur, de la Recherche et de l’Espace',
        date: 'mars 2026',
        sert: 'L’entreprise devient propriétaire des résultats, contre un prix dont les modalités se choisissent selon le projet.',
        fichier: 'https://www.enseignementsup-recherche.gouv.fr/sites/default/files/2026-03/mod-le-de-contrat-cession-des-r-sultats-39630.docx',
        format: 'Word, 97 Ko',
        page: MESRE,
      },
      {
        titre: 'Contrat de développement : propriété à l’employeur des inventeurs',
        editeur: 'Ministère de l’Enseignement supérieur, de la Recherche et de l’Espace',
        date: 'mars 2026',
        sert: 'Chaque résultat appartient à l’employeur de ceux qui l’ont obtenu : il faut pouvoir identifier qui a apporté quoi.',
        fichier: 'https://www.enseignementsup-recherche.gouv.fr/sites/default/files/2026-03/mod-le-de-contrat-contrat-de-d-veloppement-39632.docx',
        format: 'Word, 99 Ko',
        page: MESRE,
      },
      {
        titre: 'Guide pédagogique des contrats-types',
        editeur: 'Ministère de l’Enseignement supérieur, de la Recherche et de l’Espace',
        date: 'mars 2026',
        sert: 'Les étapes de la contractualisation et les règles à connaître, écrits d’abord pour une entreprise qui collabore pour la première fois avec un laboratoire.',
        fichier: 'https://www.enseignementsup-recherche.gouv.fr/sites/default/files/2026-03/guide-p-dagogique--39634.pdf',
        format: 'PDF, 1,6 Mo',
        page: MESRE,
      },
      {
        titre: 'Mode d’emploi « Les partenariats de recherche entre les PME-ETI et les laboratoires publics »',
        editeur: 'INPI et Association des instituts Carnot',
        date: 'janvier 2025',
        sert: 'Les points à cadrer dans un contrat de R&D entre une PME ou une ETI et un laboratoire.',
        fichier: 'https://www.inpi.fr/inpi-block/download-document?id=20496',
        format: 'PDF, 502 Ko',
        page: 'https://www.inpi.fr/guide-pratique-les-partenariats-de-recherche-entre-les-pme-eti-et-les-laboratoires-publics-mode-d',
      },
    ],
  },
  {
    id: 'confidentialite',
    question: 'Parler d’un résultat avant de signer',
    intro: 'Avant de détailler un résultat non publié à un partenaire, un accord de confidentialité protège l’échange.',
    docs: [
      {
        titre: 'Accords de confidentialité',
        editeur: 'INPI',
        date: 'janvier 2025',
        sert: 'Ce que doit prévoir un accord de confidentialité, avec un exemple.',
        fichier: 'https://www.inpi.fr/inpi-block/download-document?id=20479',
        format: 'PDF, 231 Ko',
        page: INPI_LICENCE,
      },
    ],
  },
  {
    id: 'licence',
    question: 'Concéder une licence, ou créer une start-up',
    intro: 'Pour céder le droit d’exploiter un brevet à une entreprise, en particulier à une start-up issue du laboratoire.',
    docs: [
      {
        titre: 'Contrat de licence d’exploitation de brevet',
        editeur: 'INPI',
        date: 'janvier 2025',
        sert: 'Un exemple de contrat : objet, territoire, sous-licences, conditions financières, durée.',
        fichier: 'https://www.inpi.fr/inpi-block/download-document?id=20476',
        format: 'PDF, 508 Ko',
        page: INPI_LICENCE,
      },
      {
        titre: 'Préparation à la négociation d’un contrat de licence',
        editeur: 'INPI',
        date: 'janvier 2025',
        sert: 'Ce qu’il faut préparer avant de négocier : licence exclusive ou non, territoire, risques de chaque partie.',
        fichier: 'https://www.inpi.fr/inpi-block/download-document?id=20475',
        format: 'PDF, 1 Mo',
        page: INPI_LICENCE,
      },
      {
        titre: 'Du labo à la startup : guide de bonnes pratiques pour la négociation de licence',
        editeur: 'Ministère de l’Enseignement supérieur et de la Recherche',
        date: 'juillet 2025',
        sert: 'Les conditions financières d’une licence entre un établissement et une start-up issue de ses laboratoires, étape par étape.',
        fichier: 'https://www.enseignementsup-recherche.gouv.fr/sites/default/files/2025-07/du-labo-la-startup-guide-de-bonnes-pratiques-pour-la-n-gociation-de-licence-37556.pdf',
        format: 'PDF, 8,6 Mo',
        page: 'https://www.enseignementsup-recherche.gouv.fr/fr/du-labo-la-startup-guide-de-bonnes-pratiques-pour-la-negociation-de-licence-99621',
      },
    ],
  },
  {
    id: 'consortium',
    question: 'Monter un projet à plusieurs partenaires',
    intro:
      'Un accord de consortium est obligatoire dans un projet collaboratif Horizon Europe : au moins trois partenaires de trois pays, signé en principe au plus tard avec la convention de subvention.',
    docs: [
      {
        titre: 'DESCA Horizon Europe 2.0 : modèle d’accord de consortium',
        editeur: 'Commission européenne (agence EISMEA), via l’IP Helpdesk européen',
        date: 'octobre 2025',
        sert: 'Le modèle le plus courant pour les projets Horizon Europe, public-privé et sans secteur particulier.',
        fichier: 'https://intellectual-property-helpdesk.ec.europa.eu/ip-management-and-resources/publications/model-consortium-agreement-desca-horizon-europe-20_en',
        format: 'page de téléchargement',
        page: 'https://www.horizon-europe.gouv.fr/l-accord-de-consortium-30392',
      },
      {
        titre: 'Accord de consortium type (numérique)',
        editeur: 'INPI',
        date: 'janvier 2025',
        sert: 'Un accord type, avec son guide de négociation, pensé pour les PME d’un projet collaboratif dans le numérique.',
        fichier: 'https://www.inpi.fr/inpi-block/download-document?id=20494',
        format: 'PDF, 223 Ko',
        page: 'https://www.inpi.fr/guide-du-consortium-dans-le-numerique',
      },
    ],
  },
];

/** Nombre de documents, affiché sur la page et dans le choix des ressources. */
export const NB_CONTRATS = GROUPES.reduce((n, g) => n + g.docs.length, 0);
