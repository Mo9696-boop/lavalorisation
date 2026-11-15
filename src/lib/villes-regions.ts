/**
 * La région d'une ville, pour les fiches dont le champ `region` est vide.
 *
 * Utilisé par « Qui contacter ? » (src/lib/qui-contacter.ts) : les 39 instituts
 * Carnot, par exemple, n'ont pas de région mais ont une ville. Ce n'est pas une
 * donnée inventée : c'est la géographie administrative (régions de 2016),
 * écrite ici ville par ville, sans règle automatique.
 *
 * Seules y figurent les villes des fiches affichées par l'outil dont la région
 * est vide. Une ville absente de cette table ne reçoit AUCUNE région : la
 * fiche ne s'affiche alors dans aucune liste régionale (le build le signale).
 */
export const VILLE_REGION: Record<string, string> = {
  // Auvergne-Rhône-Alpes
  Bron: 'Auvergne-Rhône-Alpes',
  Gières: 'Auvergne-Rhône-Alpes',
  Grenoble: 'Auvergne-Rhône-Alpes',
  Lyon: 'Auvergne-Rhône-Alpes',
  'Pierre-Bénite': 'Auvergne-Rhône-Alpes',
  Villeurbanne: 'Auvergne-Rhône-Alpes',
  // Bourgogne-Franche-Comté
  Dijon: 'Bourgogne-Franche-Comté',
  // Bretagne
  Ploufragan: 'Bretagne',
  Plouzané: 'Bretagne',
  // Centre-Val de Loire
  Épernon: 'Centre-Val de Loire',
  Orléans: 'Centre-Val de Loire',
  // Grand Est
  Mulhouse: 'Grand Est',
  Nancy: 'Grand Est',
  // Hauts-de-France
  Lille: 'Hauts-de-France',
  Senlis: 'Hauts-de-France',
  // Île-de-France
  'Gif-sur-Yvette': 'Île-de-France',
  'Le Chesnay': 'Île-de-France',
  'Le Chesnay-Rocquencourt': 'Île-de-France',
  Palaiseau: 'Île-de-France',
  Paris: 'Île-de-France',
  'Rueil-Malmaison': 'Île-de-France',
  // Normandie
  Caen: 'Normandie',
  'Saint-Étienne-du-Rouvray': 'Normandie',
  // Nouvelle-Aquitaine
  Pau: 'Nouvelle-Aquitaine',
  Talence: 'Nouvelle-Aquitaine',
  // Occitanie
  Montpellier: 'Occitanie',
  Toulouse: 'Occitanie',
  // Pays de la Loire
  Nantes: 'Pays de la Loire',
  // Provence-Alpes-Côte d'Azur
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
