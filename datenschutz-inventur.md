# Daten-Inventur „Neustart Ελλάδα“ (Tag 55, Schritt 1 + 2)

Stand: 15.12.2026 · Grundlage: Code in `js/`, `supabase/` und `supabase/functions/chat/`.
Diese Liste ist die Vorlage für die Datenschutzerklärung (`datenschutz.html`).

## 1 · Im Browser (localStorage / sessionStorage, keine Cookies)

| Schlüssel | Speicher | Inhalt | Wann weg | Einwilligung nötig? |
|---|---|---|---|---|
| `neustart-warenkorb` | localStorage | Angebote: Name, Preis in Cent, Menge | wenn der Warenkorb leer ist | nein, technisch nötig |
| `neustart-anmeldung` | localStorage | Zugangs-Token nach dem Anmelden (Supabase Auth) | beim Abmelden | nein, technisch nötig |
| `neustart-einwilligung` | localStorage | Wahl im Banner: Statistik ja/nein und Datum | wenn der Browserspeicher gelöscht wird | nein, Nachweis der Wahl |
| `neustart-besuch` | sessionStorage | zufällige Besuchs-Nummer (erst nach „Annehmen“) | beim Widerruf oder beim Schließen des Tabs | **ja** |
| Gesprächs-Nummer im Chat | nur im Arbeitsspeicher der Seite | zufällige Nummer und Gesprächsverlauf | beim Neuladen der Seite | nein |

## 2 · In der Datenbank (Supabase)

| Tabelle | Personendaten | Woher | Löschung |
|---|---|---|---|
| `auth.users` (Supabase Auth) | E-Mail, Passwort (nur verschlüsselt), Vor-/Nachname in den Metadaten, Anmeldezeiten | Registrieren in `konto.html` | wenn das Konto gelöscht wird |
| `profiles` | Vorname, Nachname, Telefon, Straße, Hausnummer, PLZ, Ort, Land, Rolle | „Mein Konto“ | mit dem Konto (`on delete cascade`) |
| `bestellungen` und `bestellpositionen` | Rechnungsname, -E-Mail, -Anschrift, Notiz und Angebote | nur Testdaten aus `seed.sql`; die Demo-Anfrage im Warenkorb wird **nicht** gespeichert | keine Frist festgelegt |
| `anfragen` | Name, E-Mail, Zielgruppe, Ankunftsdatum, Nachricht, Quelle (Formular oder Chat) | Kontaktformular auf der Startseite und im Chat | nach **90 Tagen** (pg_cron) |
| `chat_protokoll` | Frage und Antwort (maskiert), Gesprächs-Nummer, Seite, Gerätetyp, Zeit, Kosten und Tokens; **keine** IP-Adresse, **kein** Konto | KI-Chat | Frage und Antwort nach **30 Tagen** leer, Kennzahlen bleiben |
| `ereignisse` | Ereignis, Seite, Produkt, Betrag, Besuchs-Nummer, Zeit; kein Name, keine E-Mail, keine IP-Adresse | Statistik, **nur mit Einwilligung** | nach **30 Tagen** (pg_cron) |
| `produkte`, `zielgruppen` | keine | Datenbank | – |

Dazu protokolliert Supabase jede Anfrage technisch, unter anderem mit IP-Adresse und Browser.

## 3 · Im Chat (KI-Assistent)

- Das Chatfenster schickt die **letzten 10 Nachrichten**, die Gesprächs-Nummer und die Seite an die Funktion `chat` bei Supabase.
- Die Funktion **maskiert** E-Mail-Adressen, Telefonnummern und IBAN und schickt den Verlauf zusammen mit Angebots-Infos aus der Tabelle `produkte` an **Anthropic** (Modell `claude-haiku-5-5`).
- **Keine** Kontodaten und **keine** Bestellungen gehen an die KI. Das ist anders als im Nordlicht-Handout, deshalb diesen Teil **nicht** übernehmen.
- Das Kontaktformular im Chat trägt direkt in `anfragen` ein. Name und E-Mail gehen **nicht** an die KI.
- Ein KI-Hinweis steht vor der ersten Frage (Art. 50 KI-Verordnung).

### Spracheingabe und Vorlesen im Chat (Tag 57)

- **Spracheingabe:** Mikrofon-Knopf im Chat, nutzt die Spracherkennung **des Browsers** (Web Speech API). Kein eigener Server, keine Bibliothek, kein Schlüssel.
  - Kann der Browser Deutsch **auf dem Gerät** erkennen (`processLocally`), verlässt das Audio das Gerät nicht.
  - Sonst schickt der **Browser** das Audio an seinen Anbieter (Chrome → Google, Edge → Microsoft, Safari → Apple). Das geschieht nur nach dem Hinweis im Chat und dem Klick auf „Ja, einsprechen“ (Einwilligung, Art. 6 Abs. 1 lit. a DSGVO). Der Anbieter verarbeitet das in eigener Verantwortung nach seinen Bestimmungen; wir haben darauf keinen Einfluss.
  - Die Wahl wird **nicht gespeichert** (nur im Arbeitsspeicher der Seite, weg beim Neuladen). Kein neuer Speicher-Schlüssel, kein Cookie.
  - **Wir** bekommen nie Audio, nur den fertigen Text – erst wenn die Person auf „Senden“ drückt. Danach gilt alles wie beim Tippen (Funktion `chat`, Anthropic, `chat_protokoll`).
- **Vorlesen der Antworten:** nur Stimmen auf dem Gerät (`speechSynthesis`, `localService`). Es geht nichts an einen fremden Server.
- Bewertung der Inhaberin mit Claude, keine Rechtsberatung.

## 4 · Dienste (Empfänger)

| Dienst | Wofür | Wo | Absicherung |
|---|---|---|---|
| GitHub, Inc. (GitHub Pages) | Website ausliefern, IP-Adresse | USA | EU-US Data Privacy Framework |
| Supabase Pte. Ltd. | Datenbank, Anmeldung, Chat-Funktion, Protokolle | Irland (Region „West EU“, EU); Support und Betrieb auch Singapur und USA | Vertrag zur Auftragsverarbeitung, Standardvertragsklauseln |
| Anthropic Ireland, Limited | KI-Antworten im Chat | Speicherung in den USA | Vertrag zur Auftragsverarbeitung, Standardvertragsklauseln |
| Anbieter des Browsers (Google, Microsoft, Apple …) | Spracheingabe im Chat, **nur** wenn nicht auf dem Gerät erkannt wird und die Person „Ja“ geklickt hat | je nach Anbieter, oft USA | eigene Verantwortung des Anbieters; Einwilligung nach Hinweis im Chat |
| E-Mail für die Anmeldung | Bestätigungs-Mails von Supabase Auth (falls eingeschaltet) | **prüfen** | Platzhalter `[E-Mail-Dienst]` |

**Nicht genutzt** und deshalb nicht in die Erklärung schreiben: Cookies, Google Analytics, Google Fonts, CDNs, Zahlungsdienste, Versanddienste, Newsletter.

## 5 · Lücken in der jetzigen `datenschutz.html`

1. Abschnitt 3 sagt „keine fremden Dienste“. Das stimmt nicht mehr, weil Anthropic für den Chat dazugekommen ist.
2. Zum Hosting (GitHub Pages) gibt es nur einen Platzhalter.
3. Supabase-Region geprüft (14.12.2026, Project Settings → General): **West EU (Ireland)**. Vorher stand irrtümlich Frankfurt in `datenschutz.html` – korrigiert.
4. Zu Anthropic gibt es nur einen Platzhalter. Es fehlen Vertragspartner, Drittland und Speicherdauer.
5. Diese Angaben fehlen oder sind unvollständig: Empfänger-Tabelle, Widerspruchsrecht (Art. 21), Pflichtangaben und automatisierte Entscheidungen (Art. 22), Stand-Datum.
6. Die Besuchs-Nummer liegt im **sessionStorage**, nicht im localStorage. Der Text muss das richtig sagen.

## Offene Fragen an die Inhaberin

- ~~In welcher Region liegt das Supabase-Projekt?~~ Geklärt: Irland (West EU), im Dashboard nachgesehen am 14.12.2026.
- Sind Bestätigungs-Mails beim Registrieren eingeschaltet?
- Wie lange sollen Bestellungen gespeichert bleiben? (Im Demo-Shop gibt es nur Testdaten.)
