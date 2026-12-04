-- =====================================================================
-- Test: Rechte der Tabelle "ereignisse" (Statistik, Tag 49)
-- Im SQL Editor ausführen. "rollback" macht alles rückgängig –
-- es bleibt KEIN Test-Ereignis in der Tabelle.
-- =====================================================================

-- 1) Ein Besucher darf ein gültiges Ereignis EINTRAGEN.
--    Erwartet: "Success. No rows returned" (kein Fehler).
begin;
set local role anon;   -- ab hier verhalten wir uns wie ein Besucher der Website
insert into public.ereignisse (name, seite, produkt_slug, wert_cent, sitzung_id)
values ('add_to_cart', 'produkte/rentner-startpaket.html', 'rentner-startpaket', 29900, gen_random_uuid());
rollback;


-- ---------------------------------------------------------------------
-- 2) Diese Zeilen EINZELN ausführen (Zeile markieren → Run).
--    Erwartet: jedes Mal ein FEHLER.
--    Ein Fehler ist hier das GUTE Ergebnis: Die Datenbank schützt sich.
-- ---------------------------------------------------------------------

-- Besucher LIEST die Statistik → "permission denied"
-- begin; set local role anon; select * from public.ereignisse; rollback;

-- Besucher ruft die Auswertung auf → "permission denied for function statistik"
-- begin; set local role anon; select public.statistik(30); rollback;

-- Besucher ÄNDERT oder LÖSCHT → "permission denied"
-- begin; set local role anon; update public.ereignisse set name = 'login'; rollback;
-- begin; set local role anon; delete from public.ereignisse; rollback;

-- Erfundener Ereignisname → "violates check constraint"
-- begin; set local role anon; insert into public.ereignisse (name, seite, sitzung_id) values ('hack', 'index.html', gen_random_uuid()); rollback;

-- Fremde Seite / Adresse statt Dateiname → "violates check constraint"
-- begin; set local role anon; insert into public.ereignisse (name, seite, sitzung_id) values ('page_view', 'https://example.org/x', gen_random_uuid()); rollback;

-- Produkt, das es nicht gibt → "violates foreign key constraint"
-- begin; set local role anon; insert into public.ereignisse (name, seite, produkt_slug, sitzung_id) values ('view_item', 'index.html', 'gibt-es-nicht', gen_random_uuid()); rollback;

-- Zeitpunkt selbst setzen (z. B. in die Zukunft) → "permission denied"
-- begin; set local role anon; insert into public.ereignisse (name, seite, sitzung_id, erstellt_am) values ('page_view', 'index.html', gen_random_uuid(), now() + interval '1 year'); rollback;
