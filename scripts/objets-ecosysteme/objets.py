"""Les six familles de l'Écosystème en papier : les mêmes sujets que les dessins au trait actuels."""
import sys, re, os
sys.path.insert(0, os.path.dirname(__file__))
import papier
from papier import *
A = sys.argv[sys.argv.index('--') + 1:]; DOS, LA, QUI = A[0], int(A[1]), A[2].split(',')
B, G = 'fdfaf4', 'e9e2d4'
pi = math.pi


def universite():
    c = '275de5'
    for k in range(3):
        boite(0, 0, .09 * k, 2.5 - .2 * k, 1.5 - .2 * k, .09, B)
    boite(0, .1, .27, 1.7, .8, .95, G)
    for k in range(6):
        x = -.85 + .34 * k
        cyl(x, -.42, .27, .085, .95, B); boite(x, -.42, .27, .22, .22, .05, B); boite(x, -.42, 1.17, .22, .22, .05, B)
    boite(0, 0, 1.22, 2.1, 1.16, .14, B)
    plaque([[(-1.12, 0), (1.12, 0), (0, .5)]], 1.16, B, (0, 0, 1.37), (pi / 2, 0, 0))
    plaque([[(.13 * math.cos(a * pi / 16), .13 * math.sin(a * pi / 16)) for a in range(32)]], .04, c, (0, -.6, 1.55), (pi / 2, 0, 0))
    tour([(.0, 0), (.05, .08), (.2, .36), (.24, .5), (.2, .63), (.1, .71), (0, .73)], .0, 0, 1.92, c)
    camera(S, (0, 0, 1.12), 10.6, 20, -28)


def france():
    c = '0f9b8e'
    src = open('src/lib/ecosysteme-visuel.ts', encoding='utf8').read(); i = src.index("'organismes-nationaux':"); d = re.findall(r'd="(M[^"]+)"', src[i:i + 2600])
    F = lambda t: [((a - 31) / 21, (30 - b) / 21) for a, b in zip(*[iter([float(v) for v in re.findall(r'[\d.]+', t)])] * 2)]
    for t in d[:2]:
        plaque([F(t)], .26, mat(B, True), (0, 0, .14))
    V = [((x - 31) / 21, (30 - y) / 21) for x, y in [(42.3, 34.5), (20.4, 39.9), (28.5, 47.1), (44.4, 48.8), (35.1, 7.4), (52, 18), (14, 21)]]
    px0, py0 = (32.2 - 31) / 21, (30 - 16.4) / 21
    for x, y in V:
        cyl(x, y, .27, .075, .09, B); boule(x, y, .4, .075, c)
        q = [(px0 + (x - px0) * t / 24, py0 + (y - py0) * t / 24, .42 + (.4 * (1 - t / 24)) + .55 * math.sin(pi * t / 24) * math.hypot(x - px0, y - py0) * .3) for t in range(25)]
        tube(q, .016, c)
    cyl(px0, py0, .27, .15, .1, B); cyl(px0, py0, .37, .1, .36, B, .07); boule(px0, py0, .86, .17, c)
    camera(S, (.05, .02, .22), 10.6, 50, -12)


def sante():
    c = '8a4fd1'; n = 90; H = 2.25
    for s in (0, pi):
        tube([(-.62 + .36 * math.cos(s + 3.2 * pi * t / n), .36 * math.sin(s + 3.2 * pi * t / n), .16 + H * t / n) for t in range(n + 1)], .07, c if s else B)
    for k in range(11):
        a = 3.2 * pi * (k + .5) / 11; z = .16 + H * (k + .5) / 11; u, v = .36 * math.cos(a), .36 * math.sin(a)
        tube([(-.62 + u, v, z), (-.62 - u, -v, z)], .032, G)
    cyl(-.62, 0, 0, .56, .1, B)
    cr = [(-.2, -.6), (.2, -.6), (.2, -.2), (.6, -.2), (.6, .2), (.2, .2), (.2, .6), (-.2, .6), (-.2, .2), (-.6, .2), (-.6, -.2), (-.2, -.2)]
    boite(.72, 0, 0, 1.05, .6, .1, B); plaque([cr], .3, c, (.72, 0, .72), (pi / 2, 0, 0), .03)
    camera(S, (.02, 0, 1.12), 10.6, 18, -24)


def transfert():
    c = 'd4831f'
    boite(0, 0, 0, 2.9, 1.35, .1, B)
    tour([(0, .02), (.44, .02), (.5, .08), (.48, .16), (.17, .82), (.15, .9), (.15, 1.2), (.2, 1.22), (.2, 1.28), (.13, 1.28)], -.84, 0, .1, papier.verre())
    tour([(0, .04), (.42, .04), (.46, .09), (.44, .16), (.3, .47), (0, .47)], -.84, 0, .1, c)
    boite(.62, 0, .1, 1.35, .85, .5, B)
    for k in range(3):
        plaque([[(0, 0), (.45, 0), (.45, .12), (0, .34)]], .85, B, (-.055 + .45 * k, 0, .6), (pi / 2, 0, 0))
        boite(.17 + .45 * k, -.43, .27, .22, .03, .2, c)
    cyl(1.12, .2, .6, .1, .95, B, .08); cyl(1.12, .2, 1.4, .098, .08, c)
    for s, z0 in ((1, 1.62),):
        q = [(-.72 + 1.24 * t / 30, 0, z0 + .38 * math.sin(pi * t / 30)) for t in range(31)]
        tube(q, .045, c)
        cyl(.55, 0, 1.44, 0, .22, c, .13); cyl(-.75, 0, 1.44, 0, .22, c, .13)
    camera(S, (.03, 0, .95), 10.6, 20, -24)


def incubateurs():
    c = 'c53d7d'
    cyl(-.6, 0, 0, .68, .12, B); cyl(-.6, 0, .12, .5, .1, G, .46)
    tube([(-.6, 0, .2), (-.6, 0, .5), (-.58, 0, .82)], .03, '3f8f3a')
    for s, z, r in ((1, .74, .34), (-1, .6, .3)):
        f = [(r * t / 10, .42 * r * math.sin(pi * t / 10)) for t in range(11)] + [(r * t / 10, -.42 * r * math.sin(pi * t / 10)) for t in range(9, 0, -1)]
        plaque([f], .025, '3f8f3a', (-.6, 0, z), (0, -.55 if s > 0 else -.55, 0 if s > 0 else pi), .006)
    tour([(.55, .12), (.55, .95)] + [(.55 * math.cos(a * pi / 24), .95 + .5 * math.sin(a * pi / 24)) for a in range(1, 13)], -.6, 0, 0, papier.verre())
    cyl(-.6, 0, 1.45, .04, .08, B); boule(-.6, 0, 1.58, .075, c)
    x = .82
    cyl(x, 0, 0, .46, .1, B)
    for a in range(4):
        t = a * pi / 2 + .5; plaque([[(.16, 0), (.46, -.22), (.46, .06), (.2, .5)]], .05, c, (x, 0, .56), (pi / 2, 0, t))
    tour([(0, .5), (.17, .5), (.25, .75), (.27, 1.15), (.24, 1.5), (0.17, 1.76)], x, 0, 0, B); tour([(.172, 1.755), (.1, 1.98), (0, 2.12)], x, 0, 0, c)
    h = plaque([[(.1 * math.cos(a * pi / 12), .1 * math.sin(a * pi / 12)) for a in range(24)]], .05, c, (x + .27 * math.sin(-.42), -.27 * math.cos(-.42), 1.32), (pi / 2, 0, -.42), .01)
    tour([(0, .12), (.05, .2), (.12, .4), (.13, .5), (0, .5)], x, 0, 0, 'ffa56c')
    camera(S, (.06, 0, 1.02), 10.6, 18, -24)


def animation():
    c = '3f8f3a'
    cyl(0, 0, 0, 1.36, .1, mat(B, True), None, 96)
    P = [(1.02 * math.cos(pi / 2 + k * pi / 3), 1.02 * math.sin(pi / 2 + k * pi / 3)) for k in range(6)]
    for k, (x, y) in enumerate(P):
        cyl(x, y, .1, .15, .08, B); cyl(x, y, .18, .05, .22, B); boule(x, y, .52, .17, B)
        tube([(0, 0, .52), (x, y, .52)], .024, G)
        u, v = P[(k + 1) % 6]; tube([(x, y, .52), (u, v, .52)], .016, c)
    cyl(0, 0, .1, .1, .32, B); cyl(0, 0, .42, .5, .14, B, None, 72); cyl(0, 0, .56, .42, .02, c, None, 72)
    plaque([[(0, .34), (.1, 0), (-.1, 0)]], .05, B, (0, 0, .62), (0, 0, -.5)); plaque([[(0, -.34), (.1, 0), (-.1, 0)]], .05, '17130c', (0, 0, .62), (0, 0, -.5))
    camera(S, (0, .02, .3), 10.6, 38, -14)


F = {'acteurs-regionaux': universite, 'organismes-nationaux': france, 'sante-et-biotechnologies': sante, 'transfert-applique': transfert, 'incubateurs-deeptech': incubateurs, 'animation-nationale': animation}
for q in QUI if QUI != ['tout'] else F:
    papier._m.clear(); S = scene(LA, int(LA * .84), 56, 6); F[q](); rendre(S, f'{DOS}/{q}.png'); print('FAIT', q)
