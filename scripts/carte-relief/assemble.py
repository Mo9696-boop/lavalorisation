"""Assemble la carte en relief du site : image détourée + zones cliquables + étiquettes.

python scripts/carte-relief/assemble.py DOSSIER
python scripts/carte-relief/assemble.py DOSSIER --annuaire
La même, pour /ecosysteme/organisations : brut3.png, masque3.png et formes3.json
(les nombres de toutes les organisations). Ajouter --police FICHIER : la police
Archivo, pour mesurer les textes.

DOSSIER contient brut2.png et masque.png (rendus par carte.py, sans et avec --masque)
et formes2.json (les formes de formes.py, avec les nombres de l'outil).
"""
import sys, json, cv2, numpy as np
from PIL import Image

D = sys.argv[1]
AN = '--annuaire' in sys.argv
N, M = ('3', '3') if AN else ('2', '')
NOM = 'carte-relief-annuaire' if AN else 'carte-relief'
WEBP = 'carte-france-relief-annuaire' if AN else 'carte-france-relief'
PAGE, QUOI = ('« Toutes les organisations »', "d'organisations du site") if AN else ('« Qui contacter ? »', "de structures dans l'outil")
X0, Y0, X1, Y1 = 92, 122, 1790, 1258
R = json.load(open(D + f'/formes{N}.json', encoding='utf8'))
a = cv2.imread(D + f'/brut{N}.png')[:, :, ::-1].astype(float)
m = cv2.imread(D + f'/masque{M}.png', 0)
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
Image.fromarray(img, 'RGBA').save(f'public/media/{WEBP}.webp', quality=86, method=6)

# ---------- Étiquettes ----------
# Chaque nombre et chaque nom sont placés DANS le dessus plat de leur région,
# à distance de tout bord : la place est cherchée, jamais posée à la main.
from PIL import ImageFont
from math import cos, sin, radians

LA, HA = a.shape[1], a.shape[0]
MX = max(r['n'] for r in R)
CI = np.array([.28, -.05, .1])
ANG = radians(57)
AV = np.array([0, cos(ANG), -sin(ANG)])
HT = np.array([0, sin(ANG), cos(ANG)])
CAM = CI - AV * 18.6


def ecran(q, h):
    """Les points d'une forme, à la hauteur h, tels que la caméra de carte.py les voit."""
    q = np.array(q, float)
    p = np.stack([(q[:, 0] - 363) / 100, (300 - q[:, 1]) / 100, np.full(len(q), h)], 1) - CAM
    k = 85 / 36 * LA / (p @ AV)
    return np.stack([LA / 2 + p[:, 0] * k - X0, HA / 2 - (p @ HT) * k - Y0], 1)


def dessus(i, r):
    """Le dessus plat visible : sans la tranche, ni ce qu'une région plus haute cache."""
    z = np.zeros((Y1 - Y0, X1 - X0), np.uint8)
    cv2.fillPoly(z, [np.rint(ecran(q, .09 + .78 * r['n'] / MX)).astype(np.int32) for q in r['poly']], 1)
    return z & (K[Y0:Y1, X0:X1] == i + 1).astype(np.uint8)


POLICE = sys.argv[sys.argv.index('--police') + 1]


def large(txt, taille, gras):
    f = ImageFont.truetype(POLICE, 100)
    try:
        axes = f.get_variation_axes()
        f.set_variation_by_axes([(700 if gras else 500) if x['maximum'] >= 700 else 100 for x in axes])
    except (OSError, ValueError, NotImplementedError):
        pass
    return f.getlength(txt) * taille / 100 * 1.03


def marge(d, boites):
    """Pour chaque position, la distance au bord du coin le plus exposé d'un groupe de boîtes (x0, y0, x1, y1)."""
    H, W = d.shape
    m = np.full((H, W), 1e9)
    for x0, y0, x1, y1 in boites:
        w, h = int(np.ceil(x1 - x0)), int(np.ceil(y1 - y0))
        e = cv2.erode(d, np.ones((h, w)), anchor=(0, 0), borderType=cv2.BORDER_CONSTANT, borderValue=0)
        dec = np.float32([[1, 0, -x0], [0, 1, -y0]])
        m = np.minimum(m, cv2.warpAffine(e, dec, (W, H), flags=cv2.INTER_NEAREST, borderValue=0))
    return m


def meilleure(m, z, assez):
    """La position la plus dégagée ; au-delà de `assez`, la plus proche du centre."""
    ys, xs = np.where(z > 0)
    yy, xx = np.mgrid[:m.shape[0], :m.shape[1]]
    y, x = np.unravel_index(np.argmax(np.minimum(m, assez) * 1e3 - np.hypot(xx - xs.mean(), yy - ys.mean())), m.shape)
    return int(x), int(y), float(m[y, x])


NOMS = {
    'hauts-de-france': [['Hauts-de-France'], ['Hauts-', 'de-France']],
    'ile-de-france': [['Île-de-France'], ['Île-de-', 'France']],
    'normandie': [['Normandie']],
    'bretagne': [['Bretagne']],
    'pays-de-la-loire': [['Pays de', 'la Loire']],
    'centre-val-de-loire': [['Centre-', 'Val de Loire']],
    'bourgogne-franche-comte': [['Bourgogne-', 'Franche-Comté']],
    'grand-est': [['Grand Est']],
    'nouvelle-aquitaine': [['Nouvelle-', 'Aquitaine']],
    'auvergne-rhone-alpes': [['Auvergne-', 'Rhône-Alpes']],
    'occitanie': [['Occitanie']],
    'provence-alpes-cote-d-azur': [['Provence-Alpes-', 'Côte d’Azur']],
}
# Outre-mer et Corse : le texte est à droite de la forme.
DEHORS = {
    'guadeloupe': (1453, 106), 'martinique': (1478, 290), 'guyane': (1518, 496),
    'la-reunion': (1558, 714), 'corse': (1320, 1070), 'mayotte': (1560, 940),
}
# Tailles essayées, de la plus grande à la plus petite ; puis, si le dessus est
# trop étroit, le nom peut descendre sur la tranche (jamais le nombre).
TAILLES = [(44, 28, False), (42, 26, False), (44, 28, True), (42, 26, True), (40, 24, False), (40, 24, True)]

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
    e = {'cle': r['cle'], 'nom': r['nom'], 'd': d}
    if r['cle'] in DEHORS:
        x, y = DEHORS[r['cle']]
        e |= {'nombre': [x, y], 'lignes': [r['nom']], 'texte': [x, y + 32], 'tailles': [36, 29],
              'telephone': [x, y, 64], 'dehors': True}
        out.append(e)
        continue
    t = dessus(i, r)
    D2 = cv2.distanceTransform(np.pad(t, 1), cv2.DIST_L2, 5)[1:-1, 1:-1]
    D3 = cv2.distanceTransform(np.pad((K[Y0:Y1, X0:X1] == i + 1).astype(np.uint8), 1), cv2.DIST_L2, 5)[1:-1, 1:-1]
    n = str(r['n'])
    ok = None
    for tn, tl, tranche in TAILLES:
        wn, hn = large(n, tn, True), .7 * tn
        essais = []
        for l in NOMS[r['cle']]:
            wl = [large(v, tl, False) for v in l]
            lignes = lambda x, y: [(x - w / 2, y + k * tl - .74 * tl, x + w / 2, y + k * tl + .2 * tl) for k, w in enumerate(wl)]
            # Le nom sous le nombre.
            h = hn + 12 + .94 * tl + tl * (len(l) - 1)
            yn = -h / 2 + hn
            yl = yn + 12 + .74 * tl
            essais.append(([(-wn / 2, yn - hn, wn / 2, yn)] + lignes(0, yl), 0, yn, 0, yl, l))
            # Le nom à droite du nombre, pour une région large et basse.
            if len(l) == 2:
                W = wn + 14 + max(wl)
                xn, xl = -W / 2 + wn / 2, W / 2 - max(wl) / 2
                essais.append(([(xn - wn / 2, -hn / 2, xn + wn / 2, hn / 2)] + lignes(xl, -.13 * tl), xn, hn / 2, xl, -.13 * tl, l))
        for b, xn, yn, xl, yl, l in essais:
            mn = marge(D2, b[:1])
            # Le nombre d'abord : toujours à plus de 11 du bord ; le nom ne touche pas.
            x, y, m = meilleure(np.minimum(mn - 8, marge(D3 if tranche else D2, b[1:])), t, 20)
            if ok is None or m > ok[0] + 1:
                ok = (m, [round(x + xn), round(y + yn)], [round(x + xl), round(y + yl)], l, tn, tl)
        if ok[0] >= 3:
            break
    m, pn, pl, l, tn, tl = ok
    if m < 3:
        # Même ainsi, trop étroit (une voisine plus haute la cache) : le nombre
        # seul dans la région, le nom juste à côté, sur le papier.
        tn, tl, l = 44, 28, [r['nom']]
        w, h = large(n, tn, True), .7 * tn
        x, y, m = meilleure(marge(D2, [(-w / 2, -h / 2, w / 2, h / 2)]), t, 20)
        w2 = large(l[0], tl, False)
        libre = cv2.distanceTransform((K[Y0:Y1, X0:X1] == 0).astype(np.uint8), cv2.DIST_L2, 5)
        ml = marge(libre, [(-w2 / 2, -.74 * tl, w2 / 2, .2 * tl)])
        yy, xx = np.mgrid[:ml.shape[0], :ml.shape[1]]
        cout = np.where(ml >= 12, np.hypot(xx - x, (yy - y) * 1.5), 1e9)
        v, u = np.unravel_index(np.argmin(cout), cout.shape)
        pn, pl = [x, round(y + h / 2)], [int(u), int(v)]
    for tt in (64, 60, 56, 52, 48):
        w, h = large(n, tt, True), .7 * tt
        u, v, mt = meilleure(marge(D2, [(-w / 2, -h / 2, w / 2, h / 2)]), t, 26)
        if mt >= 12:
            break
    print(f"{r['cle']:28s} ordinateur {tn}/{tl} marge {m:4.1f}   telephone {tt} marge {mt:4.1f}   {' | '.join(l)}")
    e |= {'nombre': pn, 'lignes': l, 'texte': pl, 'tailles': [tn, tl], 'telephone': [u, round(v + h / 2), tt], 'dehors': False}
    out.append(e)

open(f'src/lib/{NOM}.ts', 'w', encoding='utf8', newline='\n').write(f"""/*
 * La carte de France en relief de {PAGE} : zones cliquables et
 * étiquettes, posées sur public/media/{WEBP}.webp.
 * Fichier GÉNÉRÉ par scripts/carte-relief/assemble.py : ne pas modifier à la main.
 * Contours : src/lib/carte-regions.ts (IGN). La hauteur de chaque région est son
 * nombre {QUOI} au moment du rendu (2026-12-29) ; les
 * nombres écrits, eux, sont recalculés à chaque build.
 */
export interface RegionRelief {{
  cle: string;
  nom: string;
  d: string;
  nombre: [number, number];
  lignes: string[];
  texte: [number, number];
  /** Taille du nombre, taille (et interligne) du nom. */
  tailles: [number, number];
  /** Téléphone, sans le nom : x, y et taille du nombre. */
  telephone: [number, number, number];
  /** Outre-mer et Corse : le nom est à droite de la forme, pas dessus. */
  dehors: boolean;
}}

export const RELIEF_LARGEUR = {X1 - X0};
export const RELIEF_HAUTEUR = {Y1 - Y0};

export const REGIONS_RELIEF: RegionRelief[] = {json.dumps(out, ensure_ascii=False, indent=2)};
""")
