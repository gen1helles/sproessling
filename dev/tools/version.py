#!/usr/bin/env python3
"""Version an allen Stellen setzen und Service-Worker-Dateiliste neu bauen.
Aufruf:  python3 dev/tools/version.py 1.14.3      (ohne Argument: nur prüfen + Dateiliste aktualisieren)
Stellen: VER in js/kern.js, <div id="ver"> und alle ?v= in index.html, V in sw.js.
Die Dateiliste in sw.js (FILES) wird aus index.html (js/, css/) + Icons, Fonts, Sounds erzeugt."""
import re, sys, pathlib
R = pathlib.Path(__file__).resolve().parents[2]
idx = (R/'index.html').read_text(encoding='utf-8')
kern = (R/'js/kern.js').read_text(encoding='utf-8')
sw = (R/'sw.js').read_text(encoding='utf-8')
cur = re.search(r"VER='v([\d.]+)'", kern).group(1)
new = sys.argv[1].lstrip('v') if len(sys.argv) > 1 else cur
idx = re.sub(r'(<div id="ver">)v[\d.]+(</div>)', rf'\g<1>v{new}\g<2>', idx)
idx = re.sub(r'\?v=[\d.]+"', f'?v={new}"', idx)
kern = kern.replace(f"VER='v{cur}'", f"VER='v{new}'")
sw = re.sub(r"const V='fernweh-v[\d.]+'", f"const V='fernweh-v{new}'", sw)
mods = re.findall(r'(?:src|href)="((?:js|css)/[^"?]+)\?v=', idx)
assets = ['manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-maskable-192.png', 'icon-maskable-512.png']
assets += sorted('fonts/'+p.name for p in (R/'fonts').glob('*.woff2')) + sorted('sfx/'+p.name for p in (R/'sfx').glob('*.wav'))
files = ['./', 'index.html'] + [f'{m}?v={new}' for m in mods] + assets
sw = re.sub(r'const FILES=\[.*?\];', 'const FILES=' + str(files).replace("'", '"').replace(', ', ',') + ';', sw, flags=re.S)
for p, t in (('index.html', idx), ('js/kern.js', kern), ('sw.js', sw)):
    (R/p).write_text(t, encoding='utf-8')
for p in mods + assets:
    assert (R/p).exists(), 'fehlt: ' + p
print(f'Version v{new}: {len(mods)} Module, {len(files)} Dateien im Service Worker')
