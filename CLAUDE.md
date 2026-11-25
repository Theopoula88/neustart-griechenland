# Neustart Ελλάδα – Übungsseite

Erfundene Übungsseite: Sprachhilfe und Begleitung zu Behörden für Auswanderer nach Griechenland.

## Kommunikation
- Antworte auf Deutsch, einfach und Schritt für Schritt.
- Erkläre kurz, was der Code macht und warum.

## Daten und Sicherheit
- Alle Namen, Adressen, Kunden- und Kontaktdaten sind erfunden (Musterdaten). Niemals echte personenbezogene Daten verwenden.
- API-Schlüssel, Passwörter und Zugangsdaten nie in den Code, sondern in eine `.env`-Datei, die in `.gitignore` steht.
- Keine Inhalte von fremden Servern laden: Schriften, Skripte und Bilder liegen im Projekt (kein Google Fonts, kein CDN).

## Struktur
- `index.html`: nur HTML, kein `<style>`, kein Inline-`<script>`
- `css/style.css`: das komplette Design
- `js/app.js`: das komplette JavaScript (eingebunden mit `defer`)
- `fonts/`: Schrift „Commissioner“ als `.woff2` (Lizenz in `fonts/OFL.txt`)
- `audio/`: Aussprache-Tondateien als `.mp3`

## Design
- Ägäis-Blau `#0d5eaf` und Weiß
- Gelb `#ffd23f` für Wort-Buttons und Warenkorb
- Grün `#22a04b` für die Anhören-Taste

## Barrierefreiheit
- Bewegung muss anhaltbar sein (z. B. Liveticker mit Anhalten-Knopf).
- Tippflächen mindestens 44 px groß.
- Gut lesbare Schrift, sichtbarer Fokus.

## Feste Regel
- Das Glücksrad bleibt immer bei Griechenland („Neues Leben“) stehen.
