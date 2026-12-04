<!--
  VORLAGE für eine neue Website.
  So benutzen:
  1. Diese Datei in den NEUEN Projektordner kopieren und in "CLAUDE.md" umbenennen.
  2. Alle Stellen mit [AUSFÜLLEN: …] ersetzen (oder die Zeile löschen, wenn sie nicht passt).
  3. Diesen Kommentar-Block darf man stehen lassen – Claude ignoriert ihn nicht, schadet aber nicht.
  Für claude.ai: Datei unter "Projektwissen" hochladen oder in die Projektanweisungen kopieren.
  WICHTIG: Hier nie Schlüssel, Passwörter oder echte persönliche Daten eintragen.
-->

# [AUSFÜLLEN: Name der Website] – Übungsseite

[AUSFÜLLEN: 1–2 Sätze, worum es geht und für wen.]
Alle Inhalte, Namen und Kundendaten sind erfunden (Übungsprojekt).

## Kommunikation
- Antworte auf Deutsch, einfach und Schritt für Schritt. Ich bin keine Programmiererin.
- Erkläre kurz, was der Code macht und warum.
- Bei Fehlern: erst die Ursache einfach erklären, dann die Lösung.
- Wenn ich etwas selbst tun muss (z. B. SQL ausführen, anmelden): genau sagen, wo ich klicke, und auf mein „erledigt“ warten.
- Erinnere mich daran, Arbeitsstände mit Git zu sichern.

## Arbeitsweise
- **Erst planen, dann bauen:** Bei größeren Aufgaben zuerst einen Plan zeigen und auf mein OK warten.
- **Datenmodell zuerst:** Neue oder geänderte Tabellen zuerst in `datenmodell.md` eintragen und erklären, erst danach SQL und Code.
- **Pro Aufgabe ein Git-Zweig.** Erst testen, dann mit Git sichern, dann (nur mit meinem OK) in `main` übernehmen und hochladen.
- Nichts veröffentlichen (push), ohne mich vorher zu fragen.
- Nach dem Veröffentlichen online noch einmal testen (GitHub Pages braucht ca. 1 Minute).
- Lokal immer über einen lokalen Server testen (z. B. `localhost:8080`), nicht als Datei (`file:///`).
- Diese Datei aktuell halten: Wenn wir eine neue Regel beschließen, hier eintragen.

## Daten und Sicherheit
- Nur erfundene Testdaten: Namen wie „Mira Testmann“, E-Mails mit `@example.org`. Niemals echte personenbezogene Daten.
- API-Schlüssel, Passwörter und Zugangsdaten nie in den Code, nie auf GitHub, nie in den Chat – sondern in eine `.env`-Datei, die in `.gitignore` steht.
- Passwörter tippe ich selbst ein. Claude trägt keine Passwörter ein.
- **Supabase:** Project URL und **Publishable Key** dürfen in die Website (z. B. `js/supabase-config.js`), weil der Schutz von **grant + RLS** in der Datenbank kommt. Der **Secret Key** (`sb_secret_…` / service_role) kommt NIE in die Website, nie auf GitHub, nie in den Chat.
- Supabase-Projekt in einer **EU-Region** anlegen (lässt sich später nicht ändern).
- Was jemand sehen und ändern darf, entscheidet **die Datenbank** (grant + RLS), nie das JavaScript.
- Jede neue Tabelle bekommt RLS und wird getestet als **Besucher**, **Kunde** und **Admin**. 401/403 oder eine leere Liste `[]` bei Fremden sind gute Ergebnisse.
- Rollen (`kunde` / `admin`) stehen nur in der Datenbank und werden nur im SQL Editor vergeben.
- SQL-Dateien so schreiben, dass sie **mehrfach laufen dürfen** (`if not exists`, `create or replace`, `drop policy if exists`). Ich führe sie selbst im SQL Editor aus.
- Keine Inhalte von fremden Servern: Schriften, Skripte und Bilder liegen im Projekt (kein Google Fonts, kein CDN, keine fremden Bibliotheken). Ausnahme: Daten per `fetch` von der eigenen Supabase-Datenbank.

## Datenschutz und Rechtstexte
- Eigene Seiten `impressum.html` und `datenschutz.html`, im Fuß jeder Seite verlinkt.
- Persönliche Angaben dort als gelbe Platzhalter „AUSFÜLLEN: …“ – die trage ich selbst ein. Claude trägt dort keine echten Daten ein.
- Vor jeder Veröffentlichung nach „AUSFÜLLEN:“ suchen und mich warnen.
- Alles, was gespeichert wird (Warenkorb, Login, Formulare, Statistik), steht in der Datenschutzerklärung. Ändert sich etwas, den Text sofort anpassen.
- **Datensparsamkeit:** nur speichern, was gebraucht wird; automatisch löschen (z. B. mit pg_cron).
- Jedes Formular muss wirklich irgendwo ankommen (z. B. Tabelle, nur der Admin liest) – oder klar als Demo gekennzeichnet sein. Einmal selbst absenden und prüfen.
- **Statistik nur mit Einwilligung:** Vor dem „Annehmen“ im Banner wird nichts gezählt und nichts gesendet. „Ablehnen“ und „Annehmen“ gleich groß und gleich gestaltet, nichts vorausgewählt. Widerruf über „Datenschutz-Einstellungen“ im Fuß jeder Seite. Keine Cookies, kein Google Analytics, keine Namen oder IP-Adressen in der Statistik. Der Admin zählt sich nicht selbst.
- Nach dem Veröffentlichen mit **Webbkoll** prüfen, dass nichts von Dritten geladen wird.

## Struktur
- Alle `.html`-Seiten: nur HTML – kein `<style>`, kein Inline-`<script>`.
- `css/style.css`: das komplette Design. `js/app.js`: das komplette JavaScript (mit `defer`).
- `app.js` prüft vor jedem Teil, ob sein Element auf der Seite existiert. Auf keiner Seite darf ein JavaScript-Fehler entstehen.
- Kopf, Menü (auch Handy-Menü), Hinweise und Fuß auf ALLEN Seiten gleich ändern.
- Unterordner: Dateinamen klein, mit Bindestrich, ohne Umlaute; Pfade mit `../`.
- Jede Seite: eigener `<title>`, `lang="de"`, Favicon-Zeilen im `<head>`, Brotkrumen und „← Zurück“-Link.
- Bilder: eigene SVGs oder Fotos mit klarer Lizenz (z. B. Pexels), ohne erkennbare Personen, verkleinert mit `srcset`, Quelle angeben.
- Login-Token im `localStorage` (gilt in allen Tabs bis „Abmelden“); Zugriffe auf den Speicher immer in `try/catch`.
- Admin-Bereich (`admin.html`) und Konto-Seite mit `noindex`.

## Shop (falls es einen gibt)
- Preise immer mit „inkl. MwSt.“. Immer in Cent rechnen (ganze Zahlen), anzeigen mit `Intl.NumberFormat("de-DE")`.
- Zeitpunkte mit Zeitzone (`timestamptz`), Postleitzahlen als Text.
- Oben auf allen Seiten: „Demo-Shop: keine echten Bestellungen“.
- Produktdaten aus der Datenbank; im HTML eine Reserve, falls die Datenbank nicht erreichbar ist.

## Design
- Farben: [AUSFÜLLEN: Hauptfarbe #……], [AUSFÜLLEN: Akzentfarbe #……]
- Schrift: [AUSFÜLLEN: Name], als `.woff2` im Ordner `fonts/` (mit Lizenzdatei).
- Heller und dunkler Modus.

## Barrierefreiheit
- Jede Seite funktioniert auf Handy (ab **320 px**), Tablet und Desktop – ohne waagerechtes Scrollen, ohne abgeschnittene Inhalte. Nach jeder Änderung in schmaler Breite prüfen (auch Tabellen!).
- Tippflächen mindestens 44 px (Ausnahme: Links mitten im Satz).
- Kontrast nach WCAG AA (4,5 : 1, große Schrift 3 : 1) – hell UND dunkel prüfen.
- Sichtbarer Fokus, saubere Überschriften, Alternativtexte, beschriftete Knöpfe.
- Statusmeldungen in einem `role="status"`-Bereich, der schon beim Laden im HTML steht.
- Bewegung muss anhaltbar sein. Diagramme zusätzlich als Tabelle.

## Bekannte Stolperfallen
- „Bitte anmelden“, obwohl angemeldet → anderer Browser oder anderer Tab (localhost und Online-Seite merken sich die Anmeldung getrennt).
- „Kein Zugriff“ → mit dem Kunden-Konto statt Admin angemeldet.
- Fehler 404 von Supabase → Tabelle oder Funktion fehlt: SQL-Datei ausführen.
- Nach Änderungen an einer `.sql`-Datei → im SQL Editor erneut ausführen.
- „Confirm email“ an → an `@example.org` kommt keine Mail; Testkonten anlegen, solange es aus ist.
- Supabase-Dashboard nicht mit automatischer Browser-Übersetzung öffnen.

## Feste Regeln für dieses Projekt
- [AUSFÜLLEN: eigene Regeln, z. B. „Das Glücksrad bleibt immer bei … stehen“]
