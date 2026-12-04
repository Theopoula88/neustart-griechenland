# Was ich aus „Neustart Ελλάδα“ gelernt habe

Stand: 04.12.2026 · Zusammenfassung für meine nächste Website

---

## 1. Fehler, die passiert sind – und was ich daraus mache

| # | Was ist passiert? | Warum? | Merke für das nächste Mal |
|---|---|---|---|
| 1 | Angemeldet, aber die Verwaltung sagt „Bitte zuerst anmelden“ | Ich war in **meinem Chrome** angemeldet, getestet wurde aber im **Browser-Fenster der App** – zwei getrennte Browser | Immer im selben Browser anmelden und testen. App-Browser öffnen: **Strg + Umschalt + B** |
| 2 | Im Browser-Fenster ging nichts, nur „Zurück zu Mein Konto“ | Vorne war die Datei direkt von der Festplatte (`file:///…`), nicht der Test-Server | Zum Testen immer die Adresse **localhost:8080** (lokaler Server) oder die Online-Adresse nutzen |
| 3 | „Kein Zugriff“ in der Verwaltung | Ich war noch mit dem **Kunden**-Konto angemeldet | Vor dem Admin-Test: abmelden → mit Admin-Konto neu anmelden. „Kein Zugriff“ für Kunden ist **richtig** so |
| 4 | Nach Klick auf einen Link war ich plötzlich abgemeldet | Die Anmeldung lag im `sessionStorage` – der gilt nur für **einen** Tab | Anmeldung im `localStorage` speichern (gilt in allen Tabs bis „Abmelden“) |
| 5 | Online wieder nicht angemeldet, obwohl lokal angemeldet | localhost und github.io merken sich die Anmeldung **getrennt** | Auf der Online-Seite einmal extra anmelden |
| 6 | Registrierung mit erfundener E-Mail – Anmelden klappt nicht | „Confirm email“ ist an; an `@example.org` kommt keine Bestätigungs-Mail an | Testkonten anlegen, **solange** „Confirm email“ aus ist, oder im Supabase-Dashboard bestätigen |
| 7 | Das Kontaktformular sagte „Danke“, aber keine Nachricht kam an | Es war nur eine Demo, es hat nichts gespeichert oder verschickt | Bei jedem Formular fragen: **Wohin geht die Nachricht? Wer kann sie lesen?** Selbst einmal absenden und prüfen |
| 8 | Zahlen im Statistik-Dashboard sahen „falsch“ aus | Meine eigenen Testbesuche (vor der Admin-Anmeldung) wurden mitgezählt | Zahlen immer mit den Rohdaten nachzählen. Der Admin wird nur gezählt, solange er **nicht** angemeldet ist |
| 9 | Diagramm zeigte nur einen Hinweis statt Zahlen | Die Datenbank-Funktion war noch die alte | Nach jeder Änderung an einer `.sql`-Datei: **im SQL Editor erneut ausführen** |
| 10 | Fehler „404“ von Supabase | Die Tabelle gab es noch nicht | 404 = Tabelle/Funktion fehlt → SQL-Datei ausführen |
| 11 | Tabelle im Dashboard auf dem Handy zu breit | Lange Datumsangaben | Jede Änderung auch in **320 px Breite** prüfen |
| 12 | Supabase-Dashboard stürzte ab | Chrome-Übersetzung verändert die Seite | Supabase **nicht** mit automatischer Übersetzung öffnen |
| 13 | Supabase-Region ließ sich nicht mehr ändern | Wird nur beim Anlegen festgelegt | Beim neuen Projekt **gleich eine EU-Region** wählen (z. B. Frankfurt oder Irland) |

---

## 2. Sicherheit – das Wichtigste

- **Secret Key** (`sb_secret_…` / service_role) kommt **nie** in die Website, nie auf GitHub, nie in den Chat.
- Der **Publishable Key** darf in die Website – geschützt wird nur durch **grant + RLS** in der Datenbank.
- Was jemand sehen darf, entscheidet **die Datenbank**, nicht das JavaScript. Das Ausblenden eines Knopfs ist kein Schutz.
- Jede neue Tabelle testen als: **Besucher**, **Kunde**, **Admin**. Erwartet: Besucher/Kunde sehen nichts Fremdes, Fehler wie 401/403 oder leere Liste `[]` sind dann **gute** Ergebnisse.
- Passwörter nie in Code, Chat oder Dateien. Sonstige Zugangsdaten in eine `.env`-Datei, die in `.gitignore` steht.
- Testdaten nur erfunden: `name@example.org`, „Mira Testmann“ …

## 3. Datenschutz

- **Erst fragen, dann zählen:** Statistik erst nach „Annehmen“. „Ablehnen“ und „Annehmen“ gleich groß und gleich gestaltet.
- **Widerruf** auf jeder Seite erreichbar (Link im Fuß).
- Alles, was gespeichert wird, gehört in die **Datenschutzerklärung** – sofort anpassen, wenn sich etwas ändert.
- **Datensparsamkeit:** nur speichern, was gebraucht wird, und automatisch löschen (Statistik 30 Tage, Anfragen 90 Tage).
- Keine fremden Schriften, Skripte oder CDNs → mit **Webbkoll** prüfen.
- Vor dem Veröffentlichen nach **„AUSFÜLLEN:“**-Platzhaltern suchen (Impressum, Datenschutz).

## 4. Gute Arbeitsweise

1. **Erst planen, dann bauen:** Datenmodell (`datenmodell.md`) oder Plan (`implementierungsplan.md`) zuerst – dann Code.
2. **Regeln von Anfang an** in die `CLAUDE.md` schreiben (Farben, Datenschutz, Barrierefreiheit, „keine fremden Server“).
3. **Pro Aufgabe ein Git-Zweig**, testen, dann mit Git sichern, dann veröffentlichen.
4. **SQL-Dateien so schreiben, dass sie mehrfach laufen dürfen** – dann ist erneutes Ausführen kein Risiko.
5. Nach dem Veröffentlichen ca. **1 Minute warten** und mit **Strg + F5** neu laden. Der Link bleibt immer gleich.
6. **Barrierefreiheit** gleich mitdenken: Tippflächen ≥ 44 px, Kontrast prüfen, Diagramme zusätzlich als Tabelle.

---

## 5. Checkliste für die nächste Website

- [ ] Supabase-Projekt in einer **EU-Region** angelegt
- [ ] `CLAUDE.md` mit meinen Regeln geschrieben
- [ ] Datenmodell geplant, bevor Tabellen entstehen
- [ ] Für jede Tabelle: grant + RLS, getestet als Besucher, Kunde, Admin
- [ ] Testkonten mit `@example.org`, Admin-Rolle im SQL Editor vergeben
- [ ] Jedes Formular selbst abgeschickt und geprüft, wo es ankommt
- [ ] Einwilligungs-Banner vor jeder Statistik, Widerruf im Fuß
- [ ] Datenschutzerklärung passt zu dem, was wirklich gespeichert wird
- [ ] Keine fremden Schriften/Skripte, Webbkoll geprüft
- [ ] Getestet bei 320 px, Tablet, Desktop, hell und dunkel
- [ ] Keine „AUSFÜLLEN:“-Platzhalter mehr (oder bewusst entschieden)
- [ ] Mit Git gesichert und veröffentlicht, online noch einmal getestet
