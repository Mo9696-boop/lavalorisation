# Contrôle statique des pages fabriquées (règles 7, 9, 10, 12, 13, 16-22).
# usage : python -I statique.py <dossier-site> <dossier-projet> > rapport.txt
import os, re, sys, json, collections, datetime, glob
import yaml
from bs4 import BeautifulSoup

sys.stdout.reconfigure(encoding="utf-8")
SITE, PROJET = sys.argv[1], sys.argv[2]
AUJ = datetime.date.today()
pages = {}
# Le site est construit en build.format 'file' : x.html est servi à /x
# (et index.html à la racine). Les anciennes passes lisaient x/index.html.
for d, _, fs in os.walk(SITE):
    for f in fs:
        if not f.endswith('.html') or f == '404.html':
            continue
        rel = os.path.relpath(os.path.join(d, f), SITE).replace(os.sep, '/')
        if rel == 'index.html':
            u = '/'
        elif rel.endswith('/index.html'):
            u = '/' + rel[:-len('/index.html')]
        else:
            u = '/' + rel[:-len('.html')]
        pages[u] = open(os.path.join(d, f), encoding='utf8').read()
print('pages', len(pages))

# Redirections netlify.toml
redir = {}
toml = open(os.path.join(PROJET, 'netlify.toml'), encoding='utf8').read()
for m in re.finditer(r'from\s*=\s*"([^"]+)"\s*\n\s*to\s*=\s*"([^"]+)"', toml):
    redir[m.group(1)] = m.group(2)

def existe(href):
    h = href.split('#')[0].split('?')[0]
    if h != '/' and h.endswith('/'):
        return 'barre finale'
    if h in pages:
        return None
    if os.path.exists(os.path.join(SITE, h.lstrip('/'))):
        return None
    if h in redir:
        return None if redir[h].split('#')[0] in pages else 'redirige vers absent'
    for k, v in redir.items():
        if k.endswith('/*') and h.startswith(k[:-1]):
            return None
    return 'absente'

E = collections.defaultdict(list)  # règle -> [(page, détail)]
soupes = {}
for u, h in pages.items():
    s = BeautifulSoup(h, 'html.parser')
    for t in s(['script', 'style', 'noscript']):
        t.decompose()
    soupes[u] = s

# Règle 12 : liens internes
for u, s in soupes.items():
    for a in s.find_all('a', href=True):
        href = a['href']
        if not href.startswith('/') or href.startswith('//'):
            continue
        r = existe(href)
        if r:
            E['12 lien interne'].append((u, f'{href} ({r}) « {a.get_text(" ", strip=True)[:50]} »'))

def principal(s):
    return s.find('main') or s

# Ce qu'une page liste : dispositifs et organisations distincts, dans <main>.
def contenu_liste(u):
    s = soupes.get(u)
    if not s:
        return None
    m = principal(s)
    disp = {a['href'] for a in m.find_all('a', href=True) if a['href'].startswith('/financement/dispositif/')}
    orgs = {a['href'] for a in m.find_all('a', href=True) if a['href'].startswith('/organisation/')}
    return disp, orgs

# Règle 7 : un nombre sur un lien = ce que la page cible liste.
NOMS = r'(dispositifs?|organisations?|structures?|financements?|cabinets?|acteurs?|financeurs?|SATT|incubateurs?)'
for u, s in soupes.items():
    for a in s.find_all('a', href=True):
        href = a['href'].split('#')[0]
        if not href.startswith('/') or href not in pages or href == u:
            continue
        t = a.get_text(' ', strip=True)
        for m in re.finditer(r'(\d+)\s*' + NOMS + r'\b', t):
            n, nom = int(m.group(1)), m.group(2).lower()
            c = contenu_liste(href)
            if not c:
                continue
            disp, orgs = c
            vu = len(disp) if nom.startswith(('dispositif', 'financement')) else len(orgs)
            if vu and vu != n:
                E['7 nombre ≠ page cible'].append((u, f'« {t[:70]} » → {href} liste {vu}'))

# Règle 10 : accords
for u, s in soupes.items():
    t = principal(s).get_text(' ', strip=True)
    for m in re.finditer(r'(?<![\d,.])(0|1)\s+(dispositifs|organisations|financements|structures|cabinets|appels|ouverts|métiers|autres|jours|financeurs|étapes|ressources)\b', t):
        E['10 accord'].append((u, t[max(0, m.start()-40):m.end()+20]))
    for m in re.finditer(r'(?<![\d,.])([2-9]|\d{2,})\s+(dispositif|organisation|financement|structure|cabinet|appel|ouvert|métier|financeur|étape|ressource)\b(?!s)', t):
        E['10 accord'].append((u, t[max(0, m.start()-40):m.end()+20]))
    for m in re.finditer(r'dont 0\b', t):
        E['10 accord'].append((u, t[max(0, m.start()-40):m.end()+20]))

# Règle 18 : doublons dans une même liste
for u, s in soupes.items():
    for ul in principal(s).find_all(['ul', 'ol']):
        hrefs = [a['href'] for li in ul.find_all('li', recursive=False) for a in li.find_all('a', href=True)[:1]]
        c = collections.Counter(h for h in hrefs if h.startswith(('/organisation/', '/financement/dispositif/')))
        for h, n in c.items():
            if n > 1:
                E['18 doublon'].append((u, f'{h} ×{n}'))

# Règles 20-22 : textes
INTERDITS = [r'à vérifier', r'à mettre à jour', r'en cours de vérification', r'\bTODO\b', r'lorem', r'Fig\. ?—',
             r'pas encore (annonc|écrit|rédig|disponible|cliquable)', r'non renseignée?', r'au fil de l.eau', r'arrivent\.', r'incontournable', r'au cœur de', r'\bvéritable', r'Choisissez', r'undefined', r'\bnull\b', r'NaN', r'\[object']
for u, s in soupes.items():
    t = s.get_text(' ', strip=True)
    for p in INTERDITS:
        for m in re.finditer(p, t, flags=0 if p in (r'\bnull\b', 'NaN') else re.I):
            E['20-21 texte interdit'].append((u, t[max(0, m.start()-50):m.end()+30]))
    tp = principal(s).get_text(' ', strip=False)
    for m in re.finditer(r"[A-Za-zÀ-ÿ]'[A-Za-zÀ-ÿ]", tp):
        E['22 apostrophe droite'].append((u, tp[max(0, m.start()-30):m.end()+30].replace('\n', ' ')))
    for m in re.finditer(r'[^\s  («]([:;!?»])(?=\s)', tp):
        if m.group(1) == ':' and re.match(r'\d', tp[m.end():m.end()+2].strip() or 'x'):
            continue
        E['22 espace avant ponctuation'].append((u, tp[max(0, m.start()-30):m.end()+20].replace('\n', ' ')))
    for m in re.finditer(r'\.\.\.', tp):
        E['22 trois points'].append((u, tp[max(0, m.start()-30):m.end()+10]))

# Règle 16 : sources des données
def charge(dossier):
    out = {}
    for f in glob.glob(os.path.join(PROJET, 'src', 'data', dossier, '*.yaml')):
        try:
            out[os.path.basename(f)[:-5]] = yaml.safe_load(open(f, encoding='utf8'))
        except Exception as e:
            E['16 fichier illisible'].append((f, str(e)[:80]))
    return out
DISP, ORGS, STADES = charge('dispositifs'), charge('organisations'), charge('stades')
def sources_de(x):
    out = []
    def visite(v):
        if isinstance(v, dict):
            if 'url' in v and ('consulte_le' in v or 'titre' in v):
                out.append(v)
            for w in v.values():
                visite(w)
        elif isinstance(v, list):
            for w in v:
                visite(w)
    visite(x)
    return out
for nom, coll in (('dispositif', DISP), ('organisation', ORGS), ('stade', STADES)):
    for i, d in coll.items():
        if not isinstance(d, dict):
            continue
        srcs = sources_de(d)
        if not srcs:
            E['16 sans source'].append((f'{nom}/{i}', ''))
        for sx in srcs:
            c = sx.get('consulte_le')
            if not c:
                E['16 source sans date'].append((f'{nom}/{i}', sx.get('url', '')))
            else:
                try:
                    dc = c if isinstance(c, datetime.date) else datetime.date.fromisoformat(str(c))
                    if dc > AUJ:
                        E['16 date de lecture future'].append((f'{nom}/{i}', str(c)))
                except Exception:
                    E['16 date illisible'].append((f'{nom}/{i}', str(c)))

# Règle 17 : la page d'un stade liste exactement les dispositifs de ce stade
for st in STADES:
    u = f'/financement/{st}'
    if u not in soupes:
        continue
    vus = {a['href'].rsplit('/', 1)[1] for a in principal(soupes[u]).select('[data-grille] a[data-id]')}
    attendus = {i for i, d in DISP.items() if isinstance(d, dict) and st in (d.get('stades') or []) and d.get('statut') != 'retire'}
    for i in sorted(attendus - vus):
        E['17 stade : manque'].append((u, i))
    for i in sorted(vus - attendus):
        E['17 stade : en trop'].append((u, i))

# Règle 19 : la page Thèses ne liste que des thèses
if '/financement/theses' in soupes:
    for a in principal(soupes['/financement/theses']).find_all('a', href=re.compile('^/financement/dispositif/')):
        t = a.get_text(' ', strip=True)
        if re.search(r'post-?doc', t, re.I):
            E['19 thèses : post-doc'].append(('/financement/theses', t[:80]))

# Règle 13 : un nom d'organisation qui a sa fiche, écrit sans lien, dans une liste
noms_orgs = {}
for i, o in ORGS.items():
    if isinstance(o, dict) and o.get('statut', 'active') == 'active':
        for n in {o.get('nom'), o.get('nom_complet')}:
            if n and len(n) > 4:
                noms_orgs[n] = i
for u, s in soupes.items():
    for li in principal(s).find_all(['li', 'span', 'p']):
        if li.find(['li', 'p', 'a']):
            continue
        t = li.get_text(' ', strip=True)
        if t in noms_orgs and not li.find_parent('a'):
            E['13 nom sans lien'].append((u, f'{t} → /organisation/{noms_orgs[t]}'))

print(json.dumps({'regles': {k: len(v) for k, v in sorted(E.items())}}, ensure_ascii=False, indent=1))
for k, v in sorted(E.items()):
    print(f'\n=== {k} : {len(v)} (pages : {len(set(p for p, _ in v))})')
    for p, d in (v if k.startswith("13") else v[:40]):
        print('  ', p, '|', d)
