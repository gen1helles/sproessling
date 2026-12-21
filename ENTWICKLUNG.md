# Sprössling – Entwicklungsnotizen

Stand: 17. Dezember 2026 · Version **v1.17.5** (Kapitel 18 Der Titan = Finale Zyklus 1, live seit 17.12.)

Diese Datei ist der Einstieg für jeden neuen Thread: kurz halten! Ausführliches steht in `docs/` (nur per grep lesen): `docs/systeme.md` (alle Systeme im Detail), `docs/balancing.md` (Balancing-Entscheidungen), `docs/ideen.md` (Ideen, Analysen), `docs/archiv/` (alter Feedback- und Versionsverlauf). Welche Code-Datei was enthält: **Dateikarte in CLAUDE.md**.

---

## 1. Links und Orte

| Was | Wo |
|---|---|
| Spiel (für Freunde) | https://gen1helles.github.io/sproessling/ |
| Repo (öffentlich, GitHub Pages) | `gen1helles/sproessling`, Branch `main` |
| Claude-App-Artifact | Slug `f3812173-00b7-4a75-93ab-3bccc5d50826` (https://claude.ai/artifact/X4zzbyPA2iCXzzCPYaRbd7) |
| Frühere Adresse (tot, Netlify-Kontingent aufgebraucht) | teal-salamander-3a36ef.netlify.app |

Das Repo ist die einzige Quelle der Wahrheit. Gearbeitet wird direkt im geklonten Repo.

---

## 2. Spielidee und Leitlinien (von Lukas festgelegt)

- Eigenes Archero-artiges Action-Roguelite, Browser-Canvas, **Hochformat, Handy zuerst**, als PWA installierbar. Deutsch.
- Zielgruppe: Lukas und Freunde, die früher zusammen Archero gespielt haben (Wettstreit, wer zuerst weiter ist).
- **Kein Pay-to-Win, keine Energie, kein Daily Grind.** Fortschritt nur durchs Spielen. Das Tagesangebot im Laden ist ein freiwilliger Bonus ohne Serien/Verpassen-Druck.
- Glücksmomente (Truhen, Booster-Öffnen, zufällige Fähigkeiten) sind ausdrücklich erwünscht, aber fair. Seltene Funde nicht zu bombastisch inszenieren, damit epische/legendäre Funde wirken.
- Nicht kindlich. Stil-Referenz: Mini-Shoot Adventures (süß, hochwertig, stimmig) und Archero.
- Jedes Kapitel ein eigenes Biom.
- Story nur als Mini-Intro beim ersten Start, nicht zwischendurch.
- **Keine aktiven Helden-Fähigkeiten** per Extra-Taste (man soll mit Ausweichen beschäftigt sein). Stattdessen pro Held 1–2 passive Helden-Skills, die zufällig im Run auftauchen.
- Kleine Versionsnummer immer sichtbar.
- **Selbst herausfinden statt Text-Erklärungen** (Lukas 9.12.): Keine Erklärungen zu Boss-Phasen, Boss-Angriffen, neuen Gegnertypen, Raum-Mechaniken oder dazu, was hinter Türen/Wänden wartet – das Entdecken ist Teil des Spaßes. Ausnahme: grundlegende Hinweise in Kapitel 1 (und 2). Phasenwechsel nur sichtbar machen (Animation, Schild, Aura, Sprechblase). Kapitel-Pop-ups zeigen nur den Stimmungstext aus den Patch-Notes (`chTeaser`). Neue *Funktionen* (Menüs, Belohnungssysteme) bekommen weiter ein einmaliges Pop-up.
- **Polish vor neuem Content.** Erst mal keine weiteren Extra-Features („sonst wird es zu überladen“), außer Lukas wünscht sie.
- **Pop-ups in Häppchen** (Lukas 9.12.): Nie viele Info-Pop-ups auf einmal. Nachhol-Pop-ups (`catchUp`) zeigen höchstens 2 pro Lobby-Besuch (1, wenn schon Run-Meldungen anstehen), der Rest kommt bei späteren Besuchen. „Ausgeruht“ zuerst. Patch-Notes nach langer Pause: höchstens 3 Kapitel und 6 Punkte, dann „… und vieles mehr“. Neue Pop-ups immer mit `&&q.length<CAP` einbauen.
- Musik ist nett, aber nicht wichtig. Wichtiger ist der Kampf-Sound.
- **Schwierigkeit neuer Kapitel (Lukas, 9.12., gilt immer):** Ein neues Kapitel soll mind. ~5 Anläufe brauchen. Schaffen durch Gegner-Lernen, bessere Werte/Waffen und nur ein *bisschen* Build-Glück, nicht im ersten Versuch durchrennen. Nie leichter als K1 damals; Gegnerleben steigt vorrangig, damit OP-Builds nicht alles one-shotten. Prüfen mit `dev/tools/wandcheck.py` (vorab) und `dev/tools/anlaeufe.py` (echte Exporte).
- Themen für neue Kapitel: nichts Kindliches. Früher vorgeschlagen und **abgelehnt**: Roboter, Tiefsee, Astronaut, Naschland.
- Langfristiger Wunsch: Ausrüstung soll teilweise auch optisch am Helden sichtbar sein (nicht jedes Teil). Umgesetzt für Sprössling und Wanderer (v1.3.9), Steinling fehlt noch.
- Vorbild-Gefühl aus Archero: flüssige Steuerung, Feedback bei jedem Schuss, Dopamin beim perfekten Build, Gegner-Abwechslung je Kapitel, indirekter Wettstreit mit Freunden.

---

## 3. Zusammenarbeit mit Lukas

- **Veröffentlichen:** kleine Fixes/Bugfixes/kleines Balancing direkt mergen und kurz melden; große Features, neuer Content und Design erst nach Lukas' OK (1–2 Feedback-Runden).
- **Versionsschema:** Bugfix/kleiner Polish hebt die hintere Stelle (1.3.0 → 1.3.1). Nur größerer neuer Content hebt die mittlere (Beta 1.3 → 1.4).
- **Patch-Notes** (`NOTES` im Code) nur bei größeren Updates, sehr kompakt, keine Technik, keine Zahlen. Neues Kapitel: Eintrag mit `ch:{ci,n,t}` – das Pop-up zeigt dann groß Kapitelname, Insel und zwei Sätze Teaser (Lust aufs Kapitel, keine Mechanik-Details), Stichpunkte entfallen. Spezial-Kapitel nie als „Spezial-Kapitel“ bezeichnen (Lukas, 8.12.).
- Antworten auf Deutsch, knapp, direkt, ohne Floskeln. Bei unsicheren Aussagen eine Sicherheits-Einschätzung in % angeben.
- Bei Änderungen Screenshots zeigen, wenn es um Optik geht.
- Lukas regelmäßig an offenes Feedback erinnern (siehe Abschnitt 9), bis er es gegeben hat.
- Claude steuert den Entwicklungsprozess mit: vor größeren Schritten sagen, welches Feedback noch fehlt, und selbst sinnvolle nächste Polish-Schritte vorschlagen (aber nicht ungefragt bauen).
- Bei mehreren Wünschen in einer Nachricht nacheinander abarbeiten; Lukas schickt oft Zusatzwünsche, während gearbeitet wird.
- Feedback von Freunden kommt als Text aus „Einstellungen → Feedback kopieren“ (alle Runs seit dem letzten Kopieren).

---

## 4. Technik

### Dateien
- `index.html` – nur HTML der Bildschirme + Liste der `<script>`-Module (ca. 23 KB). `css/spiel.css` – Gestaltung.
- `js/` – Spiel-Code in ~50 Modulen (klassische Skripte, gemeinsamer globaler Gültigkeitsbereich, feste Ladereihenfolge). **Karte und Regeln: CLAUDE.md.** Bis v1.14.1 war alles in einer 1,2-MB-`index.html` (Umbau v1.14.2, Spiel unverändert).
- `sw.js` – Service Worker, Cache-Name `V='fernweh-vX.Y.Z'`, Liste `FILES` (wird von `dev/tools/version.py` erzeugt). Seitenaufruf lädt immer frisch (no-cache), Module tragen `?v=Version` in der URL → neue Version = neue URLs, offline aus dem Cache.
- `manifest.webmanifest`, `icon-*.png` (nie löschen!), `thumb.png`, `fonts/` (Fredoka), `sfx/` (Kenney-Sounds, CC0).
- `dev/` – Werkzeuge und Tests. `docs/` – ausgelagerte Notizen.

### Wichtige Globals
- `G` Run-Zustand (Raum, Gegner `G.en`, Kristalle/Herzen `G.gm`, `G.boss`, `G.mode`, `G.chests` …), `P` Spieler, `S` Skill-Stufen im Run, `META` dauerhafter Spielstand, `CH_I` aktuelles Kapitel, `state` (`menu|play|pick|pause|end`).
- Daten: `CHAPTERS` (Werte, Skins, Bosse), `ROOMS…ROOMS8`, `ED` (Gegnerwerte), `BH` (Gegnerverhalten), `DR` (Gegner zeichnen), `SK` (Fähigkeiten), `ITEMS`, `RAR`, `CHESTS`, `TAL`, `PETS`, `CHARS` (Helden), `WPN` (Waffenarten), `ACH` (17 Erfolge), `MODES`, `AMODS`, `WRULES`, `MTH` (Musik-Themen), `ISL` (Inselpaletten), `NOTES` (Patch-Notes, neueste zuerst).
- Speicher: `localStorage` mit Präfix `spr_` (`spr_meta`, `spr_best`, `spr_run`, …).
- Debug-Hook: `window.__spr` (u. a. `G, META, P, S, state, mkEnemy, kill, newRun, loadRoom, openPick, choose, itemCanvas, chestCanvas, CHAPTERS, mus`).
- URL-Parameter `?ns` überspringt Splash und Intro (für Tests).
- Test-Codes in den Einstellungen: `DEV1`–`DEV19` (bisher belegt bis DEV12) = Profil mit Kapitel 1…n−1 geschafft, passender Ausrüstung und **festen** Kristallen (4000 + 1500 je geschafftem Kapitel, nie addiert). Beim ersten DEV-Code wird der echte Stand (`spr_meta`, `spr_best`, `spr_run`) nach `spr_bak_*` gesichert; weitere DEV-Codes überschreiben die Sicherung nicht. `NORMAL` stellt exakt diesen Stand wieder her (inkl. unterbrochenem Run) und tut ohne aktives Test-Profil nichts.
- Sichern/Laden (`#sSave`, `realSave`, `saveParse`): Code `SPR1:` + Base64-JSON aller `spr_`-Schlüssel. Sichern exportiert **immer den echten Stand** (im Test-Profil die `spr_bak_*`-Daten), nie `spr_bak_*` selbst. Laden über eigenes Textfeld (kein `prompt`), zeigt vorab eine Zusammenfassung, toleriert Leerzeichen/Zeilenumbrüche und lädt bei alten Codes aus einem Test-Profil automatisch den echten Stand. `saveLock` verhindert Schreiben zwischen Übernehmen und Neuladen.

### Systeme (Kurzüberblick)
- **Kapitel 1–5, 7, 8 und 10:** Räume (K1: 10, K2–K5: 20, K7/K8: 25, K10: 30). **Kapitel 9 (Zwielichtwald):** Spezial-Kapitel Weggabelung (`path:true`, 24 Räume, Türwahl nach jedem Raum). Räume mit Zwischenboss und Boss, Rastplätze, Glücksrad (Kristallkäfer), Pakte. **Kapitel 6 (Nebelmoor):** Expeditions-Format (`exp:true`, offene Karte mit Kamera).
- **Proben-Reiter:** Wochenprobe (`week`, 12 Räume, wöchentlich gleiche Regel für alle), Wellenprobe (`arena`, endlos), Hüterprobe (`rush`, alle geschlagenen Bosse am Stück). Erfolge ebenfalls dort.
- **Helden:** Sprössling (Start), Wanderer (2500), Steinling (4000), je mit passivem Helden-Skill und eigenen Run-Skills.
- **Waffen:** Bogen, Sichel, Stab, Klingen (über Kapitelsiege freigeschaltet).
- **Ausrüstung:** 5 Plätze, 5 Seltenheiten, Verschmelzen (3 gleiche → nächste Stufe), Sets, Joker-Splitter.
- **Laden:** Tagesangebot, Kristall-/Königstruhe (mit Pity), Schmiedetruhe, Wöchentlicher Händler, Aussehen (Hüte/Auren/Spuren/Schals), Verbrauchsgüter. Item-Bilder antippen = Vorschau. Seit 1.12 kein Begleiter-Ruf mehr (Begleiter nur übers Nest im Weltenbaum).
- **Weltenbaum** (ab 1.12, frei ab Kapitel 10): Bauprojekte rund um den Baum, siehe Abschnitt 6 „Weltenbaum“.
- **Musik:** prozedural per WebAudio (`MTH`, `musSet`, `musWatch`, `musBoss`), eigenes Thema je Kapitel + Lobby, eigener Boss-Track. Schalter „Musik: an/leise/aus“.
- **PC-Modus** (`body.pc`, nur Querformat + Maus): Menüs als mittige, vergrößerte Spalte (`--uiz`), HUD über dem Spielfeld, Tastatur (WASD/Pfeile, Esc, 1–3, Enter/Leertaste, F), größeres Feld bei Tastatursteuerung.
- **Teilen:** `shareCard()` erzeugt ein Bild (1080×1350) mit Held, Ausrüstung, Inseln, Rekorden; `doShare()`/`shareGo()`.
- **Feedback-Log:** `fbLog()` speichert bis 80 Runs in `META.fb`, `fbText()` exportiert alles seit `META.fbSent`.

---


---

## 5. Arbeitsablauf

### Einrichten (neuer Thread)
```bash
pip install playwright --break-system-packages   # falls nötig; Browser liegt unter /opt/pw-browsers
bash dev/srv.sh          # Server auf Port 8765 (stirbt zwischen Antworten → vor Tests neu starten)
```
Passt die Playwright-Version nicht zum Browser („Executable doesn't exist … chromium_headless_shell-NNNN“): `ln -sfn /opt/pw-browsers/chromium_headless_shell-1243 /opt/pw-browsers/chromium_headless_shell-NNNN`.

### Ändern
- Erst per `grep -n` in `js/` die Stelle finden (Dateikarte in CLAUDE.md), dann nur diesen Bereich lesen.
- Größere Ersetzungen gern als kleines Python-Skript, das die Trefferzahl prüft (`assert s.count(a)==1`).
- Code, der beim Laden läuft, nur mit Funktionen/Konstanten aus derselben oder früheren Dateien (Reihenfolge in `index.html`).

### Testen
`python3 dev/tests/err.py` (Konsolenfehler beim Start) immer, dann die passenden Tests aus `dev/tests/README.md`. Stand 11.12. (v1.14.2): 77 von 88 Tests grün. Schlagen schon im alten Stand v1.14.1 genauso fehl (veraltet, meist weil neue Pop-ups Klicks blockieren): `awk_t`, `fair_t`, `fresh`, `golem_t`, `hard_test`, `ig`, `meta2_t`, `modes_t`, `pq_t`. `pz_t` und `reach_t` sind zeitkritisch: einzeln laufen lassen, nicht parallel.

### Werte-Mauer-Check und Ausweich-Druck
Pflicht vor jedem PR mit neuem Kapitel oder Gegner-Werten: `python3 dev/tools/wandcheck.py` und die Zeile(n) des Kapitels samt Ampel in den PR schreiben. Das Skript stellt für jedes Kapitel die Gegnerwerte am Kapitelende (Leben/Schaden-Faktor, Boss-Leben) gegen die Grundstärke des Spielers ohne Run-Fähigkeiten: DEVn-Profil (so testen die Threads) und MAX-Profil (alles ausgebaut = Decke des Fortschritts). **Kill-Last** = Gegnerleben / Grund-DPS, **Treffer-Last** = Gegnerschaden / Leben, beide relativ zu K1 mit DEV1. Ampel: gelb bei Sprung >30 % zum Vorkapitel oder MAX-Treffer-Last >1,3, rot bei MAX-Treffer-Last >1,6 oder MAX-Kill-Last >1. MAX-Treffer-Last um 1,0 ist gewollt (Lukas 9.12.). Außerdem gelb „zu leicht“, wenn Kill- und Treffer-Last unter dem Vorkapitel liegen (außer K6).
`dev/tools/anlaeufe.py export.txt …`: zählt aus Feedback-Exporten die Anläufe bis zum ersten Sieg je Kapitel und die häufigsten Todesräume; <5 Anläufe = „zu leicht“, >25 = Spitzen prüfen. Bei jedem eingehenden Export laufen lassen und in Abschnitt 8 notieren. Grenzen: ohne Run-Fähigkeiten, Waffen-Spezial, Begleiter, Ausweichen; DEV-Profile wählen Ausrüstung zufällig (Mittel aus 40).

**Ausweich-Druck (`dev/tools/druck.py <K> [Räume] [Angriff] [Leben]`):** Ausweich-Bot spielt Räume mit festen Werten (Standard Angriff 409, Leben 600) und meldet Schaden, Räumzeit, Schadensquellen. Nur als Vergleich zwischen Kapiteln (streut stark). Boss-Dauer einzeln messen, nicht parallel.

### Version erhöhen
`python3 dev/tools/version.py X.Y.Z` setzt `VER` (js/kern.js), `#ver` und alle `?v=` (index.html) sowie `V` + `FILES` (sw.js). Bei größeren Updates zusätzlich neuen Eintrag vorne in `NOTES` (`js/lobby/neuigkeiten.js`; 5–6 kurze Punkte, bei neuem Kapitel `ch` mit Teaser).

### Veröffentlichen
`main` ist live (GitHub Pages baut automatisch). Eigener Branch → Pull Request → mergen (kleine Fixes direkt, Großes erst nach Lukas' OK, siehe CLAUDE.md) → nach 1–2 Minuten live. Hinweis an Lukas: ggf. App einmal schließen und neu öffnen. Das alte Claude-App-Artifact wird nicht mehr gepflegt (bräuchte jetzt alle Dateien aus `js/` und `css/`).

---

## 6. Stand (v1.17.6)

- **v1.17.6 (PR, wartet auf Lukas' OK):** Prototyp **Wildnis** (Lukas 21.12.: neue Richtung à la Diablo/Torchlight, Kampfstil gleich). Versteckt hinter Code WILDNIS. Offenes Gebiet Wildwald → Wurzelgruft (3 wechselnde Räume) → Moderfürst. Beute mit 13 zufälligen Eigenschaften, eigener Spielstand `spr_wild`. Details `docs/wildnis.md`.

- **v1.17.0 (live 17.12.):** Kapitel 18 Der Titan, Finale von Zyklus 1: Abstieg Schulter → Brust → Herz, Story-Tafeln davor/danach. Details `docs/systeme.md` („Kapitel 18“). Zyklus 2 kommt später als eigenes Paket.

- **v1.14.17:** Spielstand-Code kürzer: Sichern erzeugt `SPR2:` (deflate-raw + Base64url, ca. 10× kürzer bei großem Profil), Fallback auf `SPR1:` ohne CompressionStream; Import liest SPR1 und SPR2. Neue Knöpfe „Als Datei sichern“/„Aus Datei laden“ (.txt). Ranglisten-Codes (SPRR1) unberührt. Tests: `save_t.py`, `save2_t.py`.
16 Kapitel (K6 Expedition, K9 Weggabelung, K12 Flucht, K15 Gezeiten als besondere Kapitel), Proben (Woche, Welle, Hüter, Herausforderung/Fair, Geister-Lauf), Glut bis ~30, Rangliste mit Freunden, Weltenbaum (ab K10), Laden mit Kosmetik, Fusion, Talente inkl. erwachter Stufen, 3 Helden, 4 Waffen. **Details zu jedem System: `docs/systeme.md`** (per grep). Neue Systeme dort kurz eintragen, hier nur eine Zeile.

---

## 7. Balancing

Grundsätze: Abschnitt 2 und CLAUDE.md. Alle Einzelentscheidungen mit Begründung: **`docs/balancing.md`** (neueste oben, dort ergänzen).

---

## 8. Feedback-Verlauf (neueste oben; älteres in docs/archiv/feedback.md)

- Lukas (18.12., Export v1.17.3, 4 Runs, Stufe 53): K18 R16 † Schulternarbe-Schwachstelle (Sichel 553/1760), R6 † Steinmilbe, R6 † Welkzecke, **R19 † Pulsling (Sichel 474/1304, multi3 front diag2 giant2 u. a., Pakt abgelehnt, build=Normal)**. **Lesbarkeit:** mit starkem Sichel-Build ist ab K18-Abschnitt 3 der Raum so voll mit eigenen Sicheln, dass Gegner, Hindernisse und gegnerische Geschosse kaum erkennbar sind („gespielt wie blind“). Ziel: lesbar machen ohne Build-Abwertung. Thread „Sichel-Chaos im Spätspiel entschärfen“; Lösungsvorschläge an Lukas, Bau erst nach Wahl. Code-Befund: Sicheln (`drawSpecialShots`, js/zeichnen/effekte.js) werden in voller Größe, deckend und mit weißen Schweifbögen NACH den Gegnern gezeichnet (render.js: drawEnemy → drawArrows); Gegnergeschosse kommen danach, sind aber klein (rosa Kreis).
- Lukas (17.12., Export v1.17.0–1.17.2, 7 Runs, Stufe 51): **K18 7 Anläufe, bester Lauf R12** (Sichel, † Wurzelschlag, 6:22, Angriff 467/Leben 1300). Tode: R2 Runenwächter ×2 (Schwenkstrahl „unmöglich“, 4 Extra-Wächter aus Wellen → 1.17.1/1.17.2 Zielstrahl), R3 Steinschlag, R3 Steinmilbe, R5 Elite, R6 Welkzecke. Schulternarbe first try, Strahl harmlos (Bug: wischte vom Spieler weg → 1.17.3). Sichel „Super“, Bogen „Okay“.
- Lukas (13.12. abends, v1.16.0): **K17 von beiden (Lukas + Kumpel, der 4 min schneller) im ersten Versuch geschafft**, Lukas 20:05, 100 % Leben, Angriff 509/Leben 1856, Build „okay, nicht OP“, „zu keinem Moment in Gefahr“. Endboss Nokthar „keine extrem lange Sache“. Steinwächter-Begleiter evtl. weiter zu stark. **Lehre: K17 zu leicht, K18 muss deutlich gefährlicher sein** (K17 bleibt vorerst, nicht verlangt).
- Lukas (13.12. abends, Export v1.15.3, 7 Runs, Stufe 49): **K16-Sieg R25 mit 100 % Leben in 8:54** (Bogen/Steinling, Angriff 452, Leben 1152, Herzen 5, diff „Genau richtig“); vorher K16 R13 † Morchelwächter (build „Übermächtig“), R8/R4 † Myzelweber (fun „Okay“). K5 Glut 10 und K6 Glut 16 Siege/Tode normal. Zusatz: **K16-Endboss „extrem schnell tot, schneller als der Zwischenboss“** – Ursache: Zwischenboss-Leben wird mit Kapitel-hp skaliert (552k im Spiel), Boss-Leben nicht (Mykora 240k). K16 bleibt (Freund). Für K17 behoben: Nokthar 800k > Grimmknorr ≈ 626k. Testprofil für Bosszeit: Angriff 452, Leben 1152.
- Lukas (13.12. abends, v1.15.x): **K16 nach ca. 6 Anläufen geschafft**, Spaß. Zwischenboss (Morchelwächter) gut und fordernd; **Endboss (Mykora) im allerersten Anlauf geschafft, recht einfach**. K16 bleibt unverändert (Freund soll dieselbe Herausforderung haben). Lehre für K17: Endboss deutlich schärfer (dichtere Muster, kürzere Pausen, Kampfdauer 60 s+). Umgesetzt in Nokthar (K17): Pause zwischen Angriffen 0,3–0,45 s statt 0,45–0,6 s, Bahnen-Gitter mit Lücke, Fäulnis-Pfützen, Finale mit Spirale + Bahnen + Regen gleichzeitig.
- Lukas (12.12. mittags, v1.14.15/16): **K15-Sieg im 8. Anlauf** (10:19, 100 % Leben, diff=„Genau richtig“, ohne Pfeilteppich-Build: diag2 wall2 fire2 orbs2 speed7 crit3 echo2). Vorher R10 † Grauhand 3× (einmal „Genau richtig“, einmal build=„Schwach“), R11 † Krabbe. Morgrath: „vom Design her (Optik und Attacken) absolut hammer“. Lukas zu K15: „Niveau jetzt perfekt, herausfordernd, nicht frustrierend“ → Referenz in docs/balancing.md. Zwischendurch Gear ausgebaut (Maske legendär, Charm 40, Mantel 23; Grundwerte Angriff 346/Leben 743). Glut: K7 G5 Sieg 100 %, K8 G13 R7 † Fallen.
- Freund M. (11.12., v1.14.0–1.14.5, Neustart, 14 Runs, Stufe 8, 2 Inseln): K1-Sieg im 9. Anlauf (13 % Leben, fun=„Viel“), vorher Tode R6–R10 (Springer 2×, Schütze 2×, Werfer, Knorzbart 3× als Endstation). K2-Sieg im 4. Anlauf (20 % Leben, fun=„Viel“), Tode Dünenwächter, Stürmer, Springer. K3 R4 † Springer. Einsteiger-Kurve fordernd, aber motivierend → keine Änderung. Springer häufigster Todesgrund (4×), beobachten.
- Lukas-Export (12.12., v1.14.12, 21 Runs, Stufe 44, 14 Inseln): K15 bisher 4 Anläufe ohne Sieg (R3 Kanonenwrack, R5 Geisterpirat, R20 Morgrath One-Shot, R10 Grauhand) → im Soll. K14 im 3. Anlauf geschafft (100 %). Von ~14 langen Bogen-Runs hatten ~7 mind. 5 der 7 Kernfähigkeiten (Mehrfach/Front/Diagonal/Splitter/Wand/Echo/Pfeilhagel), deckt sich mit der Simulation. Hüterprobe 14/14 (56 % Leben) und Wochenprobe 12/12 je boss=„Zu leicht“; K3 Glut 9 build=„Übermächtig“; Glut-Siege K2–K10 meist „Genau richtig“ → Hüterprobe härter (v1.14.15), Wochenprobe beobachten.
- Lukas (12.12. 7 Uhr, v1.14.12): K15 R20 † an Morgrath (8:37, 23 Fähigkeiten, also kein Sieg). Morgrath in Phase 1 schnell unten, hat ihn dann aber mit einem Treffer getötet (920 Leben, Items auf Schaden) → „Two-Shot wäre netter“. Ursache: Bosse erben den steileren Kapitelschaden (dmr) → v1.14.13.
- Lukas (12.12. 6:41, Video K15 R17, v1.14.11): mit OP-Bogen-Build (Mehrfach 2, Front, Diagonal 2, Wandabpraller, Splitter, Echo, Pfeilhagel) Räume in Sekunden leer, Raum voller Pfeile. Simulation: ≥5 von 7 Kernfähigkeiten in ~35 % der Runs bis R10, ~58 % bis R15. Lukas wählte „Ketten-Pfeile bremsen“ (nicht seltener machen, nicht Gegner zäher), danach auf andere Waffen übertragen → v1.14.12.
- Lukas (12.12. 6:31, v1.14.7, K15 R14): mit „clear everything“-Build (Mehrfach/Diagonal/Splitter/Echo/Pfeilhagel) rasiert er Raum für Raum, alles nach Sekunden tot, kein Schaden. Build kommt oft schnell → Gegner wachsen pro Raum zu flach (hpr .025) → v1.14.10.
- Lukas (12.12. morgens): Grauhand-Anpassung gut. Bosse in späten Kapiteln dürfen etwas schneller zwischen Attacken wechseln (man selbst greift sehr schnell an) → v1.14.9.
- Lukas (12.12. morgens, v1.14.6, K15): Grauhand mit starkem Build in 5 s ohne Treffer → zu leicht; mit Build-Glück insgesamt wieder viel einfacher. Quellen machen Runs leichter (Wunsch = garantierte Fähigkeit) → nur kleine Boni. Bug: nach dem Zwischenboss blockierte ein durchgehender Wasser-Streifen die Tür → v1.14.7.
- Lukas (11.12. 23 Uhr, in K15): Gegner ab Raum 4 extrem zäh, Sorge, dass die Lücke mit fast maximalem Profil (4 legendäre Items, Talente/Helden max) nicht schließbar ist. Messung: K15 R4 ~3× so lang wie K14 R4 bei gleichem Angriff; Rest-Fortschritt (Items St. 40, 5. Legendär) bringt höchstens ~×1,5. Lukas: lange Räume mit ungefährlichen Gegnern sind langweilig, lieber weniger Leben und mehr Schaden, perfekter ausweichen müssen → v1.14.6.
- Freund von Lukas (11.12. 21 Uhr, PC, v1.14.4): Ruckeln besser, aber Spiel hängt sich in fast jedem Run auf (Video: K2 Raum 17, Bild steht, ein CPU-Kern voll). Ursache: Endlosschleife durch Wirbler + Flinke Feinde, behoben in 1.14.5. Feedback-Export (33 Runs, Stufe 48, 14 Inseln): K12 9× in R4–R8 gestorben (6× Würgeranke, 2× Fallen, 2× Dornhirsch), dann Sieg 100 % Leben (10:20). K13 Sieg im 3. Anlauf (100 %), K14 erster Versuch Sieg (100 %, 8:44). Hüterprobe 2× an Nimbor (14/14). Wellenprobe R45/R65. K15 (v1.13) 5 Tode in R2–R10 (Geisterpirat, Krabbe, Bootsmann Grauhand, Stürmer), noch kein Sieg. Albtraum + Glut 9 K1–K4 alle gewonnen; Glut 18: K1 Sieg 53 %, K2 3× gestorben (2× Fallen, Wirbler). → K14 wieder first try (zu leicht), K12 Spitze bei Würgeranke R7.
- Freund von Lukas (11.12. abends, PC, v1.14.3): Farmen mit Max-Glut + Albtraum „laggt unspielbar“. Ursache: ab K11+ (Kristall-Faktor 8–14,5) fielen pro Gegner Dutzende Einzel-Kristalle, mit Gedränge über 1.000 pro Raum (Zeichnen) und beim Einsammeln ~870 Töne in 2 s. Behoben in 1.14.4 (Kristalle gebündelt). Rückmeldung des Freundes abwarten.
- Lukas (11.12. abends): K1 mit Glut 31 + Albtraum gewonnen, Gerät lud noch v1.14.0 aus dem Cache (ohne Glut-Angleichung) → sehr leicht. Mit v1.14.2 viel schwerer, nach ca. 3 Räumen tot → „passt“, Langzeitziel ok. Rekord soll zurück auf Glut 9 → Knopf in v1.14.3.
- Lukas (11.12. nachmittags): Wunsch Freundes-Rangliste ohne Server per Code + mehr Glutstufen. Konzept-Vorschläge 1, 2, 3, 5 gewählt (Geist nicht), Glut A–G mit angepassten Punkten (Elite-Eigenschaft nur 1, Rost härter, Bosse bisher nicht fordernd genug) → v1.14.0.
- Lukas (11.12. nachts): alle Talente inkl. erwachter Stufen maxed, Items noch nicht. Empfehlung: keine weitere reine Werte-Stufe, neue Kristall-Ziele kommen aus der Ideen-Runde (Sonntag). Wunsch „Alle Truhen öffnen“ mit Effekt bei Episch, Legendär weiter einzeln → 1.13.3.
- Freund (10.12., 23 Uhr, v1.13.1): sauer, dass er viel Albtraum gespielt hat, durch den Weltenbaum-Neustart dafür aber kein Material hat und es jetzt braucht. Wunsch „Farming-Modus“: Material auf den Sieg eines Kampfes setzen und mit Quote zurückbekommen, oder Zusatzziel „ohne Lebensverlust gewinnen“ = mehr Material. Prüfung (Ideen-Thread): Einsatz-Wette abgeraten (Verlustaversion; simuliertes Glücksspiel kann laut PEGI-Regeln eine 18er-Einstufung auslösen, wichtig für den Play-Store-Plan). Lukas wählte beide Vorschläge → v1.13.2: (1) einmalige, gedeckelte Nachzahlung für bisherige Albtraum-Siege/Glut-Rekorde je Kapitel, (2) Makellos-Bonus ohne Einsatz (Boss ohne Treffer → mehr Material, Vorbild Master Round in Enter the Gungeon). Albtraum und Glut auf geschafften Kapiteln sind schon jetzt der Farm-Weg (Albtraum ×1,25 statt ×0,25, also etwa 5× so viel wie normal). Feedback des Freundes dazu abwarten.
- Lukas (10.12., 20:48, v1.13.0): startet im Weltenbaum mit viel Material und kann sofort alles bauen → alles für alle zurücksetzen, Material auf null, bei jedem Kapitel anzeigen, welches Material es dort gibt → v1.13.1.
- Lukas-Export (10.12., v1.11.7, Stufe 34, 13 Inseln): K13 R4 † Tintling (Sichel/Wanderer, Angriff 236, Leben 728, diff „Genau richtig“), dann **K13-Sieg im ersten echten Versuch mit 100 % Leben** in 11:15 (Angriff 409, Leben 452, Stufe 34, 2 Herzen; multi front diag2 fire ice speed2 crit3 echo dodge rune breath syn_thermo syn_hail; Pakt Frontpfeil/Adlerauge/Urkraft; Waffe „Super“). Lukas: 2 legendäre Items, Talente fast max, ca. 4,5 h Spielzeit, kaum gefarmt – die Kapitel-Beute reicht immer fürs nächste. Kein Gegner, weder Elite noch Foliant noch Ozryn, war je gefährlich; in normalen Räumen war Ausweichen „total einfach“, Ozryn „richtig schnell down“. Bibliothek von Ästhetik, Design und Gameplay-Elementen „richtig, richtig gut“. Freund (3 legendäre, ca. 9 h): K13 schnell und **K14 im ersten Versuch, wohl mit Gold**. Wunsch: jedes neue Kapitel 5–15 Anläufe, spürbar schwerer (wie Archero: ein geschafftes Kapitel ist ein Erfolg), Räume voller, Raumdesign mit Bewegungsnachteil. K14 erst ändern, wenn Lukas es gespielt hat. Folge: K15/K16 deutlich schwerer (siehe 7).
- Lukas (10.12. abends, v1.11.7): Klingen mit Kombo-Finisher/Perfekter Parade „okay“. Freund hat die Klingen heute zum ersten Mal probiert und fand sie „nicht so geil“ (Grund offen, nachfragen). Sichel mit 65 % Rückweg „völlig okay“. Shop-Preise (mit Kapitel steigend) „sehr gut“. K12-Feedback nach den Fixes folgt.
- Lukas (10.12., 1 Uhr): kauft fast nur Königstruhen (600, unbegrenzt), um schnell legendäre Ausrüstung zu bekommen. Analyse: K11-Sieg 14.185 Kristalle ≈ 23 Königstruhen; Einnahmen steigen je Kapitel (gem-Faktor 1 → 11,8), Shop-Preise fest → Inflation. Entscheidung Lukas: Wochenvorrat 10 Königstruhen (v1.10.4). Shop-Gesamtprüfung + neue Kaufideen angefragt.
- Lukas (10.12.): Shop-Vorschläge 1–5 gewählt (Episch-Wochenangebot, Kristalltruhe aufwerten + zusätzlich begrenzen, Tagesangebot wächst mit, Joker bleibt, Kosmetik). Umgesetzt in v1.10.5: 1–3. Offen: 5 Kosmetik (Hüte/Spuren/Auren 1–10k, nicht P2W). Garten-Deko (6) nicht gewählt. Lukas 10.12.: Preise sollen mit den Kapiteln steigen (Items + Truhen) → Faktor 1+0,15×Kapitel, in v1.11.0 mit Kosmetik live. Feedback offen: Preise zu steil/flach? Kosmetik-Auswahl?
- Lukas-Export (10.12., 11 Runs v1.8–1.11, Stufe 30): K11 viermal † (R5 Fallen, R12 Splitter, R13 Erzriese, R13 Felsbrocken), diff „Genau richtig“, fun „Viel“ → K11 im Soll (≥5 Anläufe). Glut 9 in K1/K2 (schwer) Siege mit 93–100 % Leben, „Zu leicht“; Hüterprobe 8/10 † Aurion „Zu leicht“. K10-Sieg (v1.8) 100 % Leben, build „Übermächtig“.
- Lukas (10.12.): Klingen (episches Set) in der Wellenprobe bis R35 „gottlos leicht“, Klingen zerhauen alle Geschosse im Schlagbogen (Grundmechanik in slash(), mit Parade fliegen sie zurück). Wellenprobe späte Runden evtl. weiterhin zu leicht. Lukas testet Klingen jetzt in K11 und meldet sich → nachfragen, dann Klingen-Mechanik anpassen (Ideen: Geschoss-Zerschlagen mit Abklingzeit oder nur ein Teil, Parade schwächer).
- Lukas + Freund (10.12.): K11 eines der abwechslungsreichsten und besten Kapitel: neue Gegnerarten (Maulwurf, TNT-Fass-Werfer), tolles Theme, fühlt sich herausfordernd an, macht viel Spaß. → Vorbild für künftige Kapitel: Gegner mit eigener, neuer Mechanik statt nur stärkerer Varianten. Spielzeit-Schätzung ~4 Std „könnte hinkommen“; Truhen/Fusion laufen besser.

---

## 9. Offen

- **Begleiter-Bund (1.15.0):** Fühlt sich jeder Begleiter anders an, nimmt jetzt nicht mehr jeder den Steinwächter? Welche Eigenschaften sind zu stark/schwach, Bund-Tempo (Stufe 3 ≈ 2 Runs, 9 ≈ 14 Runs) passend? Messskript für Begleiter-DPS war unbrauchbar (zu verrauscht), Balance nur geschätzt (Anteil am Spieler-Angriff vorher 0,2–0,5 → jetzt 0,3–0,6; Steinwächter unverändert).
- **Temporär (Lukas 11.12.):** Knopf „Rekord zurücksetzen“ im Glut-Fenster (`glRecUI` in `js/lobby/ausruestung.js`, `#glRec` in index.html/CSS, Test `glrst_t.py`) beim **übernächsten Update nach v1.14.3 wieder entfernen**, damit ihn niemand versehentlich drückt.
- **Rangliste/Glut (1.14):** Funktioniert der Code-Austausch per WhatsApp? Sind Glut 20+ und 31 erreichbar, aber ein Langzeitprojekt? Sanduhr-Limit und Todesgruß fair? Wütende Hüter spürbar?

### Noch ausstehendes Feedback (Lukas daran erinnern)
- **Wildnis-Prototyp (1.17.6):** Kernfrage: Macht Laufen/Stehen-Schießen im offenen Gebiet mit Beute Spaß (du und dein Freund)? Gebiet zu groß/leer/voll? Gruft-Räume und Boss zu lang/kurz? Welche Eigenschaften fühlen sich gut an, welche egal? Weiterbauen oder stoppen?
- **K18 Der Titan (1.17):** Absichtlich zu schwer angesetzt. Wo hängt ihr (Raum, Gegner, Mechanik)? Anläufe bis zum Sieg? Titanenschritt, Adern-Takt und Strahlen gut lesbar? Welk-Kampfdauer (Ziel lang, aber nicht zäh)? Story-Tafeln? Runterregeln dann über Schaden/Takt, nicht über Leben.
- **K15 Schiffsfriedhof / K16 Sporengrund (1.13):** Anzahl Anläufe (Ziel 5–20, auch für den Freund)? Gezeiten lesbar (Pegel), Strömung fair? Sporenwolken und Fäden gut erkennbar, Ketten-Platzen fair? Vorausschauend zielende Schützen zu fies? Bossdauer Morgrath/Mykora, Bootsmann, Morchelwächter. Exporte mit `anlaeufe.py` auswerten.
- **Weltenbaum-Material (1.13.2):** Ist der Freund mit Nachzahlung und Makellos-Bonus zufrieden? Wird Makellos zu oft/selten erreicht?
- **Weltenbaum (1.12):** Gefällt die Szene auf dem Handy, läuft sie flüssig? Tempo: fühlt sich der Ausbau nach 4–8 Wochen an (zu schnell/zäh)? Siegel zu hart oder zu leicht? Waffen-Aspekte: fühlen sie sich anders an, wird einer klar bevorzugt oder ist einer zu stark? Quellen im Run: zu selten/oft, sind die Entscheidungen spannend? Neue Begleiter (Pilzling, Lichtfee, Sternkitz) zu stark/schwach? Brüten (15 Material) passend? Freunde unter Kapitel 10: vermissen sie Begleiter?
- **Sammel-Update 1.9:** Bosse mit Phasen-Toren (Dauer, Schild verständlich, Raserei fair?), K8/K9 jetzt fordernd? Rivale (zu oft/zu selten, zu stark?), Geheimräume gefunden?, Verfluchte Geschenke genommen?, Medaillen-Schwellen erreichbar?, Ausgeruht-Bonus bemerkt?, Garten, Duell-Karte/Geister-Lauf mit Freund ausprobiert?
- Kapitel 13 (Arkane Bibliothek) und 14 (Wolkenreich), sobald live: Portale und Wind verständlich und fair? Seitenfächer und Runen lesbar? Ozryn, Nimbor, Foliant, Sturmgreif. Schwierigkeitssprung spürbar, aber fair?
- Kapitel 12 (Dornenreich): Flucht vor der Dornenwand spannend oder stressig? Wandtempo, Tore verständlich? Ysolde als Kugelmuster-Boss: lesbar, fair, genug Lücken?
- Kapitel 11 (Erzklüfte): Loren und Sprengfässer lesbar und fair? Sprengmeister/Stollenwühler, Erzriese, Mahlgor. Schwierigkeit.
- Sternenfall-Pakt: lohnt er sich (Freund wählte ihn 3×, jedes Mal früher Tod)?
- Kapitel 10 (Rabenfeste) nach v1.7.6: Wasserspeier jetzt fair? Ist K10 noch ohne Glücks-Build schaffbar? Länge mit 30 Räumen ok? Sägeblätter fair und gut lesbar? Armbrustschützen zu fies? Wasserspeier, Schwarzer Ritter, Morvan (Geisterwand, Sprung). Schwierigkeit.
- Kapitel 9 (Zwielichtwald): Macht die Wegwahl Spaß, sind die Schilder klar? Flüche fair (v. a. Finsternis)? Händler-Preise? Schwierigkeit, Mondwolf, Strix (Sturzflug, Mondfinsternis).
- Belohnungen der Wellenprobe im Vergleich zu Kapiteln.
- K4-Boss Ignar nach Stab-Anpassung noch zu leicht?
- Kapitel 8 (Sonnentempel): Schwierigkeit, Lichtstrahlen lesbar und fair, Priester-Schilde nervig?, Jadeschlange und Aurion.
- Kapitel 7 (Kristallgrotten): Schwierigkeit, Scheiben lesbar und fair, Drusen gut oder nervig, Drusenhüter und Prismara.

### Beobachten (umgesetzt, aber noch nicht von Lukas bestätigt)
- Umschmieden, Meister-Talente, Herausforderung: genutzt, verständlich, Kosten passend? (v1.4.3)
- Wellenprobe ab ~R30 jetzt fordernd? Mehrfach-/Frontpfeil-Abzug spürbar, K5–K7 noch schaffbar? (v1.4.2)
- Vael nach Verstärkung jetzt fordernd, aber fair? (v1.4.1)
- Truhen-Flug zum HUD: dezent genug, Icon gut erkennbar? (v1.4.1)
- Spiegelwelt als Wochenregel spannend oder zu chaotisch? Sichtbare Ausrüstung (2. Entwurf) gefällt? Abpraller nach Abschwächung noch zu stark? (v1.3.9)
- Truhen: die feine Linie kurz vor dem Öffnen war vermutlich der Lichtspalt (jetzt an der Fuge, weich) – bestätigen lassen.
- Siegesfanfare (neu und lauter) – gehört?
- Bossmusik „knallt“ genug?
- PC-Darstellung (mittige Spalte) – passt sie dem Freund, der am PC spielt?
- Sternenfall jetzt gut sichtbar, aber nicht störend? (v1.3.2)
- Durchgang durchs Boss-Tor nach Überarbeitung ok? (v1.3.7)
- Chrome-Icon nach Neuinstallation („App installieren“, nicht „Verknüpfung“) randlos?
- K3 ab Raum 15 nach v1.3.4 flüssiger? Hrimgar jetzt ohne Freeze? (Lags im Headless-Test nicht messbar; Ursache auf dem Handy nur vermutet: Sound-Flut, Neuaufbau des Glyphen-Caches.)


---

## 10. Versionen (Kurzfassung, neueste oben; älteres in docs/archiv/versionen.md)
- **1.17.6** Prototyp Wildnis (versteckt, Code WILDNIS): Gebiet Wildwald mit Lagern, Elite, Geheimversteck, Quelle; Wurzelgruft mit 8 Raumvorlagen und 3 Regeln; Moderfürst mit Leben nach gemessenem Schaden (~50 s); Beute Waffe/Amulett/Ring mit 13 Eigenschaften, getrennter Spielstand. Siehe `docs/wildnis.md`, Test `wild_t.py`.
- **1.17.5** Option „Kampf-Anzeigen: an/aus“ (Einstellungen + Pausenmenü, `META.clean`): blendet Schadens-/Heilzahlen, Statustexte und Kombo-Anzeige aus. Banner und Boss-Sprechblasen bleiben. Dazu K18 Brust und Herz etwas heller (Lukas 19.12.: sehr dunkel; Boden/Wände heller, Rand-Abdunklung .55→.38).
- **1.17.4** (PR offen, wartet auf Lukas' OK) Sichel-Lesbarkeit: ab >5 Sicheln im Raum kleiner (bis ×0,62), halbtransparent (bis 50 %), ohne Schweifbogen und UNTER den Gegnern gezeichnet; Gegnergeschosse dann mit weißem Ring. Schaden/Verhalten unverändert. Screenshots: /mnt/project-files/sichel/. Stellschrauben: `sickleBusy()`/`drawSpecialShots` in js/zeichnen/effekte.js.
- **1.17.3** K18 Schwenkstrahlen trafen nie (Lukas 17.12.: Schulternarbe-Strahl harmlos): Schulternarbe und Welk starteten den Strahl neben dem Spieler und wischten von ihm WEG. Jetzt wischen sie über den Spieler hinweg (Fächer zeigt den Bereich). Schulternarbe 3 Strahlen (ab halbem Leben 4), etwas schneller und breiter.
- **1.17.2** K18 Runenwächter umgebaut (Lukas 17.12.: Schwenkstrahl auch nach 1.17.1 „relativ unmöglich“): gerader Zielstrahl statt Wischen (1 s Warnlinie, 0,45 s Strahl, Seitschritt reicht), ab Raum 18 ein zweiter, neu gezielter Strahl 0,7 s später. Schaden ×0,5.
- **1.17.1** K18 Runenwächter fairer (Lukas 17.12.: Wischrichtung nicht erkennbar, kein Ausweg, halbes Leben pro Treffer, in Raum 2 4 Extra-Wächter): Warnung zeigt jetzt den ganzen Wischbereich als Fächer mit großem Bogenpfeil (gilt für alle schwenkenden Strahlen), Warnung 1,15 s statt 0,9, Wischen 0,65 statt 0,8 in 1,35 s, Schaden ×0,5 statt ×0,8, Runenwächter kommen nicht mehr in Nachschub-Wellen.
- **1.17.0** Kapitel 18 Der Titan (24 Räume, Finale Zyklus 1, Lukas' Vorgaben 17.12.: Abstieg am Titan, Schwachstellen als Zwischenbosse, Welk als Endboss, optisch anders, bewusst zu schwer). Schulter mit Abgrund und Titanenschritten (Boden kippt, Steinschlag), Brust mit Rippen und Herzschlag-Adern im Takt, Herz mit Adern + Welk-Pfützen. Neue Gegner Runenwächter, Steinmilbe, Welkzecke, Pulsling. Zwischenbosse Schulternarbe und Rippenauge, Endboss der Welk (2,0 Mio., 4 Tore). Story-Tafeln vor dem ersten Lauf und nach dem ersten Sieg („Zyklus 1 geschafft“), Tiefenanzeige, Insel mit Titan, Material Herzsplitter. Werte hp 44/.06, dmg 36/.035 (Wandcheck rot, gewollt). Code: `js/daten/raeume-k18.js`, `js/kapitel/k18.js`, `k18-zeichnen.js`, `k18-story.js` (Hooks: ablauf initK18/K18INIT, update updK18, render drawK18G/O/A, kampf K18DIE, gelaende C.titan, K17-Bahnen/Pfützen laufen auch mit C.titan). Test `dev/tests/k18_t.py`. Offen: Weltenbaum-Bauinsel (wie K15–K17), Feedback.
- **1.16.2** Bugfix: Seit 1.16.0 haben die K17-Gegnercodes (W/F/K) die gleichnamigen Codes in K11 (Stollenwühler), K12 (Dornhetzer) und K15 (Krabbe) überschrieben, dort erschienen Wurzelpeitscher/Fäulnisbeulen/Wurzelböcke. Kapitel können jetzt eigene Codes haben (`cm` im `CHAPTERS`-Eintrag, `parseRoom` nutzt `cm` vor `CH`). **Regel für neue Kapitel: Gegnercodes nur über `cm`, nie `Object.assign(CH,…)`.**
- **1.16.1** Balancing (Lukas): Steinwächter-Begleiter lädt seinen Block nicht mehr während des Raums nach, sondern nur beim Raumwechsel (Bond-Zusatzladungen bleiben, max. Ladungen pro Raum).
- **1.16.0** Kapitel 17 Welkwurzeln (30 Räume, Lukas' Thema-OK: vorletztes Kapitel von Zyklus 1, Wurzeln des Welk kriechen über das Land, K18 = Titan + Abstieg). Neue Gegner: Wurzelpeitscher (stehende Bahnen-Schläge: Einzel/Kreuz/Fächer), Fäulnisbeule (wirft Fäulnis-Pfützen, hinterlässt beim Tod eine), Wurzelbock (Anlauf mit Warnlinie, an der Wand Ring + betäubt). Zwischenboss Grimmknorr (Bahnen, Pfützen, Schlag mit Kreuz, ab 50 % Fächer). Endboss Nokthar, Erster Diener des Welk (Kamm, Gitter, Pfützen, Regen, Spirale, Fächer, Ruf, Finale). Material Wurzelharz. Code: `js/daten/raeume-k17.js`, `js/kapitel/k17.js` (Hooks: ablauf K17INIT/initK17, update updK17, render drawK17G/O, kampf Pfütze bei Tod/Marker `rot`). Werte: hp 31/.07, dmg 21/.042, Nokthar 800k (≈1,3× Grimmknorr; Profil Lukas Angriff 452/Leben 1152 mit vielen Skills) (Boss-Leben wird nicht mit Kapitel-hp skaliert, Zwischenboss schon: Grimmknorr 10,2k ≙ ca. 630k im Spiel; Lehre aus K16: Mykora 240k < Morchelwächter 552k, daher „Endboss schneller tot als Zwischenboss“) (Gegnerleben/-schaden am Kapitelende +17 %/+16 % ggü. K16). `wandcheck.py` kennt kein DEV-Profil für K17: die Treffer-/Kill-Last-Spalten sind für K17 nicht aussagekräftig (Profil zu schwach). Test `dev/tests/k17_t.py`. Noch offen: Weltenbaum-Bauinsel für Wurzelharz, Feedback (Anläufe, Bossdauer Nokthar).

- **1.15.1** Steinwächter etwas schwächer (Lukas 13.12.): Block-Pause 5 s statt 4 s (★5: 2,5 s statt 2,0 s, Minimum 2,5 s statt 1,5 s).

- **1.15.0** Begleiter-Bund + Ausgleich (Lukas 13.12.): `META.bd[id]={p,t,nm}`, Bund-Punkte +1 je Raum, +8 je Boss, +15 je Kapitelsieg (`petBond`, `BPT`); Stufe 3/6/9 = 1 von 2 Eigenschaften je Begleiter (`BUND`, `petT` in `js/meta/fortschritt.js`, Wirkung in `updPet`/`golemBlock`/`petRoom` in `js/update.js`), eigener Name, Jubel nach Bossen, Pop-up `seen.bund`, Fenster-Abschnitt `renderBond`. Ausgleich: Eule 55 %/1,1 s, Glutgeist 90 %/1,5 s, Frostkauz 75 %/1,6 s, Drachenküken 150 %/2,5 s, Pilzling 70 %/2,2 s, Sternkitz 80 %/3,5 s; Lichtfee heilt 5 % nach jedem Raum + 1,5 %/10 s; Käfer +20 % Kristalle; Steinwächter unverändert.

- **1.14.16** K13/K14 an die K15-Referenz angenähert (Lukas OK): Gegnerschaden K13 10,5→13,6 (+30 %), K14 12,1→16,9 (+40 %); Boss-Grundschaden gegengerechnet (Ozryn 42→32, Nimbor 44→31), damit Bosstreffer gleich bleiben. Wandcheck Treffer-Last K13 4,88, K14 6,17, K15 6,52, K16 6,44.
- **1.14.15** Hüterprobe härter: Boss-Leben +9 % statt +6 % und Schaden +6 % statt +4 % je Hüter, zwischen den Hütern +25 % statt +35 % Leben und 2 statt 3 Fähigkeiten.
- **1.14.14** Weltenbaum: Schild „🔒 Krone“ war zu schmal (Schloss nicht mitgemessen), Text ragte rechts heraus.
- **1.14.13** Boss-Grundschaden an die steilere Kurve angepasst (Bosse erbten sonst das höhere dmr): Ozryn 54→42, Nimbor 56→44 (= Stand vor 1.14.11), Morgrath 58→25, Mykora 62→26 (größter Treffer ≈ 1.000, typische Angriffe ≈ 500 → Two-Shot bei ~900 Leben), Grauhand 40→31, Morchelwächter 42→29.
- **1.14.12** Ketten-Pfeile gebremst (alle Waffen, `mkArrow`/`applyHit`/`kill`): Splitter- und Echo-Pfeile prallen nicht mehr ab und lösen keine neuen Splitter aus (`KSPL`); Pfeilhagel 8 statt 10 Pfeile, 60 % statt 70 % Schaden. Messung OP-Build K15 R17 im Stand (3 Läufe): ~−20 % Schaden in 10 s, ~−25 % Pfeile gleichzeitig.
- **1.14.11** K13/K14 steilere Kurve wie K15/K16 (Lukas): K13 hp 19→17, hpr .075→.09, dmr .026→.045; K14 hp 23→20, hpr .065→.08, dmr .024→.04. Kapitelende Leben gleich, Schaden +28 %, Start leichter. Wandcheck gelb.
- **1.14.10** K15/K16 steilere Kurve: Start leichter (Leben 30), Wachstum pro Raum Leben .07, Schaden .045/.04 (vorher .025/.015 bzw. .04/.018). Kapitelende K15 Leben +33 %, Schaden +40 % ggü. 1.14.9; R4 unverändert. Grundsatz: Anstieg vor allem über Schaden, Leben moderat. Wandcheck rot (Treffer-Last MAX ~2,4), gewollt.
- **1.14.9** Ab K13 laufen die Angriffs-Timer von Bossen und Zwischenbossen 14 % schneller (`updEnemy`, nicht in Proben).
- **1.14.8** Lobby-Kopf springt nicht mehr: Held/Stufe und Kapitelzeile bleiben einzeilig (lange Namen mit „…“), „Teilen“ nur noch als Symbol unter 480 px Breite.
- **1.14.7** K15 Raum 10: Wasser-Reihe vor der Tür hat jetzt eine 3 Felder breite Watt-Furt (vorher unpassierbar). Zwischenbosse Grauhand 3800→11000, Morchelwächter 4600→10000 (Leben-Basis). Wunschbrunnen gibt statt einer Fähigkeit nur noch einen kleinen Bonus (MINOR-Auswahl, `G.qWish`), kostet 25 % statt 40 % der Run-Kristalle.
- **1.14.6** Balancing K15/K16: Gegnerleben −35 % (K15 hp 55→36, K16 52→34), Gegnerschaden +21 % (K15 19→23, K16 18→21,5), Bosse Morgrath 240k→170k, Mykora 340k→240k (treffen über dmg ebenfalls härter). Wandcheck: K15/K16 rot bei Treffer-Last (MAX 1,84/1,91) – von Lukas so gewollt (Gefahr statt Zähigkeit).
- **1.14.5** Hänger-Fix: Tempo-Faktoren (Flinke Feinde, schneller Elite, Fluch Eile) werden nicht mehr in `e.vx` gespeichert, sondern nur bei der Bewegung angewendet (`updEnemy`). Vorher wuchs die Geschwindigkeit z. B. beim Wirbler (dreht sich mit abklingendem vx) exponentiell → `moveCircle` lief endlos. Zusätzlich Schutz in `moveCircle`. Test: `dev/tests/hang_t.py`.
- **1.14.4** Ruckel-Fix hohe Kapitel/Glut: Kristalle pro Drop gebündelt (max. 8 Stück, Wert verteilt, Summe gleich; größere Kristalle wirken etwas größer), max. 240 im Raum (`dropGems` in `js/update.js`), Einsammel-Ton gedrosselt. Messung K15 Glut 31 + Albtraum: Frame-Zeit nach 1 Raum ~29 ms → ~9 ms (Headless).
- **1.14.3** Glut-Fenster: Knopf „Rekord zurücksetzen“ (Wert wählbar, Bestätigung; temporär, für Läufe mit veralteter Version).
- **1.14.2** Technischer Umbau ohne sichtbare Änderung: Spiel-Code aus der 1,2-MB-`index.html` in ~50 Module (`js/`, `css/spiel.css`) aufgeteilt, damit Threads nur die nötigen Dateien lesen (spart Nutzungslimit). Versions-Werkzeug `dev/tools/version.py`, Dateikarte in CLAUDE.md, ENTWICKLUNG.md verschlankt (Details nach `docs/`).
- **1.14.1** Glut-Angleich: hohe Glut zieht ältere Kapitel an die Werte deines stärksten Kapitels heran (Lukas: Max-Glut überall Langzeitziel).
- **1.14.0** Rangliste mit Freunden (Code-Abgleich, Kronen, Wochen-Duell, Profil, Überholt-Meldungen) + Glut v1.14 (Ränge, 6 neue Bedingungen, max 31, Flammenrahmen, Kristall-Bonus gedeckelt). Pop-ups `seen.rank`, `seen.glut2`. Details Abschnitt 6.
- **1.13.3** „Alle öffnen (n)“ im Truhen-Fenster ab 2 Truhen (Lukas 11.12.): `rollChest(t)` würfelt (gemeinsam mit Einzel-Öffnen), `openAllChests()` zeigt Kacheln (#chAll, beste zuerst, Antippen = Karte mit Anlegen). Episch: Leuchtrahmen + Säule/Stempel/Regen/Konfetti. Legendär (inkl. Phönixfeder) bleibt vorgewürfelt in `chestQ` und öffnet danach einzeln mit voller Animation („Da ist noch etwas …“). Test dev/tests/openall_t.py.
- **1.13.1** Weltenbaum-Neustart (Lukas 10.12.: Startmaterial war „Bullshit“, man konnte sofort alles bauen): kein Startgeschenk mehr (`wbGift` gibt 0). Einmalig für alle (`META.wbR1`): Bau-Stufen auf 0, Material auf 0, Aspekte weg, Nest-Begleiter (Pilzling, Lichtfee, Sternkitz) samt Splittern weg, Aussehen-Belohnungen weg und abgelegt, Ernte-Kristalle abgezogen (nicht unter 0). Aus dem Nest gebrütete alte Begleiter bleiben (nicht unterscheidbar). Einmaliges Pop-up „Ein neuer Anfang“ beim nächsten Öffnen (`META.wbRN`). Bei jedem Kapitel steht jetzt das Material als Chip unter den Kapitel-Infos (ab Weltenbaum-Freischaltung).
- **1.13.2** Weltenbaum-Material nach Freundes-Feedback (Lukas wählte beides): einmalige Nachzahlung beim nächsten Öffnen des Weltenbaums (`wbBack`, Flag `META.wbBack`, Pop-up „Der Baum erinnert sich“, beim Neustart-Pop-up angehängt): je Kapitel 12 für einen Albtraum-Sieg + 2 je Glut-Punkt (max. 8), höchstens 20 pro Kapitel. Makellos-Bonus: Endboss ohne Treffer besiegt (`G.bossHit` in `hurt`, nur im letzten Raum) → +50 % Material, mind. 3 (`G.wbFl`, Abzeichen „Makellos!“ in der Beute-Zeile, Zeile in „Alle Werte“). Kein Einsatz/keine Wette (Verlustaversion, PEGI-Risiko). Test dev/tests/wbback_t.py; wb_t.py setzt für die Beute-Erwartungen `G.bossHit=1`.
- **1.13.0** Großes Update: Weltenbaum (1.12.0, siehe oben) + Kapitel 15 Schiffsfriedhof (Gezeiten) + Kapitel 16 Sporengrund, vorausschauend zielende Schützen ab K15, Material Perlmuschel/Leuchtspore, Patch-Notes kündigen beide Kapitel an (auch wenn zuerst das Weltenbaum-Intro kommt), `druck.py` (Ausweich-Bot).
- **1.12.0 (Nachtrag)** Startseite füllt hohe Handys besser aus (Lukas 10.12., Screenshot 360×800): `homeFit()` setzt `--hk` (Schrift/Breite) und `--hv` (Höhen/Abstände) bis 1,3 und verkleinert stufenweise, falls etwas scrollen würde. Material-Beute nach Lukas: alte Kapitel auf normal ×0,25, Albtraum/Glut lohnen.
- **1.12.0** Weltenbaum (ab Kapitel 10): Szene mit Nest, Quelle, Sternwarte, Schneiderei (je 5 Stufen) und Krone (3 Stufen), 14 Kapitel-Materialien als Run-Beute, Können-Siegel, Intro mit 3 Bildern, Startgeschenk. Neue Begleiter Pilzling Pip, Lichtfee Lumi, Sternkitz Nova; Begleiter-Ruf aus dem Laden (Tages-/Wochenangebot) entfernt, Brüten im Nest. 5 Waffen-Aspekte (Sternwarte), Quellen im Run (Heilquelle, Wunschbrunnen, Quellgeist, Lebenstropfen), 7 Weltenbaum-Stücke fürs Aussehen, 3 Erfolge. Test wb_t.py, cos_t.py angepasst (20 Angebote).
