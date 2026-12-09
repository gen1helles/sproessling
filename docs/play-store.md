# Sprössling im Google Play Store – Konzept

Stand: 9.12.2026 · reine Recherche, am Spiel ist noch nichts geändert.
Sicherheit in Klammern = wie sicher die Aussage ist.

## Kurzfazit

- **Machbar, ohne das Spiel neu zu schreiben.** Sprössling wird als *Trusted Web Activity* (TWA) verpackt: Die Play-App öffnet die Web-Version im Vollbild über Chrome. Der Code bleibt derselbe, Updates kommen weiter über GitHub Pages. (90 %)
- **Größte Hürden sind Organisatorisches, nicht Technik:** 25 $ Konto, Identitätsprüfung, 12 Tester × 14 Tage geschlossener Test, Datenschutzerklärung, Store-Eintrag. (90 %)
- **Speicherstand:** Erst mal so lassen (TWA nutzt denselben Chrome-Speicher) plus Erinnerung an den vorhandenen Sicherungs-Code. Echter Cloud-Sync erst, wenn Spieler danach fragen. Google Play Games „Saved Games“ lohnt nicht. (80 %)
- **Geld:** Kostenlos, ohne Werbung, alles spielbar. Optional ein einmaliges **Unterstützer-Paket** mit rein kosmetischen Sachen. Realistisch sind das Taschengeld-Beträge, kein Nebeneinkommen. (75 %)

---

## 1. Weg in den Play Store

### 1.1 Schritte

| # | Schritt | Aufwand | Hinweis |
|---|---|---|---|
| 1 | Google-Play-Entwicklerkonto (privat) anlegen | 25 $ einmalig, Ausweis-Prüfung | Seit 2026 gilt die Android-Entwickler-Verifizierung für alle Entwickler, im Play-Konto ist sie Teil der Anmeldung. |
| 2 | Eigene Domain oder Nutzer-Seite für die Verknüpfung (siehe 1.2) | 1 Abend, ggf. ~10–15 €/Jahr | Pflicht für die TWA. |
| 3 | Android-Paket mit **PWABuilder** (pwabuilder.com) oder **Bubblewrap** erzeugen | 1 Abend | Ergibt `.aab` + Signaturschlüssel. Schlüssel sicher aufbewahren (ohne ihn keine Updates). |
| 4 | `assetlinks.json` hochladen | 15 min | Verknüpft App und Webseite, sonst zeigt die App eine Chrome-Adressleiste. |
| 5 | Datenschutzerklärung (eigene Seite) + Data-Safety-Formular + Altersfreigabe (IARC-Fragebogen) | 1–2 Abende | Sprössling sendet nichts ins Netz → „keine Daten erhoben“ (siehe 1.4). |
| 6 | Store-Eintrag: Icon 512 px, Feature-Grafik 1024×500, 2–8 Screenshots, Kurz-/Langtext | 1–2 Abende | Eigene Optik betonen, nicht „wie Archero“ bewerben (Name/Marken anderer nie verwenden). |
| 7 | **Geschlossener Test: mind. 12 Tester, 14 Tage am Stück eingetragen** | 2+ Wochen | Gilt für private Konten seit Nov. 2023. Die Freundesgruppe passt genau dafür. Danach „Produktionszugriff beantragen“ (Fragen zu Testverlauf und Feedback), Prüfung meist ≤ 7 Tage. |
| 8 | Produktion freigeben | – | Weitere Updates fürs Spiel **ohne** neue Store-Version, solange sich nur die Webseite ändert. |

Zielgruppe im Formular **nicht** „Kinder“ wählen (z. B. 13+ oder 16+), sonst greifen die strengen Familien-Richtlinien. (80 %)

### 1.2 Stolperstein: GitHub-Pages-Unterordner

Die Datei `/.well-known/assetlinks.json` muss im **Stamm der Domain** liegen. Sprössling läuft unter `gen1helles.github.io/sproessling/`, der Stamm `gen1helles.github.io/` gehört nicht zu diesem Repo. (85 %)

Lösungen:
- **A (empfohlen): eigene Domain**, z. B. `sproessling.de` (falls frei) über GitHub Pages. Sieht im Store seriöser aus, Spielstände bleiben aber an die neue Adresse gebunden → einmal Sicherungs-Code nutzen.
- **B (kostenlos):** zusätzliches Repo `gen1helles.github.io` nur mit `.well-known/assetlinks.json` (+ `_config.yml` mit `include: [.well-known]`).

### 1.3 Was am Code nötig wäre

Sprössling ist schon fast fertig dafür (Manifest, Service Worker, Offline-Cache, maskierbare Icons vorhanden).
- `manifest.webmanifest`: passt. Bei Domainwechsel `start_url`/`scope` prüfen. Optional `screenshots` und `categories: ["games"]`.
- `sw.js`: cacht alle Dateien, funktioniert offline (Netz zuerst, sonst Cache). Für Play genügt das. Die vielen K12-Bilder im Stamm werden nicht vorab gecacht → nur prüfen, ob sie im Spiel gebraucht werden.
- **„Als App installieren“-Knopf** in der TWA ausblenden (in der App sinnlos).
- **Zurück-Taste** von Android: In der TWA schließt sie sonst ggf. die App mitten im Run → Pause-Menü statt Schließen (History-Eintrag).
- Seite mit **Datenschutz + Impressum** (siehe 1.4) und Link darauf im Einstellungs-Menü.
- Kein Spielinhalt muss geändert werden.

### 1.4 Datenschutz und Recht (grobe Hinweise, keine Rechtsberatung)

- Das Spiel macht laut Code **keine Netz-Anfragen** außer an die eigene Seite, speichert nur lokal, keine Werbung, kein Tracking → Data Safety: „Keine Daten erhoben/geteilt“. (85 %)
- Eine Datenschutzerklärung verlangt Google trotzdem; GitHub Pages protokolliert IP-Adressen (das gehört hinein). (80 %)
- Sobald Geld fließt, zeigt Google die **Postanschrift öffentlich** im Store an, und in Deutschland braucht ein geschäftsmäßiges Angebot ein Impressum. Wer das nicht will → ggf. Impressums-/Adress-Service nutzen. (75 %)

---

## 2. Speicherstände

Ausgangslage: alles in `localStorage` (`spr_…`), dazu der Sichern/Laden-Code `SPR1:`.

Wichtig: Eine TWA nutzt den **Chrome-Speicher derselben Adresse**. Wer schon im Browser spielt, hat in der App denselben Stand (gleiches Chrome-Profil). Weg ist er nur, wenn Chrome-Daten gelöscht werden oder das Handy wechselt. (75 %, kurz auf einem echten Gerät prüfen)

| Option | Vorteile | Nachteile | Aufwand | Datenschutz |
|---|---|---|---|---|
| **A. So lassen + Export-Code** (gibt es schon) | Null Kosten, keine Daten beim Entwickler, funktioniert überall | Spieler muss selbst sichern | klein: Erinnerung (z. B. nach jedem Kapitelsieg, max. 1×/Woche) und Knopf „Code teilen“ (z. B. an sich selbst per Messenger) | unkritisch |
| **B. Google Play Games – Saved Games** | „offiziell“, automatisch | Braucht nativen Android-Code im TWA-Wrapper plus Brücke zu JavaScript; nur Android, Web-Version bleibt außen vor; nur für Googles freiwilliges „Level Up“-Programm relevant | groß | Google-Konto nötig, Google verarbeitet |
| **C. Eigener Cloud-Sync** (z. B. Supabase/Firebase, EU-Server) mit **Sync-Code ohne E-Mail** | geräte- und plattformübergreifend (Web, Android, später iPhone), automatisch | Server-Dienst, Kosten bei Wachstum (Gratis-Stufe reicht lange), Pflege, Missbrauchsschutz | mittel (1 größerer PR + Tests) | Personenbezug über IP/Konto-ID → Auftragsverarbeitungsvertrag, Datenschutzerklärung erweitern, Löschknopf |

**Empfehlung:** Zum Start **A** mit Erinnerung. **C** erst, wenn echte Spieler Stände verlieren oder danach fragen. **B** nicht. (80 %)

---

## 3. Geld verdienen ohne „greedy“ Gefühl

### 3.1 Was Spieler und Forschung sagen

- **Pay-to-Win und Energie** sind der Hauptgrund für Ärger bei Free-to-Play-Spielen; Archero selbst „monetarisiert Ungeduld“ (Energie, 5-Sekunden-Wiederbelebung, Gacha-Truhen, aufeinander aufbauende Pakete) – genau das, was Sprössling bewusst weglässt. [Game Developer: Archero Monetization](https://gamedeveloper.com/design/finding-the-fun-archero-part-3---monetization)
- **Kosmetik-Käufe** werden in Studien deutlich eher akzeptiert als Käufe mit Spielvorteil. [Universität Tampere, Ahonen](https://trepo.tuni.fi/bitstream/10024/139478/3/AhonenAleksi.pdf), [Windows Central zu Qutee-Studie](https://www.windowscentral.com/qutee-study-finds-gamers-tolerate-microtransactions-contrary-recent-outrage), [Springer: Ethik von Lootboxen/Mikrotransaktionen](https://link.springer.com/article/10.1007/s10551-021-04970-6)
- **Belohnungswerbung** (freiwillig ansehen → Bonus) mögen Mobilspieler laut Branchen-Umfragen lieber als Kaufzwang. [Game Developer: Umfrage Video-Ads](https://gamedeveloper.com/business/survey-video-ads-are-the-1-way-players-prefer-to-pay-for-mobile-games), [Unity-Studie](https://blog.unity.com/games/new-study-reveals-the-future-of-mobile-game-monetization). Achtung: Die Quellen stammen von Werbe-Anbietern.
- **Kleine Indie-Spiele verdienen im Play Store meist sehr wenig**, Sichtbarkeit ist das Hauptproblem. [Game Developer: Mobile Discovery](https://www.gamedeveloper.com/business/mobile-game-discovery-why-it-s-tricky-for-indies), [Erfahrungsbericht 8 Spiele](https://comic.gamedev.net/blogs/entry/2265795-earning-and-statistics-from-my-8-games-android-webgl-some-thoughts)

### 3.2 Optionen bewertet

| Modell | Passt zu Sprössling? | Begründung |
|---|---|---|
| **Unterstützer-Paket** (einmalig ~3–5 €): Helden-Skin, Garten-Deko, besonderer Truhen-Effekt, kleines Abzeichen auf Teilen-Bild/Duell-Karte | **Ja – Empfehlung** | Kein Spielvorteil, keine Wiederholungs-Käufe, passt zum Freundes-Wettstreit (Abzeichen sichtbar). |
| Einzelne Kosmetik-Sets (je 1–2 €) | Später, ja | Nur wenn genug Spieler da sind; nie zufällig (keine Lootboxen). |
| Premium-Preis im Store | Nein | Googles TWA-Doku rät davon ab, Geld für den Download zu nehmen; Web-Version bleibt ohnehin kostenlos → kaum Käufer. |
| Belohnungswerbung | Eher nein | Im Web nur über AdSense „H5 Games Ads“ (Zulassung nötig), dazu Einwilligungs-Banner (DSGVO/TCF), Data Safety wird kompliziert; Werbe-Boni würden Kristall-Balancing verschieben → widerspricht „Fortschritt nur durchs Spielen“. |
| Energie, Wiederbelebung gegen Geld, Kristalle kaufen, Gacha | **Nein** | Pay-to-Win bzw. Ungeduld-Monetarisierung, widerspricht ENTWICKLUNG.md 2. |

Technik für Käufe: In der Play-App sind **Google Play Billing** (über die Digital Goods API) Pflicht, dafür braucht es ein kleines Server-Stück zum Bestätigen der Käufe (sonst erstattet Google nach 3 Tagen) – also ähnlicher Aufwand wie Cloud-Sync C, beides lässt sich kombinieren. [Chrome-Doku Play Billing in TWA](https://developer.chrome.com/docs/android/trusted-web-activity/receive-payments-play-billing) (85 %)
Google behält **15 %** (bis 1 Mio. $ Umsatz/Jahr) und führt die Umsatzsteuer im EU-Verkauf selbst ab. (80 %)

### 3.3 Realistische Einnahmen

Faustregel: 1–3 % der aktiven Spieler kaufen ein einmaliges Paket. Ohne Werbebudget sind ein paar hundert aktive Spieler schon ein Erfolg.
Beispiel: 300 Spieler × 2 % × 4 € × 0,85 ≈ **20 € im Jahr**. Mit viel Glück (Mundpropaganda, 5.000 Spieler) eher **einige hundert €**. (60 %, stark schwankend)
→ Lohnt sich als „Kaffeekasse“ und Anerkennung, nicht als Verdienst. Der Store lohnt sich vor allem für **Sichtbarkeit und einfache Installation**.

### 3.4 Steuer und Dienstrecht (nur Hinweise, bitte selbst prüfen)

- **Nebentätigkeit (falls verbeamtet in Bayern):** Art. 82 BayBG nennt u. a. „schriftstellerische, wissenschaftliche, künstlerische Tätigkeit“ und geringfügige Tätigkeiten (≤ 10 h/Woche, ≤ 10.000 €/Jahr) als genehmigungsfrei. Ob App-Verkauf darunter fällt, ist nicht eindeutig. **Vorher kurz formlos bei der Schulleitung/dem Dienstherrn nachfragen.** [BayBG Art. 82](https://www.gesetze-bayern.de/Content/Document/BayBG-82) (60 %)
- **Gewerbe:** Verkauf von Apps gilt meist als gewerblich → Gewerbeanmeldung (~20–40 €). (65 %)
- **Steuer:** Einnahmen in die Einkommensteuer-Erklärung (Anlage EÜR/G). Kleinunternehmerregel (seit 2025: Vorjahr ≤ 25.000 €) → keine eigene Umsatzsteuer-Rechnung nötig. (70 %)
- Bei Angestellten-Status statt Beamtentum gelten andere Regeln (Tarifvertrag: Anzeigepflicht).

---

## 4. Empfohlener Fahrplan

1. **Jetzt nichts bauen.** Erst klären: Dienstherr ok? Domain gewünscht?
2. **Store-Version kostenlos, ohne Käufe** (Punkte 1.1 + kleine Code-Anpassungen 1.3, Speicher-Erinnerung 2A). Freunde = die 12 Tester. Aufwand grob 3–5 Abende + 2 Wochen Test.
3. Wenn es läuft und Spieler kommen: **Unterstützer-Paket + Cloud-Sync** gemeinsam (ein Server-Stück für beides).

## Quellen (Auswahl)

- Google Play: [Testanforderungen neue private Konten](https://support.google.com/googleplay/android-developer/answer/14151465?hl=en) · [Android-Entwickler-Verifizierung](https://developer.android.com/developer-verification/guides) · [Servicegebühren](https://support.google.com/googleplay/android-developer/answer/112622?hl=de) · [Level-Up-/Cloud-Save-Richtlinien](https://developer.android.com/games/playgames/continuity-requirements)
- TWA: [Android-Grundlagen für Web-Entwickler (assetlinks, Jekyll)](https://developer.chrome.com/docs/android/trusted-web-activity/android-for-web-devs) · [Codelab PWA in Play](https://developers.google.com/codelabs/pwa-in-play) · [Play Billing in TWA](https://developer.chrome.com/docs/android/trusted-web-activity/receive-payments-play-billing)
- Werbung im Web: [Ad Placement API (H5 Games Ads)](https://developers.google.com/ad-placement/apis)
