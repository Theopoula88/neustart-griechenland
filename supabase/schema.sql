-- =====================================================================
-- Neustart Ελλάδα – Datenbank-Aufbau (Tag 48)
-- Grundlage: datenmodell.md
--
-- Im Supabase SQL Editor ausführen. Darf MEHRFACH laufen:
-- vorhandene Tabellen und Daten bleiben erhalten, Rechte und Regeln
-- werden neu gesetzt.
-- Alles erfunden. Keine Passwörter: Das Login macht Supabase Auth.
-- =====================================================================


-- ---------------------------------------------------------------------
-- 1) TABELLEN
-- "if not exists" = nur anlegen, wenn es die Tabelle noch nicht gibt
-- ---------------------------------------------------------------------

-- Zu jedem Benutzerkonto: Name, Adresse, Rolle
create table if not exists public.profiles (
  user_id     uuid primary key references auth.users (id) on delete cascade,
  vorname     text,                          -- darf leer sein (Registrierung ohne Namen)
  nachname    text,
  telefon     text,                          -- Text wegen + und Leerzeichen
  strasse     text,
  hausnummer  text,                          -- Text wegen 12a
  plz         text,                          -- Text: führende Null, "546 24"
  ort         text,
  land        text check (land ~ '^[A-Z]{2}$'),  -- leer oder z. B. DE, GR
  rolle       text not null default 'kunde' check (rolle in ('kunde', 'admin')),
  angelegt_am timestamptz not null default now()
);

create table if not exists public.produkte (
  produkt_id        integer generated always as identity primary key,
  slug              text not null unique,    -- = Dateiname der Produktseite
  name              text not null,
  beschreibung      text,
  preis_cent        integer not null check (preis_cent >= 0),  -- Geld in Cent
  mwst_satz_prozent integer not null default 19 check (mwst_satz_prozent between 0 and 100),
  aktiv             boolean not null default true
);

create table if not exists public.zielgruppen (
  zielgruppe_id integer generated always as identity primary key,
  kuerzel       text not null unique,        -- wie data-gruppen im HTML
  bezeichnung   text not null
);

-- Verbindungstabelle n : m
create table if not exists public.produkt_zielgruppen (
  produkt_id    integer not null references public.produkte (produkt_id) on delete cascade,
  zielgruppe_id integer not null references public.zielgruppen (zielgruppe_id) on delete cascade,
  primary key (produkt_id, zielgruppe_id)
);

create table if not exists public.bestellungen (
  bestellung_id    integer generated always as identity (start with 1001) primary key,
  user_id          uuid references public.profiles (user_id) on delete set null, -- leer = Gast
  bestellt_am      timestamptz not null default now(),
  status           text not null default 'offen'
                   check (status in ('offen', 'bezahlt', 'erledigt', 'storniert')),
  rechnung_name    text not null,            -- Kopien zum Zeitpunkt des Kaufs
  rechnung_email   text not null,
  rechnung_strasse text not null,
  rechnung_plz     text not null,
  rechnung_ort     text not null,
  rechnung_land    text not null check (rechnung_land ~ '^[A-Z]{2}$'),
  notiz            text
);

create table if not exists public.bestellpositionen (
  position_id       integer generated always as identity (start with 5001) primary key,
  bestellung_id     integer not null references public.bestellungen (bestellung_id) on delete cascade,
  produkt_id        integer not null references public.produkte (produkt_id) on delete restrict,
  menge             integer not null check (menge between 1 and 10),
  einzelpreis_cent  integer not null check (einzelpreis_cent >= 0),  -- Preis beim Kauf
  produktname       text not null,                                   -- Name beim Kauf
  mwst_satz_prozent integer not null check (mwst_satz_prozent between 0 and 100),
  unique (bestellung_id, produkt_id)        -- dasselbe Produkt nur einmal pro Bestellung
);

-- Indizes auf Fremdschlüssel (schnellere Suche)
create index if not exists bestellungen_user_id_idx        on public.bestellungen (user_id);
create index if not exists bestellpositionen_produkt_idx   on public.bestellpositionen (produkt_id);
create index if not exists produkt_zielgruppen_gruppe_idx  on public.produkt_zielgruppen (zielgruppe_id);


-- ---------------------------------------------------------------------
-- 2) HILFSFUNKTION: Ist die angemeldete Person Admin?
-- security definer  = darf profiles lesen, auch wenn RLS es sonst verbietet
-- search_path = ''  = niemand kann eine gleichnamige Tabelle unterschieben
-- ---------------------------------------------------------------------

create or replace function public.ist_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where user_id = (select auth.uid()) and rolle = 'admin'
  );
$$;

revoke execute on function public.ist_admin() from public, anon;
grant  execute on function public.ist_admin() to authenticated;


-- ---------------------------------------------------------------------
-- 3) TRIGGER: Beim Registrieren automatisch ein Profil anlegen
-- Vor- und Nachname kommen aus den Registrierungsangaben
-- (options.data = { vorname, nachname }). Fehlt ein Name oder besteht er
-- nur aus Leerzeichen, bleibt das Feld leer (NULL).
-- Eine Registrierung darf NIE am Trigger scheitern.
-- ---------------------------------------------------------------------

create or replace function public.profil_bei_registrierung()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  begin
    insert into public.profiles (user_id, vorname, nachname)
    values (
      new.id,
      nullif(trim(new.raw_user_meta_data ->> 'vorname'), ''),
      nullif(trim(new.raw_user_meta_data ->> 'nachname'), '')
    )
    on conflict (user_id) do nothing;
  exception when others then
    -- Notbremse: lieber ein Profil ohne Namen (siehe unten) als eine gescheiterte Registrierung
    raise warning 'Profil für % konnte nicht angelegt werden: %', new.id, sqlerrm;
  end;
  return new;
end;
$$;

revoke execute on function public.profil_bei_registrierung() from public, anon, authenticated;

drop trigger if exists profil_bei_registrierung on auth.users;
create trigger profil_bei_registrierung
  after insert on auth.users
  for each row execute function public.profil_bei_registrierung();

-- Konten ohne Profil nachtragen (z. B. vor dem Trigger registriert)
insert into public.profiles (user_id)
select id from auth.users
on conflict (user_id) do nothing;


-- ---------------------------------------------------------------------
-- 4) GRUNDRECHTE (GRANT)
-- Erst alles wegnehmen, dann gezielt erlauben. Was hier nicht steht,
-- geht nicht. RLS (Teil 5) legt zusätzlich fest, WELCHE Zeilen.
-- anon = Besucher ohne Login, authenticated = angemeldet
-- ---------------------------------------------------------------------

revoke all on public.profiles, public.produkte, public.zielgruppen,
              public.produkt_zielgruppen, public.bestellungen, public.bestellpositionen
  from anon, authenticated;

-- Besucher: nur das Angebot lesen
grant select on public.produkte, public.zielgruppen, public.produkt_zielgruppen to anon;

-- Angemeldete: lesen (RLS filtert auf eigene Zeilen)
grant select on public.profiles, public.produkte, public.zielgruppen,
                public.produkt_zielgruppen, public.bestellungen, public.bestellpositionen
  to authenticated;

-- Name, Telefon und Adresse ändern. NICHT: rolle, user_id, angelegt_am
grant update (vorname, nachname, telefon, strasse, hausnummer, plz, ort, land)
  on public.profiles to authenticated;

-- Produkte pflegen (RLS: nur Admin). Löschen: nein, stattdessen aktiv = false
grant insert, update on public.produkte to authenticated;
grant insert, update, delete on public.zielgruppen, public.produkt_zielgruppen to authenticated;


-- ---------------------------------------------------------------------
-- 5) ROW LEVEL SECURITY (RLS) – auf ALLEN Tabellen
-- "drop policy if exists" vor jeder Regel, damit das Skript mehrfach läuft
-- ---------------------------------------------------------------------

alter table public.profiles            enable row level security;
alter table public.produkte            enable row level security;
alter table public.zielgruppen         enable row level security;
alter table public.produkt_zielgruppen enable row level security;
alter table public.bestellungen        enable row level security;
alter table public.bestellpositionen   enable row level security;

-- profiles: eigenes lesen und ändern, Admin liest alle
drop policy if exists "Profil lesen" on public.profiles;
create policy "Profil lesen" on public.profiles
  for select to authenticated
  using (user_id = (select auth.uid()) or (select public.ist_admin()));

drop policy if exists "Eigenes Profil ändern" on public.profiles;
create policy "Eigenes Profil ändern" on public.profiles
  for update to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

-- produkte: alle lesen aktive, Admin liest alle und pflegt
drop policy if exists "Aktive Produkte lesen" on public.produkte;
create policy "Aktive Produkte lesen" on public.produkte
  for select to anon, authenticated
  using (aktiv = true);

drop policy if exists "Admin liest alle Produkte" on public.produkte;
create policy "Admin liest alle Produkte" on public.produkte
  for select to authenticated
  using ((select public.ist_admin()));

drop policy if exists "Admin legt Produkte an" on public.produkte;
create policy "Admin legt Produkte an" on public.produkte
  for insert to authenticated
  with check ((select public.ist_admin()));

drop policy if exists "Admin ändert Produkte" on public.produkte;
create policy "Admin ändert Produkte" on public.produkte
  for update to authenticated
  using ((select public.ist_admin()))
  with check ((select public.ist_admin()));

-- zielgruppen: alle lesen, Admin pflegt
drop policy if exists "Zielgruppen lesen" on public.zielgruppen;
create policy "Zielgruppen lesen" on public.zielgruppen
  for select to anon, authenticated using (true);

drop policy if exists "Admin legt Zielgruppen an" on public.zielgruppen;
create policy "Admin legt Zielgruppen an" on public.zielgruppen
  for insert to authenticated with check ((select public.ist_admin()));

drop policy if exists "Admin ändert Zielgruppen" on public.zielgruppen;
create policy "Admin ändert Zielgruppen" on public.zielgruppen
  for update to authenticated
  using ((select public.ist_admin())) with check ((select public.ist_admin()));

drop policy if exists "Admin löscht Zielgruppen" on public.zielgruppen;
create policy "Admin löscht Zielgruppen" on public.zielgruppen
  for delete to authenticated using ((select public.ist_admin()));

-- produkt_zielgruppen: alle lesen, Admin pflegt
drop policy if exists "Zuordnungen lesen" on public.produkt_zielgruppen;
create policy "Zuordnungen lesen" on public.produkt_zielgruppen
  for select to anon, authenticated using (true);

drop policy if exists "Admin legt Zuordnungen an" on public.produkt_zielgruppen;
create policy "Admin legt Zuordnungen an" on public.produkt_zielgruppen
  for insert to authenticated with check ((select public.ist_admin()));

drop policy if exists "Admin ändert Zuordnungen" on public.produkt_zielgruppen;
create policy "Admin ändert Zuordnungen" on public.produkt_zielgruppen
  for update to authenticated
  using ((select public.ist_admin())) with check ((select public.ist_admin()));

drop policy if exists "Admin löscht Zuordnungen" on public.produkt_zielgruppen;
create policy "Admin löscht Zuordnungen" on public.produkt_zielgruppen
  for delete to authenticated using ((select public.ist_admin()));

-- bestellungen: eigene lesen, Admin liest alle
drop policy if exists "Bestellungen lesen" on public.bestellungen;
create policy "Bestellungen lesen" on public.bestellungen
  for select to authenticated
  using (user_id = (select auth.uid()) or (select public.ist_admin()));

-- bestellpositionen: Positionen der eigenen Bestellungen lesen, Admin alle
drop policy if exists "Bestellpositionen lesen" on public.bestellpositionen;
create policy "Bestellpositionen lesen" on public.bestellpositionen
  for select to authenticated
  using (
    (select public.ist_admin())
    or exists (
      select 1 from public.bestellungen b
      where b.bestellung_id = bestellpositionen.bestellung_id
        and b.user_id = (select auth.uid())
    )
  );

-- Bestellen (auch als Gast) kommt im Bonus-Teil mit eigenen Regeln.


-- ---------------------------------------------------------------------
-- ADMIN-ROLLE VERGEBEN (Teil D) – nur hier im SQL Editor, nie über die Website.
-- Zeile ohne "--" kopieren, E-Mail des Testkontos einsetzen, ausführen:
--
-- update public.profiles set rolle = 'admin'
-- where user_id = (select id from auth.users where email = 'admin-test@example.org');
-- ---------------------------------------------------------------------
