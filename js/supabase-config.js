/* ===== Verbindung zur Datenbank (Supabase) =====
   Hier stehen NUR die zwei öffentlichen Angaben aus Supabase:
   Project Settings → Data API (Project URL) und → API Keys (Publishable key).

   Der Publishable Key ist dafür gemacht, im Browser zu stehen. Jeder Besucher
   kann ihn sehen – geschützt sind die Daten durch die Rechte (grant) und RLS
   in der Datenbank (siehe supabase/schema.sql).

   NIEMALS hier eintragen: den Secret Key (sb_secret_…) oder service_role.
   Der umgeht alle Regeln und gehört nie in die Website oder auf GitHub. */
window.SUPABASE_KONFIG = {
  url: "https://lfphrzfkulmgrskhwycy.supabase.co",                // ohne /rest/v1/ am Ende
  publishableKey: "sb_publishable_wiYA1OoRNXlo8_ZdQhTSug_HmrVsHzi" // beginnt mit "sb_publishable_"
};
