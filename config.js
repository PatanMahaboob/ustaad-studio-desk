/* Studio desk settings. See LOGIN-GUIDE.md for changing IDs and passwords.

   1. deskLogins: the IDs and passwords used while Supabase is not set up.
      Passwords are not written here: each line holds a scrambled copy (hash)
      made with make-login.html. To add an ID, open make-login.html, fill it in
      and paste the line it gives you into the list below. To remove an ID,
      delete its line. The demo line is for trying the desk: replace it with your
      own and delete it.
      This lock keeps people out of the desk on this website, but the records
      themselves stay in each device's browser and do not sync. For sync, use 2.

   2. supabaseUrl and supabaseAnonKey (Supabase, Project Settings, API): when
      both are filled in, sign-in moves to Supabase and every device syncs;
      deskLogins are then ignored. The anon public key is meant to be public.
      Never put the service_role key here.

   3. idDomain (Supabase only) lets people type a short ID such as "owner":
      the desk turns it into "owner@<idDomain>". */
window.USTAAD_CONFIG = {
  deskLogins: [
    { id: 'demo@ustaad.desk', salt: '80a284a627f0f8baed4a7a6b', hash: '43bebd38aa6dcf9c2204428c3936b52b5cb3731468fd42cf9ab21bea8fc0d881' },
  ],

  supabaseUrl: '',
  supabaseAnonKey: '',
  idDomain: ''
};
