AFRAB OPERATIONS — RECEIPT DISCREPANCY REVIEW UPDATE

This update adds the missing management interface for receipt discrepancies.

WHAT YOU WILL SEE
- A new dashboard section titled "Receipt discrepancies requiring management review".
- Each flagged batch shows its product, reason for the discrepancy, and receipt source sheets.
- Select "Review / Resolve" to open the existing management correction editor.
- The editor now displays the individual receipt rows: source sheet, row number, date, reference, product and quantity.
- After checking the original receipt documents, enter the correct Actual Output and a management correction note, confirm source verification, and save.
- The action is audit logged.

IMPORTANT SAFEGUARDS
- Discrepant receipt quantities are not automatically summed or written into Actual Output.
- Do not resolve a discrepancy by choosing a number merely because it looks plausible. Verify the physical/source receipt record.
- If a batch number or product is wrong, correct it only against the source record.
- The weighing record status is not changed to "found" merely because a receipt exists.

DEPLOYMENT
1. Back up the live Google Spreadsheet and current app source.
2. Publish AFRAB_Operations_2026_Reconciled.html as index.html in the existing PWA repository.
3. Replace manifest.json and sw.js with the supplied versions, retaining the existing icon files.
4. In the existing Apps Script project, replace Code.gs with Code_2026_Reconciled.gs.
5. Save, then Deploy > Manage deployments > Edit the EXISTING Web App deployment and deploy a new version. Keep the same deployment URL.
6. Reload the PWA so the service worker activates the updated app shell.
7. Sign in as Production Manager or Admin and open Management Dashboard. The discrepancy section appears above the receipt-backed missing-batch section.

TESTING STATUS
- Frontend and backend JavaScript syntax checks passed.
- This package has not been deployed to or tested against the live Google Spreadsheet.
- The discrepancy list depends on the receipt rows being readable by the Apps Script project and matching the expected receipt column headings.
