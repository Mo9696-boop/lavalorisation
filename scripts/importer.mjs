/**
 * Import des enregistrements d'organisations.
 *
 * Deux provenances, traitées séparément parce qu'elles n'ont pas la même
 * valeur probante :
 *
 *   A. Listes nationales issues d'une passe de recherche documentaire du
 *      2026-09-02, citant une source de tête identifiable (Réseau des Carnot,
 *      FIT, France 2030, MESR, Pépite France). Les NOMS viennent de cette
 *      passe, pas d'un relevé direct : marqués `a-verifier`, avec la source de
 *      tête à confirmer fiche par fiche.
 *
 *   B. Un tableur transmis par le propriétaire du site. Compilation privée,
 *      sans source primaire : marquée `a-verifier` également, avec le document
 *      cité comme source.
 *
 * Ce que ce script NE FAIT PAS, volontairement :
 *   · aucune donnée personnelle — le tableur contient des noms, fonctions et
 *     adresses e-mail nominatives (69 responsables d'université, 300
 *     investisseurs). Les colonnes concernées sont explicitement rejetées, pas
 *     seulement ignorées : voir COLONNES_INTERDITES.
 *   · aucune donnée de levée de fonds ni de notation : la feuille « Startups »
 *     porte des montants de tours de table et des étoiles de pertinence, deux
 *     choses que le brief exclut. Elle n'est pas importée.
 *   · aucune ville ni région déduite d'un nom. Si le tableur donne un lieu, il
 *     est repris tel quel comme donnée à vérifier ; sinon `null`.
 *
 * Lancer : npm run importer
 */
import { mkdir, writeFile, readdir, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import XLSX from 'xlsx';

const RACINE = new URL('../src/data/organisations/', import.meta.url);
const TABLEUR =
  'C:/Users/moham/Downloads/French Life Science Innovation Ecosystem 2025.xlsx';
const AUJOURDHUI = '2026-09-02';

/* ------------------------------------------------------------------ */
/* Garde-fou : les colonnes qui portent des personnes                  */
/* ------------------------------------------------------------------ */

/**
 * Le garde-fou porte sur ce qu'on EXTRAIT, pas sur ce que le fichier contient.
 *
 * Première version, fausse : elle refusait toute LIGNE comportant une colonne
 * personnelle. Or le tableur en contient partout — le script s'arrêtait donc
 * sur la première ligne, alors que le problème n'est pas que la donnée existe
 * dans le fichier, mais qu'elle entre dans le site.
 *
 * On déclare donc explicitement les colonnes lues, et on vérifie une fois pour
 * toutes qu'aucune n'est personnelle. Ce qui n'est pas dans la liste n'est
 * jamais touché.
 */
const COLONNES_INTERDITES = [
  'People',
  'Email',
  'Email Contact',
  'Nom complet',
  // « Target Roles to Network With » a d'abord figuré ici et a fait échouer
  // l'import. À tort : elle contient des INTITULÉS DE POSTE génériques
  // (« Chargé d'Affaires Entreprises »), pas des personnes. Être imprécis sur
  // ce qu'est une donnée personnelle rend le garde-fou inutilisable — on ne
  // l'importe simplement pas, ce qui n'est pas la même chose que l'interdire.
];

/** Les seules colonnes que l'import a le droit de lire. */
const COLONNES_LUES = ['Category', 'Location (France)', 'Specialization / Focus'];

for (const col of COLONNES_LUES) {
  if (COLONNES_INTERDITES.includes(col)) {
    throw new Error(`La colonne « ${col} » est personnelle : elle ne peut pas être lue.`);
  }
}

/* ------------------------------------------------------------------ */
/* Utilitaires                                                         */
/* ------------------------------------------------------------------ */

const slug = (s) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);

const yamlChaine = (v) =>
  v === null || v === undefined || v === '' ? 'null' : JSON.stringify(String(v));

const yamlListe = (arr, indent = '  ') =>
  arr.length === 0 ? '[]' : '\n' + arr.map((v) => `${indent}- ${v}`).join('\n');

function fiche(o) {
  return `# ${o.entete}
id: ${o.id}
nom: ${yamlChaine(o.nom)}
nom_complet: ${yamlChaine(o.nom_complet ?? null)}
sigle: ${yamlChaine(o.sigle ?? null)}
type: ${o.type}
sous_type: ${o.sous_type ?? 'null'}
section: ${o.section}
statut: active
siren: null
date_creation: null
remplace_par: null
region: ${yamlChaine(o.region ?? null)}
departement: null
ville: ${yamlChaine(o.ville ?? null)}
site_web: null
page_utile: null
email: null
telephone: null
linkedin: null
perimetre: []
stades: ${yamlListe(o.stades ?? [])}
domaines: ${yamlListe((o.domaines ?? []).map((d) => yamlChaine(d)))}
effectif: null
label: ${yamlChaine(o.label ?? null)}
label_valide_jusqu_a: null
chiffres: []
direction: []
sources:
  - ${o.source.url ? `url: ${o.source.url}` : `document: ${yamlChaine(o.source.document)}`}
    titre: ${yamlChaine(o.source.titre)}
    consulte_le: ${AUJOURDHUI}
derniere_verification: null
statut_donnees: a-verifier
tier: ${o.tier}
notes: ${yamlChaine(o.notes ?? null)}
`;
}

/* ------------------------------------------------------------------ */
/* A. Listes nationales                                                */
/* ------------------------------------------------------------------ */

const NOTE_RECHERCHE =
  'Nom relevé lors d’une passe de recherche documentaire du 2026-09-02. ' +
  'La liste de tête est citée en source ; chaque fiche reste à confirmer ' +
  'individuellement (site propre, SIREN, ville, page utile).';

const CARNOT = [
  '3BCAR', 'AgriFood Transition', 'AP-HP', 'ARTS', 'CALYM', 'CEA LETI', 'CEA LIST',
  'Cetim', 'Chimie Balard Cirimat', "Clim'adapt", 'Cognition', 'Curie Cancer',
  'Eau & Environnement', 'Énergies du futur', 'ESP', 'France Futur Élevage', 'I2C',
  'Icéel', 'IFPEN Ressources Énergétiques', 'IFPEN Transports Énergie', 'Imagine',
  'Ingénierie@Lyon', 'Inria', 'Institut du Cerveau', 'IPGG Microfluidique', 'ISIFoR',
  'LSI', 'M.I.N.E.S', 'MECD', 'MERS', 'MICA', 'OPALE', 'Pasteur MS', 'Plant2Pro',
  'PolyNat', 'Qualiment', 'STAR', 'Télécom & Société numérique', 'Voir et Entendre',
];

const IRT = [
  ['IRT NanoElec', 'nanoélectronique', 'Auvergne-Rhône-Alpes'],
  ['IRT Jules Verne', 'technologies avancées de production', 'Pays de la Loire'],
  ['IRT Bioaster', 'microbiologie', 'Auvergne-Rhône-Alpes'],
  ['IRT b<>com', "numérique et technologies de l'image", 'Bretagne'],
  ['IRT SystemX', 'ingénierie numérique des systèmes', 'Île-de-France'],
  ['IRT Railenium', 'systèmes et infrastructures ferroviaires', 'Hauts-de-France'],
  ['IRT M2P', 'matériaux, métallurgie et procédés', 'Grand Est'],
  ['IRT Saint-Exupéry', 'aéronautique, espace et systèmes embarqués', 'Occitanie'],
];

const ITE = [
  'EFFICACITY', 'France Energies Marines', 'INES.2S', 'IPVF',
  'NOBATEK/INEF4', 'SuperGrid Institute', 'VEDECOM',
];

const BIOCLUSTERS = [
  ['Paris Saclay Cancer Cluster', 'Villejuif', 'oncologie'],
  ['Brain & Mind', 'Paris', 'santé mentale, troubles sensoriels, neuropsychiatrie'],
  ['Marseille Immunology Biocluster', 'Marseille', 'immunologie'],
  ['BCF2I', 'Lyon', 'infectiologie'],
  ['Genother', 'Évry Paris-Saclay', 'thérapie génique'],
];

const PEPITE = [
  '3EF', 'A2U', 'Antilles', 'BeeLYS', 'BFC', 'Bretagne', 'Centre-Val de Loire',
  'Champagne-Ardenne', 'Clermont Auvergne', 'Corse', 'CréaJ IDF', 'CY Entreprendre',
  'ECA', 'ECRIN', 'Etena', 'Guyane', 'HESAM Entreprendre', 'Lille Hauts-de-France',
  'LR', 'Mayotte', 'Nord-Aquitain', 'Normandie', 'Nouvelle-Calédonie', 'oZ er',
  'PACA-EST', 'Pays de la Loire', 'Peel', 'PEIPS', 'PON', 'Provence', 'PSL',
  'Réunion', 'Sorbonne Université',
];

// 24 lauréats + 5 en phase d'amorçage = 29. La distinction est conservée : elle
// est réelle et l'effacer donnerait une fausse homogénéité.
const PUI = [
  ['BLUEBOX', 'Bretagne', null, 'laureat'],
  ['Campus InnoV', 'Bretagne', 'Rennes', 'laureat'],
  ['FITInnovE', 'Auvergne-Rhône-Alpes', 'Grenoble', 'laureat'],
  ['Innovation Alliance', 'Île-de-France', 'Paris-Saclay', 'laureat'],
  ['IP3', 'Île-de-France', null, 'laureat'],
  ['PUI de Montpellier', 'Occitanie', 'Montpellier', 'laureat'],
  ['LOIRE VALLEY INNOV', 'Centre-Val de Loire', 'Tours', 'laureat'],
  ['L-VoRTEKS', 'Hauts-de-France', 'Lille', 'laureat'],
  ["Med'Innov", "Provence-Alpes-Côte d'Azur", 'Nice', 'laureat'],
  ['OpenCampusInnov', 'Nouvelle-Aquitaine', 'La Rochelle', 'laureat'],
  ['PUI Normandie', 'Normandie', null, 'laureat'],
  ['POLARIS', 'Grand Est', 'Nancy', 'laureat'],
  ['Pôle PSL Innovation', 'Île-de-France', 'Paris', 'laureat'],
  ['PREDICT', 'Pays de la Loire', 'Angers', 'laureat'],
  ['PUI ASU', 'Île-de-France', 'Paris', 'laureat'],
  ['PUI CAP I-TERR', 'Auvergne-Rhône-Alpes', 'Clermont-Ferrand', 'laureat'],
  ['PUI Nantes Université', 'Pays de la Loire', 'Nantes', 'laureat'],
  ['PUI Provence', "Provence-Alpes-Côte d'Azur", 'Aix-Marseille', 'laureat'],
  ['PUI@Bordeaux', 'Nouvelle-Aquitaine', 'Bordeaux', 'laureat'],
  ['PUI-A', 'Grand Est', 'Strasbourg', 'laureat'],
  ['Sud Aquitaine Innovation', 'Nouvelle-Aquitaine', 'Pau', 'laureat'],
  ['Université Toulouse Innovation', 'Occitanie', 'Toulouse', 'laureat'],
  ['VALIOTECH', 'La Réunion', null, 'laureat'],
  ['Valo Cité', 'Île-de-France', 'Paris', 'laureat'],
  ['Cytransfer', 'Île-de-France', 'Cergy', 'amorcage'],
  ['IMPULSE', 'Auvergne-Rhône-Alpes', 'Lyon', 'amorcage'],
  ['InnoRem', 'Grand Est', 'Reims', 'amorcage'],
  ['PUI-BFC', 'Bourgogne-Franche-Comté', null, 'amorcage'],
  ['Seville', 'Île-de-France', null, 'amorcage'],
];

const SERVICES = [
  ['CNRS Innovation', 'Paris', 'Île-de-France', 'Structure nationale de valorisation et de transfert du CNRS.'],
  ['Inserm Transfert', 'Paris', 'Île-de-France', "Filiale de valorisation et de transfert de l'Inserm."],
  ['INRAE Transfert', 'Paris', 'Île-de-France', "Filiale de valorisation d'INRAE."],
];

/* ------------------------------------------------------------------ */
/* Construction                                                        */
/* ------------------------------------------------------------------ */

const fiches = [];

const src = (url, titre) => ({ url, document: null, titre });
const srcDoc = (titre) => ({
  url: null,
  document: 'French Life Science Innovation Ecosystem 2025.xlsx',
  titre,
});

for (const nom of CARNOT) {
  fiches.push({
    entete: 'Institut Carnot — liste nationale du Réseau des Carnot (39 instituts).',
    id: `carnot-${slug(nom)}`,
    nom,
    type: 'carnot',
    section: 'valorisation',
    label: 'Institut Carnot',
    stades: ['recherche', 'maturation'],
    source: src('https://www.lereseaudescarnot.fr/', 'Les instituts Carnot — Réseau des Carnot'),
    tier: 1,
    notes: NOTE_RECHERCHE,
  });
}

for (const [nom, domaine, region] of IRT) {
  fiches.push({
    entete: "Institut de Recherche Technologique — liste FIT (8 IRT).",
    id: `irt-${slug(nom.replace(/^IRT /, ''))}`,
    nom,
    type: 'irt',
    section: 'valorisation',
    region,
    domaines: [domaine],
    stades: ['maturation', 'industrialisation'],
    source: src('https://www.fit-instituts.fr/', 'Les IRT — French Institutes of Technology'),
    tier: 2,
    notes: NOTE_RECHERCHE,
  });
}

for (const nom of ITE) {
  fiches.push({
    entete: "Institut pour la Transition Énergétique — liste FIT (7 ITE).",
    id: `ite-${slug(nom)}`,
    nom,
    type: 'ite',
    section: 'valorisation',
    stades: ['maturation', 'industrialisation'],
    source: src('https://www.fit-instituts.fr/', 'Les ITE — French Institutes of Technology'),
    tier: 2,
    notes:
      NOTE_RECHERCHE +
      " Les anciennes listes ANR comportent davantage de noms (IDEEL, PIVERT, IFMAS, Géodénergies) : ce sont des générations antérieures du PIA, à ne pas confondre avec les ITE actuels.",
  });
}

for (const [nom, ville, domaine] of BIOCLUSTERS) {
  fiches.push({
    entete: 'Biocluster France 2030 (5 bioclusters de dimension mondiale).',
    id: `biocluster-${slug(nom)}`,
    nom,
    type: 'biocluster',
    section: 'valorisation',
    ville,
    domaines: [domaine],
    stades: ['recherche', 'maturation', 'creation-amorcage'],
    source: src('https://www.info.gouv.fr/france-2030', 'Bioclusters — France 2030'),
    tier: 1,
    notes: NOTE_RECHERCHE,
  });
}

for (const nom of PEPITE) {
  fiches.push({
    entete: 'PEPITE — réseau national (33 pôles).',
    id: `pepite-${slug(nom)}`,
    nom: `Pépite ${nom}`,
    type: 'pepite',
    section: 'valorisation',
    stades: ['incubation', 'creation-amorcage'],
    source: src('https://www.pepite-france.fr/', 'Le réseau Pépite France'),
    tier: 2,
    notes: NOTE_RECHERCHE,
  });
}

for (const [nom, region, ville, phase] of PUI) {
  fiches.push({
    entete:
      "Pôle Universitaire d'Innovation — sélection MESR de 2023 (24 lauréats + 5 en amorçage).",
    id: `pui-${slug(nom)}`,
    nom,
    type: 'pui',
    section: 'valorisation',
    region,
    ville,
    stades: ['detection-protection', 'maturation', 'creation-amorcage'],
    source: src(
      'https://www.enseignementsup-recherche.gouv.fr/fr/poles-universitaires-d-innovation-24-projets-laureats-et-5-projets-complementaires-finances-pour-une-91733',
      "Pôles universitaires d'innovation : projets lauréats — MESR",
    ),
    tier: 1,
    notes:
      NOTE_RECHERCHE +
      (phase === 'amorcage'
        ? ' Projet financé en phase d’amorçage, distinct des 24 lauréats.'
        : ' Projet lauréat de la sélection 2023.'),
  });
}

for (const [nom, ville, region, note] of SERVICES) {
  fiches.push({
    entete: 'Structure nationale de valorisation d’un organisme de recherche.',
    id: `service-${slug(nom)}`,
    nom,
    type: 'service-valorisation',
    section: 'valorisation',
    ville,
    region,
    stades: ['detection-protection', 'maturation', 'creation-amorcage'],
    source: src('https://www.curie.asso.fr/', 'Réseau C.U.R.I.E. — organisation de la valorisation'),
    tier: 2,
    notes: `${note} ${NOTE_RECHERCHE}`,
  });
}

/* ------------------------------------------------------------------ */
/* B. Le tableur — structures uniquement                               */
/* ------------------------------------------------------------------ */

/** Catégories du tableur → type du schéma. `null` = ligne ignorée. */
const TYPE_PAR_CATEGORIE = {
  'Bio-Incubator': 'incubateur',
  'Bio-Park': 'incubateur',
  Incubator: 'incubateur',
  'Coworking Lab': 'incubateur',
  'Open Lab': 'incubateur',
  Technopole: 'incubateur',
  'Cluster/Incubator': 'incubateur',
  Accelerator: 'accelerateur',
  'Startup Studio': 'accelerateur',
  Consulting: 'cabinet-conseil',
  'Funding Consulting': 'cabinet-conseil',
  Regulatory: 'cabinet-conseil',
  'Tech / Consulting': 'cabinet-conseil',
  'Tech Transfer (National)': 'service-valorisation',
  'Tech Transfer (Hospital)': 'service-valorisation',
  'Tech Transfer (Institute)': 'service-valorisation',
};

const SECTION_PAR_TYPE = {
  incubateur: 'incubateurs',
  accelerateur: 'incubateurs',
  'cabinet-conseil': 'innovation',
  'service-valorisation': 'valorisation',
};

const SOUS_TYPE_CONSEIL = {
  Consulting: 'innovation',
  'Funding Consulting': 'financement-public',
  Regulatory: 'life-science',
  'Tech / Consulting': 'innovation',
};

if (existsSync(TABLEUR)) {
  const wb = XLSX.readFile(TABLEUR);
  const vus = new Set(fiches.map((f) => f.id));
  let ignorees = 0;

  for (const feuille of ['Innovation and tech transfer', 'Incubators']) {
    const lignes = XLSX.utils.sheet_to_json(wb.Sheets[feuille], { defval: null });
    const cleNom = Object.keys(lignes[0])[0];

    for (const ligne of lignes) {
      // On ne lit QUE le nom de la structure et les colonnes autorisées.
      const nom = ligne[cleNom];
      const categorie = ligne['Category'];
      if (!nom || !categorie) continue;

      // Les catégories « Consulting (…) » du premier onglet portent leur
      // spécialité entre parenthèses : on ramène à la clé de base.
      const base = categorie.startsWith('Consulting') ? 'Consulting' : categorie;
      const type = TYPE_PAR_CATEGORIE[base];
      if (!type) {
        ignorees++;
        continue;
      }

      const id = `${type}-${slug(nom)}`;
      if (vus.has(id)) continue;
      vus.add(id);

      const [categorieLue, lieu, specialite] = COLONNES_LUES.map((c) => ligne[c]);
      void categorieLue;
      fiches.push({
        entete: `Structure relevée dans un tableur transmis par le propriétaire du site. Compilation privée sans source primaire : à confirmer.`,
        id,
        nom: String(nom).trim(),
        type,
        sous_type: type === 'cabinet-conseil' ? (SOUS_TYPE_CONSEIL[base] ?? null) : null,
        section: SECTION_PAR_TYPE[type],
        // Le lieu est repris tel quel, jamais normalisé en région : « Paris-Saclay »
        // ou « Sophia/Paris » ne sont pas des villes administratives.
        ville: lieu,
        domaines: specialite ? [String(specialite).trim()] : [],
        stades: [],
        source: srcDoc(`Feuille « ${feuille} »`),
        tier: 3,
        notes:
          'Aucune source primaire : ni site officiel, ni liste institutionnelle. ' +
          'À confirmer avant publication comme donnée fiable.',
      });
    }
  }
  console.log(`Tableur : ${ignorees} lignes ignorées (catégorie non mappée ou hors périmètre).`);
} else {
  console.log('Tableur introuvable — import limité aux listes nationales.');
}

/* ------------------------------------------------------------------ */
/* Écriture                                                            */
/* ------------------------------------------------------------------ */

await mkdir(RACINE, { recursive: true });

// Les fiches SATT sont relevées à la main sur satt.fr : on ne les écrase pas.
const existants = (await readdir(RACINE)).filter((f) => f.endsWith('.yaml'));
const aGarder = existants.filter((f) => f.startsWith('satt-'));
for (const f of existants) {
  if (!aGarder.includes(f)) await rm(new URL(f, RACINE));
}

for (const f of fiches) {
  await writeFile(new URL(`${f.id}.yaml`, RACINE), fiche(f), 'utf8');
}

const parType = {};
for (const f of fiches) parType[f.type] = (parType[f.type] ?? 0) + 1;

console.log(`\n${fiches.length} fiches écrites (+ ${aGarder.length} SATT conservées).`);
console.log('\nPar type :');
for (const [t, n] of Object.entries(parType).sort((a, b) => b[1] - a[1])) {
  console.log(`  ${String(n).padStart(4)}  ${t}`);
}
console.log('\nAucune donnée personnelle importée : les colonnes de contacts nominatifs');
console.log('sont explicitement rejetées, et la feuille « Startups » (montants de');
console.log('levées, notation par étoiles) n’est pas importée.');
