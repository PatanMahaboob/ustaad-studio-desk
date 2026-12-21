# Desk logins: change your ID and password, or add another

The desk is at https://patanmahaboob.github.io/ustaad-studio-desk/

There are two ways the login can work. This guide covers both.

- **Now (desk lock):** the IDs and passwords are listed in `config.js` in this repository. One change on GitHub updates every device within about a minute.
- **Later (Supabase, with sync):** once Supabase is set up (see [SETUP-LOGIN.md](SETUP-LOGIN.md)), the IDs and passwords live in Supabase instead.

The demo login is for trying the desk. Replace it with your own (part A) before you put real customer details in.

| | |
|---|---|
| ID | `demo@ustaad.desk` |
| Password | `Ustaad@Demo2026` |

## Remember me

**Remember me** is the tick on the sign-in page.

- **Ticked:** the device stays signed in for 30 days and remembers your ID, so you only type the password about once a month.
- **Not ticked:** you are signed out when the browser is closed. Use this on a shared or borrowed device.

**Sign out** (top right) ends the sign-in on that device at once.

---

## A. Desk lock (now)

Passwords are never written in `config.js`. Each login is one line holding the ID and a scrambled copy of the password (a hash). The **Make a desk login** page makes that line for you.

### Change the ID or password, or add another login

1. Open the Make a desk login page: https://patanmahaboob.github.io/ustaad-studio-desk/make-login.html
2. Type the ID you want, such as `owner@ustaad.desk` or `ravi`. Then type the password twice and press **Make the line**.
3. Press **Copy line**.
4. On GitHub, open https://github.com/PatanMahaboob/ustaad-studio-desk/blob/main/config.js and press the **pencil** icon (Edit this file).
5. Paste the line inside the `deskLogins: [ ... ]` list:
   - to **add** a login, paste it as a new line under the others;
   - to **change** a login, delete that login's old line and paste the new one in its place.
6. Press **Commit changes…**, then **Commit changes** again.
7. Wait about a minute and reload the desk.

It looks like this with two logins:

```js
  deskLogins: [
    { id: 'owner@ustaad.desk', salt: '…', hash: '…' },
    { id: 'ravi', salt: '…', hash: '…' },
  ],
```

Each line must end with a comma. Keep the quote marks exactly as the page made them.

### Remove a login (including the demo)

Delete its line from `deskLogins` and commit, as in steps 4 to 6.

- A device that was signed in with that login is signed out the next time the desk is opened.
- A changed password also signs out every device that used the old one.

### Forgot the password

Make a new line for the same ID and replace the old line. Nobody can read the old password back, not even from the hash.

### Good to know

- Use passwords of 12 or more characters that are not used anywhere else. `config.js` is public, so a short or common password could be guessed from its hash.
- The desk lock keeps people out of the desk. The records still stay in each device's own browser and do not sync between devices, so keep taking the daily Excel backup.

---

## B. Supabase (after setup, with sync)

Once `supabaseUrl` and `supabaseAnonKey` are filled in, `deskLogins` is no longer used. Log in to https://supabase.com and open your project.

### Change your password

- **From the desk:** press **Change password** at the top. Type the new password twice and save.
- **From Supabase:** go to **Authentication → Users**, open the user's ⋯ menu and set a new password. Use this one if you forgot the password.

### Change your ID

1. Add the new ID as a new login (next section).
2. Sign in with it and check that the records are there.
3. Remove the old ID.

The records belong to the studio, not to a login, so nothing is lost.

### Add another login

1. Go to **Authentication → Users → Add user → Create new user**.
   - Enter the ID as an email, such as `ravi@ustaad.desk`, and a password.
   - Tick **Auto Confirm User**.
   - Press **Create user**.
2. Go to **SQL Editor → New query**, run this and press **Run**:

   ```sql
   insert into public.allowed_users (email) values ('ravi@ustaad.desk');
   ```

   Write the ID in lower case.

If `idDomain` in `config.js` is `ustaad.desk`, that person can type just `ravi` on the sign-in page.

### Remove a login

1. Run this in **SQL Editor**:

   ```sql
   delete from public.allowed_users where email = 'ravi@ustaad.desk';
   ```

2. Delete the user under **Authentication → Users**.

They lose access at once, on every device.
