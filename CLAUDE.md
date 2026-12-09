# Sprössling – Anweisungen für Claude

Lies zuerst **ENTWICKLUNG.md** komplett. Sie enthält Leitlinien, Code-Aufbau, Arbeitsablauf, Balancing-Entscheidungen, Feedback-Verlauf und offene Punkte.

## Feste Regeln
- Sprache mit Lukas: Deutsch, knapp, direkt, ohne Floskeln. Bei unsicheren Aussagen Sicherheit in % angeben.
- **Nichts veröffentlichen ohne Lukas' ausdrückliche Freigabe.** `main` ist live (GitHub Pages). Arbeite auf einem eigenen Branch und öffne einen Pull Request; gemergt wird erst nach seinem OK.
- Versionsschema: Bugfix/Polish → hintere Stelle (1.3.1 → 1.3.2). Größerer neuer Content → mittlere Stelle (1.3 → 1.4). Version an allen Stellen erhöhen (siehe ENTWICKLUNG.md 5).
- Patch-Notes (`NOTES`) nur bei größeren Updates, sehr kompakt, ohne Technik und Zahlen.
- **Schwierigkeit (Lukas, gilt immer):** Ein neues Kapitel braucht mindestens ca. 5 Anläufe. Geschafft wird es durch Gegner lernen, bessere Werte/Waffen und nur ein bisschen Build-Glück, nie durch Durchrennen im ersten Versuch. Gegner dürfen so hart treffen wie K1 für Neulinge; Gegnerleben kräftig steigern, damit OP-Builds nicht durch-one-shotten. Bosskämpfe dauern realistisch 45–60 s.
- Qualität vor Menge: Bei allem Neuen (Kapitel, Features, Design) nicht am Aufwand sparen.
- Keine neuen Features ungefragt. Polish vor Content. Kein Pay-to-Win, keine Energie, kein Daily Grind, keine aktiven Helden-Fähigkeiten.
- Vor dem Fertigmelden: `python3 dev/tests/err.py` und die thematisch passenden Tests laufen lassen (Server: `bash dev/srv.sh`). Bei Optik-Änderungen Screenshots zeigen.
- Neues Kapitel oder geänderte Gegnerwerte: vor dem PR `python3 dev/tools/wandcheck.py` laufen lassen und Kapitelzeile + Ampel in den PR schreiben (ENTWICKLUNG.md 5, Werte-Mauer-Check). Ziel: jedes neue Kapitel braucht mind. ~5 Anläufe (ENTWICKLUNG.md 2); Feedback-Exporte mit `dev/tools/anlaeufe.py` auswerten.
- **ENTWICKLUNG.md nach jeder Änderung aktualisieren** (Stand, Balancing, Feedback, Offen, Versionen) und im selben Branch committen.
- Lukas an offenes Feedback (ENTWICKLUNG.md 9) erinnern, bis er es gegeben hat.
