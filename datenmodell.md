# Datenmodell – Neustart Ελλάδα

Stand: 01.12.2026 · Grundlage für eine spätere Datenbank des Demo-Shops.
**Alle Beispielwerte sind erfunden.** Login und Tracking kommen später (Tag 48) – deshalb gibt es hier **keine Passwörter**.

Der Shop verkauft persönliche Dienstleistungen (Begleitung zu Behörden, Sprachhilfe, Startpakete). Es gibt **keinen Versand**, also keine Lieferadresse und keine Versandkosten.

---

## Überblick

| Tabelle | Wofür? |
|---|---|
| `kunden` | Wer bestellt (Kontaktdaten) |
| `produkte` | Die Angebote mit aktuellem Preis |
| `zielgruppen` | Auswanderer, Rentner, Selbständige (für den Filter) |
| `produkt_zielgruppen` | Verbindungstabelle: welches Angebot passt zu welcher Zielgruppe |
| `bestellungen` | Kopf einer Bestellung: wer, wann, Status, Rechnungsadresse |
| `bestellpositionen` | Die einzelnen Zeilen einer Bestellung: welches Angebot, wie oft, zu welchem Preis |

**PK** = Primärschlüssel (eindeutige Nummer jeder Zeile) · **FK** = Fremdschlüssel (Verweis auf eine andere Tabelle)

---

## Tabellen

### `kunden`

| Spalte | Datentyp | Regel | Beispielwert |
|---|---|---|---|
| `kunde_id` | INTEGER | **PK**, automatisch hochgezählt | `1` |
| `vorname` | TEXT | Pflicht | `Mira` |
| `nachname` | TEXT | Pflicht | `Testmann` |
| `email` | TEXT | Pflicht, **eindeutig** | `mira.testmann@example.org` |
| `telefon` | TEXT | optional, Text wegen `+` und Leerzeichen | `+49 151 0000000` |
| `strasse` | TEXT | Pflicht | `Musterweg` |
| `hausnummer` | TEXT | Pflicht, Text wegen `12a` | `12a` |
| `plz` | TEXT | Pflicht, **Text** (führende Null, z. B. `01067`; griechische PLZ `546 24`) | `01067` |
| `ort` | TEXT | Pflicht | `Dresden` |
| `land` | TEXT | Pflicht, 2-Buchstaben-Code (ISO 3166) | `DE` |
| `angelegt_am` | TIMESTAMPTZ | Pflicht, Standard: jetzt | `2026-12-01 10:15:00+01` |
| `geloescht_am` | TIMESTAMPTZ | optional – gesetzt = Kunde gelöscht/anonymisiert | `NULL` |

### `produkte`

| Spalte | Datentyp | Regel | Beispielwert |
|---|---|---|---|
| `produkt_id` | INTEGER | **PK** | `2` |
| `slug` | TEXT | Pflicht, **eindeutig**, = Dateiname der Produktseite | `begleitung-steuernummer-afm` |
| `name` | TEXT | Pflicht | `Begleitung: Steuernummer AFM` |
| `beschreibung` | TEXT | optional | `Wir begleiten Sie zur Eforia …` |
| `preis_cent` | INTEGER | Pflicht, ≥ 0, **in Cent**, inkl. MwSt. | `8900` (= 89,00 €) |
| `mwst_satz_prozent` | INTEGER | Pflicht, Standard 19 | `19` |
| `aktiv` | BOOLEAN | Pflicht, Standard `true` – `false` = nicht mehr im Angebot | `true` |

### `zielgruppen`

| Spalte | Datentyp | Regel | Beispielwert |
|---|---|---|---|
| `zielgruppe_id` | INTEGER | **PK** | `2` |
| `kuerzel` | TEXT | Pflicht, **eindeutig** (wie `data-gruppen` im HTML) | `rentner` |
| `bezeichnung` | TEXT | Pflicht | `Rentnerinnen und Rentner` |

### `produkt_zielgruppen` (Verbindungstabelle für n : m)

| Spalte | Datentyp | Regel | Beispielwert |
|---|---|---|---|
| `produkt_id` | INTEGER | **PK-Teil**, **FK** → `produkte` | `6` |
| `zielgruppe_id` | INTEGER | **PK-Teil**, **FK** → `zielgruppen` | `2` |

Primärschlüssel = beide Spalten zusammen → dieselbe Kombination kann es nur einmal geben.

### `bestellungen`

| Spalte | Datentyp | Regel | Beispielwert |
|---|---|---|---|
| `bestellung_id` | INTEGER | **PK** | `1001` |
| `kunde_id` | INTEGER | **FK** → `kunden`, Pflicht | `1` |
| `bestellt_am` | TIMESTAMPTZ | Pflicht, **mit Zeitzone**, Standard: jetzt | `2026-12-01 10:20:00+01` |
| `status` | TEXT | Pflicht, nur: `offen`, `bezahlt`, `erledigt`, `storniert` | `offen` |
| `rechnung_name` | TEXT | Pflicht – **Kopie** beim Kauf | `Mira Testmann` |
| `rechnung_strasse` | TEXT | Pflicht – Kopie | `Musterweg 12a` |
| `rechnung_plz` | TEXT | Pflicht – Kopie, Text | `01067` |
| `rechnung_ort` | TEXT | Pflicht – Kopie | `Dresden` |
| `rechnung_land` | TEXT | Pflicht – Kopie | `DE` |
| `notiz` | TEXT | optional (z. B. Wunschtermin) | `Bitte vormittags` |

Die **Summe wird nicht gespeichert**, sondern aus den Positionen berechnet (sonst könnte sie von den Positionen abweichen).

### `bestellpositionen`

| Spalte | Datentyp | Regel | Beispielwert |
|---|---|---|---|
| `position_id` | INTEGER | **PK** | `5001` |
| `bestellung_id` | INTEGER | **FK** → `bestellungen`, Pflicht | `1001` |
| `produkt_id` | INTEGER | **FK** → `produkte`, Pflicht | `2` |
| `menge` | INTEGER | Pflicht, 1 bis 10 | `1` |
| `einzelpreis_cent` | INTEGER | Pflicht, ≥ 0 – **Preis zum Zeitpunkt des Kaufs** | `8900` |
| `produktname` | TEXT | Pflicht – Name zum Zeitpunkt des Kaufs | `Begleitung: Steuernummer AFM` |
| `mwst_satz_prozent` | INTEGER | Pflicht – Satz zum Zeitpunkt des Kaufs | `19` |

Regel: Dasselbe Produkt nur einmal pro Bestellung (**eindeutig**: `bestellung_id` + `produkt_id`) – mehr Stück über `menge`.

---

## Schlüssel und Beziehungen

| Von | Nach | Art | In Worten |
|---|---|---|---|
| `kunden` | `bestellungen` | 1 : n | Ein Kunde hat keine, eine oder viele Bestellungen. Jede Bestellung gehört zu genau einem Kunden. |
| `bestellungen` | `bestellpositionen` | 1 : n | Eine Bestellung hat mindestens eine Position. Jede Position gehört zu genau einer Bestellung. |
| `produkte` | `bestellpositionen` | 1 : n | Ein Produkt kommt in keiner, einer oder vielen Positionen vor. Jede Position betrifft genau ein Produkt. |
| `produkte` | `zielgruppen` | **n : m** | Ein Produkt passt zu mehreren Zielgruppen, eine Zielgruppe zu mehreren Produkten → aufgelöst über `produkt_zielgruppen`. |

`bestellungen` ↔ `produkte` ist ebenfalls n : m – aufgelöst über `bestellpositionen`.

---

## ER-Diagramm (Krähenfuß-Notation)

```mermaid
erDiagram
    KUNDEN ||--o{ BESTELLUNGEN : "gibt auf"
    BESTELLUNGEN ||--|{ BESTELLPOSITIONEN : "enthält"
    PRODUKTE ||--o{ BESTELLPOSITIONEN : "kommt vor in"
    PRODUKTE ||--o{ PRODUKT_ZIELGRUPPEN : "passt zu"
    ZIELGRUPPEN ||--o{ PRODUKT_ZIELGRUPPEN : "umfasst"

    KUNDEN {
        int kunde_id PK
        text vorname
        text nachname
        text email UK
        text telefon
        text strasse
        text hausnummer
        text plz
        text ort
        text land
        timestamptz angelegt_am
        timestamptz geloescht_am
    }
    PRODUKTE {
        int produkt_id PK
        text slug UK
        text name
        text beschreibung
        int preis_cent
        int mwst_satz_prozent
        boolean aktiv
    }
    ZIELGRUPPEN {
        int zielgruppe_id PK
        text kuerzel UK
        text bezeichnung
    }
    PRODUKT_ZIELGRUPPEN {
        int produkt_id PK, FK
        int zielgruppe_id PK, FK
    }
    BESTELLUNGEN {
        int bestellung_id PK
        int kunde_id FK
        timestamptz bestellt_am
        text status
        text rechnung_name
        text rechnung_strasse
        text rechnung_plz
        text rechnung_ort
        text rechnung_land
        text notiz
    }
    BESTELLPOSITIONEN {
        int position_id PK
        int bestellung_id FK
        int produkt_id FK
        int menge
        int einzelpreis_cent
        text produktname
        int mwst_satz_prozent
    }
```

### Linienenden lesen (Legende)

| Zeichen | Bedeutung |
|---|---|
| `\|\|` | genau eins |
| `o\|` | keins oder eins |
| `\|{` | eins oder viele |
| `o{` | keins oder viele |

### Jede Linie in beide Richtungen gelesen

- **Kunden – Bestellungen:** Ein Kunde gibt *keine oder viele* Bestellungen auf. Eine Bestellung gehört zu *genau einem* Kunden.
- **Bestellungen – Bestellpositionen:** Eine Bestellung enthält *eine oder viele* Positionen (leere Bestellung gibt es nicht). Eine Position gehört zu *genau einer* Bestellung.
- **Produkte – Bestellpositionen:** Ein Produkt kommt in *keiner oder vielen* Positionen vor (neues Produkt = noch nie bestellt). Eine Position betrifft *genau ein* Produkt.
- **Produkte – Produkt_Zielgruppen:** Ein Produkt hat *keine oder viele* Zielgruppen-Zuordnungen. Eine Zuordnung gehört zu *genau einem* Produkt.
- **Zielgruppen – Produkt_Zielgruppen:** Eine Zielgruppe hat *keine oder viele* Zuordnungen. Eine Zuordnung gehört zu *genau einer* Zielgruppe.

---

## Prüfung: Normalisierung (die vier Prüffragen)

1. **Ist jeder Wert atomar?** Ja. Name in `vorname`/`nachname`, Adresse in Straße/Hausnummer/PLZ/Ort/Land getrennt. Zielgruppen stehen nicht als Liste `"auswanderer rentner selbst"` in einer Spalte, sondern in einer eigenen Tabelle.
2. **Hat jede Tabelle einen Primärschlüssel?** Ja, jede Tabelle hat eine eindeutige ID (bei `produkt_zielgruppen` die Kombination aus beiden Spalten).
3. **Hängt jede Spalte vom ganzen Schlüssel ab?** Ja. In `produkt_zielgruppen` gibt es nur die Schlüsselspalten. Produktdaten stehen in `produkte`, nicht in der Verbindungstabelle.
4. **Gibt es Wiederholungen / Spalten, die von anderen Nicht-Schlüssel-Spalten abhängen?** Kundendaten stehen nur in `kunden`, Produktdaten nur in `produkte`. Die Summe wird berechnet statt gespeichert.
   **Bewusste Ausnahme:** Preis, Produktname, MwSt. und Rechnungsadresse werden beim Kauf in die Bestellung **kopiert**. Das ist keine Doppelung, sondern ein *historischer Wert*: Ändert sich später der Preis oder zieht der Kunde um, muss die alte Rechnung trotzdem stimmen.

## Entscheidungen (B2: selbst hinterfragt)

- **Geld in Cent (INTEGER):** keine Rundungsfehler wie bei Kommazahlen (0,1 + 0,2 ≠ 0,3). Passt zu `data-preis-cent` und dem Warenkorb im Projekt.
- **Zeit mit Zeitzone (TIMESTAMPTZ):** Kunden in Deutschland (UTC+1) und Griechenland (UTC+2) – ohne Zeitzone wäre „10:00 Uhr“ mehrdeutig.
- **PLZ als Text:** führende Nullen (`01067`) und Leerzeichen (`546 24`) bleiben erhalten; mit einer PLZ rechnet man nicht.
- **Kunde löschen:** Bestellungen müssen aus steuerlichen Gründen aufbewahrt werden. Deshalb Kunden **nicht hart löschen**, sondern `geloescht_am` setzen und Name/E-Mail/Telefon anonymisieren. Die Rechnungsdaten bleiben als Kopie in der Bestellung. Fremdschlüssel `bestellungen.kunde_id` → **ON DELETE RESTRICT**.
- **Produkt löschen:** nicht löschen, sondern `aktiv = false`. So bleiben alte Bestellpositionen gültig. `bestellpositionen.produkt_id` → **ON DELETE RESTRICT**.
- **Bestellung löschen:** dann auch ihre Positionen → `bestellpositionen.bestellung_id` → **ON DELETE CASCADE** (in der Praxis lieber `status = storniert`).
- **Keine Passwörter** in `kunden` – Login kommt morgen und wird gesondert und sicher geplant.

## Offene Fragen

- Brauchen Begleitungen einen **Termin** (eigene Tabelle `termine` mit Datum, Behörde, Begleitperson)?
- **Sprachhilfe 3 Monate / Notfall-Telefon (1 Monat)** sind Abos mit Laufzeit – brauchen wir Start- und Enddatum?
- Gilt für Kunden in Griechenland eine andere **MwSt.** (24 %)? Wer legt das fest – Steuerberatung fragen.
- Soll ein Kunde **mehrere Adressen** haben können (eigene Tabelle `adressen`)? Bisher reicht eine.
- **Zahlungen** (Rechnung, Überweisung …) als eigene Tabelle?
- **Login und Tracking** (Tag 48): Wie verknüpfen wir ein Benutzerkonto mit `kunden`? Passwörter nur als Hash, nie im Klartext.
