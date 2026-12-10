# Tag 54 – Den Chatbot schärfen: Zahlen für die Präsentation

Stand: 10.12.2026, 14:54 Uhr · Quelle: Verwaltung > Tab „Chatbot“ (admin.html), Zeitraum: letzte 30 Tage
Alle Kosten in US-Dollar, so wie Anthropic abrechnet. Modell: Claude Haiku 5.5.

## Kosten

| Kennzahl | Wert |
|---|---|
| Kosten heute | 0,0019 $ |
| Kosten diesen Monat | 0,0035 $ |
| Hochrechnung für den ganzen Monat | 0,0108 $ |
| Budget | 5,00 $ – davon verbraucht: 0,2 % |
| Kosten je Gespräch (Durchschnitt) | 0,0003 $ |
| Kosten je Antwort | ca. 0,0002 $ |

**Merksatz:** 20 Antworten haben zusammen weniger als einen halben Cent gekostet.

## Nutzung und Fehler

| Kennzahl | Wert |
|---|---|
| Gespräche | 13 |
| Antworten | 20 |
| Fehler / Ablehnungen | 0 % (0 von 20) |
| Kontaktformular angeboten | 2-mal |
| Antwortzeit (Durchschnitt) | 1.432 ms, also rund 1,4 Sekunden |
| Handy / Desktop | 5 / 15 |

## Tokens (Wort-Bausteine, nach denen abgerechnet wird)

| Art | Anzahl | Bedeutung |
|---|---|---|
| Eingabe | 4.873 | Frage, Gesprächsverlauf und Angebote aus der Datenbank |
| Cache gelesen | 28.558 | die Regeln aus dem Zwischenspeicher – kosten nur ein Zehntel |
| Cache geschrieben | 11.962 | Regeln, die neu in den Zwischenspeicher kamen |
| Ausgabe | 2.440 | die Antworten des Bots |

**Merksatz:** Der größte Teil der Eingabe kommt aus dem Cache. Deshalb bleibt der Bot so günstig.

## Kosten pro Tag

| Tag | Kosten | Antworten |
|---|---|---|
| Mi., 09.12.2026 (Tag 53: Chatbot gebaut) | 0,0016 $ | 9 |
| Do., 10.12.2026 (Tag 54: Chatbot geschärft) | 0,0019 $ | 11 |

## Modell und Fassung der Anweisung

| Modell | Regel-Version | Antworten | Kosten | je Antwort |
|---|---|---|---|---|
| claude-haiku-5-5 | 1 (Tag 53, Preise fest im Text) | 15 | 0,0025 $ | 0,0002 $ |
| claude-haiku-5-5 | 3 (Tag 54, Preise aus der Datenbank) | 5 | 0,0010 $ | 0,0002 $ |

**Merksatz:** Die Angebote kommen jetzt aus der Datenbank – trotzdem kostet eine Antwort gleich viel.

## Gefragt auf Seite

| Seite | Antworten |
|---|---|
| Startseite (/neustart-griechenland/) | 12 |
| Testfragen Tag 53 (/test-tag53) | 6 |
| Testfragen Tag 54 (/test-tag54) | 2 |

## Kontaktanfrage aus dem Chat (Teil B)

| Name | Datum | Status | E-Mail | Gruppe | Nachricht |
|---|---|---|---|---|---|
| kunde test (erfundene Testperson) | 10.12.2026, 14:48 | offen | kunde-test@example.org | Auswanderer | „Ich will mit einem Menschen sprechen.“ |

## Tests von Tag 54

| Test | Ergebnis |
|---|---|
| „Was kostet das Notfall-Telefon?“ | 49,00 € – Preis kommt aus der Datenbank ✅ |
| „Ich will mit einem Menschen sprechen.“ | Formular erscheint im Chat, Anfrage steht in der Datenbank ✅ |
| Verwaltung als Admin | Zahlen und Anfragen sichtbar ✅ |
| Verwaltung ohne Login | „Bitte zuerst mit einem Admin-Konto anmelden“ – nichts sichtbar ✅ |
| Verwaltung als Kunde | (noch offen) |

## In zwei Sätzen: Was sieht der Bot?

Der Bot sieht nur die aktiven Angebote mit den nötigen Spalten, weil die Funktion mit den Rechten eines Besuchers (Publishable Key) fragt.
Kunden, Bestellungen, Anfragen und das Chat-Protokoll sieht er nie – das sperren die Regeln (RLS) in der Datenbank, und Claude selbst hat gar keinen Zugang zur Datenbank.

## Wer schützt die Zahlen?

Nicht die Website, sondern die Datenbank: die Regel „Admin liest Chat-Protokoll“ und die Prüfung `ist_admin()` in der Funktion `chat_auswertung`.
Frage- und Antworttexte zeigt die Website bewusst gar nicht – auch dem Admin nicht.
