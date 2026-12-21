# Turning on the login and sync

Until these steps are done, the desk keeps records on each computer only, with no login.

Everyone signs in with an **ID and password**. You can use the same ID and password on the computer, the tablet and your phone. Supabase keeps the passwords. It stores them scrambled (hashed), never as plain text, and they are never written in this repository.

1. Create a free account at https://supabase.com. Then create a new project, for example `ustaad-desk`, and pick the Mumbai region.
2. In **SQL Editor → New query**:
   - paste all of `setup.sql`;
   - in the last line, change `your.email@example.com` to the login you will use;
   - press **Run**.
3. Go to **Authentication → Users → Add user → Create new user**:
   - enter the same login and a password of at least 10 characters;
   - tick **Auto Confirm User**;
   - press **Create user**.
4. Under **Authentication → Sign In / Providers**:
   - turn **off** "Allow new users to sign up", so nobody can make their own account;
   - leave the **Email** provider on, because that is what checks passwords.
5. Go to **Project Settings → API**. Copy the **Project URL** and the **anon public** key into `config.js`, or send them to Claude. Never use the `service_role` key.

## A short ID instead of an email

Supabase logins are email-shaped. You can still sign in with just a short ID, such as `ustaad`:

- put a made-up domain in `config.js`: `idDomain: 'ustaad.desk'`;
- create the user in step 3 as `ustaad@ustaad.desk`;
- list the same `ustaad@ustaad.desk` in `allowed_users`.

On the sign-in page you then type only `ustaad`. Typing a full email still works too. Note that with a made-up domain, Supabase cannot email you a reset link if you forget the password. See "Forgot the password" below for what to do then.

## Changing the password

- **From the desk:** press **Change password** at the top. Your other devices stay signed in; use the new password the next time they ask.
- **From Supabase:** go to Authentication → Users, open the user's menu (⋯) and choose the option to change the password.

## Forgot the password

Sign in to supabase.com and set a new password under Authentication → Users, as above.

## Adding or removing a staff member

- **Add:** create them under Authentication → Users, as in step 3. Then run:

  ```sql
  insert into public.allowed_users (email) values ('staff@ustaad.desk');
  ```

- **Remove:** run the command below and delete them under Authentication → Users. They lose access at once.

  ```sql
  delete from public.allowed_users where email = 'staff@ustaad.desk';
  ```

Both lists are needed. A login that exists in Authentication but is not in `allowed_users` can sign in to Supabase but sees no records, and the desk signs it straight out.

## Good to know

- Each device stays signed in, so you type the password once per device. Press **Sign out** on a shared or lost device's desk, or change the password.
- To move records made before the login, open the desk on the computer that has them and sign in. The Today tab offers **Upload to all devices**.
