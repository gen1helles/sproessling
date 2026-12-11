# Sprössling – Anweisungen für Claude

Lies zuerst **ENTWICKLUNG.md** (Leitlinien, Arbeitsablauf, offene Punkte). Details stehen in `docs/` und werden nur bei Bedarf gelesen.

## Feste Regeln
- Sprache mit Lukas: Deutsch, knapp, direkt, ohne Floskeln. Bei unsicheren Aussagen Sicherheit in % angeben.
- `main` ist live (GitHub Pages). Immer auf eigenem Branch arbeiten und einen Pull Request öffnen. **Kleine Fixes, Bugfixes und kleines Balancing** direkt mergen und Lukas kurz Bescheid geben. **Große Features, neuer Content (Kapitel) und Design-Änderungen** erst nach seinem ausdrücklichen OK mergen (1–2 Feedback-Runden einplanen).
- Versionsschema: Bugfix/Polish → hintere Stelle (1.3.1 → 1.3.2). Größerer neuer Content → mittlere Stelle (1.3 → 1.4). Version immer mit `python3 dev/tools/version.py X.Y.Z` setzen (ändert alle Stellen + Service-Worker-Liste).
- Patch-Notes (`NOTES` in `js/lobby/neuigkeiten.js`) nur bei größeren Updates, sehr kompakt, ohne Technik und Zahlen.
- **Schwierigkeit (Lukas, gilt immer):** Ein neues Kapitel braucht mindestens ca. 5 Anläufe. Geschafft wird es durch Gegner lernen, bessere Werte/Waffen und nur ein bisschen Build-Glück, nie durch Durchrennen im ersten Versuch. Gegner dürfen so hart treffen wie K1 für Neulinge; Gegnerleben kräftig steigern, damit OP-Builds nicht durch-one-shotten. Bosskämpfe dauern realistisch 45–60 s.
- Qualität vor Menge: Bei allem Neuen (Kapitel, Features, Design) nicht am Aufwand sparen.
- Keine neuen Features ungefragt. Polish vor Content. Kein Pay-to-Win, keine Energie, kein Daily Grind, keine aktiven Helden-Fähigkeiten.
- Vor dem Fertigmelden: `python3 dev/tests/err.py` und die thematisch passenden Tests laufen lassen (Server: `bash dev/srv.sh`). Bei Optik-Änderungen Screenshots zeigen.
- Neues Kapitel oder geänderte Gegnerwerte: vor dem PR `python3 dev/tools/wandcheck.py` laufen lassen und Kapitelzeile + Ampel in den PR schreiben (ENTWICKLUNG.md 5). Feedback-Exporte mit `dev/tools/anlaeufe.py` auswerten.
- **ENTWICKLUNG.md nach jeder Änderung aktualisieren** (Stand, Feedback, Offen, Versionen) und im selben Branch committen. Ausführliches gehört nach `docs/`.
- Lukas an offenes Feedback (ENTWICKLUNG.md 9) erinnern, bis er es gegeben hat.
- Im Repo-Wurzelordner nie `rm *.png` und nie ungeprüft `git add -A` (App-Icons gingen so schon verloren). Dateien einzeln oder per Ordner hinzufügen.

## Sparsam arbeiten (Nutzungslimit von Lukas)
- **Nur die Module lesen, die die Aufgabe braucht** (Karte unten). Erst `grep -n`, dann gezielt Zeilenbereiche (`sed -n 'a,bp'` bzw. Read mit offset/limit). Große Dateien nie komplett ausgeben oder lesen.
- ENTWICKLUNG.md reicht als Einstieg. `docs/systeme.md`, `docs/balancing.md`, `docs/ideen.md`, `docs/archiv/` nur per grep zum konkreten Thema.
- Test-Ausgaben kürzen (`| tail -20`). Screenshots nur ansehen/zeigen, wenn es um Optik geht.
- Nicht dieselbe Datei mehrmals lesen; nach einem Edit nicht zur Kontrolle neu lesen.

## Dateikarte (Spiel-Code)
`index.html` enthält nur HTML (Bildschirme/Knöpfe) und lädt `css/spiel.css` sowie die Module aus `js/` als normale `<script>`-Dateien **in fester Reihenfolge** (alle teilen sich einen globalen Gültigkeitsbereich, `'use strict'` je Datei). Kein Build-Schritt.

**Ladereihenfolge beachten:** Code, der *beim Laden* läuft (nicht in Funktionen), darf nur Funktionen/Konstanten aus derselben oder einer früheren Datei benutzen. Funktionen, die erst später (Klick, Schleife) aufgerufen werden, dürfen alles benutzen. Neue Datei: in `index.html` an passender Stelle eintragen, dann `python3 dev/tools/version.py` (Service-Worker-Liste).

| Datei (`js/…`) | Inhalt |
|---|---|
| `kern.js` | Hilfsfunktionen (`$`, `rand`, `clamp` …), `VER`, `FAIR`, Speicher (`store`, `best`) |
| `audio.js` | Soundeffekte (`sfx`), prozedurale Musik (`MTH`, `musSet`, `musBoss`) |
| `daten/raeume.js` | Raumpläne K1–K10, K13, K14 (`ROOMS…`), Paletten `PAL_*`, **`CHAPTERS`** (Kapitelwerte, Bosse, Leben/Schaden-Faktoren) |
| `daten/raeume-k11-16.js` | Raumpläne + `CHAPTERS`-Einträge K11, K12 (Flucht `FLS`), K15, K16 |
| `welt.js` | Raster, Kollision, Sichtlinie, Wegfindung (`grid`, `parseRoom`, `collide`, `pathDir`) |
| `skills.js` | Run-Fähigkeiten `SK`, Waffenarten `WPN`, Skill-Stufen `S` |
| `spielzustand.js` | **Gegnerwerte `ED`**, Gegnercodes `CH`, Run-Zustand `G`/`P`, `newRun`, Flüche/Segen, `recalc`, Ante |
| `ablauf.js` | Weggabelung K9, Türen, Händler, `loadRoom`, `saveRun`/`resumeRun`, Wellen, Geheimräume, `spawnRoom`, `mkEnemy` |
| `rivale.js` | Wandernder Rivale |
| `eingabe.js` | Joystick, Maus, Tastatur, PC-Modus |
| `effekte.js` | Partikel, Schadenszahlen, Truhenflug, Boss-Sprechblasen `BSAY`, Banner |
| `kampf.js` | Zielwahl, Schüsse, Klingen, Treffer, Phasen-Tore, `damage`/`kill`/`hurt`, Strahlen, Gegnergeschosse, Explosionen |
| `gegner/verhalten.js` | Gegnerverhalten `BH` für K1–K6, Elite, Standardboss, `updEnemy` |
| `update.js` | Spieler-, Pfeil-, Geschoss-, Begleiter-, Fallen-Update, `update()`, `phaseLogic` |
| `meta/fortschritt.js` | `META` + Migrationen, Items `ITEMS`/`RAR`/`SETS`, Talente `TAL`, Truhenarten, Begleiter `PETS`, Spielzeit, `metaStats` |
| `meta/item-bilder.js` | Bilder für Items, Waffen, Truhen, Begleiter, Eier; `heroCanvas` |
| `meta/inseln.js` | Kapitel-Inseln (`ISL`, `islandCanvas`, Effekte), Inseln K11/K12/K16, Installations-Tipp |
| `lobby/lobby.js` | Reiter, Nachhol-Pop-ups (`catchUp`), Medaillen, Kapitel-Infos, `renderHome` |
| `lobby/rangliste.js` | Freundes-Rangliste (`rk*`), Kronen, Profil-Vergleich |
| `lobby/laden.js` | Laden, Kosmetik, Tages-/Wochenangebote, `renderShop` |
| `lobby/ausruestung.js` | Ausrüstung, Helden-Auswahl, Item-Fenster, Glut-Umschmieden, Begleiter-Liste, Fusion |
| `lobby/truhen.js` | Truhen öffnen, Fusions-/Legendär-Animation |
| `lobby/talente.js` | Talente, Einstellungen, Feedback kopieren, Sichern/Laden, DEV-Codes |
| `run/auswahl.js` | Bildschirme (`show`), Fähigkeitenwahl (`openPick`/`choose`), Helden `CHARS`, Glücksrad, Pause |
| `run/modi.js` | Feedback-Log, Wochenregeln, **Glut `GLUT`**, Herausforderung/Fair, Geister-Lauf, Proben `MODES`, Erfolge `ACH` |
| `run/ende.js` | `endRun`, Siegesfanfare, Knöpfe in Menü/Pause/Ende |
| `zeichnen/gelaende.js` | `resize`/Kamera, Gelände `drawTerrain`, Büsche, Felsen |
| `zeichnen/held.js` | Grundformen (`rrect`, `circ` …), Hüte/Auren, sichtbare Ausrüstung, Held, Waffen |
| `zeichnen/gegner.js` | `drawEnemy`, Gegner-Zeichnungen `DR` für K1–K6, Skins |
| `zeichnen/effekte.js` | Geschosse, Spuren, Türen, Warnungen `drawTelegraphs`, Partikel, Texte |
| `zeichnen/render.js` | `render()` (Hauptzeichnung), Nebel, Minikarte, Expedition K6 |
| `kapitel/k07.js` … `k10.js` | Je Kapitel: Gegnerverhalten (`Object.assign(BH,…)`) + Zeichnungen (`Object.assign(DR,…)`) |
| `kapitel/k11-12.js` / `k11-12-zeichnen.js` | K11 Erzklüfte + K12 Dornenreich: Werte, Mechanik, Verhalten / Zeichnungen |
| `kapitel/k13.js` / `k14.js` | K13 Bibliothek (+ Umwelt K13/K14: Portale, Wind) / K14 Wolkenreich |
| `kapitel/k15.js` / `k15-zeichnen.js` | K15 Schiffsfriedhof: Werte, Gezeiten, Verhalten / Zeichnungen |
| `kapitel/k16.js` | K16 Sporengrund komplett |
| `zeichnen/hud.js` | HUD, Symbole `drawIcon`, App-Symbol |
| `weltenbaum/daten.js` | Weltenbaum-Projekte `WBP`, Material, Aspekte, Logik |
| `schleife.js` | Hauptschleife `frame()`, Startzustand |
| `lobby/teilen.js` | Teilen-Bild, Duell-Karte |
| `lobby/neuigkeiten.js` | Patch-Notes `NOTES`, Story-Intro |
| `weltenbaum/szene-bild.js` / `szene.js` | Weltenbaum-Zeichnung `WBS` / Bedienung, Panel, Bauen, Lobby-Knopf |
| `start.js` | Start (Menü, Splash), `window.__spr` (Test-Zugang), Service Worker |

Typische Aufgaben: **neues Kapitel** → `daten/raeume*.js` (Räume, `CHAPTERS`), `spielzustand.js` (`ED`) oder eigene `kapitel/kNN.js` (wie K15/K16 mit `Object.assign(ED/BH/DR,…)`), Insel in `meta/inseln.js`, Patch-Notes. **Balancing** → `CHAPTERS`/`ED`. **Shop** → `lobby/laden.js`. **Glut** → `run/modi.js`. **Optik Menüs** → `css/spiel.css` + `index.html`.
Sonstiges: `sw.js` (Service Worker), `dev/tests/` (Playwright-Tests, Liste in `dev/tests/README.md`), `dev/tools/` (wandcheck, druck, anlaeufe, version).
