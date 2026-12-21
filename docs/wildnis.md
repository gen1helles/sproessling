# Wildnis (Prototyp, ab v1.17.6)

Ziel (Lukas 21.12.): testen, ob der Kampfstil (Laufen = ausweichen, Stehen = schießen) in einem frei begehbaren Gebiet mit Beute Spaß macht. Wenn nein: stoppen.
Versteckt: erst Code **WILDNIS** (Einstellungen → Code) zeigt die Karte „Wildnis“ ganz oben bei den Proben.

## Ablauf
1. **Wildwald** (23 × 40 Felder, Kamera, Nebel, Minikarte wie K6): 6 Plätze, davon zufällig 3 Lager (5–8 schlafende Gegner, Lagerfeuer, Beute) + 1 Elite-Gruppe (Panzerkäfer + 2 Champions, sichere Beute ab Selten). 4 Streuner-Paare, Quelle (+50 % Leben, einmal), Geheimversteck (eins von 3 Verstecken, Beute ab Selten, oft Episch). Eingang zur Gruft oben Mitte, jederzeit betretbar. Keine Fähigkeiten im Gebiet.
2. **Wurzelgruft:** 3 von 8 Räumen (`WROOMS`), zufällig gespiegelt, Platzhalter 1/2/3 werden je Raum zu zufälligen Typen (leicht/Fernkampf/schwer). Eine Regel pro Ausflug (`WDRULES`): Schwarm (2 Wellen, schwächere Gegner), Elitenest (+1 Panzerkäfer je Raum), Wildwuchs (zäher, +50 % Beute). Beim Betreten 2 Fähigkeiten, danach 1 pro Raum.
3. **Moderfürst** (Verhalten/Zeichnung `boss6`): Leben = gemessener Schaden pro Sekunde in der Gruft × 50 s (geklemmt auf 0,6–3× Schätzwert), +4 %/Stufe.

## Beute (`spr_wild`, getrennt vom Profil)
Plätze Waffe/Amulett/Ring. Seltenheit (RAR-Index) 0 Gewöhnlich / 2 Selten / 3 Episch / 4 Legendär = 0/1/2/3 Eigenschaften, Legendär würfelt im oberen Bereich. Grundwert: Waffe +% Angriff (bestimmt auch die Waffenart), Amulett +% Leben, Ring +% Krit, steigt mit Stufe. 13 Eigenschaften (`AFX`), alle an Dinge gebunden, die es in jedem Ausflug gibt: Standfest, Wanderschuss (schießt im Laufen), Jagdfieber, Blutdurst, Henker, Riesentöter, Letzte Kraft, Kettenblitz, Glutspitzen, Frostbiss, Rindenschild, Erstschlag, Spürnase. Gleiche Eigenschaften addieren sich (Rindenschild: kürzeste Zeit zählt).
Beute fällt sichtbar mit Lichtsäule, wird durch Drüberlaufen eingesammelt und bleibt auch beim Tod. Beutel 30 Plätze. Übersicht: anlegen, ablegen, zerlegen (2× tippen), Vergleich ▲▼ mit angelegtem Teil.
Grundwerte kommen aus dem normalen Profil (Ausrüstung, Talente, Held, Begleiter). Der Ausflug schreibt nichts ins Profil (keine Kristalle, keine Truhen, keine Rekorde, kein `spr_run`).

## Schwierigkeit
Maßstab = höchstes geschaffte Kapitel (`CHAPTERS[top]` hp/dmg mit `sr`). Gebiet sr 2 × 0,5 Leben, Gruft sr 5/7/9 × 0,6 Leben (Schwarm 0,45, Wildwuchs 0,8), Boss sr 10. Stufe: +18 % Leben, +10 % Schaden je Stufe, nach Sieg auf höchster Stufe +1 (max. 10), frei wählbar.
Messung 21.12. (DEV K18 ×2,5 Werte, stehend, unverwundbar): Lager ~19 s, Gruft-Raum 40–50 s (inkl. Welle, vor Senkung), Boss ~45 s.

## Code
`js/wildnis/daten.js` (Karten, Räume, Paletten, Eigenschaften, Items, Spielstand), `spiel.js` (Ablauf, Haken, Zeichnen), `menue.js` (Übersicht `#sWild`). Haken mit `G.wild`/`G.mode==='wild'` in newRun, recalc, loadRoom, mkEnemy, modeRoom/-Banner/-Clear, applyHit, damage, kill, update (Laden, Wanderschuss, wildLogic), phaseLogic (Gebiet räumt nie), render/Minikarte, HUD, endRun, Code-Eingabe, renderModes. Test: `dev/tests/wild_t.py`.

## Offen / nächste Schritte nur nach Lukas' Urteil
Schmiede, Karten-Endgame, weitere Gebiete, eigene Gegner/Boss-Optik, Beute-Filter, Feedback-Export für Wildnis.
