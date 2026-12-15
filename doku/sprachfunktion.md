# Sprachfunktion im KI-Chat (Tag 57)

Technische Dokumentation für alle, die die Funktion verstehen, prüfen oder weiterbauen wollen.
Plan und Begründung: `implementierungsplan.md`, Teil „Sprachfunktion im Chat (Tag 57)“.

## 1. Was die Funktion kann

| Teil | Für wen | Was passiert |
|---|---|---|
| **Einsprechen** 🎤 | Kunde | Der Kunde spricht seine Frage. Sie erscheint als Text im Eingabefeld. Nach „Senden“ wird sie ganz normal beantwortet. |
| **Vorlesen** 🔈/🔊 | Kunde | Der Bot liest seine Antworten laut vor. Jede Figur hat eine eigene Stimmlage. |

Beides ist **kostenlos**: kein neuer Dienst, kein Schlüssel, keine Bibliothek. Genutzt wird nur, was der Browser schon kann (Web Speech API).

## 2. Beteiligte Dateien

| Datei | Was darin steht |
|---|---|
| `js/chat-widget.js` | Abschnitt **„Spracheingabe (Tag 57)“**: Mikrofon-Knopf, Prüfung „auf dem Gerät?“, Hinweis mit Wahl, Erkennung, Fehlermeldungen. Abschnitt **„Die Bots sprechen“**: Lautsprecher-Knopf, Stimmwahl je Figur (`STIMMLAGE`), Umschrift griechischer Wörter (`UMSCHRIFT`). Dazu je eine Zeile in `senden()` und `schliessen()`, die Aufnahme und Vorlesen stoppen. |
| `css/chat-widget.css` | Aussehen: `.kichat-mikro` (rot und pulsierend beim Zuhören), `.kichat-sprachhinweis`, `.kichat-sprachwahl`, `.kichat-ton` (weiß gefüllt = an). |
| `datenschutz.html` | Abschnitt 7, Unterpunkt `#spracheingabe`. Neue Zeile in „Empfänger auf einen Blick“. |
| `datenschutz-inventur.md` | Teil „Spracheingabe und Vorlesen im Chat“ und neuer Empfänger. |

**Nicht geändert:** die Supabase-Funktion `chat` (`supabase/functions/chat/index.ts`), die Datenbank und `app.js`. In Supabase muss also nichts neu ausgerollt werden.

## 3. Ablauf Einsprechen

```
Klick auf 🎤
  │
  ├─ Browser kann keine Spracherkennung (z. B. Firefox) oder Seite nicht über https
  │     → es gibt gar keinen 🎤-Knopf, Tippen geht wie immer
  │
  ├─ Prüfung: SpeechRecognition.available({langs:["de-DE"], processLocally:true})
  │     "available" → Erkennung NUR AUF DEM GERÄT (processLocally = true), sofort starten
  │     sonst ↓
  │
  ├─ schon einmal „Ja“ gesagt (seit dem Laden der Seite)? → starten
  │
  └─ sonst: Hinweis als Nachricht im Chat
        „Ja, einsprechen“     → starten (Browser schickt Audio an seinen Anbieter)
        „Nein, lieber tippen“ → nichts wird aufgenommen, Fokus ins Eingabefeld

Starten:
  Browser fragt nach der Mikrofon-Erlaubnis (macht der Browser selbst)
  → Knopf rot „Hört zu …“ (aria-pressed = true)
  → Zwischenergebnisse erscheinen schon beim Sprechen im Eingabefeld (interimResults)
  → nach einer Sprechpause endet die Aufnahme von selbst (continuous = false),
    ein zweiter Klick auf den Knopf beendet sie sofort
  → Text steht im Eingabefeld (höchstens 500 Zeichen), wird NICHT automatisch gesendet
  → Kunde prüft und drückt „Senden“ → ab hier genau wie beim Tippen
```

Warum nicht automatisch senden? Die Erkennung verhört sich manchmal, vor allem bei griechischen Begriffen wie „AFM“ oder „KEP“. Der Kunde soll sehen und korrigieren können, was abgeschickt wird.

## 4. Wohin geht das Audio?

| Situation | Wohin geht die Tonaufnahme? |
|---|---|
| Browser erkennt Deutsch auf dem Gerät | **nirgendwohin**, sie bleibt auf dem Gerät |
| Chrome ohne Gerätemodus | an **Google** (Server des Browser-Herstellers) |
| Edge | an **Microsoft** |
| Safari (Mac, iPhone) | an **Apple**, je nach Version teils auf dem Gerät |
| Firefox | Funktion nicht vorhanden, kein Knopf |

**Unsere Website und Supabase bekommen nie Audio.** Bei uns kommt nur Text an, und erst wenn der Kunde auf „Senden“ drückt. Dann gilt alles wie beim Tippen: Die Funktion `chat` maskiert Kontaktdaten und schickt die Frage an Anthropic, und die Tabelle `chat_protokoll` speichert sie 30 Tage.

Die Wahl „Ja/Nein“ wird **nicht gespeichert**. Es gibt keinen neuen `localStorage`-Schlüssel und kein Cookie. Nach dem Neuladen fragt der Chat wieder.

## 5. Ablauf Vorlesen

```
Lautsprecher-Knopf im Kopf des Chats (am Anfang AUS 🔈)
  → nur sichtbar, wenn eine deutsche Stimme AUF DEM GERÄT installiert ist (localService)
Klick → AN 🔊 → zur Probe wird die letzte Antwort vorgelesen
Jede neue Antwort des Bots → wird vorgelesen
Neue Frage senden, 🎤 drücken, Chat schließen (× oder Escape) oder Knopf AUS → Stimme stoppt sofort
```

**Stimme je Figur** (`STIMMLAGE` in `chat-widget.js`):

| Figur | Seiten | Stimme | pitch (Tonhöhe) | rate (Tempo) |
|---|---|---|---|---|
| Hellenin | Startseite und alle übrigen | Frau | 1.15 | 1.0 |
| Evzone | Behördengänge, Notfall-Telefon | Mann | 0.9 | 1.05 |
| Eule | Sprachhilfe, Erstgespräch | Frau | 1.0 | 0.9 |
| Säule | Startpakete, Warenkorb | Mann | 0.75 | 0.95 |

**Begrüßung mit echter Stimme:** Die Begrüßung jeder Figur ist eine eigene Aufnahme der Inhaberin
(Windows-Sprachrekorder): `audio/gruss-hellenin.m4a`, `gruss-evzone.m4a`, `gruss-eule.m4a`, `gruss-saeule.m4a`.
Sie wird abgespielt, wenn man 🔊 einschaltet und noch keine Antwort im Chat steht. Fehlt die Datei, liest die Gerätestimme vor.
Die **Antworten** können nicht aufgenommen werden, weil Claude sie jedes Mal neu schreibt. Dafür braucht es die Gerätestimme.
Ändert sich ein Begrüßungstext (`gruss` in `FIGUREN`), muss die Aufnahme neu gemacht werden.

Männer- und Frauenstimmen werden am Namen der Stimme erkannt (z. B. Windows: „Stefan“ = Mann, „Hedda“, „Katja“ = Frau). Gibt es keine passende, nimmt die Figur die erste deutsche Stimme.

Griechische Wörter liest eine griechische Gerätestimme, wenn es eine gibt. Sonst ersetzt `UMSCHRIFT` sie für die deutsche Stimme, z. B. „Γεια σας“ → „Jassas“.

**Datenschutz:** Es werden nur Gerätestimmen genutzt (wie beim Vorlese-Knopf der Seite). Der Text geht an keinen Server.

## 6. Grenzen

- **Browser:** Spracheingabe gibt es nicht in Firefox. Auf iPhone und Safari hängt sie von der Version ab. Ohne Unterstützung fehlt der Knopf, Tippen geht immer.
- **https:** Nur über `https://` (GitHub Pages) oder `localhost`. Über `file://` (Doppelklick auf die Datei) erscheint kein Knopf.
- **Vorschau in der Claude-App:** Dort ist das Mikrofon grundsätzlich gesperrt. Zum Testen den normalen Chrome nehmen.
- **Gerätemodus:** Nur neuere Chrome-Versionen mit installiertem deutschen Sprachpaket. Am 15.12.2026 meldete der Test-Chrome „unavailable“, die meisten Besucher sehen also den Hinweis.
- **Internet:** Ohne Gerätemodus braucht die Erkennung Internet (Fehler `network`).
- **Erkennung:** Sie kann sich verhören (Lärm, Dialekt, griechische Begriffe). Deshalb wird nicht automatisch gesendet.
- **Sprache:** Erkannt wird nur Deutsch (`de-DE`).
- **Vorlesen:** Der Knopf fehlt, wenn auf dem Gerät keine deutsche Stimme installiert ist. Die Stimmen klingen je nach Gerät unterschiedlich.
- **Kein Einfluss** darauf, was Google, Microsoft oder Apple mit der Aufnahme machen. Deshalb gibt es den Hinweis vorher.

## 7. Fehlermeldungen im Chat

| Meldung | Ursache (`error` der Web Speech API) | Lösung |
|---|---|---|
| „Das Mikrofon ist gesperrt …“ | `not-allowed`: Erlaubnis verweigert oder Vorschau der Claude-App | In Chrome links neben der Adresse auf das Symbol klicken, Mikrofon „Zulassen“. In Windows: Datenschutzeinstellungen für das Mikrofon, „Desktop-Apps den Zugriff erlauben“. |
| „Die Spracherkennung ist … ausgeschaltet“ | `service-not-allowed` | Einstellung im Browser prüfen |
| „Es wurde kein Mikrofon gefunden“ | `audio-capture` | Mikrofon anschließen oder einschalten |
| „Ich habe nichts gehört“ | `no-speech` | lauter oder näher am Mikrofon sprechen |
| „… braucht gerade eine Internetverbindung“ | `network` | Internet prüfen oder tippen |
| „… kann hier kein Deutsch erkennen“ | `language-not-supported` | tippen |

## 8. Testen

1. Chrome öffnen, `http://localhost:8080` (Vorschau-Server) oder die GitHub-Pages-Adresse.
2. KI-Chat → 🎤 → „Ja, einsprechen“ → Mikrofon zulassen → „Was kostet die Begleitung zum Finanzamt?“ sagen.
3. Text steht im Feld → „Senden“ → Bot antwortet.
4. 🔈 anklicken → Begrüßung wird vorgelesen. Neue Frage stellen → Antwort wird vorgelesen.
5. Gegenproben: „Nein, lieber tippen“ (keine Aufnahme), Mikrofon blockieren (Meldung), Firefox (kein 🎤), Handy-Breite 320 px (nichts abgeschnitten).
6. F12 → Netzwerk: Beim Einsprechen schickt unsere Seite nichts. Erst „Senden“ ruft wie gewohnt `functions/v1/chat` auf.

Alle Testfälle stehen in `implementierungsplan.md`, Abschnitt 8 des Tag-57-Teils.
