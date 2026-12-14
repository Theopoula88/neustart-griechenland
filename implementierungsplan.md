# Implementierungsplan: Statistik im Shop (Tag 49)

Stand: 04.12.2026 · Shop „Neustart Ελλάδα“ (Übungsseite, alle Daten erfunden)

Gespeichert wird in der **eigenen Supabase-Datenbank**, **höchstens 30 Tage**. Lesen darf **nur der Admin**.
Kein Google Analytics, keine fremden Skripte, keine Cookies.

---

## 1. Ziele (unsere Fragen)

1. **Wie viele Besuche legen etwas in den Warenkorb?** → Warenkorb-Quote (Grundlage für das A/B-Testing)
2. **Welche Angebote werden angesehen und welche in den Warenkorb gelegt?** → Top-Angebote
3. **Wo steigen Besucher auf dem Weg zur Anfrage aus?** → Trichter

## 2. Messplan (Ereignisnamen wie bei Google Analytics 4)

| Ereignis | Wann? | Zusatzangaben |
|---|---|---|
| `page_view` | Seite wird geladen | Seite (z. B. `warenkorb.html`) |
| `view_item` | Produktseite wird geöffnet | Produkt (Slug) |
| `add_to_cart` | Klick auf „In den Warenkorb“ | Produkt, Preis in Cent |
| `remove_from_cart` | Klick auf „Entfernen“ im Warenkorb | Preis in Cent |
| `view_cart` | Warenkorb-Seite wird geöffnet | Summe in Cent |
| `generate_lead` | Klick auf „Demo-Anfrage absenden“ | Summe in Cent |
| `sign_up` | Konto angelegt | – |
| `login` | Angemeldet | – |

Jedes Ereignis bekommt zusätzlich die **Besuchs-Nummer** (zufällig, nur für diesen Tab) und den **Zeitpunkt** (setzt die Datenbank).

## 3. Kennzahlen (Tab „Statistik“, Zeitraum 7 oder 30 Tage)

| Kennzahl | Berechnung |
|---|---|
| Besuche | Anzahl verschiedener Besuchs-Nummern |
| Seitenaufrufe | Anzahl `page_view` |
| Warenkorb-Quote | Besuche mit `add_to_cart` ÷ alle Besuche |
| Anfrage-Quote | Besuche mit `generate_lead` ÷ alle Besuche |
| Abbruch im Warenkorb (seit Tag 56) | Besuche mit `add_to_cart`, aber ohne `generate_lead` ÷ alle Besuche mit `add_to_cart` |
| Trichter | Besuche mit dem jeweiligen Schritt: Besuch → `view_item` → `add_to_cart` → `view_cart` → `generate_lead` |
| Top-Angebote | je Angebot: Anzahl `view_item` und `add_to_cart` |
| Pro Tag (Diagramm im Dashboard „Übersicht“) | je Tag des Zeitraums (deutsche Zeit, auch Tage mit 0): Besuche und Besuche mit `add_to_cart` |

Hinweis zum Trichter: Gezählt wird pro Schritt, **wie viele Besuche diesen Schritt erreicht haben**. Wer z. B. direkt auf der Startseite „In den Warenkorb“ klickt, hat keine Produktseite gesehen. Ein Schritt kann deshalb auch größer sein als der vorige.

## 4. Einwilligung

- Banner beim ersten Besuch, unten auf jeder Seite: **„Ablehnen“ und „Annehmen“ gleich groß und gleich gestaltet**, nichts vorausgewählt.
- **Vor dem Ja wird nichts gezählt und nichts gesendet.** Nach „Ablehnen“ wird nie gezählt.
- Die Wahl steht im `localStorage` (Schlüssel `neustart-einwilligung`) – technisch nötig, damit nicht bei jedem Besuch gefragt wird (§ 25 Abs. 2 Nr. 2 TDDDG).
- **Widerruf:** Link „Datenschutz-Einstellungen“ im Fuß **jeder** Seite öffnet das Banner wieder. Nach „Ablehnen“ wird sofort nichts mehr gezählt und die Besuchs-Nummer gelöscht.
- Rechtsgrundlage für die Statistik: Einwilligung (Art. 6 Abs. 1 lit. a DSGVO, § 25 Abs. 1 TDDDG).

## 5. Datenfluss

1. Besucher klickt „Annehmen“ → der Browser erzeugt eine **zufällige Besuchs-Nummer** im `sessionStorage` (Schlüssel `neustart-besuch`, weg beim Schließen des Tabs).
2. Bei jedem Ereignis schickt `app.js` per `fetch` **eine Zeile** an Supabase (Tabelle `ereignisse`) – ohne Bibliothek.
3. **Nicht gespeichert:** Name, E-Mail, Konto, IP-Adresse, Gerät, Browser. Die Statistik ist absichtlich **nicht mit Konten verknüpft**.
4. Jede Nacht löscht ein Zeitplan in Supabase (pg_cron) alle Ereignisse, die älter als **30 Tage** sind.
5. Der Admin sieht im Tab „Statistik“ nur Summen und Quoten, die die Datenbank berechnet (Funktion `statistik`).

## 6. Rollen und Rechte

| Wer | `ereignisse` |
|---|---|
| Besucher (anon) | nur **eintragen** |
| Angemeldete Kunden | nur **eintragen** |
| Admin | **lesen** (Dashboard) und **löschen** (Knopf „Alle Ereignisse löschen“, z. B. Testklicks vor der Präsentation; seit Tag 56) – wird selbst **nicht gezählt** |
| Niemand über die Website | **ändern**; Ereignisse älter als 30 Tage löscht zusätzlich der nächtliche Zeitplan |

Umsetzung mit `grant` (Spaltenrechte) **und** Row Level Security.

**Schutz vor Missbrauch:** nur erlaubte Ereignisnamen, Seite nur in der Form `xyz.html`, Produkt muss es geben, Beträge zwischen 0 und 10.000 €, Zeitpunkt setzt die Datenbank.
**Ehrliche Grenze:** Bei einer statischen Seite kann man nicht ganz verhindern, dass jemand absichtlich erfundene Ereignisse einträgt. Die Zahlen sind deshalb ein Anhaltspunkt, kein Beweis.

## 7. Umsetzung

1. Neuer Git-Branch `tag49-statistik`
2. `datenmodell.md` und `doku/datenmodell.html`: neue Tabelle `ereignisse`
3. `supabase/statistik.sql` (Tabelle, Rechte, RLS, Funktion `statistik`, nächtliches Löschen) – führt die Inhaberin im SQL Editor aus; Test: `supabase/test_statistik.sql`
4. `js/app.js`: Banner, Widerruf, Ereignisse senden; `css/style.css`: Banner und Dashboard
5. Alle Seiten: Link „Datenschutz-Einstellungen“ im Fuß
6. `admin.html`: Tabs „Verwaltung“ und „Statistik“
7. `datenschutz.html`: Abschnitt Statistik; „kein Tracking“ korrigieren
8. `CLAUDE.md`: Regeln zu Einwilligung und Statistik

## 8. Tests vor dem Livegang

| # | Test | Erwartung |
|---|---|---|
| 1 | Erster Besuch | Banner da; im Table Editor noch kein neues Ereignis |
| 2 | Ablehnen | Shop funktioniert, nichts wird gezählt |
| 3 | Annehmen | jedes Ereignis einmal auslösen; jedes steht genau einmal im Dashboard |
| 4 | Widerruf | über den Fuß erreichbar; danach wird nichts mehr gezählt |
| 5 | Nachzählen | Kennzahlen im Dashboard von Hand nachrechnen |
| 6 | Rechte | ohne Login und als Kunde: kein Statistik-Tab, keine Daten, auch nicht über die Adresse |
| 7 | Online | alles noch einmal, auch bei 320 px; Webbkoll zeigt, was von Dritten geladen wird |

**Merke:** Fehler im Tracking fallen nicht auf – sie führen still zu falschen Entscheidungen.
