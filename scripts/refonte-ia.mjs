/*
 * Migration unique : aligne les données sur l'architecture de navigation
 * (cartographie_valorisation_recherche_france.pdf, 6 categories).
 *
 * Trois operations, toutes tracables :
 *  1. Fusion des doublons crees par l'importeur sur des fiches ecrites a la main.
 *  2. Retypage : les organismes nationaux, IHU et CHU etaient tous ranges sous
 *     `service-valorisation`, ce qui les rendait invisibles dans la nouvelle
 *     arborescence.
 *  3. Creation des fiches manquantes, citees sur le PDF transmis — donc
 *     `a-verifier`, jamais `complet`. Seul le NOM vient de la source.
 */
import { readFile, writeFile, unlink, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const DOSSIER = fileURLToPath(new URL('../src/data/organisations/', import.meta.url));
const lire = async (f) => readFile(join(DOSSIER, f), 'utf8');
const ecrire = (f, t) => writeFile(join(DOSSIER, f), t, 'utf8');
const existe = async (f) => (await readdir(DOSSIER)).includes(f);

const journal = [];

/* --- 1. Doublons -------------------------------------------------------
 * CNRS Innovation et Inserm Transfert existaient deux fois : une fiche ecrite
 * a la main (liste de tete citee) et une fiche issue du tableur. On garde la
 * premiere, mais on lui GREFFE la source du tableur : supprimer le doublon ne
 * doit pas faire disparaitre une provenance. */
const DOUBLONS = [
  { garder: 'service-cnrs-innovation.yaml', jeter: 'service-valorisation-cnrs-innovation.yaml' },
  { garder: 'service-inserm-transfert.yaml', jeter: 'service-valorisation-inserm-transfert.yaml' },
];
for (const { garder, jeter } of DOUBLONS) {
  if (!(await existe(jeter))) continue;
  let t = await lire(garder);
  t = t.replace(
    /^derniere_verification:/m,
    `  - document: "French Life Science Innovation Ecosystem 2025.xlsx"\n    titre: "Feuille « Innovation and tech transfer »"\n    consulte_le: 2026-09-02\nderniere_verification:`,
  );
  await ecrire(garder, t);
  await unlink(join(DOSSIER, jeter));
  journal.push(`fusion   ${jeter} -> ${garder}`);
}

/* --- 2. Retypage -------------------------------------------------------- */
const RETYPAGE = {
  'service-cnrs-innovation.yaml': 'onr',
  'service-inserm-transfert.yaml': 'onr',
  'service-inrae-transfert.yaml': 'onr',
  'service-valorisation-cea-tech.yaml': 'onr',
  'service-valorisation-inria.yaml': 'onr',
  'service-valorisation-ihu-ican.yaml': 'ihu',
  'service-valorisation-ihu-strasbourg.yaml': 'ihu',
  'service-valorisation-ap-hp-ddrci.yaml': 'chu',
  'service-valorisation-hcl-innovation.yaml': 'chu',
};
for (const [f, type] of Object.entries(RETYPAGE)) {
  if (!(await existe(f))) continue;
  const t = await lire(f);
  const neuf = t.replace(/^type: .*$/m, `type: ${type}`);
  if (neuf !== t) {
    await ecrire(f, neuf);
    journal.push(`retype   ${f} -> ${type}`);
  }
}

/* --- 3. Fiches manquantes ----------------------------------------------
 * Le PDF nomme des exemples pour chaque categorie. Ces noms sont repris
 * verbatim ; tout le reste reste null. Le PDF est une synthese transmise, pas
 * un registre officiel : d'ou `a-verifier` et `derniere_verification: null`. */
const PDF = 'cartographie_valorisation_recherche_france.pdf';
const NOUVELLES = [
  ['onr-cnes-tech', 'CNES Tech', 'onr', 'valorisation', ['maturation', 'creation-amorcage']],
  ['filiale-insavalor', 'INSAVALOR', 'filiale-valorisation', 'valorisation', ['detection-protection', 'maturation']],
  ['filiale-sorbonne-universite-developpement', 'Sorbonne Université Développement', 'filiale-valorisation', 'valorisation', ['detection-protection', 'maturation']],
  ['ihu-liryc', 'IHU Liryc', 'ihu', 'valorisation', ['recherche', 'maturation']],
  ['ihu-mediterranee-infection', 'IHU Méditerranée Infection', 'ihu', 'valorisation', ['recherche', 'maturation']],
  ['chu-girci-auvergne-rhone-alpes', 'GIRCI Auvergne-Rhône-Alpes', 'chu', 'valorisation', ['recherche']],
  ['critt-ctipc', 'CTIPC', 'critt', 'valorisation', ['industrialisation']],
  ['critt-materiaux', 'CRITT Matériaux', 'critt', 'valorisation', ['industrialisation']],
  ['critt-agroalimentaire', 'CRITT Agroalimentaire', 'critt', 'valorisation', ['industrialisation']],
  ['technopole-lyonbiopole', 'Lyonbiopôle', 'technopole', 'valorisation', ['incubation', 'creation-amorcage']],
  ['technopole-systematic-paris-region', 'Systematic Paris-Region', 'technopole', 'valorisation', ['incubation']],
  ['technopole-axelera', 'Axelera', 'technopole', 'valorisation', ['incubation']],
  ['organisme-reseau-curie', 'Réseau C.U.R.I.E.', 'organisme', 'valorisation', []],
  ['organisme-bpifrance', 'Bpifrance', 'organisme', 'financement', ['creation-amorcage', 'incubation']],
  ['organisme-plug-in-labs', 'Plug-In Labs', 'organisme', 'valorisation', []],
];

for (const [id, nom, type, section, stades] of NOUVELLES) {
  const f = `${id}.yaml`;
  if (await existe(f)) {
    journal.push(`existe   ${f} (inchange)`);
    continue;
  }
  const listeStades = stades.length ? stades.map((s) => `  - ${s}`).join('\n') : '';
  await ecrire(
    f,
    `# Nom releve verbatim dans le document transmis « ${PDF} ».
# Ce document est une synthese, pas un registre officiel : la fiche reste
# a verifier et aucun autre champ n'est renseigne.
id: ${id}
nom: "${nom}"
nom_complet: null
sigle: null
type: ${type}
sous_type: null
section: ${section}
statut: active
siren: null
date_creation: null
remplace_par: null
region: null
departement: null
ville: null
site_web: null
page_utile: null
email: null
telephone: null
linkedin: null
perimetre: []
stades:${stades.length ? '\n' + listeStades : ' []'}
domaines: []
effectif: null
label: null
label_valide_jusqu_a: null
chiffres: []
direction: []
sources:
  - document: "${PDF}"
    titre: "Cartographie ecosystemique de la valorisation de la recherche en France"
    consulte_le: 2026-09-04
derniere_verification: null
statut_donnees: a-verifier
tier: 1
notes: "Seul le nom est atteste, par un document de synthese transmis. Site, ville, SIREN et perimetre restent a confirmer sur la source primaire de l'organisation."
`,
  );
  journal.push(`cree     ${f}`);
}

const total = (await readdir(DOSSIER)).filter((f) => f.endsWith('.yaml')).length;
console.log(journal.join('\n'));
console.log(`\n${total} fiches au total.`);
