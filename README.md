# Ustaad Auto Spec studio desk

The staff dashboard for the Ustaad Auto Spec detailing studio: stock audits, job orders, billing with GST, customer records and next-visit vouchers. Each order status (Received, In progress, Completed, Delivered) has a ready-written WhatsApp or SMS message for the customer.

**Logins:** see [LOGIN-GUIDE.md](LOGIN-GUIDE.md) to change the ID and password or add another login. Until Supabase is set up, the desk is locked with the IDs listed in `config.js` (made with `make-login.html`).

It is a static page with no build step and no server of its own. It works in one of two ways:

- **With login and sync (recommended):** records are kept in a Supabase database, staff sign in with an ID and password, only the logins you allow can see anything, and every device sees the same records live. Follow [SETUP-LOGIN.md](SETUP-LOGIN.md) once; the database rules are in [setup.sql](setup.sql) and the two connection values go in [config.js](config.js).
- **Without it** (while `config.js` is empty): records are kept in the browser of the computer it is opened on and nothing is sent anywhere. In that case:

- always use it on the same computer and the same browser;
- take a backup every day from the Today tab: one Excel file, `ustaad-backup-YYYY-MM-DD.xlsx`, with a sheet each for stock, orders, billing, bill items, customers and vouchers, and keep it on a pen drive;
- clearing the browser's site data deletes the records, so restore from the latest backup if that happens (Restore from backup on the Today tab).

To run it locally:

```
python3 -m http.server 8000
```

then open http://localhost:8000.

## Credits

- SheetJS xlsx 0.18.5 (Apache 2.0), vendored in `js/` for the Excel backup.
- supabase-js 2.119.2 (MIT), vendored in `js/` for the login and sync.
