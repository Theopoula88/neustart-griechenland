-- =====================================================================
-- Neustart Ελλάδα – Startdaten (Tag 48)
-- NACH schema.sql ausführen. Darf MEHRFACH laufen:
-- vorhandene Einträge werden aktualisiert statt doppelt angelegt.
-- Produkte = die 8 Seiten in produkte/ (Name und Preis wie data-preis-cent).
-- Die Testbestellung ist ERFUNDEN.
-- =====================================================================

-- Zielgruppen (Kürzel wie data-gruppen im HTML)
insert into public.zielgruppen (kuerzel, bezeichnung) values
  ('auswanderer', 'Auswanderer'),
  ('rentner',     'Rentnerinnen und Rentner'),
  ('selbst',      'Selbständige')
on conflict (kuerzel) do update
  set bezeichnung = excluded.bezeichnung;

-- Produkte (slug = Dateiname in produkte/, Preis in Cent inkl. MwSt.)
insert into public.produkte (slug, name, beschreibung, preis_cent) values
  ('persoenliches-erstgespraech', 'Persönliches Erstgespräch',
   '30 Minuten per Video: Ihre Situation, Ihre Fragen, Ihr Plan für die ersten Wochen.', 3900),
  ('begleitung-steuernummer-afm', 'Begleitung: Steuernummer AFM',
   'Termin beim Finanzamt, Unterlagen vorbereiten, persönliche Begleitung und Übersetzung.', 8900),
  ('begleitung-amka-kep', 'Begleitung: AMKA beim KEP',
   'Wir gehen mit ins Bürgerbüro und klären alles vor Ort auf Griechisch.', 6900),
  ('anmeldung-eu-buerger', 'Anmeldung EU-Bürger',
   'Begleitung zur Ausländerabteilung der Polizei für die Anmeldebescheinigung.', 9900),
  ('sprachhilfe-3-monate', 'Sprachhilfe 3 Monate',
   'Jede Woche eine Stunde: Alltag, Einkaufen, Arzt und Behörde – mit Wortlisten zum Üben.', 17900),
  ('rentner-startpaket', 'Rentner-Startpaket',
   'S1-Formular, AMKA, Bankkonto und Hilfe bei der Suche nach einem Hausarzt.', 29900),
  ('selbstaendigen-startpaket', 'Selbständigen-Startpaket',
   'Anmeldung beim Finanzamt, Versicherung e-ΕΦΚΑ und Kontakt zu einem Steuerberater.', 34900),
  ('notfall-telefon', 'Notfall-Telefon (1 Monat)',
   'Wenn es beim Amt, Arzt oder Vermieter klemmt: Wir übersetzen am Telefon.', 4900)
on conflict (slug) do update
  set name         = excluded.name,
      beschreibung = excluded.beschreibung,
      preis_cent   = excluded.preis_cent;

-- Welches Angebot passt zu welcher Zielgruppe (wie data-gruppen in index.html)
insert into public.produkt_zielgruppen (produkt_id, zielgruppe_id)
select p.produkt_id, z.zielgruppe_id
from public.produkte p
join public.zielgruppen z on
  case p.slug
    when 'rentner-startpaket'        then z.kuerzel = 'rentner'
    when 'selbstaendigen-startpaket' then z.kuerzel = 'selbst'
    else true                                    -- alle anderen: für alle drei
  end
on conflict do nothing;

-- Eine ERFUNDENE Gast-Bestellung (ohne Konto), nur einmal anlegen.
-- Damit testen wir: Besucher und fremde Kunden dürfen sie NICHT sehen.
with neue_bestellung as (
  insert into public.bestellungen
    (rechnung_name, rechnung_email, rechnung_strasse, rechnung_plz, rechnung_ort, rechnung_land, notiz)
  select 'Mira Testmann', 'mira.testmann@example.org', 'Musterweg 12a', '01067', 'Dresden', 'DE',
         'Bitte vormittags'
  where not exists (
    select 1 from public.bestellungen where rechnung_email = 'mira.testmann@example.org'
  )
  returning bestellung_id
)
insert into public.bestellpositionen
  (bestellung_id, produkt_id, menge, einzelpreis_cent, produktname, mwst_satz_prozent)
select b.bestellung_id, p.produkt_id, 1, p.preis_cent, p.name, p.mwst_satz_prozent
from neue_bestellung b
join public.produkte p on p.slug = 'begleitung-steuernummer-afm';

-- Kontrolle: erwartet 3 / 8 / 20 / 1 / 1
-- (Zuordnungen: 6 Angebote × 3 Gruppen + 2 Startpakete × 1 Gruppe = 20)
select
  (select count(*) from public.zielgruppen)         as zielgruppen,
  (select count(*) from public.produkte)            as produkte,
  (select count(*) from public.produkt_zielgruppen) as zuordnungen,
  (select count(*) from public.bestellungen)        as bestellungen,
  (select count(*) from public.bestellpositionen)   as positionen;
