# AFRAB Operations deployment checklist

## Before deployment
- [ ] Back up the active spreadsheet.
- [ ] Back up the Apps Script project.
- [ ] Confirm the current deployment URL and hosting path.
- [ ] Review the supplied Code.gs privately; do not publish it in a public repository because the source contains an embedded authentication secret.

## Apps Script
- [ ] Replace backend source with `Code.gs`.
- [ ] Save and resolve any Apps Script editor errors.
- [ ] Update the existing deployment to a new version; do not create a replacement URL.
- [ ] Authorize required scopes when prompted.

## PWA hosting
- [ ] Upload `index.html`, `sw.js`, `manifest.json`, `icon-192.png`, and `icon-512.png` to the existing app location.
- [ ] Preserve filenames and relative paths.
- [ ] Confirm manifest and icon URLs return successfully.
- [ ] Open the app, accept the update prompt, and verify the new service worker controls the page.

## Functional tests
- [ ] Login and role permissions.
- [ ] Production batch entry and annual register selection.
- [ ] Receipt save and production reconciliation.
- [ ] Filling, packing, shrinkwrap, coding and weighing entry.
- [ ] Shrinkwrap Dashboard and Production Batch Management Dashboard.
- [ ] GM report preview, PDF export, email and scheduled daily report.
- [ ] Temporary `_GM_TMP_` worksheet cleanup after report generation.
- [ ] Offline app shell and online API operations.

## Data protection
- [ ] Do not delete `GM Daily Report` or `GM Report Builder` until the live GM tests pass.
- [ ] Do not delete dashboards or legacy operational sheets based only on their names.
- [ ] Do not run destructive archive/cleanup operations. The separate verified annual archive workflow is not included in this release.
