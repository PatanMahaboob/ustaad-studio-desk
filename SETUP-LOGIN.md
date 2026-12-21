# Turning on the login and sync

Until these steps are done, the desk keeps records on each computer only, with no login.

1. Create a free account at https://supabase.com and a new project (for example `ustaad-desk`). Pick the Mumbai region.
2. **SQL Editor → New query**: paste all of `setup.sql`, change `your.email@example.com` in the last line to your email, and press **Run**.
3. **Authentication → Users → Add user → Send invitation**: add the same email. Only emails added here *and* listed in `allowed_users` can sign in.
4. **Authentication → URL Configuration**: set **Site URL** to the desk's address (for example `https://patanmahaboob.github.io/ustaad-studio-desk/`) and add the same address under **Redirect URLs**.
5. Optional, so you can sign in with a code as well as the link: **Authentication → Emails → Magic Link**, add `Your code: {{ .Token }}` to the message and save.
6. **Project Settings → API**: copy the **Project URL** and the **anon public** key into `config.js` (or send them to Claude). Never use the `service_role` key.

## Adding or removing a staff member

- Add: run `insert into public.allowed_users (email) values ('staff@example.com');` and add them under Authentication → Users.
- Remove: run `delete from public.allowed_users where email = 'staff@example.com';` and delete them under Authentication → Users. They lose access at once.

## Good to know

- Each device stays signed in, so you sign in once per device.
- Supabase's built-in email sends only a few sign-in emails per hour. If you need more, connect your own email service under Authentication → Emails → SMTP.
- Moving records made before the login: open the desk on the computer that has them and sign in. The Today tab offers **Upload to all devices**.
