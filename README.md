# Ustaad Auto Spec studio desk

The staff dashboard for the Ustaad Auto Spec detailing studio: stock audits, job orders, billing with GST, customer records and next-visit vouchers. Each order status (Received, In progress, Completed, Delivered) has a ready-written WhatsApp or SMS message for the customer.

It is a static page with no build step and no server. Records are kept in the browser of the computer it is opened on; nothing is sent anywhere. So:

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
