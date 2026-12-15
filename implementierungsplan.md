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

---

# Implementierungsplan: Sprachfunktion im Chat (Tag 57)

Auftrag der Geschäftsführung: Kunden sollen ihre Frage im KI-Chat **einsprechen** können, statt sie zu tippen.
Das Gesprochene kommt als Text im Chat an und wird ganz normal beantwortet. Kostenlos, ohne neuen bezahlten Dienst,
ohne Schlüssel im Code. Zusätzlich (Wunsch der Inhaberin): Der Bot bekommt eine **Stimme** und kann seine Antwort vorlesen.

## 1. Ziele

1. **Einsprechen (Pflicht):** Mikrofon-Knopf im Chatfenster → gesprochene Frage erscheint als Text im Eingabefeld → Senden → Bot antwortet wie bisher.
2. **Vorlesen (danach):** Der Bot liest seine Antworten vor, wenn man es einschaltet.
3. **Datenschutz:** prüfen und ergänzen, was nötig ist (Hinweis im Chat, Datenschutzerklärung).
4. **Doku:** `doku/sprachfunktion.md` erklärt Ablauf, Dateien, wohin das Audio geht und die Grenzen.

## 2. Gewählter Weg und warum

| Weg | Kosten | Wohin geht das Audio? | Entscheidung |
|---|---|---|---|
| **Spracherkennung des Browsers** (Web Speech API, `SpeechRecognition`) | kostenlos, kein Schlüssel | wenn möglich **nur auf dem Gerät**; sonst zum Anbieter des Browsers (Chrome → Google, Safari → Apple, Edge → Microsoft) | **gewählt** |
| Spracherkennungs-Dienst mit Schlüssel (z. B. OpenAI Whisper-API, Google Cloud) | kostet pro Minute, braucht Schlüssel | zum Dienst | nein: kostenpflichtig |
| Audio an Claude schicken | – | – | geht nicht: unsere Funktion `chat` arbeitet nur mit Text |
| Whisper-Modell im Browser | kostenlos | bleibt auf dem Gerät | nein: sehr große Modelldatei (Dutzende bis Hunderte MB) für jeden Besucher, langsam auf dem Handy, braucht eine Bibliothek |
| Diktierfunktion vom Handy/Windows (Mikrofon auf der Tastatur, Windows + H) | kostenlos | je nach Gerät | gibt es schon ohne Code – wir nennen sie als Ausweg |

**Begründung:** Der Browser-Weg ist kostenlos, braucht keinen Schlüssel, keine Bibliothek und keine Änderung an Supabase.
Er hält das Audio so weit wie möglich auf dem Gerät. Wo das nicht geht, wird es **vorher** offen gesagt und die Person entscheidet.

## 3. Ablauf Einsprechen

1. Beim Bauen des Chats prüft `chat-widget.js`, ob der Browser Spracherkennung kann. **Nein** (z. B. Firefox) → kein Mikrofon-Knopf, alles bleibt wie bisher.
2. Prüfen, ob Deutsch **auf dem Gerät** erkannt werden kann (`SpeechRecognition.available` mit `processLocally`, neuere Chrome-Versionen).
   - **Ja** → Erkennung nur auf dem Gerät, kein zusätzlicher Hinweis nötig.
   - **Nein** → Beim **ersten** Druck auf das Mikrofon erscheint im Chat ein kurzer Hinweis:
     „Ihre Sprache wird zur Erkennung an den Anbieter Ihres Browsers (z. B. Google) gesendet. Möchten Sie das?“ mit zwei gleich großen Knöpfen
     „Ja, einsprechen“ und „Nein, lieber tippen“. Die Wahl gilt nur, solange die Seite offen ist (**nichts wird gespeichert**).
3. Der Browser fragt nach der Erlaubnis für das Mikrofon (das macht der Browser selbst).
4. Während der Aufnahme: Knopf zeigt deutlich „Hört zu … (zum Beenden tippen)“, Statusmeldung für Screenreader.
5. Der erkannte Text erscheint im **Eingabefeld** (höchstens 500 Zeichen). Er wird **nicht automatisch gesendet**:
   Die Person kann ihn prüfen und korrigieren und drückt dann „Senden“. Ab hier läuft alles wie beim Tippen.
6. Fehler (kein Mikrofon, Erlaubnis verweigert, nichts verstanden, keine Verbindung) → verständliche Meldung im Chat, Tippen geht immer.

## 4. Ablauf Vorlesen

1. Im Kopf des Chatfensters ein Schalter „Antworten vorlesen“ (Standard: **aus**).
2. Wie beim Vorlese-Knopf der Seite: `speechSynthesis`, **nur Stimmen auf dem Gerät** (`localService`). Ohne deutsche Gerätestimme bleibt der Schalter versteckt.
3. Eingeschaltet → jede neue Antwort des Bots wird vorgelesen. Neue Frage, Escape oder Ausschalten stoppt sofort.
4. Es geht kein Text an einen fremden Server → keine neue Angabe in der Datenschutzerklärung nötig.

## 5. Datenfluss

```
Mikrofon → Browser-Spracherkennung (Gerät ODER Browser-Anbieter) → Text im Eingabefeld
        → Person drückt Senden → wie bisher: Funktion "chat" (Supabase) → Claude → Antwort
        → Antwort als Text im Chat → (optional) Vorlesen mit Gerätestimme
```

- Unsere Website und Supabase bekommen **nie Audio**, nur den fertigen Text – genau wie beim Tippen.
- Es entstehen **keine** neuen Tabellen, Spalten, Speicher-Schlüssel oder Cookies.
- `supabase/functions/chat/index.ts` bleibt unverändert → **kein Deploy** in Supabase nötig.

## 6. Datenschutz – Bewertung

| Frage | Bewertung |
|---|---|
| Hinweis im Chat nötig? | **Ja**, wenn die Erkennung nicht auf dem Gerät läuft: Stimme ist ein personenbezogenes Datum, sie geht an einen neuen Empfänger (Browser-Anbieter, ggf. USA). Deshalb Hinweis + Wahl **vor** der ersten Aufnahme. |
| Datenschutzerklärung ergänzen? | **Ja**: neuer Abschnitt „Spracheingabe im Chat“ (Zweck, Ablauf, Empfänger je Browser, Drittland, keine Speicherung bei uns, Freiwilligkeit/Alternative Tippen). Empfänger in „Empfänger auf einen Blick“ ergänzen. Stand-Datum aktualisieren. |
| Inventur | `datenschutz-inventur.md` zuerst ergänzen (Regel aus `CLAUDE.md`). |
| Vorlesen | keine Ergänzung nötig (nur Gerätestimmen), kurz erwähnen schadet nicht. |

## 7. Umsetzung (auf `develop`, erst nach erfolgreichen Tests nach `main`)

1. `datenschutz-inventur.md` und `datenschutz.html`: Abschnitt Spracheingabe, Empfänger, Stand-Datum
2. `js/chat-widget.js`: Mikrofon-Knopf, Prüfung „auf dem Gerät?“, Hinweis mit Wahl, Erkennung → Eingabefeld, Fehlermeldungen
3. `css/chat-widget.css`: Mikrofon-Knopf (mind. 44 px, Kontrast, sichtbarer Fokus, „hört zu“-Zustand), Handy ab 320 px
4. Testen (Abschnitt 8), Git-Sicherung
5. `js/chat-widget.js` + CSS: Schalter „Antworten vorlesen“
6. `doku/sprachfunktion.md`: technische Doku
7. `CLAUDE.md`: Regeln zur Sprachfunktion ergänzen
8. `develop` → `main` übernehmen, auf GitHub Pages online testen

## 8. Tests

| # | Test | Erwartung |
|---|---|---|
| 1 | Chrome, Frage einsprechen („Was kostet die Begleitung zum Finanzamt?“) | Text erscheint im Feld, nach „Senden“ antwortet der Bot |
| 2 | Chrome ohne Gerätemodus | Hinweis erscheint **vor** der Aufnahme; „Nein“ → keine Aufnahme, Tippen geht |
| 3 | Mikrofon-Erlaubnis verweigern | verständliche Meldung, kein Fehler in der Konsole |
| 4 | Firefox | kein Mikrofon-Knopf, Chat funktioniert normal |
| 5 | Lange Rede | höchstens 500 Zeichen im Feld |
| 6 | Handy, 320 px | Knopf passt, nichts abgeschnitten, kein waagerechtes Scrollen |
| 7 | Tastatur und Screenreader | Knopf erreichbar, beschriftet, Zustand wird angesagt |
| 8 | Vorlesen an/aus | Antwort wird nur bei „an“ vorgelesen; Escape stoppt |
| 9 | Netzwerk (F12) | beim Einsprechen keine neue Anfrage von unserer Seite außer dem gewohnten Aufruf von `chat` |

## 9. Grenzen (ehrlich)

- Nicht jeder Browser kann es (Firefox nicht; auf iPhone/Safari je nach Version unterschiedlich).
- Funktioniert nur über `https://` oder `localhost` (GitHub Pages ist https).
- Ohne Gerätemodus braucht die Erkennung Internet und geht an den Browser-Anbieter – darauf haben wir keinen Einfluss.
- Erkennung kann sich verhören (Lärm, Dialekt, griechische Wörter wie „AFM“ oder „KEP“) – deshalb wird nicht automatisch gesendet.
- Erkannt wird Deutsch.
