# Neustart Ελλάδα – Übungsseite

Erfundene Übungsseite: Sprachhilfe und Begleitung zu Behörden für Auswanderer nach Griechenland.

## Kommunikation
- Antworte auf Deutsch, einfach und Schritt für Schritt.
- Erkläre kurz, was der Code macht und warum.

## Daten und Sicherheit
- Alle Namen, Adressen, Kunden- und Kontaktdaten sind erfunden (Musterdaten). Niemals echte personenbezogene Daten verwenden.
- API-Schlüssel, Passwörter und Zugangsdaten nie in den Code, sondern in eine `.env`-Datei, die in `.gitignore` steht.
- Ausnahme Supabase: Project URL und **Publishable Key** stehen in `js/supabase-config.js` (sie sind für den Browser gedacht, Schutz kommt von grant + RLS). Der **Secret Key** (`sb_secret_…`/service_role) kommt NIE in die Website, nie auf GitHub, nie in den Chat.
- Keine Inhalte von fremden Servern laden: Schriften, Skripte und Bilder liegen im Projekt (kein Google Fonts, kein CDN). Einzige Ausnahme: Daten (kein Code) von der eigenen Supabase-Datenbank per `fetch` – ohne Bibliothek.

## Rechtstexte und Platzhalter
- In `impressum.html` und `datenschutz.html` stehen Platzhalter mit „AUSFÜLLEN:“ (`<mark class="platzhalter">AUSFÜLLEN: …</mark>`, gelb hinterlegt). Diese trägt die Inhaberin selbst aus. Claude trägt dort niemals echte persönliche Daten ein.
- Vor einer Veröffentlichung (GitHub Pages) prüfen, ob noch „AUSFÜLLEN:“ im Projekt vorkommt, und die Inhaberin warnen.
- Im Impressum steht „Teas creative Team“ als Anbieter; „Neustart Ελλάδα“ ist der Name des Angebots.
- Platzhalter in eckigen Klammern: `<mark class="platzhalter">[AUSFÜLLEN: …]</mark>`. Kein Link zur EU-OS-Plattform (gibt es seit 20.07.2025 nicht mehr).

## Datenschutzerklärung aktuell halten (Tag 55)
- `datenschutz.html` beschreibt genau das, was der Code tut – nicht mehr und nicht weniger. Grundlage ist `datenschutz-inventur.md`.
- Bei JEDER Änderung, die neue Daten speichert oder sendet, ZUERST `datenschutz-inventur.md` und `datenschutz.html` anpassen (Zweck, Rechtsgrundlage, Empfänger, Drittland, Speicherdauer) und das „Stand:“-Datum oben aktualisieren. Das gilt für: neue `localStorage`/`sessionStorage`-Schlüssel, Cookies, neue Tabellen oder Spalten mit Personendaten, neue `fetch`-Ziele, neue Dienste oder Skripte, Änderungen an der Chat-Funktion (was an Anthropic geht) und geänderte Löschfristen (pg_cron).
- Neue Empfänger auch in die Tabelle „Empfänger auf einen Blick“ (Abschnitt 9) und ggf. in den Kasten „Widerspruchsrecht“ (Art. 21) eintragen.
- Nichts in die Erklärung schreiben, was die Seite nicht nutzt (z. B. keine Zahlungs- oder Versanddienste).
- Impressum und Datenschutz bleiben im Fuß JEDER Seite verlinkt (auch neue Seiten und `doku/`).

## Struktur
- Alle `.html`-Seiten: nur HTML, kein `<style>`, kein Inline-`<script>`
- `index.html`: Startseite (Angebotskarten stehen fest im HTML)
- `warenkorb.html`: Warenkorb-Seite
- `konto.html`: Anmelden, Registrieren, „Mein Konto“ (Name/Adresse ändern, eigene Bestellungen); `admin.html`: Verwaltung (nur Admins) mit den Tabs „Übersicht“ (Dashboard: Kennzahlen, Säulendiagramm „Besuche pro Tag“ aus `statistik(tage)` → `pro_tag`, reines HTML/CSS ohne Bibliothek, mit Zahlentabelle für Screenreader; neueste Anfragen, meistgebuchte Angebote, Bestellstatus), „Verwaltung“ und „Statistik“. Beide mit `noindex`.
- `impressum.html`, `datenschutz.html`: Rechtstexte als eigene Seiten (Fußzeilen verlinken dorthin); „AGB & Widerruf“ steht weiter in `index.html#agb`
- `produkte/`: eine Seite pro Angebot
- `bilder/`: selbst gezeichnete SVG-Illustrationen (keine Fotos echter Personen), dazu `kompass.svg` (selbst gezeichnet, Nadel zeigt nach Südosten auf „Ελλάδα“)
- Fotos nur mit klarer Lizenz (z. B. Pexels), ohne erkennbare Personen, verkleinert als `-1600.jpg` und `-800.jpg` mit `srcset`, dazu dieselben Größen als `.webp` (Qualität 65) in `<picture>`; Quelle in `<figcaption>` nennen. Originale (mehrere MB) nicht ins Projekt legen.
- Startseite oben rechts: Foto `thessaloniki-*.jpg` statt der früheren Postkarte, der Kompass liegt VOR der unteren rechten Fotoecke (`.kompass-schatten`, z-index 2), voll deckend, und muss gut sichtbar bleiben. Bildunterschrift deshalb unten links.
- `css/style.css`: das komplette Design
- `js/app.js`: das komplette JavaScript (eingebunden mit `defer`)
- `js/einwilligung.js` (PageSpeed, Tag 56): baut NUR das Einwilligungs-Banner, OHNE `defer`, direkt unter `<p class="demo-hinweis">` auf JEDER Seite eingebunden – so springt die Seite beim Laden nicht. Knöpfe und Zählen steuert weiter `app.js`.
- `fonts/`: Schrift „Commissioner“ als `.woff2` (Lizenz in `fonts/OFL.txt`)
- `audio/`: Aussprache-Tondateien als `.m4a` – eigene Aufnahmen der Inhaberin (Windows-Sprachrekorder), ein Wort pro Datei, Dateiname = Umschrift (z. B. `kalimera.m4a`)
- `favicon.ico`, `favicon-32.png`, `favicon-48.png`, `favicon-512.png`, `apple-touch-icon.png`: Favicons (Bilddateien nicht verändern)

## Mehrere Seiten
- Produktseiten liegen in `produkte/`. Dateinamen klein, mit Bindestrich, ohne Umlaute (z. B. `begleitung-steuernummer-afm.html`).
- Kopf, Menü (auch Handy-Menü), Liveticker, Demo-Hinweis und Fuß auf ALLEN Seiten gleich ändern (`index.html`, `warenkorb.html`, `konto.html`, `admin.html`, `impressum.html`, `datenschutz.html`, alle Seiten in `produkte/`).
- Jede Seite muss auf Handy (ab 320 px), Tablet und Desktop ohne waagerechtes Scrollen und ohne abgeschnittene Inhalte funktionieren. Nach Änderungen in schmaler Breite prüfen.
- Pfade aus Unterordnern mit `../` (z. B. `../css/style.css`, `../index.html#kontakt`).
- `app.js` prüft vor jedem Teil, ob sein Element auf der Seite existiert (z. B. `if ($("#words")) { … }`). Auf keiner Seite darf ein JavaScript-Fehler entstehen.
- Jede Seite hat einen eigenen `<title>`, `lang="de"`, Bilder mit Alternativtext und einen Weg zurück (Brotkrumen + „← Zurück zur Übersicht“).
- Neue Seiten bekommen die Favicon-Zeilen im `<head>` (in Unterordnern mit `../`).
- SEO (Tag 56): Jede öffentliche Seite hat `<link rel="canonical">` mit ihrer vollen Live-Adresse und steht in `sitemap.xml`. Warenkorb, Konto und Verwaltung haben `noindex` und stehen NICHT in der Sitemap. Wichtige Inhalte direkt ins HTML (KI-Crawler führen kein JavaScript aus).
- Preise immer mit „inkl. MwSt.“; keine Versandkosten – es sind persönliche Dienstleistungen.
- Produktdaten kommen aus der Datenbank (Supabase, Tabelle `produkte`): `app.js` baut die Karten der Startseite neu und aktualisiert Name/Preis auf den Produktseiten (Slug = Dateiname). Die Karten und Preise im HTML bleiben als Reserve, falls die Datenbank nicht erreichbar ist – Änderungen an Preisen daher in der Datenbank UND im HTML. Jede Angebotskarte bzw. Produktseite hat `data-preis-cent` und eine Überschrift mit der Klasse `prod-name`; die Karten der Startseite zusätzlich `data-gruppen` für den Filter.
- `js/supabase-config.js` wird auf allen Seiten VOR `app.js` eingebunden (beide mit `defer`).

## Anmeldung und Rollen
- Login über Supabase Auth (`/auth/v1/`) per `fetch`, ohne Bibliothek. Das Passwort wird nirgends auf der Seite gespeichert.
- Der Zugangs-Token liegt im `localStorage` (Schlüssel `neustart-anmeldung`) und gilt in allen Tabs, bis „Abmelden“ gedrückt wird (die Inhaberin hat sessionStorage beim Testen als zu umständlich empfunden). Zugriffe immer in `try/catch`.
- Im Menü aller Seiten steht der Link `a.konto-link` („Anmelden“ / „Mein Konto“); `app.js` ergänzt für Admins „Verwaltung“.
- Die Rolle (`kunde`/`admin`) steht nur in `profiles` und wird nur im SQL Editor vergeben. Was jemand sehen und ändern darf, entscheidet die Datenbank (grant + RLS), nie das JavaScript.
- Testkonten nur mit erfundenen Adressen (`@example.org`). Passwörter nie in den Code oder den Chat.

## Statistik und Einwilligung (Tag 49)
- Plan in `implementierungsplan.md`, Tabelle `ereignisse` in `supabase/statistik.sql` (führt die Inhaberin im SQL Editor aus), Test in `supabase/test_statistik.sql`.
- Kein Google Analytics, keine fremden Skripte, keine Cookies: Ereignisse gehen per `fetch` als einzelne Zeile an die eigene Supabase-Datenbank.
- **Vor dem Ja im Banner wird nichts gezählt und nichts gesendet.** „Ablehnen“ und „Annehmen“ sind gleich groß und gleich gestaltet, nichts ist vorausgewählt. Das Banner steht oben unter dem Demo-Hinweis und verdeckt nichts.
- Die Wahl steht im `localStorage` (`neustart-einwilligung`: `statistik` true/false, `datum`). Die zufällige Besuchs-Nummer steht erst nach dem Ja im `sessionStorage` (`neustart-besuch`) und wird beim Widerruf gelöscht.
- Widerruf: Link `a.einstellungen-link` „Datenschutz-Einstellungen“ im Fuß ALLER Seiten (Ziel ohne JavaScript: `datenschutz.html#statistik`).
- Ereignisnamen wie bei Google Analytics: `page_view`, `view_item`, `add_to_cart`, `remove_from_cart`, `view_cart`, `generate_lead`, `sign_up`, `login`. Neue Ereignisse zuerst in `implementierungsplan.md`, `datenmodell.md` und im `check` der Tabelle ergänzen.
- Gespeichert werden nur Ereignis, Seite (`name.html` / `produkte/name.html`), ggf. Produkt-Slug und Betrag in Cent, Besuchs-Nummer, Zeitpunkt (setzt die Datenbank). Keine Namen, E-Mails, Konten oder IP-Adressen. Löschen nach 30 Tagen (pg_cron).
- Rechte: Besucher und Kunden dürfen nur eintragen; lesen darf nur der Admin (grant + RLS). Der Admin zählt sich nicht selbst (JavaScript UND Datenbank).
- Tab „Statistik“ in `admin.html`: Kennzahlen und Trichter kommen aus der Datenbank-Funktion `statistik(tage)`.
- Ändert sich, was gezählt oder gespeichert wird: Abschnitt 5 (#statistik) in `datenschutz.html` anpassen.

## Warenkorb
- Der Warenkorb liegt im lokalen Speicher des Browsers (`localStorage`, Schlüssel `neustart-warenkorb`).
- Gespeichert wird erst, wenn jemand etwas hineinlegt – und nur die Angebote: `name`, `preisCent`, `menge`. Keine persönlichen Daten.
- Ist der Warenkorb leer, wird der Eintrag gelöscht. Zugriffe auf den Speicher immer in `try/catch`.
- Immer in Cent rechnen (ganze Zahlen), deutsch anzeigen mit `Intl.NumberFormat("de-DE")`, z. B. „89,00 €“.
- Menge pro Angebot 1 bis 10.
- Der Bereich für Statusmeldungen (`<div id="status" role="status">`) steht auf jeder Seite schon beim Laden im HTML, damit Screenreader die Meldungen ansagen.
- Oben auf allen Seiten der Hinweis „Demo-Shop: keine echten Bestellungen“. „Demo-Anfrage absenden“ zeigt nur eine Bestätigung und leert den Warenkorb.
- Die Datenschutzerklärung erwähnt den lokalen Speicher für den Warenkorb. Ändert sich, was gespeichert wird, den Text anpassen.
- Keine zusätzlichen Pakete oder fremden Skripte.

## Kontaktformular
- Das Formular der Startseite (`#form`) trägt jede Anfrage per `fetch` als Besucher (nur Publishable Key) in die Tabelle `anfragen` ein (`supabase/anfragen.sql`, führt die Inhaberin im SQL Editor aus).
- Besucher dürfen nur eintragen; lesen, `erledigt` setzen und löschen darf nur der Admin (grant + RLS). Anzeige in `admin.html` (Karte „Anfragen aus dem Kontaktformular“, Antworten per `mailto:`).
- Nach 90 Tagen löscht pg_cron automatisch. Ändert sich, was gespeichert wird: Abschnitt 8 (#kontaktformular) in `datenschutz.html` anpassen.
- Die Demo-Anfrage im Warenkorb bleibt eine Demo und wird nicht gespeichert.
- Seit Tag 54 gibt es das Formular auch im KI-Chat (`js/chat-widget.js`): Die Funktion `chat` antwortet mit `{antwort, aktion}`; bei `aktion = kontaktformular` erscheint es. Es trägt mit `quelle = 'chat'` ein. Name/E-Mail aus dem Formular gehen nie an die KI. Preise kennt der Bot nur aus der Tabelle `produkte` (nicht aus `index.ts`).

## Sprachfunktion im Chat (Tag 57)
- Doku: `doku/sprachfunktion.md`, Plan: `implementierungsplan.md` (Teil Tag 57). Alles steckt in `js/chat-widget.js` und `css/chat-widget.css`; Supabase-Funktion und Datenbank bleiben unverändert.
- Einsprechen 🎤: nur Spracherkennung des Browsers (Web Speech API), kein bezahlter Dienst, kein Schlüssel, keine Bibliothek. Zuerst auf dem Gerät versuchen (`processLocally`); sonst VOR der ersten Aufnahme Hinweis „Ja, einsprechen“ / „Nein, lieber tippen“ (gleich groß). Die Wahl nur im Arbeitsspeicher, nie speichern.
- Erkannter Text kommt ins Eingabefeld, höchstens 500 Zeichen, NIE automatisch senden.
- Begrüßung: eigene Aufnahmen der Inhaberin `audio/gruss-<figur>.m4a` (hellenin, evzone, eule, saeule), abgespielt beim Einschalten von 🔊. Text der Begrüßung (`gruss`) nur zusammen mit einer neuen Aufnahme ändern.
- Vorlesen 🔈: nur Gerätestimmen (`localService`), am Anfang aus; jede Figur eigene Stimmlage (`STIMMLAGE`). Stoppt bei Senden, 🎤, Schließen.
- Ändert sich, wohin Audio oder Text geht: zuerst `datenschutz-inventur.md` und `datenschutz.html#spracheingabe` anpassen.

## CMS (Tag 56)
- Tabelle `inhalte` (`supabase/cms.sql`, führt die Inhaberin im SQL Editor aus) mit `art` = `ticker` (Liveticker, alle Seiten), `banner` (Aktionsbanner `#aktion` auf der Startseite, höchstens einer sichtbar) oder `faq` (Bereich `#faq` auf der Startseite).
- Pflege nur durch den Admin in `admin.html`, Tab „Inhalte“: anlegen, bearbeiten, veröffentlichen/zurückziehen, löschen; optional Zeitraum `sichtbar_ab`/`sichtbar_bis`. Besucher lesen nur Veröffentlichtes im Zeitraum (grant + RLS).
- Texte immer als reiner Text einsetzen (`textContent`), nie als HTML.
- Reserve: Ticker-Texte in `NEWS` (app.js) und die FAQ im HTML von `index.html` bleiben stehen, falls die Datenbank nicht erreichbar ist. Ändert sich die Reserve, beide Stellen bewusst anpassen.
- Nicht ins CMS: Preise/Angebote (Tab „Verwaltung“), Rechtstexte, Wörter/Audio, Design.
- Keine persönlichen Daten in `inhalte` – sonst zuerst `datenschutz-inventur.md` und `datenschutz.html` anpassen.

## Datenmodell
- Das geplante Datenmodell (Tabellen, Schlüssel, ER-Diagramm) steht in `datenmodell.md`.
- Änderungen am Datenmodell immer ZUERST in `datenmodell.md` eintragen und erklären, erst danach im Code umsetzen.
- Geld in Cent (ganze Zahlen), Zeitpunkte mit Zeitzone, Postleitzahlen als Text. Keine Passwörter im Klartext.

## Design
- Ägäis-Blau `#0d5eaf` und Weiß
- Gelb `#ffd23f` für Wort-Buttons, Warenkorb und Demo-Hinweis
- Grün `#22a04b` für die Anhören-Taste

## Barrierefreiheit
- Bewegung muss anhaltbar sein (z. B. Liveticker mit Anhalten-Knopf).
- Vorlese-Knopf (`#vorlesen`, im Kopf aller Seiten neben „Warenkorb“): nutzt `speechSynthesis` des Browsers, NUR Stimmen mit `localService` (keine Online-Stimmen, kein fremder Server). Ohne deutsche Stimme bleibt der Knopf `hidden`. Vorgelesen wird nur der Inhalt (`<main>` bzw. auf der Startseite die `<section>`s), ohne Knöpfe, Knopf-Links (`a.btn`), Formularfelder und Brotkrumen. Escape stoppt. Kein Vorlesen beim Darüberfahren mit der Maus.
- Vorlesen folgt der Person: Start = nur der Bereich, der gerade zu sehen ist. Während es eingeschaltet ist: Antippen eines Textfelds (Wortkarte, Schritt, Absatz …) liest genau dieses Feld; Klick auf Thema/Filter (`.tab`), Aufklapp-Feld (`summary`) oder Seiten-Link (`#…`) nennt das Angeklickte und liest ab dort. Am Ende bleibt es eingeschaltet und wartet, bis „Stopp“ gedrückt wird.
- Mit griechischer Stimme wird die Umschrift (`.gr small`) nicht zusätzlich vorgelesen.
- Inhalt: Die Wörter lernen die Kunden selbst (Sprachkarten zum Anhören). Wir begleiten persönlich zu Behörden – keine Formulierungen wie „wir üben die Wörter mit Ihnen“.
- Blinde Menschen nutzen ihren eigenen Screenreader: saubere Überschriften, Alternativtexte und beschriftete Knöpfe bleiben das Wichtigste.
- Tippflächen mindestens 44 px groß (auch Logo, „Anhalten“, Fußzeilen-Links). Ausnahme: Links mitten im Satz.
- Kontrast (WCAG AA): normaler Text mindestens 4,5 : 1, große Schrift (ab 19 px fett bzw. 24 px) mindestens 3 : 1 – im hellen UND dunklen Modus prüfen. Weiß auf Grün `#22a04b` nur bei großer fetter Schrift (Anhören-Knopf 19 px fett). Grüne Schrift auf hellem Grund: `--green-text`.
- Gut lesbare Schrift, sichtbarer Fokus.

## Feste Regel
- Das Glücksrad bleibt immer bei Griechenland („Neues Leben“) stehen.
