# Worksheet Retention and Cleanup Guide

## Keep — operational and management use

- `Shrinkwrap Dashboard` — KEEP.
- `Dashboard` — KEEP; it supports packing dashboard calculations.
- Production Batch Management Dashboard — KEEP in the application interface.
- `Production for the year` / `Production_YYYY` — annual production register.
- `Production Receipt Log` and monthly `receipt_log_YYYY-MM` — receipt evidence.
- Monthly filling, packing, shrinkwrap, coding and weighing logs.
- `Packaging reconciliation`, `raw_materials`, `batch_ingredients`, `Drug database`,
  `machines`, `operators`, `users`, `login_log`, `bom`, `Liquid_Capacity_Master`.

## Preserve pending migration and dependency review

- `Packers Form` — historical packing entries; referenced by legacy workflows.
- `Packers` — packing calculations and summaries; referenced by Dashboard.
- `FillingSupervisorReport` — legacy filling history and repair target.
- `Production Receipt Log` — used as reconciliation evidence.
- `Production for the year` — legacy 2026 annual register until safely migrated.

## Candidate report worksheets — do not delete until tested

- `GM Report Builder` — current PDF builder may create temporary `_GM_TMP_...`
  sheets; inspect any pre-existing GM Report Builder tab and confirm no
  historical report data is stored there before deleting it.
- `GM Daily Report` — the new daily GM email function builds a PDF through the
  GM report builder rather than reading this sheet, but confirm no user still
  relies on it and remove old triggers/dependencies before deletion.

## Deletion rule

Do not delete a worksheet solely because it is hidden, old, or looks duplicated.
First search all Apps Script and frontend references, migrate required data,
verify archive copies and report retrieval, then test on a workbook copy. This
package intentionally does not delete any worksheet.
