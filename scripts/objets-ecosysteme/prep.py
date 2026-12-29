"""Recadre l'escalier (en gardant la place des textes), convertit tout en webp."""
import sys, json, numpy as np
from PIL import Image
D = sys.argv[1]


def net(m):
    """Enlève le voile presque invisible autour de l'ombre, et l'éteint avant le bord."""
    a = np.array(m).astype(float); al = a[..., 3]; H, W = al.shape
    y, x = np.mgrid[:H, :W]; b = np.minimum(np.minimum(x, W - 1 - x), np.minimum(y, H - 1 - y)) / (.06 * W)
    a[..., 3] = np.where(al > 235, al, np.clip((al - 26) * 255 / 229, 0, 255) * np.clip(b, 0, 1))
    return Image.fromarray(a.round().astype(np.uint8), 'RGBA')


S = ['acteurs-regionaux', 'organismes-nationaux', 'sante-et-biotechnologies', 'transfert-applique', 'incubateurs-deeptech', 'animation-nationale']
for s in S:
    net(Image.open(f'{D}/{s}.png')).save(f'{D}/{s}.webp', quality=88)
