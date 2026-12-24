#!/usr/bin/env python3
"""Copie les jeux depuis leur dossier de travail et les prépare pour le site.

Usage : python3 outils/importer.py <dossier des sources>
Prend *.html, commun.css, les *.js chargés par les pages et images/, puis ajoute à chaque
page l'icône, l'ouverture en plein écran, la police locale et le mode hors connexion.
"""
import hashlib, json, pathlib, re, shutil, sys

src = pathlib.Path(sys.argv[1]).resolve()
site = pathlib.Path(__file__).resolve().parent.parent
if src == site: sys.exit('Le dossier des sources doit être différent du site.')

TETE = '''<meta name="robots" content="noindex">
<link rel="stylesheet" href="polices/fredoka.css">
<link rel="stylesheet" href="app.css">'''
APP = '''
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Salle de jeux">
<meta name="theme-color" content="#2a1138">
<link rel="manifest" href="manifest.webmanifest">
<link rel="apple-touch-icon" href="icones/icone-180.png">
<link rel="icon" href="icones/icone-192.png">
<script src="app.js" defer></script>'''

pages = sorted(src.glob('*.html'))
if not (src / 'index.html').exists(): sys.exit('index.html est introuvable dans les sources.')
files = {'polices/fredoka.css', 'polices/fredoka-latin.woff2', 'app.css', 'app.js', 'manifest.webmanifest',
         'icones/icone-180.png', 'icones/icone-192.png'}
for p in pages:
    t = p.read_text('utf-8')
    for f in re.findall(r'<(?:script|link)[^>]*?(?:src|href)="([\w./-]+)"', t):
        shutil.copyfile(src / f, site / f) if '/' not in f else sys.exit(f'{p.name} : chemin non prévu {f}')
        files.add(f)
    t = re.sub(r'<meta name="claude:[^>]*>\n?', '', t)
    t, n = re.subn(r'<link rel="stylesheet" href="https://fonts\.googleapis\.com[^>]*>', TETE + (APP if p.name == 'index.html' else ''), t)
    if n != 1: sys.exit(f'{p.name} : lien de police attendu une fois, trouvé {n}')
    ext = re.findall(r'(?:src|href)="https?://[^"]*', t)
    if ext: sys.exit(f'{p.name} : ressource externe {ext}')
    (site / p.name).write_text(t, 'utf-8')
    files.add(p.name)

# images/ est une copie exacte des sources : les images retirées disparaissent aussi du site.
if not (src / 'images').is_dir(): sys.exit('Le dossier images/ est introuvable dans les sources.')
if (site / 'images').exists(): shutil.rmtree(site / 'images')
(site / 'images').mkdir()
for f in sorted((src / 'images').rglob('*')):
    if f.is_file():
        d = site / 'images' / f.relative_to(src / 'images')
        d.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(f, d)

# Les vignettes de l'accueil sont gardées dès la première visite.
files |= {f.relative_to(site).as_posix() for f in (site / 'images/accueil').glob('*.jpg')}
empreintes = {f.relative_to(site).as_posix(): hashlib.sha256(f.read_bytes()).hexdigest()[:8]
              for f in sorted((site / 'images').rglob('*')) if f.is_file()}

h = hashlib.sha256()
for f in sorted(files): h.update(f.encode() + (site / f).read_bytes())
sw = (site / 'outils/sw-modele.js').read_text('utf-8')
(site / 'sw.js').write_text(sw.replace('__VERSION__', h.hexdigest()[:10]).replace('__FICHIERS__', json.dumps(['./'] + sorted(files))).replace('__EMPREINTES__', json.dumps(empreintes, separators=(',', ':'))), 'utf-8')
print(len(pages), 'pages,', len(files), 'fichiers de base,', sum(f.is_file() for f in (site / 'images').rglob('*')), 'images')
