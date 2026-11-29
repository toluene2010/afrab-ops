# AFRAB Operations — Deployment and Regression Checklist

## Before deployment
- [ ] Make a full copy of the live spreadsheet.
- [ ] Export/backup the current Apps Script project and PWA repository.
- [ ] Compare the uploaded source with the deployed source and preserve any
      live fixes made after the upload.
- [ ] Review embedded authentication credentials. Rotate the token secret
      through a planned coordinated change; do not rotate it independently of
      token validation or existing sessions.

## Deploy
- [ ] Replace Code.gs in the existing Apps Script project.
- [ ] Deploy a new version of the EXISTING Web App deployment; retain its URL.
- [ ] Publish index.html, sw.js, manifest.json and the supplied icons to the
      existing PWA hosting repository.
- [ ] Verify the service worker update prompt and cache version.

## Regression tests
- [ ] Login, roles and permissions.
- [ ] Production register: existing-year read/write and next-year register
      creation in a test copy.
- [ ] Receipt saving, discrepancy review and production reconciliation.
- [ ] Filling: Batch Size is saved; downtime is normalized as HH:MM:SS.
- [ ] Packing, shrinkwrap, coding and weighing data entry.
- [ ] Shrinkwrap Dashboard and Production Batch Management Dashboard.
- [ ] GM daily/weekly/monthly/yearly preview, PDF generation and email.
- [ ] Confirm temporary `_GM_TMP_` worksheet is removed after PDF generation.
- [ ] Run previewAnnualArchive(2026) and inspect source list/row counts.
- [ ] In a test copy, run archiveAnnualYear(2026), verify manifest, then confirm
      historical GM reports read from the archive.
- [ ] Confirm an incomplete/unverified archive is not used for GM reporting.
- [ ] PWA installation, update prompt, cache refresh and offline shell.

## Not performed by this package
- No live deployment or Google Sheets mutation.
- No archive workbook has been created from the live spreadsheet.
- No worksheet or historical row has been deleted.
