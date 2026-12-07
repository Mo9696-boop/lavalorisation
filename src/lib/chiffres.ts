/**
 * La valorisation de la recherche en chiffres (page /ressources/chiffres,
 * 2026-12-07). Chaque chiffre a été lu sur sa page officielle le 7 décembre
 * 2026, citation exacte à l'appui (vérification du jour). Écartés faute de
 * source primaire : les dépôts CEA et Inserm 2025 (pages secondaires
 * seulement), le total des demandes 2025 de l'OEB (deux valeurs différentes
 * sur deux pages de l'OEB), les chiffres Bpifrance relayés par la presse.
 */

export interface Source {
  titre: string;
  url: string;
  date: string;
}
export interface Chiffre {
  valeur: string;
  unite?: string;
  libelle: string;
  precision?: string;
  source: Source;
}

const SATT: Source = {
  titre: 'Réseau SATT, résultats au 1er janvier 2026',
  url: 'https://www.satt.fr/wp-content/uploads/2026/03/ReseauSATT_Communique_Resultats_01.2026.pdf',
  date: '31 mars 2026',
};
const COUR: Source = {
  titre: 'Cour des comptes, « Les partenariats entre la recherche publique et les entreprises »',
  url: 'https://www.ccomptes.fr/fr/publications/les-partenariats-entre-la-recherche-publique-et-les-entreprises',
  date: '27 juillet 2026',
};
const MESRE_STARTUPS: Source = {
  titre: 'Ministère, liste des entreprises innovantes issues de l’ESR',
  url: 'https://www.enseignementsup-recherche.gouv.fr/fr/le-mesre-publie-une-liste-des-pres-de-4-600-entreprises-innovantes-issues-de-l-esr-100807',
  date: '20 janvier 2026',
};
export const OEB_SPINOFFS: Source = {
  titre: 'Office européen des brevets, « Europe’s technology transfer landscape » (p. 52)',
  url: 'https://link.epo.org/web/publications/studies/en-europes-technology-transfer-landscape.pdf',
  date: 'octobre 2026',
};
const INPI_OEB: Source = {
  titre: 'INPI, classement 2025 des demandes de brevets à l’OEB',
  url: 'https://www.inpi.fr/a-la-une/classement-2025-des-demandes-de-brevets-loeb',
  date: '23 mars 2026',
};
const CNRS: Source = {
  titre: 'CNRS, communiqué « Transfert de technologies : le CNRS confirme son leadership » (données de l’OEB)',
  url: 'https://www.cnrs.fr/fr/presse/transfert-de-technologies-le-cnrs-confirme-son-leadership-parmi-les-institutions-de',
  date: '21 octobre 2026',
};
const ILAB: Source = {
  titre: 'Ministère, cérémonie 2026 des concours d’innovation de l’État',
  url: 'https://www.enseignementsup-recherche.gouv.fr/fr/france-2030-109-laureats-recompenses-lors-de-la-ceremonie-2026-des-concours-d-innovation-de-l-etat-104221',
  date: '16 septembre 2026',
};

/** Les chiffres en tête de page. */
export const UNE: Chiffre[] = [
  { valeur: '1,7', unite: 'Md€ par an', libelle: 'de soutien direct de l’État aux partenariats entre recherche publique et entreprises', precision: 'Moyenne 2014-2024, avec un point haut de 3 Md€ en 2024.', source: COUR },
  { valeur: '15-20 %', libelle: 'seulement des entreprises innovantes confient une partie de leur R&D à la recherche publique', source: COUR },
  { valeur: '≈ 100', unite: 'par an', libelle: 'spin-off créées à partir d’un résultat de la recherche publique', precision: 'Estimation du ministère ; près de 900 référencées depuis 2012.', source: MESRE_STARTUPS },
  { valeur: '2e', unite: 'en Europe', libelle: 'la France, pour les demandes de brevet européen : 10 932 en 2025, 6e rang mondial', source: INPI_OEB },
];

/** Le Réseau SATT depuis 2012 (sans lien de cause entre les lignes). */
export const SATT_BARRES = {
  source: SATT,
  lignes: [
    { libelle: 'Projets de recherche détectés et analysés', valeur: 21280 },
    { libelle: 'Brevets prioritaires déposés', valeur: 4650 },
    { libelle: 'Licences d’exploitation signées avec des entreprises', valeur: 2357 },
    { libelle: 'Start-up créées', valeur: 987 },
  ],
  notes: ['Les start-up créées ont levé 4,4 milliards d’euros et créé 7 400 emplois.', '45 % des licences profitent à des PME et ETI.'],
};

/** Spin-off « actives en brevets » : les trois premiers pays d'Europe. */
export const SPINOFFS_EUROPE = {
  source: OEB_SPINOFFS,
  pays: [
    { nom: 'Royaume-Uni', valeur: 723 },
    { nom: 'France', valeur: 633, accent: true },
    { nom: 'Allemagne', valeur: 482 },
  ],
  avertissement: 'Spin-off ayant déposé des brevets, recensées par l’OEB : le rapport précise que ce n’est pas un classement complet des pays.',
};

/** D'autres repères, en tuiles. */
export const REPERES: Chiffre[] = [
  { valeur: '729', libelle: 'demandes de brevet européen déposées par le CNRS en 2025, premier organisme public de recherche européen', source: CNRS },
  { valeur: '39', libelle: 'instituts Carnot en 2024, pour 0,6 Md€ de recettes de recherche sous contrat', source: COUR },
  { valeur: '5 550', libelle: 'thèses CIFRE en cours en 2025, menées avec une entreprise', source: COUR },
  { valeur: '69', libelle: 'lauréats du concours i-Lab 2026, sur 569 candidatures, pour 25 M€ de soutien', source: ILAB },
];

export const SOURCE_STARTUPS = MESRE_STARTUPS;
