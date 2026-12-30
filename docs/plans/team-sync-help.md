# Team Sync help — remaining 3C

Status: implemented on `feat/team-sync-help` for review. 3C-R2 (#121) is closed on scoped user-reported 8/8 live iPhone 17 Pro Max checks; this new help needs a separate deployed device check. 3C, 3D and guided-demo phase 4 remain unfinished.

## Scope and rationale

Add a question mark beside the existing toolbar Team Sync button. Reuse the concise help renderer and existing Team Sync/Workspace definitions, with detailed explanation behind More details. Keep the credential/data-sharing warning visible. Hide both controls in the fictional demo. No new dependency, schema, preference, glossary definition, server configuration or sync algorithm.

## Truthful boundaries

Optional self-hosted trusted-team beta; anyone with the workspace name and passphrase can read/change it. No individual accounts or permissions. Recommend HTTPS; the passphrase is stored unencrypted in this browser. Newer remote data can apply automatically after connection. Conflicts review whole versions rather than merging fields. Disconnect retains local data and does not remove the server copy. Keep independent JSON backups. Help never reads credentials or initiates sync; normal background polling can continue if already connected.

## Implementation

- `index.html`: sibling help button, stable wrapper and existing sync button/handler.
- `js/controlHelpData.js`: fourteenth brief/detail entry, two examples and two existing glossary IDs.
- `js/demo.js`, `css/style.css`: hide the complete pair in demo despite inline-flex styling.
- Existing unit/browser/offline tests: read-only behavior, existing setup entry, glossary return, phone wrapping and demo hiding.
- Plans/roadmap/changelog/architecture documentation: scoped R2 acceptance and current 3C position.

## Tradeoffs and route

The visible sharing warning is longer than simpler export hints because data leaves the browser. More details needs an extra tap. This does not harden the beta server or validate a live connection. After merge/deployment, check the question mark, visible warning, More details, glossary/back and close on iPhone; confirm Team Sync still opens setup, without needing to connect. Continue applicable audit/backups/alerts/reset help, then combined 3D, then the four remaining guided-demo scenarios in phase 4. WO-UX-1/WO-UX-2 remain deferred.

## Verification record

The new help regression failed before implementation (missing toolbar help). All 748 app unit tests then passed, including the new read-only check; 33 server tests, 11 release-tool unit tests, type checks and glossary consistency passed. Removing demo-pair hiding deliberately failed its guard; restoring it passed all 49 focused help/demo tests. Chromium screenshots were inspected at 390 × 844, 1440 × 1000 and 844 × 320; committed phone captures are documented in screenshots/README.md. The full source, production Pages and clean-commit extracted-ZIP results and artifact checksum are recorded in the implementation PR. Production dependency audits reported zero vulnerabilities for client/server; development dependencies are separate. The production build succeeds with the existing webpack size advisory (263 KiB entry versus the 244 KiB recommendation).
