/* Studio desk settings.
   Leave both values empty to keep records on this computer only (no login).
   Fill them in from Supabase (Project Settings, API) to turn on the login and
   keep every device in sync. The anon public key is meant to be public: the
   database rules in setup.sql decide who can read or change records.
   Never put the service_role key here. */
window.USTAAD_CONFIG = {
  supabaseUrl: '',
  supabaseAnonKey: ''
};
