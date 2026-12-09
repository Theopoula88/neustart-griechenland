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

## Kostenbremse (eingebaut)

- höchstens 500 Zeichen je Frage (Fenster und Funktion prüfen)
- nur die letzten 10 Nachrichten gehen mit
- höchstens 400 Tokens je Antwort, Modell Haiku 5.5
- nur Anfragen von der eigenen Website (und localhost zum Testen)
- harte Grenze: das Guthaben im Kurs-Workspace
