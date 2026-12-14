# Datenmodell – Neustart Ελλάδα

Stand: 14.12.2026 · Grundlage für die Datenbank des Demo-Shops bei Supabase (SQL in `supabase/schema.sql`, `supabase/seed.sql` – für die Statistik – `supabase/statistik.sql` und – für das Kontaktformular – `supabase/anfragen.sql` sowie – für das CMS – `supabase/cms.sql`).
**Alle Beispielwerte sind erfunden.** Passwörter speichern wir **nie selbst**: Das Login übernimmt Supabase Auth (Tabelle `auth.users`, Passwörter nur als Hash). Unsere Tabellen verweisen nur darauf.

Der Shop verkauft persönliche Dienstleistungen (Begleitung zu Behörden, Sprachhilfe, Startpakete). Es gibt **keinen Versand**, also keine Lieferadresse und keine Versandkosten.

---

## Überblick

| Tabelle | Wofür? |
|---|---|
| `profiles` | Zu jedem Benutzerkonto: Name, Kontaktdaten, Adresse und Rolle (`kunde` oder `admin`) |
| `produkte` | Die Angebote mit aktuellem Preis |
| `zielgruppen` | Auswanderer, Rentner, Selbständige (für den Filter) |
| `produkt_zielgruppen` | Verbindungstabelle: welches Angebot passt zu welcher Zielgruppe |
| `bestellungen` | Kopf einer Bestellung: wer, wann, Status, Rechnungsadresse |
| `bestellpositionen` | Die einzelnen Zeilen einer Bestellung: welches Angebot, wie oft, zu welchem Preis |
| `ereignisse` | Statistik (Tag 49): ein Eintrag pro gezähltem Ereignis – nur mit Einwilligung, anonym, höchstens 30 Tage |
| `anfragen` | Nachrichten aus dem Kontaktformular der Startseite – nur der Admin liest sie, höchstens 90 Tage |
| `inhalte` | CMS (Tag 56): Liveticker-Meldungen, Aktionsbanner und häufige Fragen – pflegt der Admin, Besucher sehen nur Veröffentlichtes |

**PK** = Primärschlüssel (eindeutige Nummer jeder Zeile) · **FK** = Fremdschlüssel (Verweis auf eine andere Tabelle)

### Änderung an Tag 48: `kunden` wird zu `profiles`

Bis Tag 47 gab es die Tabelle `kunden` mit Pflicht-Adresse. Mit dem Login (Supabase Auth) gilt jetzt:

- Jedes Konto bekommt beim Registrieren **automatisch** eine Zeile in `profiles` (Trigger). Zu diesem Zeitpunkt gibt es noch **keine Adresse**. Deshalb dürfen Name und Adresse in `profiles` **leer** sein. Ausgefüllt werden sie später bei „Mein Konto“.
- Die **E-Mail** steht nur in `auth.users` (dort meldet man sich damit an), nicht doppelt in `profiles`.
- Die **Rolle** steht nur in `profiles`. Kunden dürfen dort nur Name und Adresse ändern, die Rolle nicht. Admin wird man nur, wenn die Inhaberin das im SQL Editor von Supabase einträgt.
- Eine eigene Tabelle `kunden` gibt es nicht mehr. So steht der Name nur an **einer** Stelle.

### Neu an Tag 49: Tabelle `ereignisse` (Statistik)

Für die Statistik kommt **eine neue Tabelle** dazu (Plan: `implementierungsplan.md`):

- Jede Zeile ist **ein gezähltes Ereignis**, z. B. „Produkt angesehen“ oder „in den Warenkorb gelegt“. Die Namen sind wie bei Google Analytics (`page_view`, `add_to_cart` …).
- Gezählt wird **nur nach Einwilligung** im Banner.
- Die Tabelle ist **absichtlich nicht mit `profiles` verbunden**: kein Name, keine E-Mail, keine `user_id`. Nur eine **zufällige Besuchs-Nummer**, die der Browser beim Schließen des Tabs vergisst. So ist die Statistik anonym.
- Sie verweist nur auf `produkte` (über den `slug`), damit keine erfundenen Produkte eingetragen werden können.
- Einträge werden **nach 30 Tagen automatisch gelöscht**.

### Neu an Tag 54: Kontaktformular im KI-Chat

- `anfragen` bekommt die Spalte **`quelle`** (`formular` = Startseite, `chat` = Formular im KI-Chat, Standard `formular`). So sieht der Admin, welche Anfragen der Chatbot weitergeleitet hat. Besucher dürfen sie beim Eintragen setzen, sonst nichts Neues.
- `chat_protokoll` bekommt die Spalte **`aktion`** (`keine` oder `kontaktformular`): Hat der Bot in dieser Antwort das Formular angeboten? Für die Auswertung im Dashboard (Teil C).
- SQL: `supabase/tag54_kontaktformular.sql` (dieselben Zeilen stehen auch in `anfragen.sql` und `chat_protokoll.sql`).

### Neu an Tag 54: Chatbot-Auswertung nur für Admins

- `chat_protokoll`: Angemeldete dürfen nur die **Kennzahl-Spalten** lesen (keine Frage- und Antworttexte), und die RLS-Regel „Admin liest Chat-Protokoll“ lässt davon nur den Admin durch.
- Funktion **`chat_auswertung(tage)`**: rechnet Kosten, Tokens, Fehler usw. aus. Sie prüft selbst `ist_admin()` und bricht sonst mit Fehler ab (Status 403). Besucher dürfen sie gar nicht aufrufen.
- SQL: `supabase/chat_dashboard.sql`.

### Neu an Tag 56: Tabelle `inhalte` (CMS)

- **Warum?** Texte, die sich oft ändern, pflegt die Inhaberin selbst im Admin-Bereich – ohne Code: Liveticker, Aktionsbanner mit Zeitraum und häufige Fragen (FAQ).
- **Eine Tabelle für alle drei Arten** (Spalte `art`), weil alle dieselben Felder brauchen: Titel, Text, veröffentlicht ja/nein, Zeitraum, Reihenfolge. Das ist einfacher zu erklären und zu pflegen als drei fast gleiche Tabellen.
- **Keine persönlichen Daten** – nur Texte der Inhaberin. Deshalb ändert sich die Datenschutzerklärung nicht.
- **Nicht im CMS:** Preise und Angebote (Tabelle `produkte`, Tab „Verwaltung“), Rechtstexte (bleiben in Git nachvollziehbar), Wörter und Tonaufnahmen (Dateien), Design (Code).
- Fällt die Datenbank aus, zeigt die Website die alten Texte aus dem HTML bzw. `app.js` (Reserve).

### Neu am 04.12.2026: Tabelle `anfragen` (Kontaktformular)

Bisher hat das Kontaktformular nur „Danke“ angezeigt – die Nachricht kam nirgends an. Jetzt gilt:

- Jede abgeschickte Nachricht wird **eine Zeile** in `anfragen`. Die Inhaberin sieht sie als Admin in der Verwaltung.
- Gespeichert wird nur, was im Formular steht: Name, E-Mail, „Ich bin …“, Ankunftsdatum, Nachricht. Dazu der Zeitpunkt und ob die Anfrage **erledigt** ist.
- Die Tabelle ist **nicht mit `profiles` verbunden**: Man muss kein Konto haben, um zu schreiben. Die E-Mail steht hier, damit man antworten kann.
- Besucher dürfen nur **eintragen** – auch die eigene Nachricht danach nicht mehr lesen. Lesen, „erledigt“ setzen und löschen darf nur der Admin.
- Spätestens **nach 90 Tagen** löscht ein Zeitplan die Anfrage automatisch (Datensparsamkeit). Der Admin kann sie auch früher löschen.

---

## Tabellen

### `profiles`

| Spalte | Datentyp | Regel | Beispielwert |
|---|---|---|---|
| `user_id` | UUID | **PK**, **FK** → `auth.users`, beim Löschen des Kontos mitlöschen (CASCADE) | `3f2a…` |
| `vorname` | TEXT | optional (leer, wenn bei der Registrierung keiner angegeben wurde) | `Mira` |
| `nachname` | TEXT | optional | `Testmann` |
| `telefon` | TEXT | optional, Text wegen `+` und Leerzeichen | `+49 151 0000000` |
| `strasse` | TEXT | optional | `Musterweg` |
| `hausnummer` | TEXT | optional, Text wegen `12a` | `12a` |
| `plz` | TEXT | optional, **Text** (führende Null, z. B. `01067`; griechische PLZ `546 24`) | `01067` |
| `ort` | TEXT | optional | `Dresden` |
| `land` | TEXT | optional, wenn gesetzt: 2 Großbuchstaben (ISO 3166) | `DE` |
| `rolle` | TEXT | Pflicht, nur `kunde` oder `admin`, Standard `kunde` | `kunde` |
| `angelegt_am` | TIMESTAMPTZ | Pflicht, Standard: jetzt | `2026-12-02 09:00:00+01` |

### `produkte`

| Spalte | Datentyp | Regel | Beispielwert |
|---|---|---|---|
| `produkt_id` | INTEGER | **PK**, automatisch hochgezählt | `2` |
| `slug` | TEXT | Pflicht, **eindeutig**, = Dateiname der Produktseite | `begleitung-steuernummer-afm` |
| `name` | TEXT | Pflicht | `Begleitung: Steuernummer AFM` |
| `beschreibung` | TEXT | optional | `Termin beim Finanzamt, …` |
| `preis_cent` | INTEGER | Pflicht, ≥ 0, **in Cent**, inkl. MwSt. | `8900` (= 89,00 €) |
| `mwst_satz_prozent` | INTEGER | Pflicht, 0 bis 100, Standard 19 | `19` |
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
| `bestellung_id` | INTEGER | **PK**, beginnt bei 1001 | `1001` |
| `user_id` | UUID | optional, **FK** → `profiles`. Leer = Gast-Bestellung (Bonus) oder Konto gelöscht | `3f2a…` |
| `bestellt_am` | TIMESTAMPTZ | Pflicht, **mit Zeitzone**, Standard: jetzt | `2026-12-01 10:20:00+01` |
| `status` | TEXT | Pflicht, nur: `offen`, `bezahlt`, `erledigt`, `storniert` | `offen` |
| `rechnung_name` | TEXT | Pflicht – **Kopie** beim Kauf | `Mira Testmann` |
| `rechnung_email` | TEXT | Pflicht – Kopie, damit man auch Gäste erreicht | `mira.testmann@example.org` |
| `rechnung_strasse` | TEXT | Pflicht – Kopie | `Musterweg 12a` |
| `rechnung_plz` | TEXT | Pflicht – Kopie, Text | `01067` |
| `rechnung_ort` | TEXT | Pflicht – Kopie | `Dresden` |
| `rechnung_land` | TEXT | Pflicht – Kopie, 2 Großbuchstaben | `DE` |
| `notiz` | TEXT | optional (z. B. Wunschtermin) | `Bitte vormittags` |

Die **Summe wird nicht gespeichert**, sondern aus den Positionen berechnet (sonst könnte sie von den Positionen abweichen).

### `bestellpositionen`

| Spalte | Datentyp | Regel | Beispielwert |
|---|---|---|---|
| `position_id` | INTEGER | **PK**, beginnt bei 5001 | `5001` |
| `bestellung_id` | INTEGER | **FK** → `bestellungen`, Pflicht | `1001` |
| `produkt_id` | INTEGER | **FK** → `produkte`, Pflicht | `2` |
| `menge` | INTEGER | Pflicht, 1 bis 10 | `1` |
| `einzelpreis_cent` | INTEGER | Pflicht, ≥ 0 – **Preis zum Zeitpunkt des Kaufs** | `8900` |
| `produktname` | TEXT | Pflicht – Name zum Zeitpunkt des Kaufs | `Begleitung: Steuernummer AFM` |
| `mwst_satz_prozent` | INTEGER | Pflicht – Satz zum Zeitpunkt des Kaufs | `19` |

Regel: Dasselbe Produkt nur einmal pro Bestellung (**eindeutig**: `bestellung_id` + `produkt_id`) – mehr Stück über `menge`.

### `ereignisse` (Statistik, Tag 49)

| Spalte | Datentyp | Regel | Beispielwert |
|---|---|---|---|
| `ereignis_id` | BIGINT | **PK**, automatisch hochgezählt (BIGINT, weil es viele werden können) | `1` |
| `name` | TEXT | Pflicht, nur: `page_view`, `view_item`, `add_to_cart`, `remove_from_cart`, `view_cart`, `generate_lead`, `sign_up`, `login` | `add_to_cart` |
| `seite` | TEXT | Pflicht, nur die Seite ohne Domain, Form `name.html` oder `produkte/name.html`, höchstens 100 Zeichen | `produkte/rentner-startpaket.html` |
| `produkt_slug` | TEXT | optional, **FK** → `produkte.slug` (nur echte Produkte) | `rentner-startpaket` |
| `wert_cent` | INTEGER | optional, 0 bis 1.000.000 (= 10.000 €), **in Cent** | `29900` |
| `sitzung_id` | UUID | Pflicht, zufällige Besuchs-Nummer (nur für einen Tab, kein Konto) | `9b1c…` |
| `erstellt_am` | TIMESTAMPTZ | Pflicht, **mit Zeitzone**, setzt immer die Datenbank (jetzt) | `2026-12-04 10:15:00+01` |

### `anfragen` (Kontaktformular)

| Spalte | Datentyp | Regel | Beispielwert |
|---|---|---|---|
| `anfrage_id` | BIGINT | **PK**, automatisch hochgezählt | `1` |
| `name` | TEXT | Pflicht, 1 bis 100 Zeichen | `Mira Testmann` |
| `email` | TEXT | Pflicht, höchstens 200 Zeichen, muss wie eine E-Mail aussehen (`…@….…`) | `mira.testmann@example.org` |
| `zielgruppe` | TEXT | Pflicht, nur: `Auswanderer`, `Rentner/in`, `Selbständig` (wie im Formular) | `Rentner/in` |
| `ankunft` | DATE | optional, nur Datum (ohne Uhrzeit) | `2027-03-15` |
| `nachricht` | TEXT | optional, höchstens 2000 Zeichen | `Steuernummer AFM in Thessaloniki` |
| `erledigt` | BOOLEAN | Pflicht, Standard `false` – nur der Admin ändert es | `false` |
| `erstellt_am` | TIMESTAMPTZ | Pflicht, **mit Zeitzone**, setzt immer die Datenbank (jetzt) | `2026-12-04 11:00:00+01` |

### `inhalte` (CMS, Tag 56)

| Spalte | Datentyp | Regel | Beispielwert |
|---|---|---|---|
| `inhalt_id` | BIGINT | **PK**, automatisch hochgezählt | `1` |
| `art` | TEXT | Pflicht, nur: `ticker`, `banner`, `faq` | `faq` |
| `titel` | TEXT | optional, höchstens 150 Zeichen (FAQ: die Frage; Banner: Überschrift; Ticker: leer) | `Kommen Versandkosten dazu?` |
| `text` | TEXT | Pflicht, 1 bis 1000 Zeichen (Ticker höchstens 200) – nur reiner Text, kein HTML | `Nein. Alle Preise sind Endpreise inkl. MwSt.` |
| `veroeffentlicht` | BOOLEAN | Pflicht, Standard `false` (= Entwurf) | `true` |
| `sichtbar_ab` | TIMESTAMPTZ | optional, **mit Zeitzone**; leer = sofort | `2026-12-15 00:00:00+01` |
| `sichtbar_bis` | TIMESTAMPTZ | optional, **mit Zeitzone**, muss nach `sichtbar_ab` liegen; leer = ohne Ende | `2026-12-31 23:59:00+01` |
| `reihenfolge` | INTEGER | Pflicht, Standard `100`, kleinere Zahl = weiter oben | `10` |
| `geaendert_am` | TIMESTAMPTZ | Pflicht, setzt die Datenbank bei jedem Speichern | `2026-12-14 15:00:00+01` |

Keine Beziehung zu anderen Tabellen (steht für sich allein).

---

## Schlüssel und Beziehungen

| Von | Nach | Art | In Worten |
|---|---|---|---|
| `auth.users` | `profiles` | 1 : 1 | Jedes Konto hat genau ein Profil. Jedes Profil gehört zu genau einem Konto. |
| `profiles` | `bestellungen` | 1 : n | Ein Profil hat keine, eine oder viele Bestellungen. Eine Bestellung gehört zu keinem Profil (Gast) oder genau einem. |
| `bestellungen` | `bestellpositionen` | 1 : n | Eine Bestellung hat mindestens eine Position. Jede Position gehört zu genau einer Bestellung. |
| `produkte` | `bestellpositionen` | 1 : n | Ein Produkt kommt in keiner, einer oder vielen Positionen vor. Jede Position betrifft genau ein Produkt. |
| `produkte` | `zielgruppen` | **n : m** | Ein Produkt passt zu mehreren Zielgruppen, eine Zielgruppe zu mehreren Produkten → aufgelöst über `produkt_zielgruppen`. |

| `produkte` | `ereignisse` | 1 : n | Ein Produkt kommt in keinem, einem oder vielen Ereignissen vor. Ein Ereignis betrifft kein (z. B. `page_view`) oder genau ein Produkt. |

`bestellungen` ↔ `produkte` ist ebenfalls n : m – aufgelöst über `bestellpositionen`.

`ereignisse` hat **keine** Verbindung zu `profiles` oder `bestellungen` – absichtlich, damit die Statistik anonym bleibt.

`anfragen` hat **keine** Verbindung zu anderen Tabellen: Wer schreibt, braucht kein Konto, und eine Anfrage betrifft nicht unbedingt ein bestimmtes Produkt.

---

## Rechte (Row Level Security, RLS)

Bei Supabase ist die Website öffentlich: Jeder kann den Publishable Key im Browser sehen. **Schutz entsteht nur durch Rechte (`grant`) und RLS**. Jede Tabelle hat RLS eingeschaltet. Erlaubt ist nur, was unten steht.

| Tabelle | Besucher (nicht angemeldet) | Angemeldet | Admin |
|---|---|---|---|
| `produkte` | lesen, nur `aktiv = true` | lesen, nur aktive | alle lesen, anlegen, ändern |
| `zielgruppen`, `produkt_zielgruppen` | lesen | lesen | lesen, anlegen, ändern, löschen |
| `profiles` | **nichts** | **eigenes** lesen; Name, Telefon und Adresse ändern | alle lesen |
| `bestellungen`, `bestellpositionen` | **nichts** | **eigene** lesen | alle lesen |
| `ereignisse` | nur **eintragen** (nach Einwilligung) | nur **eintragen** | **lesen** (Statistik); wird selbst **nicht** gezählt |
| `anfragen` | nur **eintragen** | nur **eintragen** | **lesen**, `erledigt` ändern, **löschen** |
| `inhalte` | lesen, nur **veröffentlicht und im Zeitraum** | lesen, nur veröffentlicht und im Zeitraum | alle **lesen, anlegen, ändern, löschen** (auch Entwürfe) |

- Die **Rolle** kann über die Website niemand ändern: Für `rolle` gibt es kein Änderungsrecht. Admin wird man nur über den SQL Editor.
- Profile legt nur der **Trigger** beim Registrieren an, nicht die Website.
- Niemand darf über die Website löschen (Profile, Produkte, Bestellungen): siehe „Entscheidungen“.
- Bestellen (auch als Gast) kommt im Bonus-Teil, mit eigenen Regeln gegen Missbrauch.
- `ereignisse`: Eintragen dürfen nur die Spalten `name`, `seite`, `produkt_slug`, `wert_cent`, `sitzung_id` – den Zeitpunkt setzt die Datenbank. Niemand darf über die Website ändern. Löschen darf nur der Admin (seit Tag 56, z. B. Testdaten); ältere Ereignisse als 30 Tage löscht zusätzlich ein Zeitplan in der Datenbank (pg_cron).
- `anfragen`: Eintragen dürfen nur die Spalten `name`, `email`, `zielgruppe`, `ankunft`, `nachricht` – `erledigt` und den Zeitpunkt setzt die Datenbank. Der Admin darf nur `erledigt` ändern und ganze Anfragen löschen. Nach 90 Tagen löscht ein Zeitplan (pg_cron).

---

## ER-Diagramm (Krähenfuß-Notation)

```mermaid
erDiagram
    AUTH_USERS ||--|| PROFILES : "hat"
    PROFILES |o--o{ BESTELLUNGEN : "gibt auf"
    BESTELLUNGEN ||--|{ BESTELLPOSITIONEN : "enthält"
    PRODUKTE ||--o{ BESTELLPOSITIONEN : "kommt vor in"
    PRODUKTE ||--o{ PRODUKT_ZIELGRUPPEN : "passt zu"
    ZIELGRUPPEN ||--o{ PRODUKT_ZIELGRUPPEN : "umfasst"
    PRODUKTE |o--o{ EREIGNISSE : "betrifft"

    AUTH_USERS {
        uuid id PK
        text email
    }
    PROFILES {
        uuid user_id PK, FK
        text vorname
        text nachname
        text telefon
        text strasse
        text hausnummer
        text plz
        text ort
        text land
        text rolle
        timestamptz angelegt_am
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
        uuid user_id FK
        timestamptz bestellt_am
        text status
        text rechnung_name
        text rechnung_email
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
    EREIGNISSE {
        bigint ereignis_id PK
        text name
        text seite
        text produkt_slug FK
        int wert_cent
        uuid sitzung_id
        timestamptz erstellt_am
    }
    ANFRAGEN {
        bigint anfrage_id PK
        text name
        text email
        text zielgruppe
        date ankunft
        text nachricht
        boolean erledigt
        timestamptz erstellt_am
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

- **Konto – Profil:** Ein Konto hat *genau ein* Profil. Ein Profil gehört zu *genau einem* Konto.
- **Profil – Bestellungen:** Ein Profil gibt *keine oder viele* Bestellungen auf. Eine Bestellung gehört zu *keinem* (Gast) *oder einem* Profil.
- **Bestellungen – Bestellpositionen:** Eine Bestellung enthält *eine oder viele* Positionen (leere Bestellung gibt es nicht). Eine Position gehört zu *genau einer* Bestellung.
- **Produkte – Bestellpositionen:** Ein Produkt kommt in *keiner oder vielen* Positionen vor (neues Produkt = noch nie bestellt). Eine Position betrifft *genau ein* Produkt.
- **Produkte – Produkt_Zielgruppen:** Ein Produkt hat *keine oder viele* Zielgruppen-Zuordnungen. Eine Zuordnung gehört zu *genau einem* Produkt.
- **Zielgruppen – Produkt_Zielgruppen:** Eine Zielgruppe hat *keine oder viele* Zuordnungen. Eine Zuordnung gehört zu *genau einer* Zielgruppe.
- **Produkte – Ereignisse:** Ein Produkt kommt in *keinem oder vielen* Ereignissen vor. Ein Ereignis betrifft *kein* Produkt (z. B. Seitenaufruf) *oder genau eines*.

---

## Prüfung: Normalisierung (die vier Prüffragen)

1. **Ist jeder Wert atomar?** Ja. Name in `vorname`/`nachname`, Adresse in Straße/Hausnummer/PLZ/Ort/Land getrennt. Zielgruppen stehen nicht als Liste `"auswanderer rentner selbst"` in einer Spalte, sondern in einer eigenen Tabelle.
2. **Hat jede Tabelle einen Primärschlüssel?** Ja, jede Tabelle hat eine eindeutige ID (bei `produkt_zielgruppen` die Kombination aus beiden Spalten).
3. **Hängt jede Spalte vom ganzen Schlüssel ab?** Ja. In `produkt_zielgruppen` gibt es nur die Schlüsselspalten. Produktdaten stehen in `produkte`, nicht in der Verbindungstabelle.
4. **Gibt es Wiederholungen / Spalten, die von anderen Nicht-Schlüssel-Spalten abhängen?** Personendaten stehen nur in `profiles` (E-Mail nur in `auth.users`), Produktdaten nur in `produkte`. Die Summe wird berechnet statt gespeichert.
   **Bewusste Ausnahme:** Preis, Produktname, MwSt., Rechnungsadresse und E-Mail werden beim Kauf in die Bestellung **kopiert**. Das ist keine Doppelung, sondern ein *historischer Wert*: Ändert sich später der Preis oder zieht der Kunde um, muss die alte Rechnung trotzdem stimmen.

## Entscheidungen (B2: selbst hinterfragt)

- **Geld in Cent (INTEGER):** keine Rundungsfehler wie bei Kommazahlen (0,1 + 0,2 ≠ 0,3). Passt zu `data-preis-cent` und dem Warenkorb im Projekt.
- **Zeit mit Zeitzone (TIMESTAMPTZ):** Kunden in Deutschland (UTC+1) und Griechenland (UTC+2) – ohne Zeitzone wäre „10:00 Uhr“ mehrdeutig.
- **PLZ als Text:** führende Nullen (`01067`) und Leerzeichen (`546 24`) bleiben erhalten; mit einer PLZ rechnet man nicht.
- **Name und Adresse im Profil optional:** Beim Registrieren gibt es noch keine Adresse. Fehlt sogar der Name, bleibt das Feld leer, damit **keine Registrierung am Trigger scheitert**.
- **Konto löschen:** Bestellungen müssen aus steuerlichen Gründen aufbewahrt werden. Wird ein Konto gelöscht, verschwindet das Profil (CASCADE). Die Bestellungen bleiben, nur `bestellungen.user_id` wird leer (**ON DELETE SET NULL**). Die Rechnungsdaten sind als Kopie in der Bestellung gespeichert.
- **Produkt löschen:** nicht löschen, sondern `aktiv = false`. So bleiben alte Bestellpositionen gültig. `bestellpositionen.produkt_id` → **ON DELETE RESTRICT**.
- **Bestellung löschen:** dann auch ihre Positionen → `bestellpositionen.bestellung_id` → **ON DELETE CASCADE** (in der Praxis lieber `status = storniert`).
- **Keine Passwörter** in unseren Tabellen: Das Login macht Supabase Auth. Wir speichern nur den Verweis `user_id`.
- **Rolle nur in `profiles` und ohne Änderungsrecht:** So kann sich niemand selbst zum Admin machen.
- **Statistik anonym (Tag 49):** `ereignisse` speichert keine Person und keine IP-Adresse, nur eine zufällige Besuchs-Nummer pro Tab. Deshalb **kein** Fremdschlüssel zu `profiles`. Nachteil: Wir wissen nicht, ob zwei Besuche von derselben Person kommen – das ist gewollt.
- **Ereignisse nur 30 Tage:** Für unsere Fragen reichen die letzten Wochen. Weniger Daten = weniger Risiko (Datensparsamkeit).
- **Ereignisse als Zeilen, Zahlen berechnet:** Wir speichern einzelne Ereignisse und berechnen Besuche, Quoten und Trichter in der Datenbank (Funktion `statistik`). Gespeicherte Summen könnten von den Ereignissen abweichen.
- **Anfragen nur 90 Tage, ohne Konto:** Eine Anfrage wird meist in wenigen Tagen beantwortet. Wird daraus ein Auftrag, kommen die Daten in eine Bestellung. `zielgruppe` ist ein fester Text wie im Formular statt eines Fremdschlüssels auf `zielgruppen` („Rentner/in“ ist nicht das Kürzel `rentner`) – so bleibt das Formular einfach.
- **Ehrliche Grenze bei Anfragen:** Jeder kann über die öffentliche Seite Anfragen eintragen, also auch Unsinn (Spam). Die Prüfregeln begrenzen Länge und Form. Einen echten Spam-Schutz (z. B. Captcha) gibt es bewusst nicht, weil wir keine fremden Dienste laden.
- **Das SQL darf mehrfach laufen:** `if not exists`, `create or replace` und `drop … if exists` vor Policies und Trigger. Ein zweiter Lauf löscht keine Daten.

## Offene Fragen

- Brauchen Begleitungen einen **Termin** (eigene Tabelle `termine` mit Datum, Behörde, Begleitperson)?
- **Sprachhilfe 3 Monate / Notfall-Telefon (1 Monat)** sind Abos mit Laufzeit – brauchen wir Start- und Enddatum?
- Gilt für Kunden in Griechenland eine andere **MwSt.** (24 %)? Wer legt das fest – Steuerberatung fragen.
- Soll ein Kunde **mehrere Adressen** haben können (eigene Tabelle `adressen`)? Bisher reicht eine.
- **Zahlungen** (Rechnung, Überweisung …) als eigene Tabelle?
- Soll der Admin den **Bestellstatus** über die Website ändern dürfen? Bisher nur lesen.
- ~~**Tracking:** Was messen wir überhaupt, und braucht das eine Einwilligung?~~ → geklärt an Tag 49: Messplan in `implementierungsplan.md`, Tabelle `ereignisse`, nur mit Einwilligung.
- Ab Tag 50 (A/B-Testing): Braucht `ereignisse` eine Spalte `variante` (A oder B)?
