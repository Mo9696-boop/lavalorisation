/**
 * « Qui contacter ? » — les règles partagées entre le build et le navigateur.
 *
 * Module PUR (aucun import d'astro:content) : le script de la page le lit
 * aussi, pour décider sur place ce qui s'affiche, sans rien demander à un
 * serveur. Les réponses du visiteur ne quittent jamais son navigateur : elles
 * vivent dans l'adresse de la page.
 */

/** Les réponses : question → valeur (dans l'adresse : ?situation=…&region=…). */
export type Reponses = Record<string, string | undefined>;
/** Une condition du fichier de données : question → valeur ou liste de valeurs. */
export type Condition = Record<string, string | string[]>;

/** Vrai quand toutes les questions de la condition ont une réponse qui y figure. */
export function correspond(si: Condition | undefined | null, r: Reponses): boolean {
  if (!si) return true;
  return Object.entries(si).every(([q, v]) => {
    const rep = r[q];
    if (rep === undefined) return false;
    return Array.isArray(v) ? v.includes(rep) : v === rep;
  });
}

/** « Île-de-France » → « ile-de-france » : la forme de la région dans l'adresse. */
export function slugRegion(nom: string): string {
  return nom
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/['’]/g, '-')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Les régions voisines (frontière terrestre ; la Corse : Provence-Alpes-Côte
 * d'Azur, la plus proche par la mer). Quand une liste « de votre région » est
 * vide, l'outil montre les structures de ces régions, en le disant. L'outre-mer
 * n'a pas de voisine : la liste complète et la recherche par établissement
 * restent proposées.
 */
export const VOISINES: Record<string, string[]> = {
  'auvergne-rhone-alpes': ['bourgogne-franche-comte', 'centre-val-de-loire', 'nouvelle-aquitaine', 'occitanie', 'provence-alpes-cote-d-azur'],
  'bourgogne-franche-comte': ['auvergne-rhone-alpes', 'centre-val-de-loire', 'grand-est', 'ile-de-france'],
  bretagne: ['normandie', 'pays-de-la-loire'],
  'centre-val-de-loire': ['ile-de-france', 'normandie', 'pays-de-la-loire', 'nouvelle-aquitaine', 'auvergne-rhone-alpes', 'bourgogne-franche-comte'],
  corse: ['provence-alpes-cote-d-azur'],
  'grand-est': ['hauts-de-france', 'ile-de-france', 'bourgogne-franche-comte'],
  'hauts-de-france': ['normandie', 'ile-de-france', 'grand-est'],
  'ile-de-france': ['hauts-de-france', 'grand-est', 'bourgogne-franche-comte', 'centre-val-de-loire', 'normandie'],
  normandie: ['hauts-de-france', 'ile-de-france', 'centre-val-de-loire', 'pays-de-la-loire', 'bretagne'],
  'nouvelle-aquitaine': ['pays-de-la-loire', 'centre-val-de-loire', 'auvergne-rhone-alpes', 'occitanie'],
  occitanie: ['nouvelle-aquitaine', 'auvergne-rhone-alpes', 'provence-alpes-cote-d-azur'],
  'pays-de-la-loire': ['bretagne', 'normandie', 'centre-val-de-loire', 'nouvelle-aquitaine'],
  'provence-alpes-cote-d-azur': ['auvergne-rhone-alpes', 'occitanie', 'corse'],
};

/** {en_region} : la région avec sa préposition (« en Bretagne », « dans le Grand Est », « à La Réunion »). */
const EN_REGION: Record<string, string> = {
  'grand-est': 'dans le Grand Est',
  'hauts-de-france': 'dans les Hauts-de-France',
  'pays-de-la-loire': 'dans les Pays de la Loire',
  'la-reunion': 'à La Réunion',
  mayotte: 'à Mayotte',
};
export function enRegion(cle: string | undefined, nom: string): string {
  if (!cle) return 'dans votre région';
  return EN_REGION[cle] ?? `en ${nom}`;
}

/** {tous:…} : « A », « A et B », « A, B et C », au-delà « A, B, C et d'autres (liste plus bas) ». */
export function listeNoms(noms: string[]): string {
  if (noms.length <= 1) return noms[0] ?? '';
  if (noms.length <= 3) return `${noms.slice(0, -1).join(', ')} et ${noms[noms.length - 1]}`;
  return `${noms.slice(0, 3).join(', ')} et d’autres (liste plus bas)`;
}

/** Le secteur « autre » : aucun filtre par secteur. */
export const SECTEUR_LIBRE = 'autre';
