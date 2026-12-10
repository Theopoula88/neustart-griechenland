-- =====================================================================
-- Neustart Ελλάδα – Kontaktformular: Tabelle "anfragen"
-- Grundlage: datenmodell.md (Tabelle "anfragen")
--
-- Im Supabase SQL Editor ausführen – NACH schema.sql. Darf MEHRFACH laufen:
-- vorhandene Anfragen bleiben erhalten, Rechte und Regeln werden neu gesetzt.
--
-- Besucher dürfen eine Anfrage nur EINTRAGEN (auch die eigene danach nicht
-- mehr lesen). Lesen, "erledigt" setzen und löschen darf nur der Admin.
-- Nach 90 Tagen wird automatisch gelöscht.
-- =====================================================================


-- ---------------------------------------------------------------------
-- 1) TABELLE
-- Die Prüfregeln (check) begrenzen Länge und Form – Schutz vor Unsinn.
-- ---------------------------------------------------------------------

create table if not exists public.anfragen (
  anfrage_id  bigint generated always as identity primary key,
  name        text not null check (char_length(trim(name)) between 1 and 100),
  email       text not null check (char_length(email) <= 200
                and email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),             -- sieht aus wie eine E-Mail
  zielgruppe  text not null check (zielgruppe in ('Auswanderer', 'Rentner/in', 'Selbständig')),
  ankunft     date,                                                -- optional
  nachricht   text check (char_length(nachricht) <= 2000),         -- optional
  erledigt    boolean not null default false,
  erstellt_am timestamptz not null default now()                   -- setzt immer die Datenbank
);

-- Tag 54: Woher kommt die Anfrage? Startseite ("formular") oder KI-Chat ("chat").
alter table public.anfragen add column if not exists quelle text not null default 'formular'
  check (quelle in ('formular', 'chat'));

create index if not exists anfragen_erstellt_am_idx on public.anfragen (erstellt_am);


-- ---------------------------------------------------------------------
-- 2) RECHTE (grant)
-- Erst alles wegnehmen, dann genau das erlauben, was gebraucht wird.
-- Eintragen: nur die 5 Formular-Spalten und "quelle" (NICHT erledigt, NICHT Zeitpunkt).
-- Ändern: nur die Spalte "erledigt" (RLS lässt nur den Admin durch).
-- ---------------------------------------------------------------------

revoke all on public.anfragen from anon, authenticated;

grant insert (name, email, zielgruppe, ankunft, nachricht, quelle)
  on public.anfragen to anon, authenticated;

grant select, delete on public.anfragen to authenticated;   -- RLS: nur Admin
grant update (erledigt) on public.anfragen to authenticated;  -- RLS: nur Admin


-- ---------------------------------------------------------------------
-- 3) ROW LEVEL SECURITY
-- ---------------------------------------------------------------------

alter table public.anfragen enable row level security;

drop policy if exists "Besucher senden Anfragen" on public.anfragen;
create policy "Besucher senden Anfragen" on public.anfragen
  for insert to anon, authenticated
  with check (true);

drop policy if exists "Admin liest Anfragen" on public.anfragen;
create policy "Admin liest Anfragen" on public.anfragen
  for select to authenticated
  using ((select public.ist_admin()));

drop policy if exists "Admin markiert Anfragen" on public.anfragen;
create policy "Admin markiert Anfragen" on public.anfragen
  for update to authenticated
  using ((select public.ist_admin()))
  with check ((select public.ist_admin()));

drop policy if exists "Admin löscht Anfragen" on public.anfragen;
create policy "Admin löscht Anfragen" on public.anfragen
  for delete to authenticated
  using ((select public.ist_admin()));


-- ---------------------------------------------------------------------
-- 4) NACH 90 TAGEN LÖSCHEN (Zeitplan mit pg_cron, jede Nacht 03:27 UTC)
-- pg_cron ist seit statistik.sql schon eingeschaltet.
-- ---------------------------------------------------------------------

create extension if not exists pg_cron with schema pg_catalog;

select cron.schedule(
  'anfragen-nach-90-tagen-loeschen',
  '27 3 * * *',
  $$ delete from public.anfragen where erstellt_am < now() - interval '90 days' $$
);


-- ---------------------------------------------------------------------
-- Kontrolle – erwartet: anfragen = 0, zeitplan = 1
-- ---------------------------------------------------------------------

select
  (select count(*) from public.anfragen) as anfragen,
  (select count(*) from cron.job where jobname = 'anfragen-nach-90-tagen-loeschen') as zeitplan;
