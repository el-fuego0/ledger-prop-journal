# Ledger Prop Journal v10

Mobile-first, local-first trading journal. v10 is cumulative: it retains the v8 journal, account, calendar, trade editing, screenshot, export and individual analytics drill-down features, and adds the comparative analytics and Trading Review foundation planned for v9/v10.

## What's new
- Compare all setups, instruments, sessions and directions together for a selected period.
- Comparison metrics: closed trades, win rate, wins/losses/breakevens, net P&L, profit factor and average R.
- Period filters: all time, last 7 days, last 30 days, this week, this month, this year and custom date range.
- Retain individual category drill-down with trade history and period grouping (daily, weekly, monthly, yearly).
- New Trading Review section with period summary, monthly/yearly progression, best setup/instrument and editable review notes.
- Review notes are saved locally in the existing journal database and included in JSON backups.

## Important data-safety notes
- IndexedDB database remains `ledger-phone-db`, version 1, object store `journal`, key `main`.
- Existing `accounts` and `trades` data structures are retained. A new optional top-level `reviews` object stores review notes; older backups without it remain valid.
- The service-worker cache name is bumped to `ledger-phone-v10-monthly-backup-1` so the new app shell is fetched.
- Do not change the deployed Worker origin or clear browser/site data. Export a JSON backup before upgrading.

## Deploy
Upload the contents of this ZIP (the files are at the archive root) to the same GitHub repository and deploy to the same Cloudflare Worker. Do not create a new Worker URL. After deployment, reopen the existing app and allow the service worker to update. If the old shell remains visible, close and reopen the app after a short wait; do not clear site storage.

## Verification
- `app.js` passes Node JavaScript syntax validation.
- ZIP integrity and expected root files should be checked before deployment.
- This package has not been fully regression-tested in a live browser against the user's real IndexedDB data. Back up first and verify the existing journal, account list, trade edit/delete, screenshots and exports after deployment.


## Monthly backup and export update
- Removed **Save Backup to Drive** because the app cannot reliably write directly into Google Drive. The data backup is downloaded and uploaded manually by the user.
- Settings presents three clearly described exports: data backup (JSON, no screenshots), full backup (JSON including screenshots), and trades spreadsheet (CSV for analysis, not restoration).
- The dashboard includes a monthly in-app backup reminder due on the last day of each month. If a month is missed, the reminder remains overdue until the user confirms that the upload has been verified in Google Drive.
- The reminder completion period and timestamp are stored locally and included in data-only JSON backups, so they can travel with a restored journal.
- The reminder is an in-app reminder shown when Ledger is opened; it does not claim to send background notifications.
- Restore continues to accept older full JSON backups and data-only backups. Older backups without reminder metadata remain valid.
- No Google OAuth, Drive API, new backend, or account credentials are required.
