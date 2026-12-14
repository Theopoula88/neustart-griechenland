-- =====================================================================
-- Neustart Ελλάδα – Statistik (Tag 49)
-- Grundlage: datenmodell.md (Tabelle "ereignisse") und implementierungsplan.md
--
-- Im Supabase SQL Editor ausführen – NACH schema.sql. Darf MEHRFACH laufen:
-- vorhandene Ereignisse bleiben erhalten, Rechte und Regeln werden neu gesetzt.
--
-- Gezählt wird nur nach Einwilligung im Banner (das regelt die Website).
-- Gespeichert wird KEIN Name, KEINE E-Mail, KEINE IP-Adresse – nur eine
-- zufällige Besuchs-Nummer pro Browser-Tab. Nach 30 Tagen wird gelöscht.
-- =====================================================================


-- ---------------------------------------------------------------------
-- 1) TABELLE
-- Die Prüfregeln (check) sind der Schutz vor Unsinn und Missbrauch:
-- nur bekannte Ereignisnamen, nur Seiten in der Form "name.html",
-- nur echte Produkte, nur sinnvolle Beträge.
-- ---------------------------------------------------------------------

create table if not exists public.ereignisse (
  ereignis_id  bigint generated always as identity primary key,
  name         text not null check (name in (
                 'page_view', 'view_item', 'add_to_cart', 'remove_from_cart',
                 'view_cart', 'generate_lead', 'sign_up', 'login')),
  seite        text not null check (char_length(seite) <= 100
                 and seite ~ '^(produkte/)?[a-z0-9-]+\.html$'),   -- z. B. produkte/rentner-startpaket.html
  produkt_slug text references public.produkte (slug)
                 on update cascade on delete set null,           -- nur Produkte, die es gibt
  wert_cent    integer check (wert_cent between 0 and 1000000),  -- 0 bis 10.000 €, in Cent
  sitzung_id   uuid not null,                                    -- zufällige Besuchs-Nummer
  erstellt_am  timestamptz not null default now()                -- setzt immer die Datenbank
);

create index if not exists ereignisse_erstellt_am_idx  on public.ereignisse (erstellt_am);
create index if not exists ereignisse_produkt_slug_idx on public.ereignisse (produkt_slug);


-- ---------------------------------------------------------------------
-- 2) RECHTE (grant)
-- Erst alles wegnehmen, dann genau das erlauben, was gebraucht wird.
-- Eintragen dürfen Besucher nur diese 5 Spalten – NICHT ereignis_id
-- und NICHT erstellt_am. Ändern darf niemand.
-- Löschen darf nur der Admin (Tag 56), z. B. um Testklicks vor einer
-- Präsentation zu entfernen. Alte Ereignisse löscht weiter der Zeitplan.
-- ---------------------------------------------------------------------

revoke all on public.ereignisse from anon, authenticated;

grant insert (name, seite, produkt_slug, wert_cent, sitzung_id)
  on public.ereignisse to anon, authenticated;

grant select on public.ereignisse to authenticated;   -- RLS lässt davon nur den Admin durch
grant delete on public.ereignisse to authenticated;   -- RLS lässt davon nur den Admin durch


-- ---------------------------------------------------------------------
-- 3) ROW LEVEL SECURITY
-- ---------------------------------------------------------------------

alter table public.ereignisse enable row level security;

-- Besucher (nicht angemeldet) dürfen eintragen. Was erlaubt ist,
-- prüfen die Regeln der Tabelle (Abschnitt 1).
drop policy if exists "Besucher tragen Ereignisse ein" on public.ereignisse;
create policy "Besucher tragen Ereignisse ein" on public.ereignisse
  for insert to anon
  with check (true);

-- Angemeldete Kunden dürfen eintragen – der Admin NICHT (zählt sich nicht selbst).
drop policy if exists "Kunden tragen Ereignisse ein" on public.ereignisse;
create policy "Kunden tragen Ereignisse ein" on public.ereignisse
  for insert to authenticated
  with check (not (select public.ist_admin()));

-- Lesen darf nur der Admin.
drop policy if exists "Admin liest Ereignisse" on public.ereignisse;
create policy "Admin liest Ereignisse" on public.ereignisse
  for select to authenticated
  using ((select public.ist_admin()));

-- Löschen darf nur der Admin (Tag 56). Besucher und Kunden haben gar
-- kein Löschrecht (kein grant), und RLS lässt nur den Admin durch.
drop policy if exists "Admin löscht Ereignisse" on public.ereignisse;
create policy "Admin löscht Ereignisse" on public.ereignisse
  for delete to authenticated
  using ((select public.ist_admin()));


-- ---------------------------------------------------------------------
-- 4) AUSWERTUNG: Funktion statistik(tage)
-- Rechnet Besuche, Seitenaufrufe, Trichter und Top-Angebote der letzten
-- 1 bis 30 Tage aus, dazu Besuche und Warenkorb pro Tag (Diagramm). "security invoker" = sie läuft mit den Rechten der
-- Person, die sie aufruft: Für alle außer dem Admin sind alle Zahlen 0.
-- Die Website ruft sie auf mit: POST /rest/v1/rpc/statistik {"tage": 7}
-- ---------------------------------------------------------------------

create or replace function public.statistik(tage integer default 30)
returns json
language sql
stable
security invoker
set search_path = ''
as $$
  with zeitraum as (
    select least(greatest(coalesce(tage, 30), 1), 30) as t
  ),
  e as (
    select ev.*
    from public.ereignisse ev, zeitraum
    where ev.erstellt_am >= now() - make_interval(days => zeitraum.t)
  )
  select json_build_object(
    'tage',          (select t from zeitraum),
    'besuche',       (select count(distinct sitzung_id) from e),
    'seitenaufrufe', (select count(*) from e where name = 'page_view'),
    'ereignisse',    (select count(*) from e),
    -- Trichter: Wie viele Besuche haben diesen Schritt erreicht?
    'trichter', json_build_array(
      json_build_object('schritt', 'Besuch',              'besuche', (select count(distinct sitzung_id) from e)),
      json_build_object('schritt', 'Produkt angesehen',   'besuche', (select count(distinct sitzung_id) from e where name = 'view_item')),
      json_build_object('schritt', 'In den Warenkorb',    'besuche', (select count(distinct sitzung_id) from e where name = 'add_to_cart')),
      json_build_object('schritt', 'Warenkorb angesehen', 'besuche', (select count(distinct sitzung_id) from e where name = 'view_cart')),
      json_build_object('schritt', 'Demo-Anfrage',        'besuche', (select count(distinct sitzung_id) from e where name = 'generate_lead'))
    ),
    -- Abbruch im Warenkorb (Tag 56): Besuche, die etwas in den Warenkorb
    -- gelegt, aber KEINE Demo-Anfrage abgeschickt haben. Quote = Anteil
    -- davon an allen Besuchen mit Warenkorb (0 bis 1; null = keine Daten).
    'abbruch_warenkorb', (
      select json_build_object(
        'im_warenkorb', count(*),
        'abgebrochen',  count(*) filter (where not k.anfrage),
        'quote',        round((count(*) filter (where not k.anfrage))::numeric / nullif(count(*), 0), 3))
      from (select sitzung_id,
                   bool_or(name = 'generate_lead') as anfrage
            from e
            group by sitzung_id
            having bool_or(name = 'add_to_cart')) k
    ),
    -- Anzahl je Ereignisname (zum Nachzählen)
    'je_ereignis', (select coalesce(json_object_agg(name, anzahl), '{}'::json)
                    from (select name, count(*) as anzahl from e group by name) x),
    -- Top-Angebote: angesehen und in den Warenkorb gelegt
    'angebote', (select coalesce(json_agg(a order by a.warenkorb desc, a.angesehen desc), '[]'::json)
                 from (select p.name,
                              count(*) filter (where e.name = 'view_item')   as angesehen,
                              count(*) filter (where e.name = 'add_to_cart') as warenkorb
                       from e join public.produkte p on p.slug = e.produkt_slug
                       group by p.name) a),
    -- Pro Tag (für das Diagramm im Dashboard): jeder Tag des Zeitraums,
    -- auch Tage ohne Besuche (dann 0). Tage nach deutscher Zeit.
    'pro_tag', (select json_agg(json_build_object(
                         'tag',       t.tag,
                         'besuche',   coalesce(x.besuche, 0),
                         'warenkorb', coalesce(x.warenkorb, 0)) order by t.tag)
                from (select g::date as tag
                      from zeitraum,
                           generate_series((now() at time zone 'Europe/Berlin')::date - (zeitraum.t - 1),
                                           (now() at time zone 'Europe/Berlin')::date,
                                           interval '1 day') g) t
                left join (select (erstellt_am at time zone 'Europe/Berlin')::date as tag,
                                  count(distinct sitzung_id) as besuche,
                                  count(distinct sitzung_id) filter (where name = 'add_to_cart') as warenkorb
                           from e group by 1) x on x.tag = t.tag),
    'stand', now()
  );
$$;

revoke execute on function public.statistik(integer) from public, anon;
grant  execute on function public.statistik(integer) to authenticated;


-- ---------------------------------------------------------------------
-- 5) NACH 30 TAGEN LÖSCHEN (Zeitplan mit pg_cron)
-- Jede Nacht um 03:17 Uhr (UTC) werden alte Ereignisse gelöscht.
-- cron.schedule mit demselben Namen ersetzt den alten Eintrag –
-- deshalb darf auch dieser Teil mehrfach laufen.
-- Falls hier ein Fehler kommt: in Supabase unter Integrations → Cron
-- die Erweiterung einschalten und nur diesen Abschnitt erneut ausführen.
-- ---------------------------------------------------------------------

create extension if not exists pg_cron with schema pg_catalog;

select cron.schedule(
  'ereignisse-nach-30-tagen-loeschen',
  '17 3 * * *',
  $$ delete from public.ereignisse where erstellt_am < now() - interval '30 days' $$
);


-- ---------------------------------------------------------------------
-- Kontrolle: Zeitplan da?
-- Erwartet: zeitplan = 1. ereignisse = beim ersten Lauf 0, später die Anzahl
-- der bisher gezählten Ereignisse (sie bleiben beim erneuten Ausführen erhalten).
-- ---------------------------------------------------------------------

select
  (select count(*) from public.ereignisse) as ereignisse,
  (select count(*) from cron.job where jobname = 'ereignisse-nach-30-tagen-loeschen') as zeitplan;
