-- =====================================================================
-- Test: Was darf ein BESUCHER (nicht angemeldet, Rolle "anon") sehen?
-- Im SQL Editor ausführen. "rollback" macht alles rückgängig.
-- =====================================================================

begin;
set local role anon;   -- ab hier verhalten wir uns wie ein Besucher der Website

select 'produkte'            as tabelle, count(*) as sichtbar, '8 erwartet' as soll from public.produkte
union all
select 'zielgruppen',         count(*), '3 erwartet'  from public.zielgruppen
union all
select 'produkt_zielgruppen', count(*), '20 erwartet' from public.produkt_zielgruppen;

rollback;


-- ---------------------------------------------------------------------
-- Diese Zeilen EINZELN ausführen (Zeile markieren → Run).
-- Erwartet: jedes Mal ein FEHLER "permission denied".
-- Ein Fehler ist hier das GUTE Ergebnis: Der Besucher kommt nicht ran.
-- ---------------------------------------------------------------------

-- begin; set local role anon; select * from public.profiles;              rollback;
-- begin; set local role anon; select * from public.bestellungen;          rollback;
-- begin; set local role anon; select * from public.bestellpositionen;     rollback;
-- begin; set local role anon; update public.produkte set preis_cent = 1;  rollback;
-- begin; set local role anon; delete from public.produkte;                rollback;
