# KI-Chatbot einrichten (Tag 53)

Den Code macht Claude, den Schlüssel machst du.
Der Claude-API-Schlüssel kommt **nur** in Supabase (Schritt 4) –
nie in eine Datei, nie in einen Chat, nie auf einen Screenshot.

## Die Dateien

| Datei | Wozu |
|---|---|
| `chatbot-regeln.md` | Original der Regeln (Systemanweisung) und Testfragen |
| `supabase/chat_protokoll.sql` | Tabelle für das Chat-Protokoll, Löschen nach 30 Tagen |
| `supabase/functions/chat/index.ts` | Die Funktion `chat` (Türsteher zwischen Website und Claude) |
| `js/chat-widget.js`, `css/chat-widget.css` | Das Chatfenster auf allen Seiten |

## Schritte im Supabase-Dashboard (machst du selbst)

1. **Protokoll anlegen:** SQL Editor > New query > Inhalt von
   `supabase/chat_protokoll.sql` einfügen > Run.
2. **Funktion anlegen:** Edge Functions > Deploy a new function > Via Editor.
   Inhalt von `supabase/functions/chat/index.ts` einfügen.
   **Vor dem Deploy** den Namen auf `chat` ändern, dann Deploy function.
3. **JWT-Prüfung aus:** Funktion `chat` > Settings >
   „Verify JWT with legacy secret“ ausschalten > Save changes.
4. **Secret anlegen:** Edge Functions > Secrets > Name `ANTHROPIC_API_KEY`,
   Wert = dein Schlüssel aus dem Kurs-Workspace > Save.
5. **Testen:** Website öffnen, KI-Chat, die 6 Testfragen aus `chatbot-regeln.md`
   stellen. Danach Logs (Edge Functions > chat > Logs) und
   Table Editor > `chat_protokoll` ansehen.

Nach jeder Änderung an `index.ts`: Code im Supabase-Editor ersetzen > Deploy updates.

## Tag 54: Angebote aus der Datenbank

Die Funktion liest die Angebote bei jeder Frage aus der Tabelle `produkte`.
Dafür nimmt sie den **Publishable Key** (Rechte wie ein Besucher). Den stellt
Supabase der Funktion selbst bereit – du musst **nichts** eintragen und **kein** SQL ausführen
(die Regel „Aktive Produkte lesen“ gibt es schon aus `schema.sql`).

1. `supabase/functions/chat/index.ts` im Supabase-Editor ersetzen > **Deploy updates**.
2. Testfragen 7 bis 10 aus `chatbot-regeln.md` stellen.
3. Preise ändern ab jetzt nur noch in der Datenbank (und im HTML als Reserve) – nicht mehr in `index.ts`.

## Tag 54: Kontaktformular im Chat

1. **SQL Editor:** Inhalt von `supabase/tag54_kontaktformular.sql` einfügen > Run.
   Erwartet unten: 2 Zeilen (`anfragen.quelle`, `chat_protokoll.aktion`).
2. **Funktion:** `index.ts` neu einfügen > **Deploy updates**.
3. **Website:** `js/chat-widget.js`, `css/chat-widget.css`, `js/app.js`, `datenschutz.html` hochladen (GitHub Pages nach dem Push).
4. **Testen:** „Ich bin unzufrieden, ich will einen Menschen.“ → Formular erscheint → mit erfundenen Daten absenden →
   Table Editor > `anfragen`: neue Zeile mit `quelle = chat`; in `admin.html` steht „aus dem KI-Chat“.

## Tag 54: Chatbot-Bereich im Admin-Dashboard

`admin.html` hat einen Tab **Chatbot**: Kosten heute und im Monat (mit Hochrechnung und Budget),
Kosten je Gespräch, Tokens (Eingabe, Ausgabe, Cache), Kosten pro Tag, Fehler und Ablehnungen,
Kosten je Modell und Regel-Version, wie oft das Formular angeboten wurde, und die Kontaktanfragen aus dem Chat.
Frage- und Antworttexte zeigt die Website bewusst **nicht** (nur im Supabase Table Editor).

1. **SQL Editor:** Inhalt von `supabase/chat_dashboard.sql` einfügen > Run.
   Erwartet unten: `policy = 1`, `funktion = 1`.
2. **Website:** `admin.html`, `js/app.js` hochladen (GitHub Pages nach dem Push).
3. **Gegenprobe:**
   - als Admin anmelden > Verwaltung > Tab Chatbot: Zahlen erscheinen;
   - als Kunde (erfundenes Testkonto `@example.org`): „Kein Zugriff“;
   - abgemeldet: „Bitte zuerst anmelden“;
   - im Browser (F12 > Konsole) als Kunde: Aufruf von `rpc/chat_auswertung` gibt **Status 403**, Abfrage von `chat_protokoll` eine **leere Liste**.

Wer schützt was? Die Seite versteckt den Bereich nur – **die Datenbank** entscheidet:
RLS-Regel „Admin liest Chat-Protokoll“ und die Prüfung `ist_admin()` in der Funktion `chat_auswertung`.
Achtung: Wer `chat_protokoll.sql` noch einmal ausführt, muss danach `chat_dashboard.sql` erneut ausführen.

## Wenn etwas nicht geht

| Was du siehst | Wo | Ursache | Lösung |
|---|---|---|---|
| „Der Chat ist noch nicht eingerichtet.“ | Chatfenster | Secret fehlt oder heißt anders | `ANTHROPIC_API_KEY` anlegen (Schritt 4) |
| blocked by CORS policy, Status 403 | Konsole (F12) | Adresse der Website fehlt in `ERLAUBTE_ADRESSEN` | Adresse bis `.io` eintragen, Deploy updates |
| Status 401 | Netzwerk (F12) | JWT-Prüfung an | Schritt 3 |
| Status 404 | Netzwerk (F12) | Funktion heißt nicht `chat` | löschen, neu anlegen, Name vor dem Deploy |
| „gerade nicht verfügbar“, `schluessel_falsch` | Chatfenster, Logs | Schlüssel falsch kopiert | Secret neu eintragen |
| „gerade nicht verfügbar“, „credit balance“ in den Logs | Chatfenster, Logs | Guthaben aufgebraucht | dem Dozenten Bescheid geben |
| keine Zeile in `chat_protokoll` | Table Editor | Tabelle fehlt | Schritt 1 |
| Bot nennt keine Preise, im Protokoll `fehlercode` = `angebote_fehlen` | Chatfenster, Table Editor, Logs | Angebote konnten nicht gelesen werden | Logs ansehen („Angebote laden fehlgeschlagen“), Policy „Aktive Produkte lesen“ prüfen |
| Bot nennt alte Preise | Chatfenster | alte Fassung der Funktion läuft noch | `index.ts` neu einfügen > Deploy updates |
| Formular erscheint nie | Chatfenster | alte Funktion oder altes `chat-widget.js` | Deploy updates; Seite mit Strg+F5 neu laden |
| Tab Chatbot: „noch nicht eingerichtet“ (Status 404) | admin.html | Funktion `chat_auswertung` fehlt | `chat_dashboard.sql` ausführen |
| Tab Chatbot: „Keine Berechtigung“, obwohl als Admin angemeldet | admin.html | `chat_protokoll.sql` wurde danach erneut ausgeführt (Leserecht weg) | `chat_dashboard.sql` erneut ausführen |
| Im Protokoll `fehlercode` = `format_ungueltig` | Table Editor | Antwort war kein gültiges JSON (z. B. abgeschnitten) | Antwort ist dann die Ersatzmeldung; bei Häufung `MAX_ANTWORT_TOKENS` erhöhen |

## Kostenbremse (eingebaut)

- höchstens 500 Zeichen je Frage (Fenster und Funktion prüfen)
- nur die letzten 10 Nachrichten gehen mit
- höchstens 400 Tokens je Antwort, Modell Haiku 5.5
- nur Anfragen von der eigenen Website (und localhost zum Testen)
- harte Grenze: das Guthaben im Kurs-Workspace
