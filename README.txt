AFRAB OPERATIONS — INTEGRATED UPGRADE SOURCE PACKAGE

This package contains the Apps Script backend, PWA frontend, service worker,
manifest and existing application icons. It is prepared from the latest
uploaded Code(2).gs and afrab-ops-main(1).zip source set, with the annual
archive and historical-report changes described in the accompanying guides.

IMPORTANT
- This is source code; it has not been deployed to the live Apps Script project
  or connected to the live Google Spreadsheet from this environment.
- Back up the Apps Script project, PWA repository and live spreadsheet first.
- Do not delete historical worksheets as part of deployment.
- Keep the existing web-app deployment URL by editing the existing deployment
  and deploying a new version.
- Preserve the two operational dashboards.

FILES
- Code.gs: Apps Script backend, GM reporting and verified annual archive.
- index.html: AFRAB Operations frontend.
- sw.js: PWA cache management and update prompt support.
- manifest.json and icon files: PWA installation identity and artwork.
- YEAR_END_ARCHIVE_GUIDE.md: annual archive procedure.
- WORKSHEET_CLEANUP_GUIDE.md: worksheet retention/deletion controls.
- DEPLOYMENT_CHECKLIST.md: release and regression testing.
