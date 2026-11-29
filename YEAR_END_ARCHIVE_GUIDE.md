# AFRAB Operations — Annual Archive and Rollover

## Design

- The active workbook remains the operational source during the year.
- Each completed year is copied to its own separate Google Spreadsheet.
- Archive creation is non-destructive: it copies sheets and verifies each copy.
- Source sheets and rows are never deleted by `archiveAnnualYear()`.
- GM reporting uses an archive workbook only when its archive manifest marks
  every copied sheet as VERIFIED. Otherwise it reads the active workbook.
- `getProductionSheet()` creates `Production_YYYY` for the current year. When
  the legacy `Production for the year` sheet is first encountered, it is
  preserved as the 2026 annual register before a new year's register is made.

## Before year-end

1. Back up the active spreadsheet and Apps Script project.
2. Run `previewAnnualArchive(2026)` in Apps Script to list the annual and
   monthly source sheets and row counts. Preview is read-only.
3. Reconcile December production, receipts, filling, packing, shrinkwrap,
   coding, weighing and packaging reconciliation.
4. Keep both dashboards and all operational/master-data sheets in place.

## Archive after year close

Run only after the calendar year has ended and the December records are
reconciled. For the 2026 archive, run during January 2027:

1. In Apps Script, select `archiveAnnualYear` and run it with argument `2026`
   using the editor's execution interface, or add a temporary wrapper:

   ```javascript
   function runArchive2026() {
     return archiveAnnualYear(2026);
   }
   ```

2. Authorize Spreadsheet access when prompted.
3. The function creates a separate spreadsheet named
   `AFRAB Operations Archive 2026` on first run and stores its ID in Script
   Properties under `AFRAB_ARCHIVE_SPREADSHEET_ID_2026`.
4. It copies the annual production register, all matching monthly operational
   logs, and selected 2026 legacy evidence sheets where present.
5. It calculates a SHA-256 digest of each source and copied sheet's displayed
   data. It writes a manifest with the result for every copied sheet.
6. The archive is marked VERIFIED only when every sheet copy matches. If any
   sheet conflicts or fails verification, the archive remains INCOMPLETE and
   GM reporting will not treat it as the authoritative archive.
7. Re-run after resolving an incomplete copy. Existing identical copies are
   checked and accepted; differing copies are flagged as conflicts rather than
   overwritten silently.

## Historical GM reporting

After a complete VERIFIED manifest exists, GM reports for that year read the
annual register and monthly logs from the separate archive workbook. If the
archive is absent or not fully verified, reports continue to read the active
workbook. This avoids switching to a partial archive.

## Rollover

At the first production-register access in January 2027, `getProductionSheet()`
will preserve/rename the legacy 2026 register to `Production_2026` if needed,
then create `Production_2027` using the prior register's header row. Monthly
logs continue to use year-month names, e.g. `filling_log_2027-01` and
`packing_log_2027-01`.

Do not manually rename or clear annual or monthly sheets. Test the rollover
in a copy of the workbook before production deployment.

## Critical safety boundary

`archiveAnnualYear()` does not delete active sheets or rows. The old
`archiveProduction()` endpoint is disabled. Cleanup is a separate, manual
management decision and must not occur until archive verification, historical
report retrieval and a full record-count/quantity reconciliation are confirmed.
