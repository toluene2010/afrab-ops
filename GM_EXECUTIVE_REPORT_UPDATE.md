AFRAB OPERATIONS — GM EXECUTIVE REPORT UPDATE

Purpose
The GM report has been upgraded from a short operational summary to an executive management report.

What changed
1. The report opens with an Executive Management Brief explaining the period's recorded performance.
2. It includes a KPI scorecard for production batches, recorded output, filling downtime, receipts, filling, packing, weighing, shrinkwrap and coding activity.
3. It includes management observations and suggested follow-up based on recorded exceptions, including captured filling downtime and expiring raw-material lots.
4. It explains reporting limitations and does not invent target achievement where an approved target is not available in the source data.
5. The Reports screen now generates the actual PDF before sending. The PDF is displayed in an embedded preview so the sender can inspect the attachment's page layout and content.
6. The send function uses the same executive report structure as the preview.
7. The service-worker cache has been advanced to v8 so the updated report interface is fetched after deployment.

Deployment
- Replace Code.gs in the Apps Script project with the included Code.gs.
- Replace the hosted index.html with the included index.html.
- Replace sw.js with the included sw.js.
- Keep manifest.json and both icons unchanged.
- Update the existing Apps Script web-app deployment to a new version; retain the same deployment URL.
- Publish the updated hosted PWA files to the existing hosting location.
- Reload the app and allow the service worker to install v8. If prompted, accept the app update.

Testing
1. Open Reports and select a reporting period.
2. Select the required report sections and detail level.
3. Click Generate PDF Preview.
4. Inspect the actual PDF in the embedded viewer, including all pages.
5. If the report is correct, enter/confirm the GM recipient and click Send to GM.
6. Confirm the received PDF matches the preview.
7. Confirm no _GM_TMP_ worksheet remains after preview or send.

Important limitations
- The report uses operational records available in AFRAB Operations for the selected period.
- It does not claim target achievement unless an approved target is available in the report's source data.
- This source update passed syntax checks only. It has not been run against the live spreadsheet or live Gmail account in this environment.
