-- =====================================================================
-- EINMALIG ausführen, VOR schema.sql – danach nie wieder.
--
-- Löscht den ersten Entwurf von heute Vormittag (Tabellen "profile",
-- "kunden" usw. mit anderem Aufbau). Darin stehen nur erfundene
-- Testdaten. Benutzerkonten (auth.users) bleiben unberührt.
-- =====================================================================

drop trigger  if exists bei_registrierung_profil_anlegen on auth.users;
drop function if exists public.neues_profil_anlegen();

drop table if exists public.bestellpositionen   cascade;
drop table if exists public.bestellungen        cascade;
drop table if exists public.produkt_zielgruppen cascade;
drop table if exists public.zielgruppen         cascade;
drop table if exists public.produkte            cascade;
drop table if exists public.kunden              cascade;
drop table if exists public.profile             cascade;

drop function if exists public.ist_admin();
