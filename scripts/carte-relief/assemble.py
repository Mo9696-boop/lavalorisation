"""Assemble la carte en relief du site : image détourée + zones cliquables + étiquettes.

python scripts/carte-relief/assemble.py DOSSIER
DOSSIER contient brut2.png et masque.png (rendus par carte.py, sans et avec --masque)
et formes2.json (les formes de formes.py, avec les nombres de l'outil).
"""
import sys, json, cv2, numpy as np
from PIL import Image

D = sys.argv[1]
X0, Y0, X1, Y1 = 92, 122, 1790, 1258
R = json.load(open(D + '/formes2.json', encoding='utf8'))
a = cv2.imread(D + '/brut2.png')[:, :, ::-1].astype(float)
m = cv2.imread(D + '/masque.png', 0)
K = np.rint(m / 12).astype(int)

# Le papier du fond devient transparent, l'ombre reste.
ref = np.array([0xF3, 0xED, 0xE2], float)
coin = np.median(np.concatenate([a[:40, :40].reshape(-1, 3), a[:40, -40:].reshape(-1, 3)]), 0)
a = np.clip(a * ref / coin, 0, 255)
om = np.array([58, 50, 46], float)
al = np.clip(((ref - cv2.GaussianBlur(a, (0, 0), 1.2)) / (ref - om)).mean(2) - 0.02, 0, 1)
reg = cv2.GaussianBlur((K > 0).astype(np.float64), (0, 0), 0.7)
al = np.maximum(al * (1 - reg), reg)
rgb = np.where((K > 0)[..., None], a, om)
pres = cv2.dilate((K > 0).astype(np.uint8), np.ones((3, 3))) > 0
rgb = np.where((pres & (K == 0))[..., None], a * 0.9, rgb)
img = np.dstack([rgb, al * 255]).round().astype(np.uint8)[Y0:Y1, X0:X1]
Image.fromarray(img, 'RGBA').save('public/media/carte-france-relief.webp', quality=86, method=6)

# Étiquettes : x, y du nombre ; lignes du nom ; x, y de la première ligne.
E = {
    'hauts-de-france': (752, 196, ['Hauts-de-France'], 752, 234),
    'ile-de-france': (718, 303, ['Île-de-France'], 718, 332),
    'normandie': (497, 340, ['Normandie'], 497, 380),
    'bretagne': (262, 425, ['Bretagne'], 262, 464),
    'pays-de-la-loire': (440, 456, ['Pays de', 'la Loire'], 440, 487),
    'centre-val-de-loire': (647, 474, ['Centre-', 'Val de Loire'], 647, 510),
    'bourgogne-franche-comte': (812, 532, ['Bourgogne-', 'Franche-Comté'], 957, 514),
    'grand-est': (990, 362, ['Grand Est'], 990, 402),
    'nouvelle-aquitaine': (510, 705, ['Nouvelle-', 'Aquitaine'], 510, 744),
    'auvergne-rhone-alpes': (895, 655, ['Auvergne-', 'Rhône-Alpes'], 895, 694),
    'occitanie': (676, 880, ['Occitanie'], 676, 920),
    'provence-alpes-cote-d-azur': (1020, 872, ['Provence-Alpes-', 'Côte d’Azur'], 1020, 905),
    'guadeloupe': (1545, 228, ['Guadeloupe'], 1545, 260),
    'martinique': (1570, 412, ['Martinique'], 1570, 444),
    'guyane': (1610, 618, ['Guyane'], 1610, 650),
    'la-reunion': (1650, 836, ['La Réunion'], 1650, 868),
    'corse': (1412, 1192, ['Corse'], 1412, 1224),
    'mayotte': (1652, 1062, ['Mayotte'], 1652, 1094),
}
out = []
for i, r in enumerate(R):
    z = cv2.morphologyEx((K == i + 1).astype(np.uint8), cv2.MORPH_OPEN, np.ones((3, 3)))
    cs, _ = cv2.findContours(z, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    d = ''
    for c in cs:
        if cv2.contourArea(c) < 60:
            continue
        q = cv2.approxPolyDP(c, 1.1, True)[:, 0]
        d += 'M' + 'L'.join(f'{x - X0},{y - Y0}' for x, y in q) + 'Z'
    x, y, l, u, v = E[r['cle']]
    out.append({'cle': r['cle'], 'nom': r['nom'], 'd': d, 'nombre': [x - X0, y - Y0], 'lignes': l,
                'texte': [u - X0, v - Y0], 'dehors': x > 1300})

open('src/lib/carte-relief.ts', 'w', encoding='utf8', newline='\n').write(f"""/*
 * La carte de France en relief de « Qui contacter ? » : zones cliquables et
 * étiquettes, posées sur public/media/carte-france-relief.webp.
 * Fichier GÉNÉRÉ par scripts/carte-relief/assemble.py : ne pas modifier à la main.
 * Contours : src/lib/carte-regions.ts (IGN). La hauteur de chaque région est son
 * nombre de structures dans l'outil au moment du rendu (2026-12-29) ; les
 * nombres écrits, eux, sont recalculés à chaque build.
 */
export interface RegionRelief {{
  cle: string;
  nom: string;
  d: string;
  nombre: [number, number];
  lignes: string[];
  texte: [number, number];
  /** Outre-mer et Corse : le nom est à droite de la forme, pas dessus. */
  dehors: boolean;
}}

export const RELIEF_LARGEUR = {X1 - X0};
export const RELIEF_HAUTEUR = {Y1 - Y0};

export const REGIONS_RELIEF: RegionRelief[] = {json.dumps(out, ensure_ascii=False, indent=2)};
""")
