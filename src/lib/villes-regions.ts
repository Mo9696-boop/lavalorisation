/**
 * La région d'une ville, pour les fiches dont le champ `region` est vide.
 *
 * Utilisé par « Qui contacter ? » (src/lib/qui-contacter.ts) : les 39 instituts
 * Carnot, par exemple, n'ont pas de région mais ont une ville. Ce n'est pas une
 * donnée inventée : c'est la géographie administrative (régions de 2016),
 * écrite ici ville par ville, sans règle automatique.
 *
 * Seules y figurent les villes des fiches sans région, ou de portée nationale.
 * Une ville absente de cette table ne reçoit AUCUNE région (le build le signale).
 */
export const VILLE_REGION: Record<string, string> = {
  // Auvergne-Rhône-Alpes
  Ceyrat: 'Auvergne-Rhône-Alpes',
  'Clermont-Ferrand': 'Auvergne-Rhône-Alpes',
  Écully: 'Auvergne-Rhône-Alpes',
  Bron: 'Auvergne-Rhône-Alpes',
  Gières: 'Auvergne-Rhône-Alpes',
  Grenoble: 'Auvergne-Rhône-Alpes',
  Lyon: 'Auvergne-Rhône-Alpes',
  'Pierre-Bénite': 'Auvergne-Rhône-Alpes',
  Villeurbanne: 'Auvergne-Rhône-Alpes',
  // Bourgogne-Franche-Comté
  Dijon: 'Bourgogne-Franche-Comté',
  // Bretagne
  'Cesson-Sévigné': 'Bretagne',
  Rennes: 'Bretagne',
  Ploufragan: 'Bretagne',
  Plouzané: 'Bretagne',
  // Centre-Val de Loire
  Tours: 'Centre-Val de Loire',
  Épernon: 'Centre-Val de Loire',
  Orléans: 'Centre-Val de Loire',
  // Grand Est
  Strasbourg: 'Grand Est',
  Mulhouse: 'Grand Est',
  Nancy: 'Grand Est',
  // Hauts-de-France
  Lille: 'Hauts-de-France',
  Senlis: 'Hauts-de-France',
  // Île-de-France
  'Boulogne-Billancourt': 'Île-de-France',
  Courbevoie: 'Île-de-France',
  Herblay: 'Île-de-France',
  'Issy-les-Moulineaux': 'Île-de-France',
  'La Défense': 'Île-de-France',
  Lognes: 'Île-de-France',
  Massy: 'Île-de-France',
  Montrouge: 'Île-de-France',
  'Neuilly-sur-Seine': 'Île-de-France',
  'Noisy-le-Grand': 'Île-de-France',
  Orsay: 'Île-de-France',
  'Paris-Saclay': 'Île-de-France',
  'Saint-Cloud': 'Île-de-France',
  'Saint-Denis': 'Île-de-France',
  Versailles: 'Île-de-France',
  Villejuif: 'Île-de-France',
  'Gif-sur-Yvette': 'Île-de-France',
  'Le Chesnay': 'Île-de-France',
  'Le Chesnay-Rocquencourt': 'Île-de-France',
  Palaiseau: 'Île-de-France',
  Paris: 'Île-de-France',
  'Rueil-Malmaison': 'Île-de-France',
  // Normandie
  Rouen: 'Normandie',
  Caen: 'Normandie',
  'Saint-Étienne-du-Rouvray': 'Normandie',
  // Nouvelle-Aquitaine
  Bordeaux: 'Nouvelle-Aquitaine',
  'La Rochelle': 'Nouvelle-Aquitaine',
  Mérignac: 'Nouvelle-Aquitaine',
  Pau: 'Nouvelle-Aquitaine',
  Talence: 'Nouvelle-Aquitaine',
  // Occitanie
  Castres: 'Occitanie',
  Montpellier: 'Occitanie',
  Toulouse: 'Occitanie',
  // Pays de la Loire
  Angers: 'Pays de la Loire',
  Bouguenais: 'Pays de la Loire',
  'Sucé-sur-Erdre': 'Pays de la Loire',
  Nantes: 'Pays de la Loire',
  // Provence-Alpes-Côte d'Azur
  Avignon: "Provence-Alpes-Côte d'Azur",
  Nice: "Provence-Alpes-Côte d'Azur",
  Valbonne: "Provence-Alpes-Côte d'Azur",
  'Villeneuve-Loubet': "Provence-Alpes-Côte d'Azur",
  'Aix-en-Provence': "Provence-Alpes-Côte d'Azur",
  Marseille: "Provence-Alpes-Côte d'Azur",
};

/**
 * Les anciens noms de région qu'on trouve dans le champ `perimetre` de
 * certaines fiches interrégionales, et la région actuelle qui les contient
 * entièrement. Seuls les cas sans ambiguïté : « Interrégion Est »,
 * « Sud-Ouest » ou « Outre-Mer » ne désignent pas une liste de régions
 * précise et restent sans correspondance.
 */
export const ANCIENNE_REGION: Record<string, string> = {
  'Nord & Pas-de-Calais': 'Hauts-de-France',
  'Nord-Pas-de-Calais': 'Hauts-de-France',
  Picardie: 'Hauts-de-France',
};

/** Les régions où une organisation est implantée (la page « Toutes les organisations ») :
 *   1. le champ `region` de sa fiche (« A / B » : les deux) ;
 *   2. sinon la région de chacune de ses villes ;
 *   3. sinon les régions nommées dans son périmètre.
 * Une ville étrangère ou une fiche sans lieu ne donne aucune région : rien n'est deviné. */
export function regionsImplantation(o: { region: string | null; ville: string[]; perimetre: string[] }): string[] {
  const connues = new Set(Object.values(VILLE_REGION));
  const directes = (o.region ?? '').split(' / ').map((r) => r.trim()).filter((r) => r && r !== 'National' && r !== 'Europe');
  if (directes.length) return [...new Set(directes)];
  const villes = o.ville.map((v) => VILLE_REGION[v.trim()]).filter(Boolean);
  if (villes.length) return [...new Set(villes)];
  return [...new Set(o.perimetre.filter((p) => connues.has(p)))];
}
