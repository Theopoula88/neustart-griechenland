-- ============================================================
-- Chat-Protokoll für den KI-Assistenten (Tag 53)
-- Einmal im Supabase-Dashboard ausführen: SQL Editor > New query > Run.
-- Darf mehrmals ausgeführt werden (ändert dann nichts kaputt).
--
-- Eine Zeile je Antwort des Chatbots. Gespeichert werden Kennzahlen
-- (Tokens, Kosten, Status, Antwortzeit) und die Texte.
-- Datensparsam:
--   - keine IP-Adresse, kein Konto, nur eine zufällige Gesprächs-ID
--   - E-Mail, Telefonnummer und IBAN ersetzt die Funktion VOR dem Speichern
--   - Frage und Antwort werden nach 30 Tagen gelöscht (Zahlen bleiben)
--   - lesen nur im Supabase-Dashboard: die Website (anon) darf nichts
-- ============================================================

create table if not exists public.chat_protokoll (
  id                 bigint generated always as identity primary key,
  erstellt_am        timestamptz not null default now(),
  gespraech_id       uuid not null,               -- zufällig, vom Chatfenster erzeugt
  frage_nr           integer not null,            -- 1, 2, 3 … im Gespräch
  modell             text not null,
  regel_version      integer not null,            -- Version der Systemanweisung
  tokens_eingabe     integer,
  tokens_ausgabe     integer,
  tokens_cache_lesen integer,
  tokens_cache_schreiben integer,
  kosten_usd         numeric(12,8),
  status             text not null,               -- ok, fehler, abgelehnt, abgeschnitten
  fehlercode         text,
  antwortzeit_ms     integer,
  seite              text,                         -- z. B. /index.html
  geraet             text check (geraet in ('handy','desktop')),
  frage              text,                         -- maskiert, nach 30 Tagen null
  antwort            text                          -- maskiert, nach 30 Tagen null
);

-- Tag 54: Hat der Bot das Kontaktformular angeboten? (keine / kontaktformular)
alter table public.chat_protokoll add column if not exists aktion text
  check (aktion in ('keine', 'kontaktformular'));

create index if not exists chat_protokoll_erstellt_idx on public.chat_protokoll (erstellt_am);
create index if not exists chat_protokoll_gespraech_idx on public.chat_protokoll (gespraech_id);

-- Niemand von außen darf lesen oder schreiben.
-- RLS an und KEINE Policy = Browser (anon) und angemeldete Nutzer sehen nichts.
-- Nur die Funktion "chat" (mit dem Server-Schlüssel) schreibt hinein,
-- und du liest im Dashboard (Table Editor).
alter table public.chat_protokoll enable row level security;
revoke all on public.chat_protokoll from anon, authenticated;
-- ACHTUNG (seit Tag 54): Die Zeile oben nimmt auch dem Admin das Leserecht.
-- Wer diese Datei erneut ausführt, muss danach supabase/chat_dashboard.sql
-- erneut ausführen, sonst meldet der Chatbot-Bereich im Dashboard „Keine Berechtigung“.
-- Die Funktion "chat" arbeitet mit der Rolle service_role: Sie darf schreiben und lesen.
-- (Ohne diese Zeile: "permission denied for table chat_protokoll" in den Logs.)
grant select, insert on public.chat_protokoll to service_role;

-- Texte nach 30 Tagen löschen: jeden Tag um 03:15 Uhr (UTC).
-- pg_cron ist bei Supabase enthalten; die Zeile schaltet es ein, falls nötig.
create extension if not exists pg_cron;

select cron.unschedule(jobid) from cron.job where jobname = 'chat-texte-nach-30-tagen-loeschen';
select cron.schedule(
  'chat-texte-nach-30-tagen-loeschen',
  '15 3 * * *',
  $$update public.chat_protokoll
       set frage = null, antwort = null
     where erstellt_am < now() - interval '30 days'
       and (frage is not null or antwort is not null)$$
);

-- Zum Nachsehen im SQL Editor (optional):
--   select erstellt_am, status, tokens_eingabe, tokens_ausgabe, kosten_usd, antwortzeit_ms
--   from public.chat_protokoll order by erstellt_am desc limit 20;
--   select count(*) as antworten, round(sum(kosten_usd), 4) as kosten_usd from public.chat_protokoll;
