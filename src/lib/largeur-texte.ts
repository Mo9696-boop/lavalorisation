/**
 * La largeur d'un texte gras, sans navigateur : pour les images de partage.
 *
 * Netlify n'a ni Archivo ni Segoe UI ; il dessine en DejaVu Sans Bold, bien plus
 * large. Les titres comptés en caractères y sortaient de l'image (« GIANT
 * Innovation Campu »). On mesure donc avec DejaVu, la plus large des polices de
 * repli : ce qui tient avec elle tient avec toutes.
 */

/** Centièmes de cadratin, par groupe de caractères (DejaVu Sans Bold). */
const LARGEURS: [number, string][] = [
  [20, '\u202f'],
  [31, '\''],
  [34, 'ijlìíîï'],
  [35, ' \u00a0'],
  [36, '/\\|¦'],
  [37, 'IJÌÍÎÏ'],
  [38, ',.·’‘'],
  [40, ':;'],
  [42, '-\u00ad'],
  [44, 'f²³¹'],
  [46, '!()[]¡'],
  [48, 't'],
  [49, 'r'],
  [50, '_`§¨¯°´¸–'],
  [52, '"*'],
  [56, 'ªº'],
  [58, '?z¿'],
  [59, 'cç'],
  [60, 's'],
  [64, 'Lx¤¶•'],
  [65, 'vy«»ýÿ'],
  [66, 'k“”'],
  [68, 'EFTaeÈÉÊËàáâãäåèéêë'],
  [69, 'oðòóôõöø'],
  [70, '$0123456789¢£¥€'],
  [71, 'hnu{}ñùúûü'],
  [72, 'SYZbdgpqÝßþŸ'],
  [73, 'CPÇ'],
  [74, 'µÞ'],
  [76, 'B'],
  [77, 'ARVXÀÁÂÃÄÅ'],
  [78, 'K'],
  [81, 'UÙÚÛÜ'],
  [82, 'G'],
  [83, 'D'],
  [84, '#+<=>HN^~¬±ÐÑ×÷→'],
  [85, 'OQÒÓÔÕÖØ'],
  [87, '&'],
  [92, 'w'],
  [100, '%@M©®…—™'],
  [104, 'm¼½¾'],
  [105, 'æ'],
  [108, 'Æ'],
  [109, 'œ'],
  [110, 'W'],
  [117, 'Œ'],
];
const PAR_CARACTERE = new Map(LARGEURS.flatMap(([l, cs]) => [...cs].map((c) => [c, l / 100] as const)));

/** Un caractère absent de la table compte pour un cadratin entier. */
export const largeurGras = (t: string, taille: number, approche = 0) =>
  [...t].reduce((s, c) => s + (PAR_CARACTERE.get(c) ?? 1) * taille + approche, 0);

/** Coupe un titre en lignes qui tiennent dans `place` pixels. L'insécable ne coupe pas. */
export function couperALaLargeur(texte: string, taille: number, place: number, approche = 0): string[] {
  const lignes: string[] = [];
  let ligne = '';
  for (const mot of texte.split(/[ \t\n]+/).filter(Boolean)) {
    const essai = ligne ? `${ligne} ${mot}` : mot;
    if (!ligne || largeurGras(essai, taille, approche) <= place) ligne = essai;
    else {
      lignes.push(ligne);
      ligne = mot;
    }
  }
  if (ligne) lignes.push(ligne);
  return lignes;
}
