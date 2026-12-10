-- =====================================================================
-- Tag 54, Teil B: Kontaktformular im KI-Chat
--
-- Im Supabase SQL Editor ausführen (New query > einfügen > Run).
-- Darf MEHRFACH laufen. Vorhandene Anfragen und Protokollzeilen bleiben erhalten.
-- (Dieselben Zeilen stehen auch in anfragen.sql und chat_protokoll.sql,
--  damit ein Neuaufbau später alles enthält.)
-- =====================================================================

-- 1) anfragen: Woher kommt die Anfrage? Startseite ("formular") oder KI-Chat ("chat").
alter table public.anfragen add column if not exists quelle text not null default 'formular'
  check (quelle in ('formular', 'chat'));

-- Besucher dürfen weiterhin NUR eintragen – jetzt auch die Spalte "quelle".
-- Lesen, erledigt setzen und löschen bleibt allein beim Admin (RLS unverändert).
revoke insert on public.anfragen from anon, authenticated;
grant insert (name, email, zielgruppe, ankunft, nachricht, quelle)
  on public.anfragen to anon, authenticated;

-- 2) chat_protokoll: Hat der Bot das Kontaktformular angeboten?
alter table public.chat_protokoll add column if not exists aktion text
  check (aktion in ('keine', 'kontaktformular'));

-- Kontrolle – erwartet: 2 Zeilen (anfragen.quelle und chat_protokoll.aktion)
select table_name, column_name
from information_schema.columns
where table_schema = 'public'
  and ((table_name = 'anfragen' and column_name = 'quelle')
    or (table_name = 'chat_protokoll' and column_name = 'aktion'));
