# AFRAB Operations upgrade — preparation package

## Included changes

1. GM report PDFs are generated from a uniquely named temporary worksheet. The temporary worksheet is deleted in a `finally` block after export, including when PDF export fails. No permanent `GM Report Builder` worksheet is required by this report path.
2. The previous-day GM email now uses the same GM report data/PDF pipeline. It no longer reads or updates `GM Daily Report`.
3. GM production collection reads annual registers matching the requested report dates (`Production_YYYY`), with a fallback to the legacy `Production for the year` register for 2026. This supports report periods spanning more than one calendar year when the corresponding annual registers exist.
4. The destructive `archiveProduction()` endpoint has been made non-destructive. It returns an explanatory message and does not copy/delete production rows. This is intentional: a verified separate-spreadsheet archive and historical retrieval workflow has not yet been implemented.
5. `sw.js` now uses the AFRAB-owned cache prefix `afrab-ops-`, removes only older caches with that prefix, and does not cache cross-origin Apps Script requests.
6. The HTML asks before activating an available service-worker update, then reloads once the new worker takes control.
7. `manifest.json` and the existing icons are preserved unchanged.

## Important limitations / next implementation stage

- This package does NOT yet implement automated annual archiving to a separate Google spreadsheet. Do not manually delete old-year records or run a cleanup operation. First build and test archive creation, record-count and quantity verification, archive ID storage, and historical retrieval.
- No worksheet has been deleted. `Shrinkwrap Dashboard`, the packing `Dashboard`, Production Batch Management Dashboard interface, and all operational/master sheets must be preserved.
- Legacy operational tabs (`Packers Form`, `Packers`, `FillingSupervisorReport`, and the legacy production register) must not be deleted until their dependencies and records are migrated and reconciled.
- Existing `GM Report Builder` and `GM Daily Report` tabs, if present, can be considered for manual removal only after deploying this backend and successfully testing GM PDF preview, send, and scheduled daily email. This package does not delete them automatically.
- The backend currently still contains a hard-coded token secret in the source supplied by the user. Do not publish this source publicly. Rotate/move the secret to Script Properties as a separate security task before broad distribution.

## Deployment and testing checklist

1. Back up the active Google spreadsheet and current Apps Script project.
2. Replace the Apps Script source with `Code.gs` and save.
3. Publish the updated web app as a new version of the existing deployment; retain the existing deployment URL.
4. Deploy the updated PWA files to the same hosting path, retaining `manifest.json` and icons.
5. Test login, production entry, receipt reconciliation, filling/packing, shrinkwrap, coding, weighing, both dashboards, GM preview, GM PDF email, and scheduled daily GM email.
6. Verify that no `_GM_TMP_` sheet remains after successful and failed PDF generation.
7. Verify service-worker update prompt and confirm other same-origin app caches are not deleted.
8. Do not remove any historical or operational worksheet until a separate archive-and-retrieval release has passed verification.

## Validation performed

- Apps Script source passed `node --check` after copying to a `.js` filename.
- Inline JavaScript extracted from `index.html` passed `node --check`.
- `sw.js` passed `node --check`.
- No live Google Sheets, Apps Script deployment, Gmail delivery, browser installation, or offline test was performed in this environment.
