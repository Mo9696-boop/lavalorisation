# Liens internes du dossier dist : chaque href « /… » doit mener à une page
# (x.html, x/index.html, un fichier) ou à une redirection de netlify.toml.
import os, re, sys
from bs4 import BeautifulSoup
sys.stdout.reconfigure(encoding='utf-8')
DIST, TOML = sys.argv[1], sys.argv[2]
redir = set(re.findall(r'from\s*=\s*"([^"]+)"', open(TOML, encoding='utf-8').read()))
def existe(p):
    p = p.rstrip('/') or '/'
    if p == '/':
        return os.path.exists(os.path.join(DIST, 'index.html'))
    rel = p.lstrip('/')
    return any(os.path.exists(os.path.join(DIST, x)) for x in (rel, rel + '.html', os.path.join(rel, 'index.html')))
casses, n, pages = {}, 0, 0
for d, _, fs in os.walk(DIST):
    for f in fs:
        if not f.endswith('.html'):
            continue
        pages += 1
        page = '/' + os.path.relpath(os.path.join(d, f), DIST).replace('\\', '/').removesuffix('.html')
        soup = BeautifulSoup(open(os.path.join(d, f), encoding='utf-8').read(), 'html.parser')
        for a in soup.find_all(href=True):
            h = a['href']
            if not h.startswith('/') or h.startswith('//'):
                continue
            n += 1
            p = re.split(r'[?#]', h)[0]
            if not p or existe(p) or p in redir or p.rstrip('/') in redir:
                continue
            casses.setdefault(p, set()).add(page)
print('pages', pages, '| liens internes', n, '| cassés', len(casses), '| redirections', len(redir))
for p, src in sorted(casses.items())[:30]:
    print(' ', p, '←', ', '.join(sorted(src)[:3]))
