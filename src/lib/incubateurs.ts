/**
 * Les zones et les thèmes des incubateurs.
 *
 * Source unique : la cartographie transmise par le propriétaire du site. Deux
 * colonnes en sortent — « Région / zone » et le titre du tableau dont la ligne
 * provient. Les deux sont recopiées ICI mot pour mot, car ce sont elles qui
 * décident du rangement : une reformulation, et une structure changerait de
 * zone sans que personne ne s'en aperçoive.
 *
 * L'annuaire est rangé par ZONE, parce que c'est la question qu'on se pose en
 * premier — qui fait ça près de chez moi. Le thème, lui, ne structure pas la
 * page : il filtre. Une même structure relève souvent de plusieurs thèmes
 * (jusqu'à cinq dans cette cartographie), et un rangement par thème l'aurait
 * donc affichée plusieurs fois.
 */

export interface Zone {
  /** Clé stable : sert d'attribut HTML et d'identifiant de volet. */
  cle: string;
  nom: string;
  /** Intitulés « Région / zone » EXACTS de la cartographie. */
  valeurs: string[];
}

export interface Theme {
  cle: string;
  label: string;
  /** Titres de tableau EXACTS. Deux familles en portent deux variantes. */
  titres: string[];
}

/*
 * « National » d'abord : ces réseaux couvrent tout le territoire, et les
 * chercher dans une région serait absurde. Puis les régions par ordre
 * alphabétique — on cherche un nom de région, pas un classement par taille.
 * L'outre-mer ferme la liste en un seul groupe : la cartographie en fait
 * elle-même une famille, et huit rubriques d'une seule ligne seraient huit
 * clics pour rien.
 */
export const ZONES: Zone[] = [
  { cle: 'national', nom: 'Réseaux nationaux', valeurs: ['National'] },
  /* Rempli par zoneDe() pour les intitulés « Région A / Région B ». */
  { cle: 'plusieurs-regions', nom: 'Plusieurs régions', valeurs: [] },
  {
    cle: 'auvergne-rhone-alpes',
    nom: 'Auvergne-Rhône-Alpes',
    valeurs: ['Auvergne-Rhône-Alpes'],
  },
  {
    cle: 'bourgogne-franche-comte',
    nom: 'Bourgogne-Franche-Comté',
    valeurs: ['Bourgogne-Franche-Comté'],
  },
  { cle: 'bretagne', nom: 'Bretagne', valeurs: ['Bretagne'] },
  { cle: 'centre-val-de-loire', nom: 'Centre-Val de Loire', valeurs: ['Centre-Val de Loire'] },
  { cle: 'corse', nom: 'Corse', valeurs: ['Corse'] },
  { cle: 'grand-est', nom: 'Grand Est', valeurs: ['Grand Est'] },
  { cle: 'hauts-de-france', nom: 'Hauts-de-France', valeurs: ['Hauts-de-France'] },
  { cle: 'ile-de-france', nom: 'Île-de-France', valeurs: ['Île-de-France'] },
  { cle: 'normandie', nom: 'Normandie', valeurs: ['Normandie'] },
  { cle: 'nouvelle-aquitaine', nom: 'Nouvelle-Aquitaine', valeurs: ['Nouvelle-Aquitaine'] },
  { cle: 'occitanie', nom: 'Occitanie', valeurs: ['Occitanie'] },
  { cle: 'pays-de-la-loire', nom: 'Pays de la Loire', valeurs: ['Pays de la Loire'] },
  {
    cle: 'provence-alpes-cote-d-azur',
    /* La cartographie écrit « PACA » ; le nom complet est celui de la région. */
    nom: 'Provence-Alpes-Côte d’Azur',
    /* Les fiches vérifiées au registre portent le nom officiel (deux apostrophes possibles). */
    valeurs: ['PACA', "Provence-Alpes-Côte d'Azur", 'Provence-Alpes-Côte d’Azur'],
  },
  {
    cle: 'outre-mer',
    nom: 'Outre-mer',
    valeurs: [
      'La Réunion',
      'Guadeloupe',
      'Guyane',
      'Martinique',
      'Mayotte',
      'Nouvelle-Calédonie',
      'Polynésie française',
      'Saint-Martin / Saint-Barthélemy',
    ],
  },
];

/*
 * Les quinze thèmes de la cartographie. Deux d'entre eux y apparaissent sous
 * deux intitulés voisins (« Incubateurs universitaires » et « … /
 * entrepreneuriat académique » ; « technologie » et « technologies de
 * rupture ») : les deux variantes sont déclarées, et retombent sur le même
 * thème. C'est le seul endroit où cette hésitation du document est absorbée.
 */
export const THEMES: Theme[] = [
  {
    cle: 'recherche-publique',
    label: 'Recherche publique',
    titres: ['1. Incubateurs de la recherche publique / Allègre'],
  },
  {
    cle: 'universitaire',
    label: 'Universitaire',
    titres: [
      '2. Incubateurs universitaires',
      '2. Incubateurs universitaires / entrepreneuriat académique',
    ],
  },
  { cle: 'grandes-ecoles', label: 'Grandes écoles', titres: ['3. Incubateurs de grandes écoles'] },
  {
    cle: 'deeptech',
    label: 'Deeptech',
    titres: ['4. Deeptech / technologie de rupture', '4. Deeptech / technologies de rupture'],
  },
  {
    cle: 'sante',
    label: 'Santé, biotech, medtech',
    titres: ['5. Healthtech / biotech / medtech / sciences de la vie'],
  },
  {
    cle: 'numerique',
    label: 'Numérique, IA',
    titres: ['6. French Tech / numérique / IA / digital'],
  },
  {
    cle: 'greentech',
    label: 'Greentech, climat',
    titres: ['7. Greentech / climat / énergie / transition'],
  },
  {
    cle: 'industrie',
    label: 'Industrie, mobilité',
    titres: ['8. Industrie / hardware / robotique / mobilité'],
  },
  {
    cle: 'agri-food',
    label: 'Foodtech, agritech',
    titres: ['9. Foodtech / agritech / agriculture / nutrition'],
  },
  { cle: 'ess', label: 'ESS, impact', titres: ['10. ESS / innovation sociale / impact'] },
  {
    cle: 'territorial',
    label: 'Territorial, CEEI, technopoles',
    titres: ['11. Incubateurs territoriaux / CEEI / technopoles'],
  },
  {
    cle: 'prive',
    label: 'Privé, réseaux',
    titres: ['12. Incubateurs privés / réseaux entrepreneuriaux'],
  },
  { cle: 'corporate', label: 'Corporate', titres: ['13. Incubateurs / programmes corporate'] },
  {
    cle: 'publics-specifiques',
    label: 'Publics spécifiques',
    titres: ['14. Publics spécifiques : femmes / étudiants / chercheurs / diversité'],
  },
  { cle: 'outre-mer', label: 'Outre-mer', titres: ['15. Outre-mer / DROM-COM'] },
];

/*
 * Index inversés. Une valeur revendiquée deux fois arrête le build : sans cette
 * garde, la structure concernée apparaîtrait dans deux zones, et les comptes
 * annonceraient plus d'incubateurs que la cartographie n'en contient.
 */
function indexer<T extends { nom?: string; label?: string }>(
  entrees: T[],
  valeursDe: (e: T) => string[],
  quoi: string,
): Map<string, T> {
  const index = new Map<string, T>();
  for (const e of entrees) {
    for (const v of valeursDe(e)) {
      const deja = index.get(v);
      if (deja) {
        throw new Error(
          `${quoi} « ${v} » revendiqué deux fois (${deja.nom ?? deja.label} / ${e.nom ?? e.label}).`,
        );
      }
      index.set(v, e);
    }
  }
  return index;
}

const INDEX_ZONES = indexer(ZONES, (z) => z.valeurs, 'Zone');
const INDEX_THEMES = indexer(THEMES, (t) => t.titres, 'Thème');

/** La zone d'un intitulé « Région / zone », ou `undefined` s'il est inconnu. */
export function zoneDe(valeur: string): Zone | undefined {
  /* « Bretagne / Pays de la Loire » : une structure présente dans plusieurs
     régions. Elle n'est rangée sous aucune d'elles en particulier. */
  if (valeur.includes(' / ')) {
    const parties = valeur.split(' / ').map((v) => v.trim());
    if (parties.every((v) => INDEX_ZONES.has(v))) return ZONES.find((z) => z.cle === 'plusieurs-regions');
  }
  return INDEX_ZONES.get(valeur);
}

/** Le thème d'un titre de tableau, ou `undefined` s'il est inconnu. */
export function themeDe(titre: string): Theme | undefined {
  return INDEX_THEMES.get(titre);
}
