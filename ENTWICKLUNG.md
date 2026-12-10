# Sprössling – Entwicklungsnotizen

Stand: 8. Dezember 2026 · Version **v1.8.0** (Beta 1.8)

Diese Datei ist das Gedächtnis des Projekts. Jeder neue Chat liest sie zuerst und hält sie aktuell (Abschnitte „Stand“, „Balancing“, „Feedback“, „Offen“, „Versionen“).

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

- **Veröffentlichen nur in Absprache.** Verbesserungen und Fixes erst im Chat sammeln, dann fragen.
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
- `index.html` – das ganze Spiel in einer Datei (HTML + CSS + JS in einem `{ 'use strict'; … }`-Block), ca. 525 KB.
- `sw.js` – Service Worker, Cache-Name `V='fernweh-vX.Y.Z'` (bei jeder Version hochzählen!).
- `manifest.webmanifest`, `icon-192.png`, `icon-512.png`, `thumb.png`, `fonts/` (Fredoka), `sfx/` (Kenney-Sounds, CC0).
- `dev/` – Werkzeuge (siehe Abschnitt 5). `ENTWICKLUNG.md` – diese Datei. `CLAUDE.md` – Kurzregeln, die Claude-Threads automatisch laden.

### Abschnitte in index.html (Kommentar-Marker `/* ---------- … ---------- */`)
Speicher · Audio · Musik · Räume · Fähigkeiten · Spielzustand · Eingabe · Effekte · Kampf · Gegnerverhalten · Update · Fortschritt (Ausrüstung, Truhen, Talente) · Bildschirme · Zeichnen · HUD · Symbole · Schleife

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
- **Laden:** Tagesangebot, Kristall-/Königstruhe (mit Pity), Schmiedetruhe, Wöchentlicher Händler, Begleiter-Ruf, Schals, Verbrauchsgüter. Item-Bilder antippen = Vorschau.
- **Musik:** prozedural per WebAudio (`MTH`, `musSet`, `musWatch`, `musBoss`), eigenes Thema je Kapitel + Lobby, eigener Boss-Track. Schalter „Musik: an/leise/aus“.
- **PC-Modus** (`body.pc`, nur Querformat + Maus): Menüs als mittige, vergrößerte Spalte (`--uiz`), HUD über dem Spielfeld, Tastatur (WASD/Pfeile, Esc, 1–3, Enter/Leertaste, F), größeres Feld bei Tastatursteuerung.
- **Teilen:** `shareCard()` erzeugt ein Bild (1080×1350) mit Held, Ausrüstung, Inseln, Rekorden; `doShare()`/`shareGo()`.
- **Feedback-Log:** `fbLog()` speichert bis 80 Runs in `META.fb`, `fbText()` exportiert alles seit `META.fbSent`.

---

## 5. Arbeitsablauf

### Einrichten (neuer Chat)
```bash
git clone https://github.com/gen1helles/sproessling && cd sproessling
pip install playwright --break-system-packages && python3 -m playwright install chromium   # falls nötig
bash dev/srv.sh          # Server auf Port 8765 (stirbt zwischen Antworten → vor Tests neu starten)
```

### Ändern
- Änderungen am liebsten als kleines Python-Skript mit Ersetzungs-Funktion, die die Trefferzahl prüft:
  ```python
  s=open('index.html').read()
  def R(a,b,n=1):
      global s; c=s.count(a); assert c==n,(a[:60],c); s=s.replace(a,b)
  R("alter Text","neuer Text")
  open('index.html','w').write(s)
  ```
- Vor größeren Umbauten eine Kopie von `index.html` außerhalb des Repos sichern.

### Testen (`dev/tests/`, Playwright, Screenshots landen im aktuellen Ordner)
Immer: `err.py` (Konsolenfehler beim Start). Danach je nach Thema, z. B.:
`ui_shots.py` (Menüs) · `ig.py` (im Spiel) · `win_t.py` (Siegesbildschirm) · `modes_t.py week|arena|rush` · `hard_test.py` · `chest_t.py`/`chests_v.py`/`ovf_t.py` (Truhen, Überlauf) · `items_t.py` · `enemies2_t.py` · `golem_t.py` · `hsk_t.py` (Helden-Skills) · `isl_t.py` (Inseln) · `intro_t.py` · `notes_t.py` (Patch-Notes) · `inst_t.py` · `save_t.py` (Sichern/Laden + Test-Codes, zwei Browser-Kontexte) · `meteor_t.py [präfix]` (Sternenfall-Optik in K1–K3) · `hrim_t.py` (Hrimgar Phase 2 friert nicht ein) · `ante_t.py [kapitel]` · `k7_t.py [räume]` (Kapitel 7: alle Räume, Zwischenboss, Boss beide Phasen) · `k8_t.py [räume]` (Kapitel 8, ebenso) · `k9_t.py` (Kapitel 9: Türwahl über 6 Räume, alle Raumarten und Flüche, Händler, Mondwolf, Strix beide Phasen, Finsternis und Sturzflug) · `k10_t.py` (Kapitel 10: alle 30 Räume laden, Säge-Schaden, Wasserspeier, Armbrust, Schwarzer Ritter, Morvan beide Phasen und alle Angriffe) · `k11_t.py` (Kapitel 11: alle Räume, Fass- und Lorenschaden, Erzriese, Mahlgor beide Phasen) · `k12_t.py` (Kapitel 12: Flucht, Wand, Tore, Ranke, Hetzer, alle Räume, Dornhirsch, Ysolde) · `k13_t.py lib|sky` (Kapitel 13/14: alle Räume, Portal- bzw. Windtest, Zwischenboss und Boss beide Phasen mit allen Angriffen, Screenshots) (Boss-Vorraum + Intro, Screenshots) · `chtap_t.py` (Truhe per Tipp irgendwo) · `news_t.py` (Freischalt-Pop-up) · `info_t.py` (Albtraum-Info) · `cu_t.py` (Nachhol-Pop-ups) · `knorz_t.py` (Knorzbart hinter Felsen) · `fgift_t.py` (Verschmelz-Geschenk) · `look_t.py` (sichtbare Ausrüstung, Bilder) · `gvis_t.py` (Schalter sichtbare Ausrüstung) · `chfly_t.py` (Truhen-Flug zum HUD, Screenshots) · `pz_t.py` (Schneckenspuren verschwinden) · `fdot_t.py` (Verschmelz-Punkt) · `vael_t.py` (K5-Boss beide Phasen) · `reach_t.py` (Spawn in Felsnische, Wurzeln nur im Kampf) · `pact_t.py` (Dämon in der Wellenprobe) · `fzanim_t.py` (Fusions-Animation, Screenshots) · `meta2_t.py` (Umschmieden, Hinweis, Meister-Talente, Herausforderung) · `news2_t.py` (Update-Pop-ups). `risk_t.py` (Gefahren-Tür) · `death_t.py` (Todesanalyse) · `glut_t.py` (Glut) · `beam_t.py [präfix]` (K8-Strahlen Screenshots) · `awk_t.py` (erwachte Talente, Pop-up, Screenshots) · `garg_t.py` (Wasserspeier: max. 2 in der Luft, langsamer als Held) · `fair_t.py` (faire Herausforderung: zwei Profile → gleiche Werte/Angebote, Pop-up, Screenshots). Hinweis: Proben-Buttons in Reihenfolge Woche 0, Herausforderung 1–3 (Neu, Fair, Code), Welle 4, Hüter 5. · `pc_t.py [Breite Höhe]` / `pckey_t.py` (PC) · `mpk_t.py` (Musikpegel) · `scar_t.py` (Skarabäus + Herzen) · `share_t.py` · `shop_t.py` · `fb_t.py` (Feedback-Export). **1.9:** `fun1_t.py [präfix] [kapitel]` (Phasen-Tore, Sprechblasen, Finisher) · `k8boss_t.py` (neue K8-Boss-Angriffe) · `rest_t.py` (Ausgeruht) · `medal_t.py` · `curse_t.py` (Verfluchte Geschenke) · `duel_t.py` · `ghost_t.py` · `secret_t.py` · `garden_t.py` · `rival_t.py` (Rivale: Flucht, Sieg, Tod, Aufgabe, Pop-up). `feather_t.py` (Feder per Knopf, keine doppelte Beute, nur einmal pro Run) · `fuseall_t.py` (Alles fusionieren inkl. Kette und angelegtem Teil, Spielzeit-Schätzung und Zähler) · **1.9.4:** `ach2_t.py` (neue Erfolge: Zähler, Bedingungen, Liste). **1.9.2:** `pace_t.py` (max. 2 Nachhol-Pop-ups pro Besuch, keine doppelt, Patch-Notes gekürzt). Hinweis: `info_t.py` und `fair_t.py` schlagen schon auf v1.9.1 fehl (Testaufbau veraltet), noch nicht repariert.
Viele Tests nutzen `window.prompt=()=>'dev4'` + Klick auf `#bCode`, um ein DEV-Profil zu laden.

### Werte-Mauer-Check (`dev/tools/wandcheck.py`, ab 9.12.)
Pflicht vor jedem PR mit neuem Kapitel oder Gegner-Werten: `python3 dev/tools/wandcheck.py` und die Zeile(n) des Kapitels samt Ampel in den PR schreiben. Das Skript stellt für jedes Kapitel die Gegnerwerte am Kapitelende (Leben/Schaden-Faktor, Boss-Leben) gegen die Grundstärke des Spielers ohne Run-Fähigkeiten: DEVn-Profil (so testen die Threads) und MAX-Profil (alles ausgebaut = Decke des Fortschritts). **Kill-Last** = Gegnerleben / Grund-DPS, **Treffer-Last** = Gegnerschaden / Leben, beide relativ zu K1 mit DEV1. Ampel: gelb bei Sprung >30 % zum Vorkapitel oder MAX-Treffer-Last >1,3, rot bei MAX-Treffer-Last >1,6 oder MAX-Kill-Last >1. MAX-Treffer-Last um 1,0 ist gewollt (Lukas 9.12.). Außerdem gelb „zu leicht“, wenn Kill- und Treffer-Last unter dem Vorkapitel liegen (außer K6).
`dev/tools/anlaeufe.py export.txt …`: zählt aus Feedback-Exporten die Anläufe bis zum ersten Sieg je Kapitel und die häufigsten Todesräume; <5 Anläufe = „zu leicht“, >25 = Spitzen prüfen. Bei jedem eingehenden Export laufen lassen und in Abschnitt 8 notieren. Grenzen: ohne Run-Fähigkeiten, Waffen-Spezial, Begleiter, Ausweichen; DEV-Profile wählen Ausrüstung zufällig (Mittel aus 40).

### Version erhöhen (alle drei Stellen!)
1. `VER='vX.Y.Z'` in index.html
2. `<div id="ver">vX.Y.Z</div>` in index.html
3. `V='fernweh-vX.Y.Z'` in sw.js
4. Bei größeren Updates: neuen Eintrag vorne in `NOTES` (5–6 kurze Punkte; bei neuem Kapitel zusätzlich `ch` mit Teaser).

### Veröffentlichen (nur nach Freigabe durch Lukas)
`main` ist live: GitHub Pages baut automatisch aus `main`.
1. **Im Claude-Projekt (Threads):** Änderungen auf einem eigenen Branch, Pull Request öffnen, Lukas Screenshots/Zusammenfassung zeigen. Nach seinem OK den PR mergen → nach 1–2 Minuten live.
   **Direkt im Repo arbeiten (ohne PR):** `bash dev/deploy.sh "vX.Y.Z: kurze Beschreibung"` (commit + push auf `main`).
2. Optional, nur wenn das Artifact-Werkzeug verfügbar ist: Claude-App-Artifact aktualisieren: `publish_files` mit Slug oben, `index.html` und `sw.js` (die übrigen Dateien – fonts, sfx, Icons, Manifest – bleiben im Artifact erhalten). Vorher `list_files`/`get_artifact` für die aktuelle `base_version`.
3. Hinweis an Lukas: ggf. App einmal schließen und neu öffnen (Service-Worker-Cache).

---

## 6. Stand (v1.9.0)

- **Kapitel 11 Erzklüfte (Sammel-Update 1.8, normales Kapitel, 25 Räume):** Bergwerk-Thema (Palette `PAL_E`, Flag `C.mine`, Erzboden, Stützbalken, Grubenlampen, Staub). Rastplätze Raum 9 und 19, Zwischenboss Raum 13, Boss Raum 25 mit Vorraum, Meilensteine 13/25. Daten in `ROOMS11`, eigener Block vor `let CH_I=0;`; Logik/Zeichnen im Block vor `/* ---------- HUD ---------- */` (`initK11`, `updK11`, `drawK11G`, `drawK11O`). Kapitel werden per `CHAPTERS.splice(10,0,…)` eingehängt (MTH bei 11, ISL/ANTE_C bei 10).
  - **Neue Raumformen:** Lorenbahnen (`-` waagrecht, `|` senkrecht → `trk`): Signal + rote Bahn 1 s (ab Raum 15 0,85 s), dann rast eine Lore durch (16 × Kapitel-Schaden, Gegner −35 %). Sprengfässer (`X` → Grid 5, blockt Laufen): Schuss zündet, 0,7 s Lunte mit rotem Kreis, Explosion Radius 82 (14 × Kapitel-Schaden), Kettenreaktion; trifft auch Gegner.
  - **Gegner:** Sprengmeister `u`/`sapper` (rollt Fässchen mit Warnkreis), Stollenwühler `W`/`mole` (gräbt sich ein, Warnkreis, taucht mit Kugelring auf). **Zwischenboss Erzriese** `orebrute` (4400): Stampfen, Felsbrocken. **Boss Mahlgor, der Tiefenwurm** `boss11` (128 000): gräbt, spuckt Erz, Beben, ruft Loren; Phase 2 ab 50 %.
  - Musik (Erz-Thema), Insel `islMine`, Lobby-Farbe, einmaliges Pop-up `k11`, Test-Code **DEV11**, Test `dev/tests/k11_t.py`.
- **Kapitel 12 Dornenreich (Sammel-Update 1.8, besonderes Kapitel „Flucht“, 16 Räume):** Im Spiel nie „Spezial-Kapitel“ genannt (Lukas). Palette `PAL_N`, Flag `C.thorn`. Flucht-Räume sind hoch (`flRoom`, `rn` Zeilen), Kamera folgt nur senkrecht (`G.flee`). Von unten wächst die **Dornenwand** `G.fw` nach (Tempo 28 + 1,4 pro Raum, ×2,6 wenn weit hinten; Kontakt alle 0,55 s 11 × Kapitel-Schaden und Schieben; Gegner in der Wand −34 % alle 0,4 s). **Dornentore** (`^` → Grid 4, Schüsse gehen durch) öffnen sich, wenn alle Gegner darunter besiegt sind; die Wand stoppt 3,4 Felder unter dem nächsten geschlossenen Tor. Gegner hinter geschlossenen Toren schlafen und sind nicht anvisierbar (`e.lk`). Keine Wellen. Ab Raum 4 springen Dornenhetzer aus der Wand (`wallH`, max. 2).
  - Rastplätze Raum 5 und 12, Zwischenboss Raum 8 (normaler Raum), Boss Raum 16.
  - **Gegner:** Würgeranke `R`/`vine` (zieht den Helden mit Ranke heran, kein Champion), Dornenhetzer `F`/`hound` (duckt sich mit Bahn und springt). **Zwischenboss Dornhirsch** `stag` (4350). **Boss Ysolde, die Dornenkönigin** `boss12` (155 000) als **Kugelmuster-Boss** (Lukas' Wunsch 9.12.: viele Muster, kreisend, Lücken finden): Vor jedem Muster 0,65 s farbiger Ring als Ankündigung, Farbe = Muster. Muster: Blüte (Ringe mit versetzten Lücken, rosa), Spirale (3/4 Arme, grün), Vorhang (Kugelreihen von oben mit wandernder Lücke, gold), Rosenblätter (5 Blätter, die sich im Bogen drehen, Kugeln mit `b.cv` Kurve), Samen (gezielt, platzen in Ringe), Dornenlinien (Boden). Phase 2 ab 50 %: Dornenwand rückt bis 3,4 Felder hoch, Muster dichter, dazu Speichenrad (6 Arme, Drehrichtung kippt in der Mitte, lila). Kugelschaden 0,42 × Boss-Schaden.
  - Musik (Dornen-Thema), Insel `islThorn`, einmaliges Pop-up `k12`, Test-Code **DEV12**, Test `dev/tests/k12_t.py`. Screenshots in `/mnt/project-files/kapitel11/` und `kapitel12/`.
  - Todesanalyse-Namen in `ENN`: sapper, mole, vine, hound, keg (Sprengfässer), cart (Loren), rock (Felsbrocken), fw (Dornenwand).

- **Kapitel 10 Rabenfeste (v1.7.0, normales Kapitel, 30 Räume):** Burg-Thema (Steinplatten, roter Teppich in der Mitte, Zinnen mit Bannern, Säulen statt Felsen, Burggraben, fallende Rabenfedern, Vignette). Rastplätze Raum 10 und 21, Zwischenboss Raum 16, Boss Raum 30 mit Vorraum. Meilensteine Raum 15 / 30.
  - **Neue Mechanik Sägeblätter auf Schienen:** Zeichen `=` im Raum-Layout; `parseRoom` sammelt waagrechte Läufe als `rails`, `loadRoom` legt je Schiene ein Sägeblatt in `G.sw` an. `updSaws` (Bewegung nur im Kampf, Tempo 95 + 2,2 pro Raum, Treffer 16 × Kapitel-Schaden), `drawSaws` (Schiene + Blatt, nach `drawTelegraphs`). Freie Sägen (`free:true`, Boss) prallen an Wänden ab, laufen 0,55 s mit rotem Kreis an und verschwinden nach 6–7 s bzw. beim Räumen.
  - **Gegner:** Armbrustschütze `xbow` (`a`, hält 260–340 px Abstand, zielt 1,05 s / ab Raum 15 0,9 s mit dünner roter Linie, die letzten 0,25 s fest und hell, dann sehr schneller Bolzen `b.bolt`; ab Raum 18 zweiter Schuss), Wasserspeier `garg` (`e`, als Stein nur 30 % Schaden, erwacht nach Zeit oder wenn man nah kommt, fliegt 2,6 s und schießt 3er-Feuerfächer, landet wieder; kein Champion). Speerfallen: `v`-Felder sind in der Burg Gitter, aus denen Metallspeere stechen (`G.cs`, Burg-Farben).
  - **Zwischenboss Schwarzer Ritter** `bknight` (3800): Schildsturm mit roter Bahn (unter 50 % zweimal, Wandtreffer = Ring), Schwerthieb-Fächer (3×), Schwertregen (6/9 Marker `m.sword`, fallendes Schwert als Warnung).
  - **Boss Morvan, Geisterkönig** `boss10` (95 000, schwebt): Sägen (2/3 freie Sägen, max. 4 gleichzeitig), Geisterwand (3/4 Reihen Geisterkugeln von oben mit wandernder Lücke), Sprung (verschwindet, roter Kreis am Zielort, taucht mit Kugelring auf), Bolzen (3er-Fächer mit Ziellinien, 3/4×). Phase 2 ab 50 %: zwei Wasserspeier erscheinen, zusätzlich Angriff „Wasserspeier rufen“.
  - Musik `MTH[10]` (harmonisch Moll, schwere Trommeln), Insel (Burg mit Türmen, Bannern, Fackeln, Raben), Lobby-Farbe, einmaliges Pop-up `k10Info`, Test-Code **DEV10**.
- **Kapitel 9 Zwielichtwald (v1.6.0, Spezial-Kapitel „Weggabelung“):** 24 Räume, Zwischenboss Raum 12, Boss Raum 24 mit Vorraum wie überall. Nach jedem Raum öffnen sich 2 (ab Raum 4 jeder dritte Raum: 3) Türen mit Schild (Symbol + Name): **Kampf**, **Gefahr** (Elite-Raum, Elite trägt die Truhe), **Fluch** (Kampfraum mit Sonderregel, Lohn: zwei Fähigkeiten hintereinander), **Rast** (Lagerfeuer wie Rastplatz), **Schatz** (Kristallkäfer + 3 Kristallhaufen + Truhe, danach nur Kleiner Bonus), **Händler** (Run-Kristalle gegen Fähigkeit / Heilung 50 % / +40 max. Leben, Preise steigen leicht pro Raum). Vor Zwischenboss und Boss nur eine Tür.
  - Code: `pathDef(i)` (wählt Raum-Layout aus den Pools `R9A` frühe / `R9B` späte Kampfräume, `R9E` Elite, `R9C` Rast, `R9T` Schatz, `R9S` Händler), `pathDoors()` (gewichtete Zufallswahl: Kampf 5, Gefahr/Fluch je ~2,4, Rast/Schatz/Händler selten und begrenzt, Rast vor Bossen wahrscheinlicher; immer mind. eine Kampf-Tür), `doorList()` (Türen für Kollision, Rahmen, Eintritt), `G.pth` (Verlauf, Zähler, aktueller Raum, wird im Run-Speicher mitgesichert), `G.rt` Raumart, `G.mut` Fluch. `ROOMS9` enthält echte Layouts, damit Wellen-/Hüterprobe funktionieren.
  - **Flüche** (`MUTS`): Finsternis (nur Lichtkreis um den Helden, Gegneraugen leuchten, Geschosse und Warnungen bleiben sichtbar; `drawDark()`), Raureif (4 Eisflecken, `iceMut()`), Spiegelwelt (wie Wochenregel, `mirOn()`), Schwarm (eine Welle mehr).
  - Neue Gegner: **Schattenwolf** `f`/`wolf` (umkreist den Helden, duckt sich mit roter Bahn und springt 230 px; im Rudel springt immer nur einer gleichzeitig), **Irrlicht** `i`/`wisp` (springt an einen markierten Punkt nahe dem Helden und streut einen Kugelring; ab Raum 13 8 Kugeln, ab Raum 17 zwei Ringe; kein Champion). Bodenfallen `v` sind **Dornenranken** (Logik wie Kristallsporne).
  - **Mondwolf** (Zwischenboss `mwolf`): Sprungserie (3, ab 50 % 4) mit Kugelring beim Landen, Krallenfächer, Heulen (Ring + 2 Wölfe), Kreislauf um den Helden mit gezielten Schüssen.
  - **Strix** (`boss9`, Eule): Federfächer, Sturzflug (steigt auf, rote Bahn, rammt quer durch die Arena, Ring beim Aufprall), Mondfinsternis (5 s dunkel, leuchtende Kugelringe), ruft Irrlichter. Phase 2: zwei Sturzflüge, Federsturm-Spirale, mehr Kugeln.
  - Biom: violetter Waldboden mit Herbstlaub, leuchtenden Pilzen, Wegsteine mit Runen statt Felsen, Mondteiche, Glühwürmchen, fallende Blätter, Vignette (`PAL_W`, `C.twilight`). Eigene Musik (`MTH[9]`), Insel (Wegkreuzung mit Wegweiser und Laterne, Herbstbäume, Mond), Lobby-Hintergrund, einmaliges Info-Fenster (`k9Info`, `META.seen.k9`), Raum-Hinweise beim ersten Wolf/Irrlicht.


- **Kapitel 8 Sonnentempel (v1.5.0):** 25 Räume, Rastplätze Raum 9 und 19, Zwischenboss Raum 13, Boss-Vorraum wie überall. Überwucherte Tempelruinen: Sandstein-Platten mit Moos, Rissen und goldenen Sonnen-Intarsien, Jade-Mauern mit Goldband und Ranken, Seerosen-Teiche, abgebrochene Säulen statt Felsen, Farne als Randbüsche. Lichtschächte und fallende Blätter (`PAL_T`, `C.temple`). Eigene Musik (`MTH[8]`), eigene Insel (Stufentempel mit Sonnenscheibe, Dschungel, Teich), Lobby-Hintergrund.
  - Neue Mechanik **Lichtstrahlen** (`G.bm`, `beam()`, `updBeams()`, `beamLen()`): gerader Strahl ab einem Gegner, stoppt an Mauern und Säulen (Deckung!). Vorwarnung = Lichtbahn mit gestrichelten Rändern, bei drehenden Strahlen Pfeil-Winkel für die Drehrichtung. Trifft höchstens einmal pro Unverwundbarkeitsfenster.
  - Neue Gegner: **Sonnenauge** `y`/`idol` (Statue, bewegt sich nicht, lädt ~0,9 s und feuert einen kurzen Strahl; ab Raum 8 zwei, ab Raum 17 drei Strahlen im Fächer; kein Champion), **Priester** `p`/`priest` (hält Abstand, legt alle ~5 s einem Verbündeten einen goldenen Schild auf: 4,5 s nur 35 % Schaden, bricht, wenn der Priester stirbt; schießt sonst 3 goldene Kugeln), **Jadeschlange** `r`/`serpent` (schlängelt sich heran, schnellt aus kurzer Distanz 180 px vor, Vorwarnung als rotes Rechteck). Bodenfallen `v` sind hier **Pfeilplatten**: schießen abwechselnd in + und × je 4 Pfeile, die Richtungen leuchten vorher auf.
  - **Jadeschlange** (Zwischenboss `naga`): langer Körper aus Segmenten (`trail()`, Körper verletzt bei Berührung), Vorstoß mit Wandaufprall und Kugelring, Giftfächer, Sonnenjuwel-Strahl, der über die Arena schwenkt, Schuppensalve aus dem ganzen Körper. Ab 50 %: zwei Vorstöße, zwei gegenläufige Strahlen, mehr Kugeln.
  - **Aurion** (`boss8`): schwebende Sonnenmaske. Strahlenkranz (3 drehende Strahlen, Phase 2: 4 und Kugelringe), Sonnenfeuer (Lichtsäulen am Spieler), Sonnenkugeln, die in Ringe zerplatzen, Strahlenkreuz (+, in Phase 2 danach ×). Phase 2 ruft zwei Sonnenaugen.
  - Einmaliges Info-Fenster beim ersten Anwählen von K8 (`k8Info`, `META.seen.k8`), Raum-Banner in Raum 1–4.

- **Fusion (v1.4.3):** „Verschmelzen“ heißt im Spiel jetzt überall „Fusion/Fusionieren“ (Code-Namen `fuse*` bleiben).
- **Umschmieden (v1.4.3):** Im Item-Fenster jeder Waffe (ab 2 freigeschalteten Waffenarten). Wandelt die Waffe in eine Waffe einer anderen Waffenart um; Seltenheit, Stufe, Faktor `m` und Zusatzwerte bleiben, Spezial richtet sich nach der neuen Waffe. Erstes Mal je Ziel-Waffenart gratis (`META.rf`), danach 60 × (Seltenheit+1) Kristalle. `openRf`, `#sRf`.
- **Aufwerten-Hinweis (v1.4.3):** dezente Zeile „Stufen bleiben bei der Fusion erhalten“ im Item-Fenster (ab St. 2, nicht bei Legendär/Max).
- **Meister-Talente (v1.4.3):** Bosstöter (+4 % Schaden gg. Elite/Boss je Stufe), Wucht (+6 % Krit-Schaden), Zähes Holz (+2 % Leben); je 10 Stufen, Kosten-Basis 200 (St. 10 ≈ 4 500). Frei ab 5 normalen Talenten auf MAX (`mstOpen`), einmaliges Pop-up. DEV-Profile setzen sie nicht.
- **Herausforderung (v1.4.3):** Proben-Eintrag mit „Neu“ (zufälliger 5-Zeichen-Code) und „Code“ (Eingabe). Läuft als Wochenprobe-Format mit `G.chal`, `G.wid=100000+chalNum(code)` → gleiche 12 Räume, Regel und Fähigkeits-Angebote für alle mit dem Code. Keine Wochen-Belohnung/-Rekorde; Teilen-Knopf am Ende kopiert/teilt das Ergebnis mit Code.
- **Hüterprobe schwerer (1.8):** Hüter mit vollem Leben (vorher ×0,75), dazu +6 % Leben und +4 % Schaden je bereits besiegtem Hüter; Heilung nach jedem Hüter 35 % statt 50 %. Grund: Lukas 7/7 im ersten Versuch. Geschätzt.
- **Gefahren-Tür (Sammel-Update 1.8):** In normalen Kapiteln (nicht Modi, nicht K9) bietet ein geschaffter Raum ab Raum 3 mit 28 % zwei Türen (`riskOffer`, `G.rdo`, `RDOORS`): links normal, rechts Schild „Gefahr + Truhe“. Gefahrenraum (`G.risk`): Gegner +50 % Leben, +20 % Schaden, +1 Welle; nach dem Sieg sichere Goldtruhe. Nicht vor Zwischenboss/Elite/Boss/Rastplatz, max. 3 pro Run. Wird beim Fortsetzen mitgespeichert. Pop-up `seen.risk`.
- **Todesanalyse (1.8):** Jeder Treffer merkt seine Quelle (`curE` während `updEnemy`, `src` an Geschossen/Markern/Linien, `HSRC` für Strahlen/Fallen/Sägen). Endbildschirm zeigt bei Niederlage eine kleine Zeile „💀 Todesursache · Schaden: Top 3 mit %“; dafür entfällt dort „Gesamtzeit“. Namen in `ENN`/`srcName` (Bosse über `CHAPTERS`). Feedback-Export nutzt die Todesursache.
- **Glut (1.8):** Knopf neben „Albtraum“ in geschafften Kapiteln öffnet `#sGlut`: 6 Erschwernisse (`GLUT`, je 1–2 Glut): schnellere Gegner, +30 % Leben, +25 % Schaden, +1 Welle, keine Heilung (Herzen/Raumheilung), nur 2 Fähigkeiten zur Wahl. Auswahl je Kapitel in `META.glut[ci]`, im Run `G.glut`. Je Glut +15 % Kristalle, höchste geschaffte Glut in `chBest(ci).glut`, Feedback-Export „(Glut N)“. Pop-up `seen.glut`.
- **K8-Strahlen sichtbarer (1.8):** Vorwarnung `warnBand` mit dunklem Rand, kräftigem Rot und laufenden Strichen; Strahl orange-rot mit dunklem Saum statt gelb auf gelbem Boden.
- **Erwachte Talente (Sammel-Update 1.8):** Sind Kraft, Zähigkeit, Schnelligkeit, Glück, Erholung und Gier auf MAX (`awkN`), steigt ihr Maximum auf `mx2` (30/30/20/15/–/15). **Erholung hat seit 1.9 keine erwachten Stufen** (max. Stufe 5 = 15 % pro Raum, Lukas); ältere Stufen 6–7 werden beim Laden auf 5 gekappt und die Kristalle erstattet (`META.restRef`, Pop-up in `catchUp`). Meister-Talente erwachen bei allen drei auf 10 (`awkM`) bis 15. `tMax(t)` liefert das aktuelle Maximum. Erwachte Stufen kosten ×1,6, Karten golden (`.tcard.awk`). Pop-ups `seen.awk` / `seen.awkm`. Neuwahl und Weitblick bleiben bei 3. Grund: Lukas und Freund hatten alle normalen Talente auf MAX.
- **Faire Herausforderung (v1.7.5):** Knopf „Fair“ erzeugt einen 6-Zeichen-Code mit „F“ vorne („Code“ nimmt 5 oder 6 Zeichen). Im Lauf gilt `FAIR=true` (in `newRun` gesetzt, in `toMenu` zurück): Werte aus festem Profil `FAIRM` statt META (Sprössling Stufe 10, Bogen + 4 Teile Episch/Selten Stufe 10, feste Talente, kein Begleiter, alle Fähigkeiten freigeschaltet). `tl`, `chLv`, `skUnl` und `metaStats` lesen dann `FAIRM` → gleiche Werte und gleiche Fähigkeits-Angebote für alle. Einmaliges Pop-up `seen.chalfair` (nur für Spieler, die die Herausforderung schon kannten; sonst steht „Fair“ im Herausforderungs-Pop-up).
- **Pop-ups nach dem Update:** einmalig „Umschmieden“ (bei ≥ 2 Waffenarten) und „Herausforderung“ (ab 1 befreiter Insel), `META.seen.rf/chal`.
- **Verschmelz-Animation (v1.4.3):** 3 Kopien des Gegenstands erscheinen im Dreieck, kreisen zusammen (Bildschirm dunkelt ab, steigende Töne), dann Blitz, Wackeln, Lichtsäule, Schockringe und Stempel mit neuer Seltenheit, danach die Karte. `fuseReveal`, `#fzTrio`.

- **Erreichbare Spawns (v1.4.2):** `reachFix(e)` in `mkEnemy` setzt Gegner (außer Bossen und Türmen/pylon), die auf einem vom Spieler nicht erreichbaren Feld entstehen, auf das nächste erreichbare Feld (Flussfeld). Feste Spawns aller 7 Kapitel bleiben unverändert (geprüft).
- **Wellenprobe (v1.4.2):** Dämon (Pakt) höchstens alle 10 Runden (`G.pactR`). Späte Skalierung quadratisch: `G.mx=1+.1·x+.006·x²` mit x = Runden nach 4·(Inseln−1)+3 (vorher linear 0,07·x). Zusätzlich nur Leben ×1,03^(Runde−20) (`G.mh`). Bei 7 Inseln: R30 ≈ 1,7× Leben, R40 ≈ 6× Leben/2,4× Schaden (vorher 1,9×/1,5×), R50 ≈ 16× Leben/4,3× Schaden (vorher 2,6×/2×).
- **Mehrfachschuss/Frontpfeil (v1.4.2):** Schaden je Pfeil ×0,77 pro Mehrfachschuss-Stufe (vorher 0,8) und ×0,67 pro Frontpfeil-Stufe (vorher 0,7). Max-Kombi (3/3) gesamt etwa −21 %, je 1 Stufe etwa −8 %.
- **„EPISCH!“-Stempel (v1.4.2):** Verschmelzen und Begleiter-Ruf nutzen den Truhen-Bildschirm, haben aber Stempel/Lichtsäule der letzten Truhe nicht geleert → `chReset()`.
- **Wurzeln schlagen (v1.4.2):** heilt nur noch, solange mindestens ein wacher Gegner lebt (kein Goldskarabäus). Vorher konnte man sich in Expeditionsräumen (K6) zwischen Kämpfen vollheilen.

- **Truhen-Flug (v1.4.1):** Statt Text-Banner hüpft bei Elite, Champion, Zwischenboss und Arena-Runde eine kleine Truhe aus dem Gegner, fliegt in ~1,2 s zum HUD oben rechts und bleibt dort als Icon neben den Kristallen (Zahl ab 2). `gotChest(t,e)`, `G.cfly`, `drawChestFly()`, `#chs`. Bei Raumwahl landen fliegende Truhen sofort.
- **Feuerschnecken-Spuren (v1.4.1):** Bug behoben: Die Spuren (`G.pz`) liefen nur in Räumen mit Glutspalten ab (Update steckte in `updVents` hinter `if(!VENTS.length) return`). Jetzt eigenes `updPools`, Spuren verschwinden nach 3 s überall.
- **Verschmelz-Hinweis (v1.4.1):** Roter Punkt am Reiter „Ausrüstung“, sobald ein Gegenstand verschmolzen werden kann (`canFuse`, wie beim Proben-Reiter).

- 9 Kapitel: Zwielichtwald (Weggabelung, Mondwolf, Strix) · Moosgrund (Boss Knorzbart) · Glutwüste (Zwischenboss Goldskarabäus, Boss Dünenwächter) · Frostgrat (Frostkoloss, Hrimgar) · Aschenschlund (Magmabrecher, Ignar) · Sturmzinnen (Donnerkoloss, Vael) · Nebelmoor (Expedition, Moorvater) · Kristallgrotten (Drusenhüter, Prismara) · Sonnentempel (Jadeschlange, Aurion).
- **Kapitel 7 Kristallgrotten (v1.4.0):** 25 Räume, Rastplätze Raum 9 und 19, Zwischenboss Raum 13, Boss-Vorraum wie überall. Türkiser Höhlenboden, leuchtende Teiche (`~`), Kristallgruppen statt Felsen, Glitzer und leichte Vignette (`PAL_K`, `C.crystal`). Eigene Musik (`MTH[7]`), eigene Insel (Grottenmund, Kristallnadeln, Teich).
  - Neue Mechanik **Kristallscheiben** (`disc()`, `discStep()`, `discLen()`, Flag `b.disc` in `G.bl`): flach über den Boden geschleudert, bremsen ab und zerspringen an einem festen Endpunkt (Raute am Boden; beim Ausholen gestrichelte Linie + rotes Kreuz). Stoppen vor Wänden. Optional `spl` (zerspringt in Kugeln) und `ret` (Bumerang).
  - Neue Gegner: **Schleuderer** `l`/`slinger` (hält Abstand, Scheiben mit fester Reichweite 270; ab Raum 8 drei, ab Raum 18 zwei Würfe hintereinander), **Druse** `d`/`geode` (Schale `e.shell` nimmt nur 30 % Schaden, öffnet sich alle ~2,5 s, feuert einen Kugelring und ist 1,5 s verwundbar), **Splitterling** `x`/`mite` (flink, zerspringt beim Tod in 4 kurze Scheiben). Bodenfallen `v` sind hier **Kristallsporne** (Logik wie K4-Schlote, eigene Optik über `G.cs`).
  - **Drusenhüter** (`warden`): Scheibenfächer, rollt eingerollt (mit Schale) samt Wandabprallern und Kugelringen, Sporn-Linien; danach betäubt und verwundbar. Ab 50 % schneller und mehr.
  - **Prismara** (`boss7`): schwebender Kristall mit Auge und kreisenden Splittern. Scheiben-Salven, Kristallkäfig (Spornring mit Lücke, danach die Mitte), Splitterregen, Zerspringen (Scheibenring). Phase 2: Bumerang-Scheiben, mehr Splitter, ruft Schleuderer/Splitterlinge.
  - Einmaliges Info-Fenster beim ersten Anwählen von K7 (`k7Info`, `META.seen.k7`, wartet bis andere Fenster zu sind). Raum-Banner geben Kurzhinweise.
  - Teilen-Bild zeigt ab 7 Kapiteln 4 Inseln pro Reihe. Erfolg „Der Baum erwacht“ heißt jetzt „Befreie 6 Kapitel“.
- Alle Gegner haben kapitelspezifische Skins. Inseln im Abenteuer-Reiter aufwendig gezeichnet und animiert, Enthüllung beim ersten Freischalten.
- Splash, Mini-Intro (3 Bilder), Steuerungshinweis im ersten Raum, Installations-Tipp nach Runs, Patch-Notes-Fenster.
- Pausenmenü mit Run-Unterbrechung (Hauptmenü speichert den Run).
- Siegesbildschirm feiert pompös (Insel, Konfetti, Fanfare), Werte nur ausklappbar.
- Sternenfall (v1.3.2): gold-oranger, gestrichelt rotierender Bodenmarker unter den Figuren (bewusst nicht rot, damit er nicht wie eine Gegner-Warnung wirkt), kräftiger Glut-Schweif, größerer Stern, Aufschlag mit kurzem Lichtblitz und oranger Druckwelle. Schaden/Timing unverändert.
- Stabilität/Performance (v1.3.4): Hrimgar-Freeze behoben (Eiszapfen-Spalten in Phase 2 konnten in eine Endlosschleife laufen, ~10 % pro Wurf). Sound-Begrenzung (`auOk`): `tone`/`noise` pro Klang höchstens alle 50 ms und max. 10 pro 100 ms, `sfx` max. 12 pro 100 ms → bei Kettenblitz-Builds ca. 70 % weniger Audio-Knoten. Glyphen-Cache wird beim Auflösungswechsel nur noch geleert, wenn sich die Schärfe ändert, und im Kampf nicht mehr komplett vorgerendert. Bei Leistung „schnell“ max. 28 statt 45 Schadenszahlen gleichzeitig. Schwierigkeit unverändert.
- Boss-Vorraum (v1.3.5, nur Kapitel, nicht in Proben): Nach dem vorletzten Raum folgt ein leerer Gang (`ANTE`, `G.ante`, `loadRoom(i,defer,true)`) mit Halle, Feuerschalen, abgedunkelter Sicht und leiserer Musik. Man läuft dort normales Tempo statt Tür-Tempo. Das Boss-Tor öffnet sich erst, wenn man die obere Hälfte erreicht. Der Vorraum zählt nicht als Raum und wird nicht gespeichert. Im Bossraum danach Intro (`G.intro`, 2,9 s): Kinobalken, Boss erscheint verzögert (2,1 s) mit Erschütterung.
- Freischaltungen (neue Waffe, neue Fähigkeiten) nach dem Run als mittiges Pop-up mit Bild (`META.news` enthält Objekte `{t:'wpn',it}`/`{t:'sk',ids}`, `newsNext()`, `#sNews`). Alte Text-News werden weiter als Toast gezeigt (v1.3.6).
- Große Info-Fenster statt kurzer Einblendungen (v1.3.7, Lukas: „die schnellen Einblendungen unten kann man nie lesen“): `info({tag,title,imgs,text,ok,go})` und `infoOnce(key,…)` (merkt sich `META.seen[key]`) nutzen `#sNews`. Einmalig: Albtraum beim ersten Einschalten, Rückenwind beim ersten Auftauchen, erster Joker-Splitter. Immer: Erfolge am Run-Ende, Pakt-Symbol antippen, Rückenwind antippen, neuer Held, durch Siege freigeschaltete Fähigkeiten. Einmalige Nachhol-Runde nach dem Update (`catchUp()`, `META.seen.cu1`): Erklärung jeder schon freigeschalteten Waffe und, falls ein Kapitel geschafft ist, des Albtraum-Modus. Sichtbare Ausrüstung am Sprössling (v1.3.9): Umhang als breiter Cape hinten plus Poncho vorn über dem Bauch (Details je Mantel: Blätterfransen, Runen, Dornen, Schattenschwaden; `sproutCape/sproutPoncho`), Maske als Kopfschmuck (Fuchs = Ohren, Horn = Hörner, Visier = Helm mit Federbusch, Knochen = Zackenkrone; `sproutMask`), Talisman als kleiner schwebender Edelstein neben dem Kopf (`sproutCharm`). Erster Entwurf (kleiner Cape, Anhänger am Bauch) war Lukas zu unauffällig bzw. „komisch“, zweiter Entwurf „besser“. Schalter „👁 Ausrüstung sichtbar“ unter dem Helden im Ausrüstungsreiter (`META.gearVis`, gilt für alle Helden, nur Optik) mit einmaligem Info-Fenster (`infoOnce('gearvis')`). Wanderer zeigt Ausrüstung schon länger, Steinling noch nicht.
Wochenregel „Spiegelwelt“ (v1.3.9) ersetzt „Kristallfieber“: alle Gegnergeschosse und eigenen Pfeile prallen einmal von Wänden ab (Stab/Sichel nicht, die haben eigene Flugbahnen).
DEV-Profile setzen `seen:{cu1,fgift}`, damit Tests nicht von Nachhol-Pop-ups blockiert werden.
Verschmelz-Geschenk (v1.3.8, `META.seen.fgift`): Sobald ein Kapitel geschafft ist (auch rückwirkend), gibt es einmalig 3 gleiche Gegenstände (Gut, Mantel/Maske/Talisman/Ring) mit Erklär-Fenster. „Jetzt verschmelzen“ öffnet die Ausrüstung samt Verschmelz-Hinweis. Grund: Lukas hatte bis K5 nie etwas zum Verschmelzen.
Boss-Tor (v1.3.7): Tor wird unter den Figuren gezeichnet, Lichtschleier im Tor „verschluckt“ den Spieler, oberhalb der Wand wird er beim Durchgehen nicht mehr gezeichnet (gilt für alle Türen). Kurze Bestätigungen bleiben Toasts, die jetzt größer sind, gelb umrandet und je nach Textlänge länger stehen bleiben (mind. 2 s).
- Truhen und Eier öffnen per Tipp irgendwo auf den Bildschirm (v1.3.5).
- Eigenes maskierbares App-Icon (`icon-maskable-*.png`, Motiv mit Rand für die Safe Zone), damit Chrome/Android das Icon randlos zeigt.
- Spielstand-Übertragung (v1.3.3): eigenes Fenster für Sichern/Laden mit Vorschau, Test-Codes ändern den echten Stand nie.

---

### Kapitel 13 Arkane Bibliothek und Kapitel 14 Wolkenreich (1.9)
- Paletten `PAL_L`/`PAL_SKY`, Flags `C.library`/`C.sky`, Kapitel per `CHAPTERS.push` hinter K11/K12 (Indizes 12/13, MTH 13/14). Infos `K13I`/`K14I` über `chNewInfo` (Flags `seen.k13`/`k14`).
- Neue Raumzeichen: `(` `)` Portalpaare (k-tes `(` ↔ k-tes `)`, Spieler und eigene Pfeile gehen durch), `>` `<` Windfelder (schieben Spieler und Gegnergeschosse). Gegner: `T` Fliegendes Buch (Seiten halten kurz an, zielen neu), `I` Tintling (taucht ab, bricht unter dem Spieler hervor), `M` Runenschreiber (Runen unter dem Spieler), `H` Harpyie (Sturzflug entlang roter Bahn), `Q` Wolkenqualle (saugt an, platzt), `D` Drachling (Feuer auf kurze Distanz).
- K13: 25 Räume, Rast 9 + 19, Zwischenboss Großer Foliant (Raum 13), Boss Ozryn (Seitenfächer, Orbit, Runenfelder, Portaltore). Runenvents (`v`) explodieren lila.
- Boss-Phasen K13/K14 (9.12., auf dem Tor-System 75/50/25 %): Ozryn ab 75 % „Seitenvorhang“ (Seitenreihen von oben mit wandernder Lücke), ab 50 % zusätzlich Orbit mit Runen unter dem Spieler, ab 25 % Finale „Das letzte Kapitel“ (zwei gegenläufige Spiralen + Runen). Nimbor ab 75 % „Zyklon“ (zieht an, Dreifach-Spirale), ab 25 % „Himmelssturz“ (Hagel aufs ganze Feld, nur ein helles Feld sicher, wandert 3× ein Feld weiter). Foliant ab 50 % „Seitenregen“, Sturmgreif ab 50 % „Kreuzflug“ (Kreuz aus zwei Bahnen, zweimal). Grundsatz nach Recherche: jedes neue Muster erst einzeln zeigen, Kombinationen erst in späteren Phasen, jede Gefahr vorher angezeigt. Keine Erklär-Texte (Banner) zu Boss-Angriffen oder Phasen (Lukas 9.12.: Spieler sollen es selbst herausfinden); stattdessen animierter Übergang am Boss (Ring + Seiten bzw. Blitze) und Aura, die mit jeder Phase wächst (Raserei rot/orange). Nimbor fliegt tiefer (RH*.31), sonst verfehlten Schüsse am Rand der Reichweite; Leben 300 000. Im Nimbor-Raum keine Felsen mehr: Die Böe schob den Spieler an den Rand, dort blockierten sie die Schussbahn.
- K14: 30 Räume, Rast 10 + 21, Zwischenboss Sturmgreif (Raum 16, Federn, Sturzflug, Böe, Wirbelsturm), Boss Nimbor (Feueratem-Schwenk, Hagel, Sturmwand mit Lücke, Wirbelstürme). Abgrund `~` blockiert Laufen, nicht Schüsse.
- Globale: `PORTS`, `WIND`, `WG`, `G.tn` (Wirbelstürme), `G.gt`, `G.gust`. Funktionen `envInit`, `envPlayer`, `portShot`, `bulX`, `updEnv`, `drawEnv`. Debug `window.__spr.ports()`.

### Sammel-Update 1.9 (9.12., Branch `claude/fun-features-1796793569`)
Alle neuen Funktionen haben ein einmaliges Pop-up in `catchUp()` (Flags in `META.seen`). Jede Design-Idee wurde vorher gegen Theorie und Spieler-Rückmeldungen geprüft (Regel Lukas 9.12., Quellen in Klammern).
- **Boss-Phasen-Tore** statt Schadens-Deckel (Warframe-Foren: Schadensdämpfung fühlt sich wie Betrug an; Gamedeveloper „Boss Battle Design and Structure“): `bossGates(e)` liefert die Schwellen (`ED[typ].gates` oder Standard: K1–3 `[.5]`, K4–9 `[.5,.25]`, ab K10 `[.75,.5,.25]`). `bossGate(e,dmg)` in `damage()`: Schaden über die Schwelle verfällt, dann 2,5 s Schild (`e.gate`, goldener gestrichelter Kreis, Leiste gold, Tick-Marken `.gt`) mit 3 Kugelringen (`gateWaves`); `e.ph` zählt erreichte Tore. Ab 25 % `e.rage` (Pausen −35 %). Keine Banner und kein Erklär-Pop-up (Lukas), alle alten p2-Banner K1–K12 entfernt; den Wechsel zeigen Schild, Ringe, Sprechblase. Das 50-%-Tor löst die bestehende `p2`-Szene aus.
- **Boss-Leben** (Ziel 45–60 s real, siehe 7): boss 15k, boss2 28k, boss3 42k, boss4 64k, boss5 80k, boss6 95k, boss7 115k, boss8 126k, boss9 165k, boss10 175k, boss11 192k, boss12 232k, boss13 285k, boss14 300k (Nimbor fliegt jetzt tiefer, damit er in Reichweite bleibt).
- **K8-Bosse komplexer:** Jadeschlange (`naga`) neu „Umschlingen“ (`coilR/coilS`: kreist um den Spieler, dann Kugeln nach innen) und „Abtauchen“ (`digN/underN/eruptN`). Aurion (`boss8`) neu „Sonnensturz“ (`diveU/diveF`), „Lichtgitter“ (`auGrid`, Wandstrahlen im Raster, Phase 2 doppelt versetzt) und „Sonnenfinsternis“ (`ecl`, 6 drehende Strahlen + Sonnenmarker). Sonnenauge-Doppelstrahl: ein Strahl immer genau auf den Spieler (`idolA`, `e.sd`).
- **Boss-Sprechblasen** (`BSAY`, `bossSay`, `drawSay`): Intro, Phase 2, Sieg, Niederlage; Intro-Verzögerung 2,9 s. **Finisher-Zeitlupe** mit Kamera-Schwenk zum Boss (`G.fin`, `FZ`).
- **Dämon seltener:** In Kapiteln entscheidet `newRun`, ob er kommen darf (`G.pactOk`: 35 %, spätestens nach 2 Runs ohne ihn sicher, `META.pactMiss`), dann höchstens einmal (`G.pactN`). Wellenprobe unverändert (alle 10 Runden).
- **Ausgeruht-Bonus** (WoW-Rest-System, psychologyofgames.com): Ruhe-Vorrat `META.rv` füllt sich in 20 h (`RV_H`) bis zur Größe eines Durchschnitts-Runs (`rvCap`, EMA `META.rvAvg`); am Run-Ende kommen bis zu so viele Kristalle zusätzlich (`G.rvB`). Badge „🌙×2“ (`#lRv`), Pop-up `seen.rest`.
- **Kapitel-Medaillen** (Neon White): Bronze = geschafft, Silber ≤ 26 s/Raum und ≥ 25 % Leben, Gold ≤ 18 s/Raum und ≥ 50 % Leben (`medT`, `medalOf`, `bb.med`). An der Insel (`.chmed`, Info `medInfo`), im Teilen-Bild, Pop-up `seen.med`. Alte Siege bekommen Bronze.
- **Verfluchte Geschenke** (Hades-Chaos): Nach manchen Räumen (20 %, max. 1, ab 25 Räumen 2, nie wenn in 3 Räumen ein Boss kommt, `cgOk`) steht ein angekettetes Geschenk: Segen (`BLESS`) für den Run, dafür 3 Räume Fluch (`CURSES`: zerbrechlich, träge, schwach, flinke Gegner, trocken). HUD-Chip `drawCurse`, Pop-up `seen.cgift`.
- **Duell-Karte** (Wordle-Teilen): nach Woche/Herausforderung Raumleiste als Kästchen (`G.rlog`, `duelCard`, `duelText`). **Geister-Lauf:** Zwischenzeiten im Code (`…-GEIST-…`, `ghostCode/ghostParse`), Vergleich pro Raum + Endzeile. Pop-up `seen.duel`.
- **Geheimräume** (Level-Design-Leitfäden zu Geheimnissen): 13 % pro normalem Raum ab Raum 3, max. 2 pro Run. Rissige Wand (`G.sec`), 6 Treffer oder 1 s dagegen drücken → Geheimgang → `SECRET`-Raum: Schatzkammer oder Platten-Rätsel (`G.pz3`). Pop-up `seen.secret`.
- **Garten in der Lobby** (Hades-Hub): Mini-Garten links an der Insel (`.gmini`), jede befreite Insel pflanzt eine eigene Pflanze (`GPN`, `META.gd`), jeder zweite Run lässt eine wachsen (`gardenWater`, 3 Stufen), Gold-Medaille lässt funkeln. Info `gardenInfo`, Pop-up `seen.garden`.
- **Wandernder Rivale** (Nemesis-System aus Shadow of Mordor; Gegenbeispiel Mozû in PC Gamer „F**k this one particular orc“: levelt immer mit → Frust; Thanatos in Hades: optional, Verlieren kostet nichts): Schattenspross mit eigenem Namen (`RIV_N1/N2`), Rang 1–3 (`RIV_T`, Schalfarbe, Sterne), benutzt die Waffe des Spielers (Bogen-Fächer, Sichel-Rückkehrscheiben, Stab-Bogenkugeln, Klingen-Sprint mit Warnbahn). Nur in Kapiteln nach dem ersten Sieg, in ca. jedem 3. Run (`G.rivR`, `META.rivMiss`, spätestens nach 3 Runs), nie in Boss-, Zwischenboss-, Elite- oder Sonderräumen. Weicht bei viel Schaden kurz aus (`blink`). Flieht nach 21 s (Rang 3: 24 s) → Rang +1; erwischt er dich → Rang +1; Sieg → Goldtruhe, Rang −1; nach 3 Siegen gibt er auf (Königstruhe), später kommt ein neuer. Sprechblase je nach letztem Ausgang. `META.riv`, Funktionen `rivTry/rivBH/rivAttack/rivFlee/rivWin/rivLose/rivDraw`. Pop-up `seen.rival` nach der ersten Begegnung.
- **Lobby-Hintergrund** für K11 (Erz) und K12 (Dorn) ergänzt.

## 7. Balancing-Entscheidungen (mit Begründung)

- **Dornenwand K12 (v1.9.3):** Tempo 20 + 1,1 × Raum statt 1,6 (Raum 4: 23 statt 25, Raum 16: 38 statt 46 px/s). Wand-Hetzer erst ab Raum 6 statt 4, alle 15–19 s statt 10–13 s, erster nach 10 s, bis Raum 9 höchstens einer gleichzeitig (danach 2). Dazu: Wand bremst auf 45 %, wenn der Spieler weniger als 3 Felder vor ihr steht, und hält vor geschlossenen Toren 6,5 statt 5 Felder Abstand. Grund: Freund-Export 9.12. (8 Tode in R4, 6× Würgeranke): R4 hat 6 Ranken in 3 Abschnitten, die Wand drückte in deren Peitschen-/Ringreichweite. Grund außerdem: Lukas 9.12., R1–3 jetzt fair, ab R4 wieder unmachbar (ab R4 kamen die Hetzer aus der Wand dazu).
- **Dornenwand K12 (v1.9.1):** startet nach 3,5 statt 2,2 s, Tempo 20 + 1,6 × Raum px/s statt 28 + 1,4 × Raum (Raum 1: 20 statt 28, ab Raum 5 gleich, später minimal langsamer) und hält vor geschlossenen Toren 5 statt 3,4 Felder Abstand (mehr als die Reichweite der Würgeranke). Gegner unverändert. Grund: Freund starb ~20× in Raum 1, eingeklemmt zwischen Wand und Würgeranke.
- **Boss-Kampfdauer (Lukas 9.12.: alle Bosse realistisch 45–60 s):** Mehr Leben + Phasen-Tore + komplexere Muster (Lukas: „So machen wir das“). Gemessen per Simulation (Spieler steht still und ist unverwundbar; echte Kämpfe ca. +30–50 % wegen Ausweichen): starker Sichel-Build K1 9 s, K3 20 s, K5 33 s, K8 24 s, K9 27 s, K10 36 s, K12 39 s, K13 52 s; mittlerer Bogen-Build K1 24 s, K3 50 s, K5 64 s, K8 61 s, K10 109 s. **Offen:** Nimbor (K14) mit neuen Phasen > 130 s → K13/K14-Thread passt an; große Spanne zwischen Waffen/Builds (Sichel vs. Bogen) beobachten.
- **K8/K9 schwerer (9.12.):** K8 hp 6,2 · hpr ,07 · dmg 4,15; K9 hp 8,6 · hpr ,07 · dmg 5,8. Grund: Lukas K8 „sehr leicht“ (Aurion nach 8 s tot), K9 mit 100 % Leben im 2. Versuch.
- **Erholung max. 15 % pro Raum** (Lukas 9.12.): keine erwachten Stufen, Erstattung.
- **Dämon** in etwa jedem 2.–3. Kapitel-Run, höchstens einmal (Lukas: kam in einem Run 8×).
- **Rivale:** Leben 2600 × Kapitel-Faktor (Rang 2 ×1,3, Rang 3 ×1,6), Schaden 14 × Kapitel-Faktor; Ziel ca. 10–15 s für mittlere Builds. Rang gedeckelt und sinkt bei Sieg, damit er nie „davonlevelt“ (geschätzt, Sicherheit ca. 65 %).

- **Grundsatz Kapitel-Schwierigkeit (Lukas, 9.12., gilt immer):** Ein neues Kapitel soll mindestens ca. 5 Anläufe brauchen, kein Durchrennen beim ersten Versuch. Schaffen durch Gegner lernen, bessere Werte/Waffen und nur ein bisschen Build-Glück. Gegner dürfen so hart treffen wie in K1 frisch, Gegnerleben kräftig steigern, damit OP-Builds nicht durch-one-shotten.

- **Kapitel 11 und 12 (Sammel-Update 1.8):** Ziel je Kapitel ca. +25 % Leben / +20 % Schaden über dem vorigen Ende. K10-Ende: Leben 24,5, Schaden 9,67 (Faktoren). **K11:** Leben ×12 (+6,5 % pro Raum), Schaden ×7,4 (+2,4 % pro Raum), Kristalle ×8,4 → Ende (Raum 25) Leben 30,7, Schaden 11,66. **K12:** Leben ×16 (+10 % pro Raum), Schaden ×9 (+4 % pro Raum), Kristalle ×9,4 → letzter normaler Raum (Index 14) **Leben 38,4, Schaden 14,0**; im Bossraum Schaden 14,4. Bosse bekommen keine Kapitel-Leben-Skalierung: Mahlgor 128 000, Ysolde 155 000 (Morvan 105 000), Schaden-Grundwert 54. Zwischenbosse skalieren mit: Erzriese 4400 (effektiv ca. 94 000), Dornhirsch 4350 (ca. 118 000), Grundschaden 37. Basis für K13/K14. Geschätzt, nicht von Hand durchgespielt.

- **Leitlinie (Lukas, 7.12.):** Einzelne Kapitel dürfen deutlich schwerer sein als andere („Bist du auch ewig bei K6 gehangen?“ schafft gemeinsame Geschichten). Grenze: Es darf nicht unfair wirken und man darf nicht das Gefühl haben, nur durch Glück weitergekommen zu sein. Deshalb gezielt einzelne Spitzen-Räume glätten statt ganze Kapitel abschwächen.

- **K5 Raum 4 und 9 entschärft (v1.7.1):** R4 ohne Ansturm-Gegner (h) und mit 1 statt 2 Funken, R9 ohne Irrlicht (g) und mit 1 statt 2 Fledermäusen. Grund: Freund starb 4× in R4 und 5× in R9, Lukas 2× in R4; die übrigen Räume blieben gleich.

- **K2 Raum 8** wurde in v1.0.1 entschärft (war für so früh zu hart).
- **Dünenwächter:** Strahlen mit 4 Armen, langsamer, Pause beim Richtungswechsel; Wandlücken breiter und nahe der vorigen; weniger Ring-Kugeln.
- **Goldskarabäus:** gräbt sich ein, wenn er den Spieler ~1,4 s nicht sieht oder alle ~9 s, taucht am Spieler auf (markierte Stelle, Schaden + Kugelring). Grund: ließ sich um Pfeiler herum austricksen.
- **Hüterprobe:** Hüter dort mit 75 % Leben; nach jedem Hüter +50 % Heilung und 3 Fähigkeiten; Start mit 5 Fähigkeiten. Grund: Man kommt mit viel weniger Skills zum Boss als im Kapitel.
- **Heilherzen:** Chance pro Kill = (1 % + 8 % × fehlendes Leben), erst ab 10 % fehlendem Leben, max. 1 pro Raum, nie von Bossen/Zwischenbossen, nie solange ein Boss lebt, nicht in der Hüterprobe, im Schwer-Modus ×0,6. Heilt 10 % max. Leben (mind. 10). Erwartung: ~4–5 Herzen pro 20-Raum-Kapitel. Lukas fand die Logik gut.
- **Truhen (seit v1.3.1, nur Kapitel):** Elite-Raum = garantiert Holztruhe; Zwischenboss = garantiert (50 % Gold, 50 % Holz); Boss nach Erstsieg ab K2 50 % Gold; Champion-Gegner 12 % Holz. Dazu Erstsieg-Truhen, Fundbeutel am Run-Ende, Meilenstein-Truhen. Proben unverändert (Elite 30 %).
- **Wochenprobe-Kristalle (v1.3.6):** Kristalle aus Gegnern ×0,6 (Kristallfieber ×1,8 statt ×3). Grund: Lukas bekam ~2100 Kristalle in 4 Min. (10/12), etwa doppelt so viel pro Minute wie ein K3-Sieg (2239 in 8:47), und die Probe ist beliebig wiederholbar. Lukas: „war für die Zeit sehr viel“. Siegbonus (300 + Goldtruhe, einmal pro Woche) unverändert.
- **Vael (K5-Boss, v1.4.1):** 50 000 statt 42 000 Leben; Blitzschläge 6/10 statt 5/8, enger um den Spieler, in Phase 2 kürzere Vorwarnung; Spirale schneller (145/155) und in Phase 2 mit 3 Blitzen kombiniert; kürzere Pausen. Grund: Lukas fand ihn nach der harten Stage viel zu leicht.
- **Kapitel 10 schwerer (v1.7.4):** Leben ×8,5 statt 7,4, Schaden ×5,7 statt 5,3 (Kristalle ×7,6); Schwarzer Ritter 4500, Morvan 105 000. Ende damit wieder ca. +25 % Leben / +20 % Schaden über dem (verschärften) K9-Ende. Grund: Lukas will K10 klar über K9. Geschätzt.
- **Wasserspeier fair (v1.7.6):** Flug langsamer als der Held (max. 117 statt 169 px/s, Kreisen 0,65 statt 1,1 rad/s), höchstens 2 gleichzeitig in der Luft, Steinform nimmt 50 % statt 30 % Schaden, Feuersalve alle 1,2 s (ab Raum 18 1,0 s) statt 0,9/0,75 s, Wellen bringen keinen Wasserspeier mehr, wenn schon 3 leben. Ausgleich: Leben 290 statt 260. Grund: Freund kam wegen der „Fledermäuse“ lange nicht über Raum 10–13 (unfair statt schwer). Rest von K10 unverändert.
- **Kapitel 7 etwas schwerer (v1.7.6):** Leben ×4,4 statt 4, Schaden ×3,5 statt 3,3; Drusenhüter 3100, Prismara 68 000. Ende bleibt unter K8. Grund: Lukas und Freund fanden K7 nicht besonders schwer. Geschätzt.
- **Auswertung Freund-Log 8.12. (keine weitere Änderung):** K8-Tode verteilt auf R6, R7, R8, R10, R10, R11, R18, R23 – kein einzelner Spitzen-Raum wie bei K5 R4/R9, sondern ein durchgehend hartes Kapitel, das er mit Stufe 27 geschafft hat → bleibt so (Leitlinie „schwer, aber fair“). Sternenfall-Pakt 3× gewählt, alle drei Runs früh gestorben – zu wenig Daten für eine Änderung, beobachten. Wellenprobe-Ende R40 an der Jadeschlange und Wochenprobe 79 % unauffällig.
- **Kapitel 9 schwerer (v1.7.3):** Leben ×7,2 statt 6,2, Schaden ×5,0 statt 4,5 (Kristalle ×6,6); mehr Wellen (ab Raum 4 zwei, ab Raum 10 drei statt ab 6/13); Rast-Tür höchstens 2× und vor Bossen seltener (Gewicht 4 statt 7); Heiltrank beim Händler 35 % statt 50 %; Irrlichter feuern ab Raum 11 doppelten Ring (statt 17), Schattenwölfe springen ab Raum 9 schneller an (statt 13); Mondwolf 4000 statt 3300, Strix 92 000 statt 82 000. Grund: Freund hatte K9 first try mit 100 % Leben. K10 bleibt vorerst (Ende weiterhin ca. +10 % Leben/Schaden über dem neuen K9-Ende). Geschätzt.
- **Kapitel 10** (v1.7.0): Leben ×7,4 (+6,5 % pro Raum), Schaden ×5,3 (+2,4 % pro Raum), Kristalle ×7. Letzter Raum damit ca. 26 % mehr Leben und 23 % mehr Schaden als das K9-Ende; 30 Räume statt 24, Wellen wie K8 (ab Raum 13 drei). Morvan 95 000 Leben (Strix 82 000), Schwarzer Ritter 3800 (Mondwolf 3300). Grund: Lukas will K9 und K10 spürbar schwerer als K8. Geschätzt, nicht von Hand durchgespielt.
- **Kapitel 9** (v1.6.0): Leben ×6,2 (+7,5 % pro Raum), Schaden ×4,5 (+2,7 % pro Raum), Kristalle ×6,2. Letzter Raum damit ca. 30 % mehr Leben und 25 % mehr Schaden als das K8-Ende (K7→K8 waren es +20 %/+9 %), Start ca. 30 % über K8-Start. Dazu wählbares Risiko (Gefahr/Fluch). Strix 82 000 Leben (Aurion 70 000). Grund: Freund hatte K8 zu schnell durch, Lukas will die Steigerung spürbar steiler. Geschätzt, nicht von Hand durchgespielt.
- **Kapitel 8** (v1.5.0): Leben ×4,8 (+7 % pro Raum), Schaden ×3,6 (+2,6 % pro Raum), Kristalle ×5,4. Letzter Raum damit ca. 20 % mehr Leben und 9 % mehr Schaden als das K7-Ende. Aurion 70 000 Leben (Prismara 62 000). Geschätzt, nicht von Hand durchgespielt → nach Feedback nachjustieren.
- **Kapitel 7** (v1.4.0): Leben ×4 (+7 % pro Raum), Schaden ×3,3 (+2,6 % pro Raum), Kristalle ×4,8. Letzter Raum damit ca. 25 % zäher als das K5-Ende, Start etwa auf K6-Niveau. Prismara 62 000 Leben (Moorvater 56 000). Werte geschätzt, nicht von Hand durchgespielt → nach erstem Feedback nachjustieren.
- **Kapitel-Schwierigkeit:** Ein starker Freund schaffte K2 und K4 jeweils beim ersten Versuch (K4 mit 28 % Leben, Build „übermächtig“). Lukas will erst selbst testen → **vorerst nicht ändern.** Vorschlag lag auf dem Tisch: K4/K5 normale Gegner +15 % Leben, +10 % Schaden, Bosse +10 %.
- **Stab** (v1.3.6): Mit mehr Projektilen war er durch die Zielsuche „echt krass stark“ (Lukas). Jetzt lenken nur die Kugeln nach vorn voll. Schräg-, Seiten- und Hagelkugeln lenken mit 35 % Drehrate und nur bei kleinem Winkel (<0,6 rad statt 0,95).
- **Knorzbart** (v1.3.7): ließ sich in der Hüterprobe hinter einem Felsen ausbuggen. Sieht er den Spieler 1,2 s nicht, springt er ihn als Nächstes an (65 %) oder lässt Samen regnen.
- **Ignar** (v1.3.7): war zweimal „relativ leicht“, auch nach der Stab-Anpassung. Jetzt +25 % Leben (34000 → 42500), Pause nach Angriffen 0,55 s statt 0,6 s, in Phase 2 0,25 s statt 0,4 s, und Zauber in Phase 2 ca. 23 % kürzer.
- **Abpraller-Builds** (Analyse 6.12., nicht geändert): Gegen ein Einzelziel sind sie normal (Frontpfeil 1: ×1,4; Mehrfachschuss 3: ×2,05). In Gruppen skalieren sie stark: Abpraller 3 ergibt pro Pfeil 1+0,75+0,56+0,42 = ×2,73. Mit Front 1 + Diagonal 2 (6 Pfeile à 0,7) kommt man in Räumen mit vielen Gegnern auf ca. ×7 Gesamtschaden, Wandabpraller holen verfehlte Pfeile zurück. Umgesetzt v1.3.9 (Lukas' OK): Abpraller-Abfall 0,75 → 0,6 pro Sprung (Abpraller 3: ×2,18 statt ×2,73).

- **K13/K14** (geschätzt, Sicherheit ca. 80 %, kein echter Durchlauf): ausgerichtet am K12-Ende (38,4 Leben / 14,0 Schaden). K13 hp 17,6 · hpr ,075 · dmg 10,5 · dmr ,026 → Ende ≈ 48 / 16,8. K14 hp 21,3 · hpr ,065 · dmg 12,1 · dmr ,024 → Ende ≈ 60 / 20,2. Bosse Ozryn 190 000, Nimbor 235 000 (Ysolde 155 000). Seitenfächer bewusst weit gestreut, damit sie lesbar bleiben. Werte-Mauer-Check (9.12.): K13/K14 gelb, Treffer-Last mit MAX-Profil 1,02/1,23. Lukas: bleibt so – neue Kapitel sollen nicht leichter sein als K1 damals, Gegnerleben weiter kräftig steigern, damit OP-Builds nicht durch-one-shotten.
---

## 8. Feedback-Verlauf

- Lukas (10.12., 1 Uhr): kauft fast nur Königstruhen (600, unbegrenzt), um schnell legendäre Ausrüstung zu bekommen. Analyse: K11-Sieg 14.185 Kristalle ≈ 23 Königstruhen; Einnahmen steigen je Kapitel (gem-Faktor 1 → 11,8), Shop-Preise fest → Inflation. Entscheidung Lukas: Wochenvorrat 10 Königstruhen (v1.10.4). Shop-Gesamtprüfung + neue Kaufideen angefragt.
- Lukas (10.12.): Shop-Vorschläge 1–5 gewählt (Episch-Wochenangebot, Kristalltruhe aufwerten + zusätzlich begrenzen, Tagesangebot wächst mit, Joker bleibt, Kosmetik). Umgesetzt in v1.10.5: 1–3. Offen: 5 Kosmetik (Hüte/Spuren/Auren 1–10k, nicht P2W). Garten-Deko (6) nicht gewählt. Lukas 10.12.: Preise sollen mit den Kapiteln steigen (Items + Truhen) → Faktor 1+0,15×Kapitel, in v1.11.0 mit Kosmetik live. Feedback offen: Preise zu steil/flach? Kosmetik-Auswahl?
- Lukas-Export (10.12., 11 Runs v1.8–1.11, Stufe 30): K11 viermal † (R5 Fallen, R12 Splitter, R13 Erzriese, R13 Felsbrocken), diff „Genau richtig“, fun „Viel“ → K11 im Soll (≥5 Anläufe). Glut 9 in K1/K2 (schwer) Siege mit 93–100 % Leben, „Zu leicht“; Hüterprobe 8/10 † Aurion „Zu leicht“. K10-Sieg (v1.8) 100 % Leben, build „Übermächtig“.
- Lukas (10.12.): Klingen (episches Set) in der Wellenprobe bis R35 „gottlos leicht“, Klingen zerhauen alle Geschosse im Schlagbogen (Grundmechanik in slash(), mit Parade fliegen sie zurück). Wellenprobe späte Runden evtl. weiterhin zu leicht. Lukas testet Klingen jetzt in K11 und meldet sich → nachfragen, dann Klingen-Mechanik anpassen (Ideen: Geschoss-Zerschlagen mit Abklingzeit oder nur ein Teil, Parade schwächer).
- Lukas + Freund (10.12.): K11 eines der abwechslungsreichsten und besten Kapitel: neue Gegnerarten (Maulwurf, TNT-Fass-Werfer), tolles Theme, fühlt sich herausfordernd an, macht viel Spaß. → Vorbild für künftige Kapitel: Gegner mit eigener, neuer Mechanik statt nur stärkerer Varianten. Spielzeit-Schätzung ~4 Std „könnte hinkommen“; Truhen/Fusion laufen besser.

- Lukas (9.12., 23:25): legendäre Fusion schön, aber im letzten Abschnitt nicht flüssig → v1.10.3.

- Lukas (9.12., 23:20): sah nach Update noch 1.10.0 (Browser-Cache von GitHub Pages, bis 10 min) → 1.10.2 lädt die Spieldatei immer frisch. Dabei gefunden: Icons fehlten seit 1.9.2. Regel: im Repo-Wurzelordner nie `rm *.png`; Tests schreiben Screenshots dorthin, `.gitignore` fängt sie ab.

- Lukas (9.12., 23 Uhr): Truhen- und Fusions-Animationen oft nicht 100 % flüssig → v1.10.1. Messung (Chromium, CPU ×6 gedrosselt, DPR 3): Königstruhen aus dem Endbildschirm vorher Ø 38,7 ms/Frame, 110 Frames > 34 ms; nachher Ø 20,2 ms, 6 Frames. Legendäre Fusion p95 50 → 33 ms. Ursachen: Spiel-Canvas zeichnete hinter der Truhe weiter, Schockwellen animierten width/height, Säule mit blur-Filter, Truhe änderte Größe per Transition, Karte/Konfetti/Bild im selben Frame gebaut. Regel: in Overlays nur transform/opacity animieren, keine filter-/Größen-Animationen.

- Lukas (9.12., 22:53): Fusion Episch → Legendär soll „krass abgehen“, seltener einmaliger Moment → `legCharge`/`legBurst` in `fuseReveal` (nur bei Ziel Legendär, ca. 3 s länger, per Tipp beschleunigbar).

- Lukas (9.12., 22:50): Phönixfeder soll nicht automatisch verbraucht werden, ohne Ja/Nein-Abfrage → großer Knopf im Endbildschirm. Umsetzung: `endRun` speichert bei Tod mit Feder einen Schnappschuss von META/best, `featherRevive()` stellt ihn wieder her (keine doppelte Beute), Run geht mit 50 % Leben weiter; Snapshot verfällt bei Nochmal/Lobby/Beute öffnen. Chancen: Königstruhe 3 % Feder (solange < 3) vs. 0,97 % legendärer Gegenstand; Goldtruhe 1,2 % Feder, 0 % legendär.

- Lukas (9.12., 22:45): Spielzeit-Zähler, gern rückwirkend → `META.pt` zählt echte aktive Zeit (sichtbar, Eingabe in den letzten 2 min oder im Run), `META.ptEst` = Runs × Ø-Dauer der letzten (bis 80) Runs × 1,25 einmalig als Startwert, Anzeige mit „ca.“ solange pt < 3 × Schätzung (Genauigkeit ±30 %, geschätzt). Button „Alles fusionieren“: Ketten erlaubt, angelegte Teile nur als Hauptteil, Material = niedrigste Stufen, keine Joker, Bestätigung mit Vorschau. Beides + Erfolge erst mit dem nächsten großen Update (Lukas).

- Lukas (9.12., 22 Uhr): neue Erfolge nötig (ihm fehlt nur noch „Legendär“). Alle 12 Vorschläge gewählt; „Weltenbaum: alle Kapitel“ abgelehnt, weil noch Kapitel kommen → feste Zahl 14 („Himmelsstürmer“). Erfolge nie an „alle Kapitel“ koppeln.

- Freund-Export (9.12., 20 Runs, v1.8–1.9.2): K12 vor 1.9.1 fünfmal R1 † Würgeranke; nach 1.9.1 achtmal R4 † (6× Würgeranke, 2× Springer) nach 1:10–1:25. K11 geschafft (12:40, 100 %). K1/K2 Glut 9 geschafft.
- Lukas (9.12., 20:30): K12 Raum 1–3 nach 1.9.1 fair, ab Raum 4 Dornenwand wieder unmachbar → v1.9.3.

- Lukas (9.12., 19 Uhr): Rückkehrer und Neulinge sollen Info-Pop-ups nicht alle auf einmal bekommen (nervig, demotivierend) → v1.9.2. Werte (Krit, Ausweichen …) im Pause-Menü und bei der Fähigkeitenwahl sehen → v1.9.2.

- Freund (9.12., K12, ca. 20 Anläufe, +16 % Rückenwind): stirbt fast immer in Raum 1 (einmal Raum 2), Dornenwand zu schnell, schiebt einen in die Gegner (Tod durch Würgeranke 82 %). Lukas: nur das „Unmögliche“ fixen, Kapitel nicht leichter → v1.9.1.
- Lukas (9.12., v1.8.0): K8 mit Sichel sehr leicht, Aurion nach 8 s tot; Sonnenauge-Doppelstrahl: Mitte ist sicher. Albtraum-K1-Boss zu leicht. → alle Bosse 45–60 s, Phasen-Tore, K8/K9 schwerer, Sonnenauge-Fix (1.9).
- Lukas (9.12.): Erholung darf nicht über 15 % pro Raum gehen. Pakt-Dämon kommt viel zu oft (in einem K9-Run 8×, 7× abgelehnt).
- Lukas (9.12., K9, Sichel/Wanderer): R12 † Mondwolf (Boss „Gut“), dann Sieg mit 100 % Leben in 6:17 (Spaß „Okay“) → K9 schwerer.
- Lukas (9.12.): Schadens-Deckel für Bosse abgelehnt („fühlt man sich nicht verarscht?“, Recherche bestätigte das) → Phasen-Tore. Ab jetzt jeden Design-Vorschlag vorher gegen Theorie/Rückmeldungen im Internet prüfen und Quellen nennen.
- Lukas (9.12., im K13/K14-Thread): keine Erklär-Texte vor/bei Boss-Phasen, gern animierter Übergang → alle Phasen-Banner entfernt.
- Lukas (9.12.): auch sonst keine Text-Erklärungen in neuen Kapiteln (Angriffe, Gegnertypen, was hinter Türen wartet), außer Grundlagen in K1/K2 → Raum-Hinweise ab K3, Boss-Angriffs-Banner, Elite/Schatz/Händler/Fluch-Untertitel ab K3, Gerücht-Pop-up zu Geheimräumen und Rätsel-Hinweis entfernt; Kapitel-Pop-ups nur noch Stimmungstext.
- Lukas (9.12.): Neues Kapitel soll mind. ca. 5 Anläufe brauchen, Gegner dürfen hart treffen wie K1, Gegnerleben vorrangig steigern (steht in 7 und CLAUDE.md).
- Freund (bis 8.12., 12 Runs, Bogen, Stufe 23→30, viel gefarmt, „liebt das Spiel“): K8 viele Tode (R6–R23, 8 Tode), Sieg im 9. Versuch mit 37 % Leben. Wochenprobe 12/12 mit 79 %. Wellenprobe Runde 40 (Jadeschlange). **K9 im ersten Versuch mit 100 % Leben in 8:29** → K9 deutlich schwerer gemacht (v1.7.3). Teilen-Bild: 10. Insel überlappte die Rekord-Leiste → Raster für 10+ Inseln (v1.7.3).
- Lukas (8.12., v1.7.1): Patch-Notes-Pop-up zu unübersichtlich (alles gleich groß, Details unnötig). Gewünscht: Kapitel groß ankündigen, darunter zwei Sätze, die Lust aufs Kapitel machen. Umgesetzt in v1.7.2. Außerdem: Spezial-Kapitel nie so nennen – sie sollen durch ihr Design hervorstechen, nicht durch den Namen.
- Freund (bis 7.12., 22 Runs, Bogen, Stufe 14→23): K5 viele Tode in **Raum 4 (4×) und Raum 9 (5×)**, später R11–R18, Sieg im 14. Versuch (v1.4.1, „Spaß viel“). K6: 3× Raum 3, 3× Moorvater, Sieg mit 2 % Leben. **K7 im ersten Versuch geschafft** (27 % Leben). Pakte meist abgelehnt. Folgerung: K5 R4/R9 sind Spitzen (Lukas starb auch 2× in R4) → entschärft (v1.7.1); K7 eher leicht, Lukas will erst selbst spielen.
- Freund 1: v1.2.0 K2 Sieg 8:01, 62 % Leben (multi side crit hp rush2 vamp giant dodge syn_blood), Pakt abgelehnt. Mochte das Glücksrad. Fragte „Wann Switch-Port?“.
- Lukas: v1.2.5 K2 Sieg 8:13, 28 % Leben (multi rico fire ice orbs atk3 crit rush2 breath syn_frostorb), Pakt Abpraller, Waffe „Super“. Zweimal am 2. Hüter der Hüterprobe gestorben (DEV5, DEV4) → Hüterprobe erleichtert.
- Freund 2: v1.2.6 K4 Sieg first try 12:11, 28 % Leben (front diag2 rico wall2 fire2 orbs speed2 rush vamp echo), Pakte abgelehnt, Build „übermächtig“. Spielt am PC → PC-Modus gebaut.
- Lukas (6.12., K3): ab Raum 15/16 spürbare Lags (Edge mobil, auch bei Leistung „schnell“), Schwierigkeit dort „knackig gut“. Zweimal Freeze im Bosskampf gegen Hrimgar kurz vor dessen Tod (v1.3.0 und v1.3.1) → Endlosschleife gefunden und behoben (v1.3.4). Idee: ruhiger Vorraum mit Gang vor jedem Endboss, damit der Bosskampf nicht so abrupt startet.
- Lukas (6.12., K3-Run v1.3.3): Sieg Raum 20, 8:47, 100 % Leben, Bogen, Sprössling (multi front diag rico2 wall2 fire ice2 speed2 crit rush vamp2 meteor2 syn_blood syn_comet), Pakt Abpraller/Mehrfachschuss/Schattenauge, Boss „Gut“. Hrimgar lief in Chrome sauber durch. Fragte, ob ungeöffnete Truhen später noch gehen (ja, sie bleiben im Spielstand). Wunsch: Truhe per Tipp irgendwo öffnen (v1.3.5). Chrome-Startbildschirm-Icon wirkte verkleinert, Edge randlos → eigenes maskierbares Icon (v1.3.5).
- Lukas (6.12., K4 v1.3.5): erster Versuch Sieg inkl. Boss, 9:33, 100 % Leben, Stab, Sprössling (multi2 front diag2 orbs2 atk2 rush vamp meteor dodge2 breath st_chain), Pakt Funkenregen/Mehrfachschuss/Schattenauge, Waffe „Super“. Boss Ignar „wirklich keine Herausforderung“, evtl. wegen Build/Stab. Freischaltungen nach Kapitelsieg (z. B. neue Waffe) waren nur ein kleiner weißer Hinweis unten → jetzt mittiges Pop-up mit Bild zum Wegklicken (v1.3.6). Wunsch: künftig Gegner mit Wurfgeschossen begrenzter Reichweite (siehe Ideen).
- Lukas (6.12., Hüterprobe v1.3.6): 4/4 Sieg in 2:25, 100 % Leben, Stab (front diag split fire ice atk speed3 move poison syn_thermo), 1139 Kristalle. Knorzbart ließ sich hinter einem Stein ausbuggen (behoben v1.3.7), Ignar wieder relativ leicht.
- Lukas (6.12.): Hüterprobe-Belohnung für sein Level fast etwas viel, aber Upgrades sind teuer → so lassen. Wellenprobe noch nicht gespielt. Kristallfieber schwach (bestätigt). Knorzbart blieb hinter einem Stein hängen, solange er sich passend bewegte. Boss-Vorraum gut, nur der Gang durchs Tor sah grafisch nicht gut aus (überarbeitet v1.3.7). Freund wusste nicht, dass es verschiedene Waffen gibt → Nachhol-Pop-ups.
- Lukas (6.12.): In K5 noch nie etwas verschmelzen können → früher erklären bzw. einmal erzwingen (v1.3.8).
- Lukas (6.12., v1.3.8): K5 zweimal in Raum 4 gestorben (Wanderer, Stab bzw. Bogen, Build „schwach“, Spaß „okay“). Wochenprobe 11/12 gestorben (Stab, Sprössling, multi diag2 split2 speed2 rush dodge2, Pakt Splitterpfeile), Schwierigkeit „genau richtig“, 1493 Kristalle. Wünscht Schalter für sichtbare Ausrüstung (v1.3.9).
- Lukas (6.12.): Spiegelwelt „klingt etwas crazy, mal sehen“. Erster Entwurf der sichtbaren Ausrüstung nicht gelungen (Mantel kaum sichtbar, Amulett komisch) → überarbeitet.
- Lukas (6.12.): Goldskarabäus gräbt sich jetzt wirklich ein, wenn man ihn festhält – „sehr gut“.
- Lukas (7.12.): Vorschläge 1–4 (Umschmieden, Aufwerten-Hinweis, Meister-Talente, Herausforderungs-Code) angenommen, 5 (Startvorteil kaufen) nicht. „Verschmelzen“ → „Fusion“. Neue Funktionen mit Pop-up beim nächsten Start erklären. Alles umgesetzt (v1.4.3).
- Lukas (7.12.): Freund jetzt auch in K6, das andere Format wird gefeiert. Noch niemand hat ein legendäres Teil. Verschmelz-Animation wirkt unpoliert → überarbeitet (v1.4.3). Fast alle Talente maxed (außer Kraft, Zähigkeit, eins mehr) → mehr Talente/Stufen denkbar. Wunsch: kreativere Kristall-Ausgaben mit spürbarem Stärke-Gefühl. Hemmung, Ausrüstung hochzuziehen (erst 2 lila Teile) und andere Waffenarten zu probieren, weil man dafür ein lila Exemplar bräuchte. Keine neuen Items nötig. Direkte Freunde-Competition wäre interessant, technisch schwer.
- Lukas (7.12.): „EPISCH!“ erschien grundlos bei Verschmelzen, Eiern und Truhen → Rest der vorigen Truhe, behoben (v1.4.2).
- Lukas (7.12., Wellenprobe R50 mit v1.4.1, 13 Pakte, Riesen-Build): bis R50 alles one-shot → zusätzlicher Lebens-Faktor ab R20 (v1.4.2). K6: R3 und R4 (Moorvater) gestorben, Spaß „viel“. Wochenprobe 12/12 Sieg, Waffe „super“.
- Lukas (7.12., Wellenprobe R40, Bogen mit max. Wandabprallern): one-shottet fast jeden Raum, muss später viel schwerer werden; Dämon kommt viel zu oft; Kristalle passen; Mehrfach-/Frontpfeil evtl. stärker bestrafen → alles in v1.4.2.
- Lukas (7.12., K6): Gegner in Felsnische gespawnt; Verwurzeln heilt auch, wenn gerade kein Kampf ist → beides behoben (v1.4.2).
- Lukas (6.12., K5 geschafft, Stufe 14, 10:04, Bogen): „Richtig harte Stage, aber sehr befriedigend, fühlt sich nach Skill an.“ Schwierigkeit „genau richtig“. Boss Vael dagegen sehr einfach, Attacken unstressig zu dodgen → Vael verstärkt (v1.4.1).
- Lukas (6.12., K5, Stufe 12): 3 Runs gestorben in R8, R9, R11 (vorher R4) – Bogen/Stab, Pakt meist Frontpfeil; Stab-Build „schwach“, Spaß „okay“. Fragte nach effektivstem Weg stärker zu werden (Antwort: Heldenstufe > Schnelligkeit > Waffe/Kraft; Shop-Truhen kaum lohnend).
- Lukas (6.12.): Feuerschnecken-Spuren in K5 bleiben liegen → behoben (v1.4.1). Hinweis-Punkt am Ausrüstungsreiter, wenn Verschmelzen möglich (v1.4.1).
- Lukas (6.12.): Text „Holztruhe!“ nach Elite zu schnell weg und störend → kurze Animation ohne Text, Truhe fliegt zum HUD (v1.4.1).
- Freund (6.12.): ist in K5 und findet es „hart“ (nichts geändert).
- Lukas (9.12., 7 Runs mit v1.4.1–v1.7.5): K6 R2 † und Sieg (44 %); K7 R25 † an Prismara, dann K7-Sieg mit 100 % Leben (Abpraller/Splitter/Frontpfeil, „Waffe super“) → passt zur K7-Anhebung in 1.7.6. K8 R8 †. Wochenprobe 12/12 mit 100 % Leben (Spaß „okay“). Hüterprobe 7/7 im ersten Versuch mit Sichel/Wanderer, 66 % Leben, „zu leicht“ → 1.8: Hüter in der Probe nicht mehr ×0,75 Leben, sondern +6 % Leben/+4 % Schaden pro bereits besiegtem Hüter; Heilung danach 35 % statt 50 %.
- Lukas (9.12., Feature-Auswahl): Fähigkeit verbannen NEIN (Glück soll Element bleiben, nicht jeder Run Abpraller/Front/Mehrfach). Glut ja, Gefahren-Tür „super“, Todesanalyse klein auf dem Endbildschirm. Monster-Kodex unwichtig, Relikte vorerst nicht.
- Lukas (9.12.): K8-Sonnenstrahlen auf dem Boden kaum zu erkennen → kontrastreicher (1.8).
- Lukas (9.12.): Alle normalen Talente auf MAX (Freund sicher auch) → weitere Talent-Stufen (erwachte Talente). K11–K14 in Arbeit (K12 und K15 wieder besonders), schwer aber fair, neue Raumformen. Alles zusammen in einem Sammel-PR veröffentlichen.
- Freund (8.12., K10 mit v1.7.5, 10 Runs): Wasserspeier („Fledermäuse“) zu stark: schneller als der Held, im Flug kaum zu treffen, sitzend dicker Schild, viele Feuerbälle, ab Raum 10 Map voll → kam lange nicht über R10. Tode in R7, R11, R13 (3×), R15, R16 (Schwarzer Ritter). Dann Sieg mit 100 % Leben in 14:32, aber „mehr Glück als Verstand, lucky OP-Combo“ (multi2 front3 diag2 wall2 pierce2 split fire2 ice orbs3 + Thermoschock, Pfeilhagel, Kometenschauer). → v1.7.6 Wasserspeier fair gemacht. Combo bewusst nicht generft (Mehrfach-/Frontpfeil sind seit v1.4.2 abgeschwächt, Build braucht viele Top-Angebote); beobachten.
- Lukas (9.12.): K7 geschafft, „nicht besonders schwer“ → v1.7.6 K7 leicht angehoben.
- Lukas (8.12.): Herausforderung soll optional echt fair sein (gleiche Map, Skill-Angebote, Ausrüstung) → „Fair“-Knopf in v1.7.5.
- Lukas (6.12.): Spielstand-Übertragung Edge → Chrome mit v1.3.3 bestätigt.
- Lukas (6.12., Wochenprobe v1.3.3): gestorben in 10/12 nach 4:01, Stab, Sprössling (multi front diag side split crit hp rush2), Pakt Frontpfeil, Schwierigkeit „genau richtig“. Stab mit vielen Projektilen + Zielsuche fühlte sich erst sehr stark an. ~2100 Kristalle findet er ok. Truhenmenge passt, Heilherzen ohne Beschwerden. K4 läuft, er muss noch stärker werden.
- Lukas (6.12., während K3): Firefox-Performance ganz nach hinten. Sternenfall zu blass, kaum wahrnehmbar, obwohl mächtig → deutlicher machen, ohne die Sicht zu verdecken (v1.3.2).
- Lukas (6.12.): Übertragung Edge → Chrome per Sichern/Laden meldete Erfolg, Chrome zeigte danach aber weiter 4 Kapitel und mehr Kristalle. Nachgestellt: Passiert genau dann, wenn beim Sichern ein Test-Profil (DEV-Code) aktiv war – der Code enthielt dann das Test-Profil statt des echten Stands. Behoben in v1.3.3. Wunsch: Codes setzen Kristalle fest, NORMAL = vorheriger eigener Stand (umgesetzt).
- Freunde mögen Knorzbart als Boss sehr. Ein Freund wünschte sich eine Übersicht der eigenen Skills bei der Wahl (gebaut).
- Lukas: Holztruhe sehr gut; Goldtruhe nach Überarbeitung „besser“; Achievements in dieser Form super; Musik dezent angenehm (in K2), bei leisem Handy kaum hörbar, aber nicht wichtig; Hüterprobe-Belohnung für 1 Boss war gut.
- Frühere Optik-Rückmeldungen (alle umgesetzt): Ringe, Amulette und Waffen gut; Mäntel, Masken, Klingen und Sichel wurden überarbeitet (Klingen/Sichel größer); Holz- und Goldtruhe waren zu ähnlich; Sturmzinnen und Nebelmoor wirkten karg; seltene Funde durften nicht zu bombastisch sein; Siegesbildschirm soll feiern statt Werte zeigen.

---

## 9. Offen

### Noch ausstehendes Feedback (Lukas daran erinnern)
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

### Werte-Mauer (Analyse 9.12., Ideen-Thread)
- Ergebnis `wandcheck.py` (v1.8.0): **Schaden ist keine Mauer.** Mit voll ausgebautem Profil liegt die Kill-Last in K12 bei ~0,2 (K1 frisch = 1); DPS DEV12 ~330 gegen MAX ~4400, der Großteil steckt in Ausrüstung (Legendär St. 40).
- **Überleben wird die Mauer:** Gegnerschaden steigt ~×1,2 pro Kapitel, das Leben ist gedeckelt (MAX ~1550). MAX-Treffer-Last K12 ≈ 0,87 → K13 ≈ 1,0, K14 ≈ 1,25, K15 ≈ 1,5 (hochgerechnet). Ab ~K14 trifft jeder Fehler auch voll ausgebaute Spieler härter als ein frischer Spieler in K1 → „ein Fehler = tot“ ohne Ausweg über Fortschritt.
- DEV-Profile stagnieren ab ~K9 (Talente/Seltenheit gedeckelt), Kill-/Treffer-Last steigen bis K12 auf ~2,5. Unklar, ob echte Spieler da drüber liegen → echte Feedback-Exporte (Stufe, Angriff, Leben) auswerten.
- **Leitlinie Lukas (9.12.):** Gegner dürfen auch voll ausgebaute Spieler so hart treffen wie K1 frisch (Treffer-Last ≈ 1 ist ok); neue Kapitel sollen nicht leichter wirken als K1 damals. Gegnerleben weiter priorisiert steigern (ca. +25 %/Kapitel), damit man neue Kapitel nicht mit OP-Build durch-one-shottet. Gegnerschaden darf weiter steigen; beobachten, ob ab ~K15 (Treffer-Last ~1,5) „ein Fehler = tot“ unfair wirkt. Sicherheit der Hochrechnung ca. 65 %.
- Nächste Schritte: Profile aus echten Exporten, danach Gegenprobe im Spiel (unverwundbarer Testlauf, Räum-Zeit je Raum mit festem Build) und Kristall-Ökonomie (Runs bis zum nötigen Profil).

### Ideen / später (nicht ohne Absprache bauen)
- Gegnertyp „Schleuderer“ für künftige Kapitel (Lukas, 6.12.): wirft Geschosse, die wie normale aussehen, aber leicht anders (z. B. Steine/Klumpen). Sie fliegen nur eine feste Strecke und verschwinden dann. Wie in Archero. Kein Bogenwurf wie die Knallknolle.
- Weitere Performance-Ideen, falls K3 noch ruckelt: Glyphen-Atlas statt vieler Einzel-Canvas, Gegner-Skins als vorgerenderte Sprites.
- **Sonderkapitel-Plan (Lukas, 7.12.; K9 = Weggabelung umgesetzt v1.6.0):** K8 normales Kapitel (Sonnentempel, eigener Thread), K9 nächstes Spezial-Kapitel, danach jedes 3. Kapitel (K12, K15 …). Ältere Planung aus Lukas' früherem Chat (K8 Weggabelung, K10, K12) ist damit überholt; die Formate gelten als Ideen-Pool. Vor dem Bau mit Lukas abstimmen.
- **Ideen-Pool Spezial-Kapitel** (aus Lukas' altem Chat, 7.12. übernommen). Maßstab: Erkunden plus Kampf, skill-fordernd, kein Füllstoff.
  - Expedition (vorhanden, K6): offene Karte frei erkunden, Ziele finden.
  - **Weggabelung:** Nach jedem Raum zwischen 2–3 Pfaden wählen: Elite (mehr Beute), Schatz, Rast, Händler, Fluch-Raum mit Belohnung. Kartenwahl wie in Slay the Spire, Kampf wie gehabt. Passung sehr hoch (echte Run-Entscheidungen), Aufwand mittel.
  - **Flucht:** Wand (Lava/Nebel/Sturm) rückt nach, Karte scrollt; vorwärts und dabei kämpfen; zu langes Stehen wird bestraft. Passung hoch (bricht „stehen = schießen“), polarisiert evtl. Aufwand mittel.
  - **Dunkelheit:** Nur Lichtkreis um den Helden; Laternen anschießen erhellt Bereiche; Gegner verraten sich durch leuchtende Augen und Geräusche. Passung hoch (Atmosphäre), Aufwand gering–mittel.
  - **Brechender Boden:** Plattformen über dem Abgrund zerbröseln, Brücken bauen sich auf und ab; Position zählt mehr. Passung hoch (skill-lastig), Aufwand mittel.
  - **Titan:** Riesiger Boss größer als der Bildschirm, man arbeitet sich an ihm entlang und zerstört Schwachstellen; das Kapitel ist der Bosskampf. Passung sehr hoch als Finale, Aufwand hoch.
  - **Schützen:** Keim/Laterne in der Raummitte gegen Wellen aus allen Richtungen verteidigen (Bezug Weltenbaum-Intro). Passung mittel (kann passiv wirken), Aufwand mittel.
  - **Raum-Mutationen:** Normales Raumformat, jeder Raum mit Sonderregel (Eisboden, Spiegelgegner, Schwerkraftzug, wandernder Gift-Nebel). Passung mittel–hoch, Aufwand gering; auch als Würze für normale Kapitel.
  - **Abstieg:** Senkrechter Schacht, Kamera folgt, Ebenen mit Fallen und Gegnern, unten der Boss. Passung mittel, Aufwand mittel.
  - Claude-Favoriten: Weggabelung (nutzt vorhandene Räume), danach Flucht oder Brechender Boden, Titan als großes Finale.
- Neuer Held (langfristig, Lukas): macht mehr Schaden, je weniger Leben er hat. Erst später.
- Abgelehnt/zurückgestellt (nicht erneut vorschlagen): Fähigkeit verbannen (Glück bleibt), Startvorteil kaufen, Relikte und Monster-Kodex (vorerst nicht). Kapitel-Themen Roboter, Tiefsee, Astronaut, Naschland.
- Performance-Pass für Firefox mobil (Lukas, 6.12.: ganz nach hinten).
- Echtes Breitbild-Layout am PC (Menüs nebeneinander) – aktuell bewusst nicht.
- Letzten Treffer normaler Gegner im Feedback erfassen.
- Teilen-Bild kann in der Claude-App am PC nicht gespeichert werden (Artifact erlaubt keine Downloads); auf GitHub Pages und am Handy geht es.

### Ideen-Runden (eigener Ideen-Thread, ab 9.12.)
Ein dauerhafter Thread sammelt Ideen: geplant Mi + So morgens, dazu auf Zuruf. Pro Runde Top 5 (je 1 Satz, Aufwand, Nutzen), keine Wiederholung, nichts Abgelehntes. Gebaut wird erst nach Lukas' Auswahl im Hauptthread. Status: offen / gewählt / abgelehnt.
**Regel (Lukas, 9.12.):** Jede Idee vor dem Vorschlagen gegen Game-Design-Theorie und Spieler-Rückmeldungen aus dem Internet prüfen (Quellen nennen, Für/Wider). Lieber 3 gründlich geprüfte als 5 schnelle.

**Nachprüfung der gewählten Ideen (9.12.):**
- *Ausgeruht-Bonus:* gestützt. WoW hatte erst eine Abzugs-Regel für lange Sitzungen, die Spieler hassten, und dann bei gleicher Mathematik einen Ruhe-Bonus, der gut ankam ([Psychology of Games](https://www.psychologyofgames.com/2010/03/framing-and-world-of-warcrafts-rest-system/)). Verbesserung: kein „erster Run doppelt“ (ein früher Tod würde ihn verschwenden), sondern ein **Ruhe-Vorrat** wie in WoW. Er füllt sich während der Pause bis max. ca. eine Run-Ladung und verdoppelt Kristalle, bis er leer ist. Immer als Bonus formulieren, nie als Abzug.
- *Kapitel-Medaillen:* gestützt, Hauptrisiko sind die Schwellen. Die Neon-White-Entwickler setzten sie anfangs zu streng, weil sie selbst zu gut waren, und rechneten dann aus „fehlerhaften“ Profi-Läufen realistische Zeiten; die Profi-Zeiten wurden geheime Zusatz-Medaillen ([TheGamer](https://www.thegamer.com/neon-white-devs-fair-medal-times/)). Für Sprössling deshalb Schwellen aus echten Siegzeiten der Exporte ableiten (Bronze = Sieg, Silber ≈ Median-Zeit, Gold ≈ beste Freundes-Zeiten), keine Claude-Schätzung.
- *K15 Gezeiten:* gestützt mit Auflagen. Wasser-Abschnitte frustrieren, wenn Wasser nur einschränkt (langsamer, Waffen schwächer), schlecht lesbar ist oder Fehler sofort töten ([Analyse](https://uliwitness.github.io/why-underwater-levels-suck-so-often)). Für Sprössling daher: Die Flut muss auch Vorteile bringen (z. B. spült Gegnergeschosse weg oder legt bei Ebbe Schätze und Abkürzungen frei; Gegner im Wasser auch langsamer), das Wasser muss klar lesbar sein (Ankündigung, Pegelanzeige), und es gibt keinen Sofort-Tod, nur Schaden und Verlangsamung.

**Hauptthread-Liste (9.12.)** – gewählt von Lukas, wird im Hauptthread gebaut: Verfluchte Geschenke (Händler/Pakt), Wandernder Rivale, Geheimräume hinter rissigen Wänden, Bosse mit Persönlichkeit (Sprechblasen), Geister-Lauf in der Herausforderung, Wochen-Duell-Karte, Finisher-Zeitlupe, Garten in der Lobby. Nicht gewählt: Run-Omen, Evolutionen, Kombo-Zähler mit Musik.

**Runde 1 (9.12.)** – gewählt: Nr. 1 und Nr. 5 (Lukas: „super“ / „spannend“). Nicht gewählt: 2, 3. Nr. 4 geht im Geister-Lauf auf.
1. **Kapitel-Medaillen:** je geschafftem Kapitel Bronze/Silber/Gold für Bestzeit und für Sieg mit viel Restleben, sichtbar an der Insel und im Teilen-Bild. Wiederspielwert für alte Kapitel, rein Können. Aufwand gering, Nutzen hoch.
2. **Musterprobe:** neue Probe nur mit Ausweichen, Kugelmuster aller Bosse in steigender Dichte, Wertung = überlebte Zeit, teilbar. Aufwand mittel (Muster vorhanden), Nutzen hoch.
3. **Verfluchte Truhe:** seltener Fund im Raum; wer sie öffnet, muss den nächsten Kampfraum mit höchstens 1 Treffer schaffen, dann Goldtruhe + Extra-Fähigkeit, sonst verfällt sie (Vorbild Dead Cells). Risiko über Können statt über Gegnerwerte. Aufwand gering–mittel, Nutzen mittel–hoch.
4. **Geister-Zeiten in der Herausforderung:** Ergebnis des Freundes einfügen, im Lauf zeigt jeder Raum „+0:12 / −0:05“ gegen seine Zeit. Wettstreit live statt nur am Ende. Aufwand mittel, Nutzen hoch.
5. **K15-Format „Gezeiten“ (Schiffsfriedhof an der Küste):** Flut steigt und fällt im Takt mit Vorwarnung, tiefe Bereiche werden Wasser (langsam, Schaden), nur Wracks und Felsen bleiben sicher. Neues Positionsspiel, nicht Tiefsee. Aufwand mittel–hoch, Nutzen hoch.

**Runde 2 (9.12., Archero-Analyse: was motiviert, ohne Gier)** – gewählt: Nr. 3 (Ausgeruht-Bonus, baut der Hauptthread) und Nr. 5 (Werte-Mauer-Check, macht der Ideen-Thread als Mess-Werkzeug). Nicht gewählt: 1, 2, 4.
Leitlinie daraus: Archero motiviert durch kurze Runs, häufige kleine Entscheidungen, sichtbaren Fortschritt auch bei Niederlagen und Vergleich mit Freunden. Nicht übernehmen: Energie, Serien/FOMO-Events, Battle Pass, Kauf-Pop-ups, viele Währungen, Kapitel als reine Werte-Mauer.
1. **„Fast geschafft“-Ende:** Bei Niederlage zeigt der Endbildschirm Fortschritt statt nur Tod: neuer Raumrekord, „2 Räume weiter als letztes Mal“, Balken zur nächsten Heldenstufe. Aufwand gering, Nutzen hoch.
2. **Nächstes Ziel in der Lobby:** eine Zeile mit dem nächsten erreichbaren Ziel (z. B. „noch 340 Kristalle bis Kraft 21“, „Bestwert K11: Raum 18/25“). Aufwand gering, Nutzen mittel–hoch.
3. **Ausgeruht-Bonus:** Nach mind. 20 Std. Pause bringt der erste Run doppelte Kristalle. Belohnt Zurückkommen, bestraft aber kein Fehlen (Gegenteil von Daily-Login). Aufwand gering, Nutzen mittel.
4. **Skill-Rhythmus prüfen:** In den ersten 2–3 Räumen schnelle Fähigkeitswahlen (früher Machtrausch), danach seltener, dafür größere Sprünge. Erst messen, dann ggf. anpassen. Aufwand gering, Nutzen mittel (unsicher).
5. **Wand-Check gegen Grind:** Für jedes Kapitel prüfen, ob es mit normalem Fortschritt (ohne Farmen) und gutem Spiel schaffbar ist; sonst wird +25 %/Kapitel später zur Archero-Werte-Mauer. Aufwand mittel (Testläufe mit DEV-Profilen), Nutzen hoch.

---

## 10. Versionen (Kurzfassung)

- **1.10.4** Königstruhe im Shop: Wochenvorrat 10 Stück (Preis 600 bleibt), Anzeige „Noch X von 10“ bzw. „Ausverkauft · neue in N Tagen“. Tagesangebot-Königstruhe zählt nicht mit.
- **1.10.5** Shop wächst mit dem Fortschritt (hiCh = höchstes geschafftes Kapitel): Kristalltruhe ab K7 ohne Gewöhnlich (76/22/2) für 300 und 20 pro Woche (META.kw.c); Wochenangebot ab K8 gezieltes Episch-Item 4000 + Selten 600; Tagesangebot: Item ab K10 Episch (2800), Kristalltruhe ab K7 190. Test dev/tests/shopscale_t.py.
- **1.11.0** Aussehen im Laden: 5 Hüte (1.500–8.000), 4 Auren (2.500–10.000, vordere/hintere Hälfte um den Helden), 4 Spuren hinter Geschossen (2.500–5.000); rein optisch, feste Preise, nochmal antippen legt ab (META.cos.hat/aura/trail, Besitz META.cos.ow2). Pop-up cos2 ab 3 geschafften Kapiteln. Preise für Truhen und Item-Angebote ×(1+0,15×höchstes geschafftes Kapitel) (pf/sp); Begleiter, Joker, Aussehen fest. Wochen-Episch Basis 3.000, Tages-Episch 2.100. Tests cos_t.py, shopscale_t.py.
- **1.11.1** Klingen entschärft (Lukas 10.12.: K11 first try mit 100 % Leben, Bosse zu leicht, Wellenprobe R35 zu leicht): pro Hieb nur das nächste Geschoss zerschlagen (Parade: 2) statt alle im Bogen; Wuchthieb wirklich ×0,7·(l+1) wie beschrieben (Code war ×(l+1), also +43 %); Hiebe im Laufen 20 % langsamer. Nahkampf-Gefühl bleibt (Lukas: fühlt sich gut an). Test blades_t.py.
- **1.10.3** Legendäre Fusion im Explosions-Teil flüssiger (Strahlen-Ebene kleiner, Glut ohne box-shadow, weniger Konfetti/Ringe, ein statt zwei Glow-Filter). Messung CPU ×6/DPR 3, 5–8 s: 86 → 147 Frames, lange Frames 18 → 4.
- **1.10.2** Spieldatei wird beim Start immer frisch geladen (Service Worker fragt index.html mit no-cache nach, offline weiter aus dem Cache). Reparatur: App-Icons und thumb.png wiederhergestellt (versehentlich in 1.9.2 gelöscht → Service-Worker-Installation schlug seitdem fehl), Test-Screenshots aus dem Repo entfernt, `.gitignore` für Screenshots im Wurzelordner.
- **1.10.1** Truhen- und Fusions-Animationen flüssiger (keine Layout-Animationen mehr, Spiel-Canvas pausiert hinter der Truhe, schwere Arbeit auf Folgeframes verteilt).
- **1.10.0** (PR 27, Sammel-Update): Spielzeit-Zähler (Einstellungen + Teilen-Text, Startwert geschätzt), Button „Alles fusionieren“. Phönixfeder nicht mehr automatisch: Knopf „Wiederbeleben“ im Endbildschirm. Fusion Episch → Legendär mit eigener großer Animation (Dunkelheit, Aufladen mit Herzschlag, Weißblitz, Explosion, Goldregen).
  12 neue Erfolge (Halbe Welt, Himmelsstürmer, Makellos, Goldsammler, Glutherz, Sturmbrecher, Geheimniskrämer, Erzfeind, Schatzkammer, Waffenmeister, Geisterjäger, Wagemut).
- **1.9.3** K12: Dornenwand ab Raum 4 fairer (langsamer, Hetzer aus der Wand später und seltener).
- **1.9.2** Info-Pop-ups kommen nach und nach statt alle auf einmal (max. 2 pro Lobby-Besuch, Patch-Notes gekürzt). Aktuelle Werte (Leben, Schaden, Angriffe/s, Krit, Ausweichen, Laufen, Geschoss-Schutz, Schild) bei der Fähigkeitenwahl und ausführlicher im Pause-Menü.
- **1.9.1** K12: Dornenwand in den ersten Räumen langsamer, mehr Platz vor geschlossenen Toren.
- **1.9** (Sammel-Update) Boss-Phasen-Tore und mehr Boss-Leben, neue K8-Boss-Angriffe, K8/K9 schwerer, Rivale, Geheimräume, Verfluchte Geschenke, Medaillen, Ausgeruht-Bonus, Garten, Duell-Karte + Geister-Lauf, Sprechblasen, Finisher-Zeitlupe, Dämon seltener, Erholung max. 15 %. Dazu Kapitel 13 Arkane Bibliothek (Portale, Bücher, Tintlinge, Runenschreiber, Foliant, Ozryn) und Kapitel 14 Wolkenreich (Wind, Abgrund, Harpyien, Wolkenquallen, Drachlinge, Sturmgreif, Nimbor), eigene Musik und Inseln.
- **1.0** Beta-Start: Splash, Intro, Erststart-Hinweis, UI-Polish. 1.0.1: K2 R8 entschärft.
- **1.1** Modi-Reiter (Wellenprobe, Hüterprobe, Fortschritt teilen), neuer Held Steinling.
- **1.2** Reiter „Proben“ mit Wochenprobe, Erfolge, Helden-Skills, Patch-Hinweis. 1.2.1: Pause mit Hauptmenü, neue Inseln, Dünenwächter entschärft, Skill-Übersicht bei der Wahl. 1.2.2: Install-Hinweis. 1.2.3: neue Item-Bilder, Truhen und Truhenöffnung. 1.2.4: Fusionshinweis, Treffer-Feedback. 1.2.5: Gegner-Skins, Siegesbildschirm, Musik, Goldtruhe. 1.2.6: PC-Modus, Bossmusik, Hüterprobe leichter.
- **1.3** Teilen-Bild, Heilherzen, Tagesangebot, Item-Vorschau, Skarabäus-Graben, Truhen-Lichtspalt, Fanfare. 1.3.1: Feedback sammelt alle Runs, mehr Truhen. 1.3.2: Sternenfall deutlicher sichtbar. 1.3.3: Sichern/Laden repariert, Test-Codes setzen feste Werte, NORMAL stellt den echten Stand inkl. Run wieder her. 1.3.4: Hrimgar-Freeze behoben, weniger Ruckler bei vielen Treffern. 1.3.5: Boss-Vorraum mit Gang und Boss-Intro, Truhen per Tipp überall öffnen, maskierbares App-Icon. 1.3.6: weniger Kristalle in der Wochenprobe, Stab-Zusatzkugeln lenken schwächer, Freischalt-Pop-up. 1.3.7: große Info-Fenster (Albtraum, Rückenwind, Erfolge, Pakte, Helden), lesbarere Einblendungen, Nachhol-Pop-ups für alle, Knorzbart nicht mehr ausbuggbar, Ignar stärker, schönerer Durchgang durchs Boss-Tor. 1.3.8: Verschmelz-Geschenk mit Erklärung. 1.3.9: sichtbare Ausrüstung am Sprössling, Wochenregel Spiegelwelt statt Kristallfieber, Abpraller schwächer pro Sprung.
- **1.4** Kapitel 7 Kristallgrotten: Kristallscheiben, Schleuderer, Drusen, Splitterlinge, Kristallsporne, Drusenhüter, Prismara, eigene Musik und Insel. 1.4.1: Truhen fliegen ohne Text zum HUD und bleiben dort als Icon; Schneckenspuren verschwinden wieder; Verschmelz-Punkt am Ausrüstungsreiter; Vael (K5-Boss) stärker. 1.4.2: keine Gegner mehr in Felsnischen, Wurzeln heilen nur im Kampf; Wellenprobe späte Runden härter, Dämon seltener; Mehrfach-/Frontpfeil schwächer. 1.4.3: Fusion (neue Animation, neuer Name), Umschmieden, Meister-Talente, Herausforderung.
- **1.8** (Sammel-Update) u. a. Kapitel 11 Erzklüfte (Loren, Sprengfässer, Sprengmeister, Stollenwühler, Erzriese, Mahlgor) und Kapitel 12 Dornenreich (Flucht vor der Dornenwand, Dornentore, Würgeranken, Dornenhetzer, Dornhirsch, Kugelmuster-Boss Ysolde).
- **1.7** Kapitel 10 Rabenfeste (30 Räume): Sägeblätter auf Schienen, Armbrustschützen, Wasserspeier, Speerfallen, Schwarzer Ritter, Morvan, eigene Musik und Insel. 1.7.1: K5 Raum 4 und 9 entschärft. 1.7.2: Patch-Notes zeigen neue Kapitel groß mit Insel und Teaser statt Stichpunkten. 1.7.3: Kapitel 9 schwerer, Teilen-Bild mit Raster für 10+ Inseln. 1.7.4: Kapitel 10 schwerer. 1.7.5: faire Herausforderung (gleiche Ausrüstung für alle). 1.7.6: Wasserspeier in K10 fairer, Kapitel 7 etwas schwerer.
- **1.8** Kapitel 11 Erzklüfte und Kapitel 12 Dornenreich (Flucht), Glut, Gefahren-Tür, erwachte Talente, Todesanalyse, K8-Strahlen sichtbarer, Hüterprobe schwerer. K13/K14 folgen in eigenem PR.
- **1.6** Kapitel 9 Zwielichtwald (Spezial-Kapitel Weggabelung): Türwahl nach jedem Raum, Flüche, Händler, Schatzkammer, Schattenwölfe, Irrlichter, Mondwolf, Strix, eigene Musik und Insel.
- **1.5** Kapitel 8 Sonnentempel: Lichtstrahlen, Sonnenaugen, Priester mit Schilden, Jadeschlangen, Pfeilplatten, Zwischenboss Jadeschlange, Boss Aurion, eigene Musik und Insel.
