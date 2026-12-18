# BD Train Schedule
A free, bilingual (Bangla/English), responsive static website starter.

## Files
- `index.html`: page structure
- `style.css`: responsive professional styling
- `app.js`: demo train records, search, category filters, sorting, bilingual toggle, detail dialog

## Important data note
The included train records are illustrative starter records, not a verified complete timetable or live service feed. Confirm every train number, time, route, weekly off-day, fare and intermediate stop against current Bangladesh Railway publications before public launch.

## Publish free with GitHub Pages
1. Create/sign in to a GitHub account.
2. Create a public repository named `bd-train-schedule`.
3. Upload `index.html`, `style.css`, `app.js` to the repository root.
4. Open repository **Settings → Pages**.
5. Under Build and deployment, choose **Deploy from a branch**, select `main` and `/ (root)`, then Save.
6. GitHub will show the published URL after deployment.

To update train records, edit the `trains` array near the top of `app.js`. Each record has `no`, `name`, `en`, `type`, `from`, `fromEn`, `to`, `toEn`, `dep`, `arr`, `off`, `offEn`, and `note`.
