# Anläufe bis zum ersten Kapitelsieg aus Feedback-Exporten („Einstellungen → Feedback kopieren“).
# Aufruf: python3 dev/tools/anlaeufe.py export1.txt [export2.txt …]   (ältester Export zuerst; ohne Datei: liest stdin)
# Leitlinie Lukas (9.12.): ein neues Kapitel soll mind. ~5 Anläufe brauchen (Gegner lernen, Werte verbessern, etwas Build-Glück).
# Grenzen: Ein Export enthält nur Runs seit dem letzten Kopieren (max. 80 gespeichert). Kapitel, die schon vor dem
# ersten Export geschafft waren, lassen sich nicht zählen. Schwer-Modus, Glut und Proben zählen nicht.
import re, sys
from collections import defaultdict
txt = ''.join(open(f, encoding='utf-8').read() + '\n' for f in sys.argv[1:]) if len(sys.argv) > 1 else sys.stdin.read()
runs = []
for line in txt.splitlines():
    m = re.match(r'^(?:\S+\s+)?(?:v[\d.]+\s+)?K(\d+) R(\d+)(.*?)( SIEG| †)(.*)$', line.strip())
    if not m or '(schwer)' in m.group(3) or '(Glut' in m.group(3): continue
    by = m.group(5).split(' · ')[0].strip()
    runs.append((int(m.group(1)), int(m.group(2)), m.group(4) == ' SIEG', by))
tries, won, deaths = defaultdict(int), {}, defaultdict(list)
for ch, r, w, by in runs:
    if ch in won: continue
    tries[ch] += 1
    if w: won[ch] = tries[ch]
    else: deaths[ch].append(f"R{r}" + (f" {by}" if by else ''))
for ch in sorted(tries):
    n = tries[ch]
    if ch in won:
        st = 'zu leicht (<5 Anläufe)' if won[ch] < 5 else ('ok' if won[ch] <= 25 else 'sehr zäh (>25) – Spitzen prüfen')
        print(f"K{ch}: Sieg im {won[ch]}. Anlauf – {st}")
    else:
        print(f"K{ch}: {n} Anläufe, noch kein Sieg")
    if deaths[ch]:
        rooms = defaultdict(int)
        for d in deaths[ch]: rooms[d.split()[0]] += 1
        top = sorted(rooms.items(), key=lambda x: -x[1])[:4]
        print('   Tode: ' + ', '.join(deaths[ch]) + '   | häufigste Räume: ' + ', '.join(f"{k}×{v}" for k, v in top))
