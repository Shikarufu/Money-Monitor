window.SUPABASE_CONFIG = {
  url: "https://tdllrtbtoweottvghsdh.supabase.co",
  anonKey: "sb_publishable_7xlQkrh8-adMKWU-6v2qkg_jGQXkWat"
};

window.sb = window.supabase.createClient(
  window.SUPABASE_CONFIG.url,
  window.SUPABASE_CONFIG.anonKey
);