-- =====================================================================
-- Neustart Ελλάδα – CMS (Tag 56): Tabelle "inhalte"
-- Grundlage: datenmodell.md (Tabelle "inhalte")
--
-- Im Supabase SQL Editor ausführen – NACH schema.sql. Darf MEHRFACH laufen:
-- vorhandene Inhalte bleiben erhalten, Rechte und Regeln werden neu gesetzt.
-- Die Startinhalte (Abschnitt 5) werden nur eingetragen, wenn die Tabelle
-- noch leer ist.
--
-- Drei Arten von Inhalten in EINER Tabelle:
--   ticker = Meldung im Liveticker (oben auf allen Seiten)
--   banner = Aktionsbanner auf der Startseite (mit Zeitraum)
--   faq    = häufige Frage mit Antwort (Startseite)
-- Pflegen (anlegen, ändern, veröffentlichen, löschen) darf nur der Admin.
-- Besucher sehen nur, was veröffentlicht ist und gerade im Zeitraum liegt.
-- Keine persönlichen Daten – nur Texte der Inhaberin.
-- =====================================================================


-- ---------------------------------------------------------------------
-- 1) TABELLE
-- Die Prüfregeln (check) begrenzen Art, Länge und Zeitraum.
-- ---------------------------------------------------------------------

create table if not exists public.inhalte (
  inhalt_id       bigint generated always as identity primary key,
  art             text not null check (art in ('ticker', 'banner', 'faq')),
  titel           text check (titel is null or char_length(titel) <= 150),
  text            text not null check (char_length(text) between 1 and 1000),
  veroeffentlicht boolean not null default false,          -- false = Entwurf
  sichtbar_ab     timestamptz,                             -- leer = sofort
  sichtbar_bis    timestamptz,                             -- leer = ohne Ende
  reihenfolge     integer not null default 100,            -- kleiner = weiter oben
  geaendert_am    timestamptz not null default now(),
  -- Tickermeldungen müssen kurz sein, damit das Laufband lesbar bleibt
  constraint inhalte_ticker_kurz check (art <> 'ticker' or char_length(text) <= 200),
  -- Das Ende muss nach dem Anfang liegen
  constraint inhalte_zeitraum check (sichtbar_ab is null or sichtbar_bis is null or sichtbar_bis > sichtbar_ab)
);

create index if not exists inhalte_art_idx on public.inhalte (art, reihenfolge);

-- "geaendert_am" setzt die Datenbank bei jedem Speichern selbst
create or replace function public.inhalte_geaendert()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.geaendert_am := now();
  return new;
end;
$$;

drop trigger if exists inhalte_geaendert on public.inhalte;
create trigger inhalte_geaendert
  before insert or update on public.inhalte
  for each row execute function public.inhalte_geaendert();


-- ---------------------------------------------------------------------
-- 2) RECHTE (grant)
-- Lesen dürfen alle (RLS filtert). Anlegen, ändern und löschen nur
-- Angemeldete – und RLS lässt davon nur den Admin durch.
-- inhalt_id und geaendert_am setzt immer die Datenbank.
-- ---------------------------------------------------------------------

revoke all on public.inhalte from anon, authenticated;

grant select on public.inhalte to anon, authenticated;
grant insert (art, titel, text, veroeffentlicht, sichtbar_ab, sichtbar_bis, reihenfolge)
  on public.inhalte to authenticated;
grant update (art, titel, text, veroeffentlicht, sichtbar_ab, sichtbar_bis, reihenfolge)
  on public.inhalte to authenticated;
grant delete on public.inhalte to authenticated;


-- ---------------------------------------------------------------------
-- 3) ROW LEVEL SECURITY
-- ---------------------------------------------------------------------

alter table public.inhalte enable row level security;

-- Besucher und Kunden: nur Veröffentlichtes, das gerade im Zeitraum liegt
drop policy if exists "Alle lesen veröffentlichte Inhalte" on public.inhalte;
create policy "Alle lesen veröffentlichte Inhalte" on public.inhalte
  for select to anon, authenticated
  using (
    veroeffentlicht
    and (sichtbar_ab  is null or sichtbar_ab  <= now())
    and (sichtbar_bis is null or sichtbar_bis >  now())
  );

-- Admin: alles lesen, auch Entwürfe und abgelaufene Inhalte
drop policy if exists "Admin liest alle Inhalte" on public.inhalte;
create policy "Admin liest alle Inhalte" on public.inhalte
  for select to authenticated
  using ((select public.ist_admin()));

drop policy if exists "Admin legt Inhalte an" on public.inhalte;
create policy "Admin legt Inhalte an" on public.inhalte
  for insert to authenticated
  with check ((select public.ist_admin()));

drop policy if exists "Admin ändert Inhalte" on public.inhalte;
create policy "Admin ändert Inhalte" on public.inhalte
  for update to authenticated
  using ((select public.ist_admin()))
  with check ((select public.ist_admin()));

drop policy if exists "Admin löscht Inhalte" on public.inhalte;
create policy "Admin löscht Inhalte" on public.inhalte
  for delete to authenticated
  using ((select public.ist_admin()));


-- ---------------------------------------------------------------------
-- 4) STARTINHALTE (nur wenn die Tabelle noch leer ist)
-- Ticker: die bisherigen Meldungen aus js/app.js.
-- FAQ: die Fragen aus kundenfragen.md, die beantwortet werden dürfen.
-- Banner: ein Beispiel als ENTWURF (noch nicht veröffentlicht).
-- ---------------------------------------------------------------------

insert into public.inhalte (art, titel, text, veroeffentlicht, reihenfolge)
select * from (values
  ('ticker', null, 'Tipp: Ohne Steuernummer AFM gibt es keinen Mietvertrag und kein Bankkonto', true, 10),
  ('ticker', null, 'Rentner: Das Formular S1 rechtzeitig vor dem Umzug bei der Krankenkasse anfragen', true, 20),
  ('ticker', null, 'Nach drei Monaten Aufenthalt: Anmeldebescheinigung für EU-Bürger beantragen', true, 30),
  ('ticker', null, 'Neu im Angebot: Notfall-Telefon für Behörde, Arzt und Vermieter', true, 40),
  ('ticker', null, 'Selbständige: Tätigkeit beim Finanzamt anmelden und bei e-ΕΦΚΑ versichern', true, 50),
  ('ticker', null, 'Wort des Tages: Καλημέρα – Kaliméra – Guten Morgen', true, 60),
  ('ticker', null, 'Hinweis: Dies sind Beispielmeldungen der Demo-Seite', true, 70),
  ('faq', 'Kommen Versandkosten dazu?',
   'Nein. Alle Preise sind Endpreise inkl. MwSt. Wir bieten persönliche Dienstleistungen an, deshalb gibt es keinen Versand.', true, 10),
  ('faq', 'Wie läuft das persönliche Erstgespräch ab?',
   '30 Minuten per Video für 39,00 €: Wir hören zu, sortieren Ihre Fragen und machen mit Ihnen einen Plan für die ersten Wochen in Griechenland.', true, 20),
  ('faq', 'Ich lerne die Wörter lieber allein – geht das?',
   'Ja. Die ersten Wörter finden Sie auf dieser Seite zum Anhören und Nachsprechen. Wer mehr Unterstützung möchte, bucht die „Sprachhilfe 3 Monate“.', true, 30),
  ('faq', 'Warum ist die Steuernummer AFM so wichtig?',
   'Ohne AFM gibt es in Griechenland keinen Mietvertrag und kein Bankkonto. Wir begleiten Sie zum Finanzamt und übersetzen vor Ort.', true, 40),
  ('faq', 'Bekomme ich bei Ihnen Steuer- oder Rechtsberatung?',
   'Nein. Wir begleiten, übersetzen und helfen beim Ausfüllen von Anträgen. Für Steuer- und Rechtsfragen wenden Sie sich bitte an eine Steuerberatung oder eine Kanzlei.', true, 50),
  ('faq', 'Kann ich mit einem Menschen sprechen?',
   'Ja, gern. Schreiben Sie uns über das Kontaktformular unten – jemand aus unserem Team antwortet per E-Mail.', true, 60),
  ('banner', 'Beispiel-Aktion',
   'Im Dezember: Persönliches Erstgespräch jetzt auch samstags (Beispieltext der Demo-Seite).', false, 10)
) as v(art, titel, text, veroeffentlicht, reihenfolge)
where not exists (select 1 from public.inhalte);


-- ---------------------------------------------------------------------
-- 5) TEST (nach dem Ausführen, einzeln markieren und ausführen)
-- ---------------------------------------------------------------------
-- Was sehen Besucher? (simuliert die Rolle "anon")
--   begin; set local role anon; select art, titel, text from public.inhalte order by art, reihenfolge; rollback;
-- Erwartung: 7 ticker, 6 faq, KEIN banner (der ist noch Entwurf).
