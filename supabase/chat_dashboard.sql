-- =====================================================================
-- Tag 54, Teil C: Chatbot-Bereich im Admin-Dashboard
--
-- Im Supabase SQL Editor ausführen (New query > einfügen > Run) – NACH
-- chat_protokoll.sql und tag54_kontaktformular.sql. Darf MEHRFACH laufen.
--
-- Wer sieht was?
--   Besucher (anon):        nichts – keine Rechte auf Tabelle und Funktion.
--   Kunde (authenticated):  Rechte ja, aber RLS und die Prüfung in der
--                           Funktion lassen nur den Admin durch -> Fehler 403.
--   Admin:                  Kennzahlen (Tokens, Kosten, Status, Seite …).
--   Frage- und Antworttexte gibt es auch für den Admin NICHT über die Website
--   (Spalten frage/antwort sind nicht freigegeben). Die stehen nur im
--   Supabase-Dashboard (Table Editor).
-- =====================================================================


-- ---------------------------------------------------------------------
-- 0) Sicherheitshalber: Spalte "aktion" (falls tag54_kontaktformular.sql fehlt)
-- ---------------------------------------------------------------------
alter table public.chat_protokoll add column if not exists aktion text
  check (aktion in ('keine', 'kontaktformular'));


-- ---------------------------------------------------------------------
-- 1) RECHTE: angemeldete Nutzer dürfen nur die Kennzahl-Spalten lesen
--    (RLS unten lässt davon nur den Admin durch). Keine Texte.
-- ---------------------------------------------------------------------
revoke all on public.chat_protokoll from anon, authenticated;
grant select (id, erstellt_am, gespraech_id, frage_nr, modell, regel_version,
              tokens_eingabe, tokens_ausgabe, tokens_cache_lesen, tokens_cache_schreiben,
              kosten_usd, status, fehlercode, antwortzeit_ms, seite, geraet, aktion)
  on public.chat_protokoll to authenticated;


-- ---------------------------------------------------------------------
-- 2) ROW LEVEL SECURITY: nur der Admin liest Zeilen
-- ---------------------------------------------------------------------
alter table public.chat_protokoll enable row level security;

drop policy if exists "Admin liest Chat-Protokoll" on public.chat_protokoll;
create policy "Admin liest Chat-Protokoll" on public.chat_protokoll
  for select to authenticated
  using ((select public.ist_admin()));


-- ---------------------------------------------------------------------
-- 3) AUSWERTUNG: Funktion chat_auswertung(tage)
--    "security invoker" = läuft mit den Rechten der aufrufenden Person.
--    Zusätzlich prüft sie selbst: kein Admin -> Fehler (keine Nullen).
--    Die Website ruft sie auf mit: POST /rest/v1/rpc/chat_auswertung {"tage": 30}
--    Tage und Monate nach deutscher Zeit, Kosten in US-Dollar.
-- ---------------------------------------------------------------------

create or replace function public.chat_auswertung(tage integer default 30)
returns json
language plpgsql
stable
security invoker
set search_path = ''
as $$
declare
  t        integer := least(greatest(coalesce(tage, 30), 1), 90);
  heute    date    := (now() at time zone 'Europe/Berlin')::date;
  monat    date    := date_trunc('month', heute)::date;
  tage_im_monat integer := extract(day from (date_trunc('month', heute) + interval '1 month - 1 day'))::integer;
  tag_nr   integer := extract(day from heute)::integer;
  ergebnis json;
begin
  if not coalesce(public.ist_admin(), false) then
    raise exception 'Nur für Admins' using errcode = '42501';   -- wird zu Status 403
  end if;

  with p as (
    -- Spalten einzeln: frage/antwort sind für die Website nicht freigegeben
    select erstellt_am, gespraech_id, modell, regel_version,
           tokens_eingabe, tokens_ausgabe, tokens_cache_lesen, tokens_cache_schreiben,
           kosten_usd, status, fehlercode, antwortzeit_ms, seite, geraet, aktion,
           (erstellt_am at time zone 'Europe/Berlin')::date as tag
    from public.chat_protokoll
  ),
  z as (select * from p where tag > heute - t),          -- gewählter Zeitraum
  gespraeche as (
    select gespraech_id, count(*) as antworten, sum(coalesce(kosten_usd, 0)) as kosten,
           min(erstellt_am) as beginn, min(seite) as seite
    from z group by gespraech_id
  )
  select json_build_object(
    'tage',            t,
    'stand',           now(),
    -- 1) Kosten heute und im Monat, mit Hochrechnung
    'kosten_heute',    (select coalesce(sum(kosten_usd), 0) from p where tag = heute),
    'kosten_monat',    (select coalesce(sum(kosten_usd), 0) from p where tag >= monat),
    'hochrechnung_monat', (select coalesce(sum(kosten_usd), 0) from p where tag >= monat) / tag_nr * tage_im_monat,
    -- Zeitraum
    'antworten',       (select count(*) from z),
    'gespraeche',      (select count(*) from gespraeche),
    'kosten',          (select coalesce(sum(kosten_usd), 0) from z),
    -- 2) Kosten je Gespräch
    'kosten_je_gespraech', (select coalesce(avg(kosten), 0) from gespraeche),
    'teuerste', (select coalesce(json_agg(x), '[]'::json) from (
                   select left(gespraech_id::text, 8) as id, antworten, kosten, beginn, seite
                   from gespraeche order by kosten desc limit 5) x),
    -- 3) Tokens getrennt
    'tokens', json_build_object(
       'eingabe',        (select coalesce(sum(tokens_eingabe), 0) from z),
       'ausgabe',        (select coalesce(sum(tokens_ausgabe), 0) from z),
       'cache_lesen',    (select coalesce(sum(tokens_cache_lesen), 0) from z),
       'cache_schreiben',(select coalesce(sum(tokens_cache_schreiben), 0) from z)),
    -- 4) Nutzung je Tag (jeder Tag, auch ohne Fragen), Seiten und Geräte
    'pro_tag', (select json_agg(json_build_object(
                   'tag', d.tag, 'antworten', coalesce(x.antworten, 0),
                   'kosten', coalesce(x.kosten, 0), 'fehler', coalesce(x.fehler, 0)) order by d.tag)
                from (select g::date as tag from generate_series(heute - (t - 1), heute, interval '1 day') g) d
                left join (select tag, count(*) as antworten, sum(coalesce(kosten_usd, 0)) as kosten,
                                  count(*) filter (where status <> 'ok') as fehler
                           from z group by tag) x on x.tag = d.tag),
    'seiten',  (select coalesce(json_agg(x), '[]'::json) from (
                  select coalesce(seite, '(unbekannt)') as seite, count(*) as antworten
                  from z group by 1 order by 2 desc limit 8) x),
    'geraete', (select coalesce(json_object_agg(coalesce(geraet, 'unbekannt'), anzahl), '{}'::json)
                from (select geraet, count(*) as anzahl from z group by geraet) x),
    'antwortzeit_ms', (select coalesce(round(avg(antwortzeit_ms)), 0) from z where status <> 'fehler'),
    -- 5) Fehler und Ablehnungen
    'je_status', (select coalesce(json_object_agg(status, anzahl), '{}'::json)
                  from (select status, count(*) as anzahl from z group by status) x),
    'fehlercodes', (select coalesce(json_object_agg(fehlercode, anzahl), '{}'::json)
                    from (select fehlercode, count(*) as anzahl from z where fehlercode is not null group by fehlercode) x),
    'letzte_fehler', (select coalesce(json_agg(x), '[]'::json) from (
                        select erstellt_am, status, fehlercode, seite from z
                        where status <> 'ok' or fehlercode is not null
                        order by erstellt_am desc limit 5) x),
    'formular_angeboten', (select count(*) from z where aktion = 'kontaktformular'),
    -- 6) Kosten je Modell und Fassung der Anweisung
    'je_version', (select coalesce(json_agg(x order by x.regel_version desc), '[]'::json) from (
                     select modell, regel_version, count(*) as antworten,
                            sum(coalesce(kosten_usd, 0)) as kosten,
                            avg(coalesce(kosten_usd, 0)) as kosten_je_antwort
                     from z group by modell, regel_version) x)
  ) into ergebnis;

  return ergebnis;
end;
$$;

revoke execute on function public.chat_auswertung(integer) from public, anon;
grant  execute on function public.chat_auswertung(integer) to authenticated;


-- ---------------------------------------------------------------------
-- Kontrolle im SQL Editor (läuft hier als Postgres, nicht als Admin):
-- erwartet: policy = 1, funktion = 1
-- ---------------------------------------------------------------------
select
  (select count(*) from pg_policies where tablename = 'chat_protokoll' and policyname = 'Admin liest Chat-Protokoll') as policy,
  (select count(*) from pg_proc where proname = 'chat_auswertung') as funktion;
