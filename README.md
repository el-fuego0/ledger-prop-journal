# Ledger — Prop Trading Journal (Phone-only v3)

A phone-first installable PWA for recording prop-firm accounts and trades.

## Storage
- Accounts, trades and screenshots are stored locally in this phone's IndexedDB database.
- No cloud database, login, Firebase, Supabase, Google Drive or remote sync.
- Screenshots are resized/compressed before storage and can be viewed later by opening the saved trade and tapping a thumbnail.
- Trade and account deletion are available in the app. Deleting an account also deletes its associated trades after confirmation.
- The app requests persistent browser storage where supported, but Android/browser storage is not an absolute guarantee against data loss.

## Offline use
- Open the website once while online and allow the service worker to finish installing.
- Install the PWA from Chrome's menu if desired.
- The app shell is cached for offline reopening. IndexedDB records are local, so adding, editing, deleting and viewing saved screenshots do not require data or Wi-Fi after the app has been cached.
- The first visit/install and future app updates require internet.

## Backup and restore
Use Settings → Export JSON backup and keep the file somewhere safe. Restore it with Settings → Restore JSON backup. Clearing site data, uninstalling the PWA, or losing/damaging the phone can erase records. Export backups regularly if you want a separate copy.

## Deploy
Upload the contents of this folder to the existing static hosting site. `index.html` must be at the published site root. No build command is required. To preserve existing on-device data, update the existing site's deployment without changing its domain/origin or clearing browser site data.


## Deploy from GitHub
Publish the contents of this folder from the repository root as a static site. No build command is required; `index.html` is the entry file. Keep `app.js`, `sw.js`, `manifest.webmanifest`, and `icon.svg` beside it.

## v7 — Analytics and visual refresh
- Adds a monthly trading calendar with winning, losing, breakeven and no-trade day indications.
- Tap a trading day to inspect its trades, realised daily P&L, notes and attached screenshot count; tap a trade to edit its existing record.
- Adds custom date ranges to the Home dashboard and Analytics filters.
- Keeps the existing IndexedDB database (`ledger-phone-db`), object store (`journal`), record shape, local backup/restore and existing app origin unchanged.
- This release does not add cloud sync or authentication.


## v8 Analytics drill-down update
- Click instrument, setup, session, or direction summaries to open detailed category performance.
- Filter category results by all time, last 7/30 days, this week, this month, or a custom date range.
- Group results by day, week, or month.
- Breakeven calendar days now have a distinct neutral slate treatment; open-only days are visually distinguished from no-trade days.
- Existing IndexedDB database name, object store, key, and trade/account data shape are unchanged.
