/* Studio desk settings.
   Leave supabaseUrl and supabaseAnonKey empty to keep records on this computer
   only (no login). Fill them in from Supabase (Project Settings, API) to turn on
   the ID and password login and keep every device in sync. The anon public key
   is meant to be public: the database rules in setup.sql decide who can read or
   change records. Never put the service_role key here.

   idDomain lets people sign in with a short ID such as "owner" instead of a full
   email: the desk turns "owner" into "owner@<idDomain>". Create the user in
   Supabase with that full address. Leave it empty to sign in with email addresses. */
window.USTAAD_CONFIG = {
  supabaseUrl: '',
  supabaseAnonKey: '',
  idDomain: ''
};
