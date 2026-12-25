# Changelog

## [Unreleased]

- Added read-only Team Sync toolbar help with short sharing/privacy warnings, retained details and existing glossary links. Demo hides the whole pair; sync behavior is unchanged. Recorded the scoped 8/8 live iPhone 17 Pro Max acceptance for merged 3C-R2; new Team Sync help still needs its own device check.

- 3C-R2: shortened all 13 help first layers while retaining detailed explanations/examples behind More details. Related terms use the existing glossary with a return-to-help path, keyboard/focus handling and one dialog at a time. Added confirmed Start fresh to the demo chooser using the existing demo-only reset; session saving remains default. Scoped user-reported 8/8 live iPhone 17 Pro Max validation passed for 3C-R2.

- Added read-only purpose/examples help beside Copy State and Paste State, covering complete JSON scope, clipboard privacy/availability and import review/replacement limits. Clipboard actions are unchanged. Recorded the user-reported R1 iPhone sign-off and deferred work-order date/view ideas.

- Added read-only help beside Markdown/HTML handbook downloads and Print Handbook, with examples, draft-review/privacy limits and JSON recovery guidance. Shared help and handbook actions are unchanged.

- 3C-R1: separated the maintenance demo goal into a shaded header with read-only purpose/examples help. Work-order cards now label High/Medium/Low priority beside the color, including completed cards in both real/demo modes. Priority data, tour conditions and imports are unchanged. The subsequent scoped user iPhone report closed 3C-R1.

- Added read-only help beside all five CSV exports, with purposes, two examples, full-category scope and spreadsheet-versus-JSON recovery guidance. Sensitive export notes explain unencrypted copies and conditional confirmation. Export processing and shared help behavior are unchanged; 3C remains partial.

- Added read-only question-mark help beside Import JSON with restoration/transfer examples, review guidance and included-data replacement limits. Help never activates the file picker; focus returns to the correct help control after redraw. Import processing is unchanged. This extends partial 3C coverage.

- Added a separate question-mark help button beside Export JSON, with purpose, two common uses, full-export scope and download/privacy limits. The read-only native dialog supports keyboard closing/focus return without starting an export. This is partial 3C coverage; other controls remain planned.

- Added All/Open/Unassigned/Completed quick filters to Work Orders in the app and demo, with stable workspace totals, selected-view feedback and empty-result recovery. Selection is temporary and exports retain all records.
- Maintenance guidance now distinguishes filtered-out examples from deleted records and provides Show example recovery.

- Strengthened the PM Ops Map header and replaced the full demo banner with a compact sticky native disclosure. Demo details and existing actions remain available; the DEMO indicator stays visible.
- Replaced fixed demo scroll offsets with measured clearance for expanded/collapsed and resized layouts. The demo return link now works explicitly with index.html in direct file builds.

- Added the five-step Tighten maintenance flow demo, with editor guidance, saved assignment and scheduling checks, recovery, and a separate completion acknowledgement. Four other scenarios remain Coming next.
- Made the work-order editor scroll within short/mobile viewports so Save and Cancel remain reachable.

- Added a demo goal chooser with five clearly marked Coming next scenarios and Explore freely. Demo choices and reload return to the chooser while preserving demo edits.
- Added isolated progress storage and reusable tour controls for future guided scenarios. Demo mode no longer presents the real seven-step setup checklist.

- Added independent JSON backup guidance in the workspace and Backups dialog, with a browser-local seven-day reminder dismissal. Demo mode hides the reminder; a full import resets it.
- Export feedback now reports a download request and asks users to verify the file, rather than claiming it was saved. JSON download-request failures report an error without recording backup success.

### Security
- **Fixed stored XSS through imported or synced data.** A crafted JSON import, clipboard paste, or Team Sync snapshot could run script: record ids were placed inside inline `onclick` handlers, and `jsonAttr()` did not escape `&`, so an entity such as `&quot;` in an employee name ended the JS string. Ids and names now travel in `data-*` attributes, `jsonAttr()` escapes the whole literal, and every path that loads outside data (import, clipboard, sync, backup restore, `localStorage`) goes through the new `js/normalize.js` sanitizers (known enums, `#rrggbb` colors, safe ids, valid dates and numbers, http(s)-only links, length caps). The import review reports how many records will be repaired or skipped before anything is applied.
- **Fixed CSV formula injection.** Exported cells beginning with `=`, `+`, `-`, or `@` could run as formulas in Excel or Sheets. They now get a leading apostrophe (reversed on import, so the round trip is lossless). CSV and JSON imports are also size-limited (5 MB) and sanitized.
- Team Sync warns before connecting to a plain `http://` server that isn't `localhost`.
- Server: `npm audit fix` clears a critical advisory in `proxy-addr` (a production dependency of Express); the sync server's Docker image moves from Node 20 (end-of-life) to Node 22.

### Fixed
- **Delivery documentation accuracy.** Make the hosted app the primary entry point, remove the unavailable release-ZIP path, explain local builds, withdraw unverified browser minimums, and correct snapshot, note-saving, notification, recurrence, workload, and module-dependency descriptions. Add release specification and browser-evidence documents; packaging and runtime changes remain separate work.
- Pressing **Enter** while renaming a task now saves the new name (and closes the box). Before, Enter did nothing and the name was lost unless you clicked away instead.
- Importing a workspace, or loading the demo company, now redraws whichever screen you are on (map, team, work orders; the portfolio too after the demo company). Before, they kept showing the previous workspace until you switched tabs.
- The demo's tenants and vendors were missing the `documentUrl` field every real record has (found by the new type check).
- Per-task **notes and custom fields** are now part of the portable workspace (schema v3): they were missing from JSON export, Copy State, and Team Sync, and were not restored from backups. Version 2 files still import.
- **Reset now deletes automatic backups** (full workspace copies, tenant records included) with "Operating workspace" and "Everything"; its confirmation says what a reset does not touch. Team Sync is stopped first so it cannot re-save the passphrase.
- Risk Queue grammar: "Compliance **needs** clearer ownership" when exactly one lane is weak (was "need"). The demo's team card now says "fictional people" instead of "real people".
- Task rows no longer squeeze the task name under the status pill when a task has a due date, a dependency, and notes.
- Work orders without a timestamp no longer display the text "Invalid Date".

### Added
- **Verified release packaging and draft-only automation.** Build a versioned allowlisted ZIP with instructions, license, source metadata, per-file manifest, and SHA-256 checksum; verify and test a fresh extraction over desktop `file://`. A pinned read-only job validates candidates, and a separate tag-gated job can create a draft from the same tested bytes. Existing releases are never overwritten or published automatically. No public ZIP download is advertised before publication.
- **Operator Terms & Help glossary.** Search 40 approved definitions and aliases, filter by category, and open six contextual explanations. The read-only native dialog supports phone layouts, keyboard focus containment/restoration, Escape, and backdrop closing. Its generated Markdown reference shares `js/glossaryData.js` with the app; tests detect documentation drift. No dependency, workspace-schema, or sync changes.
- **Seven-step operation setup.** One guide connects company context, a starter property, relevant contacts, a confirmed solo/team roster, 12 existing responsibilities, maintenance review, and a final summary. It supports deferral, vacancy exceptions, direct form handoffs, and reload/resume. Existing users can keep it compact; every tool remains accessible.
- **Local walkthrough preferences.** Demo-isolated acknowledgements are separate from business evidence and operating readiness. Imports reset choices; ordinary background sync preserves them. Restarting the walkthrough keeps business records. No business-schema, dependency, backend, or sync-payload changes.
- **Simpler launch presentation.** The old competing welcome/wizard/next-action sequences are consolidated. Coverage, risks, weighted readiness, checklists, and seven-day plans remain in supporting launch resources. Onboarding opens the isolated example in another tab; the existing workspace-replacing demo loader remains a separate confirmed action.
- **Event delegation (Map & Review screen).** Its controls are wired with `data-action` and one delegated listener (`js/actions.js`) instead of inline `onclick` handlers and functions on `window`. Data a control needs travels in `data-*` attributes, so there is no JavaScript built from task names, owners or custom-field names. Behavior is unchanged, checked against a browser recording made before the change. The remaining screens follow one at a time.
- **Permanent task ids.** Every starter task in `config.json` now has an id such as `maintenance-014`, assigned once by `npm run ids:assign` (it only adds missing ids, never changes one). Saved progress, imports, backups, undo and task dependencies match by id first, then by starter name, then by a task's `aliases` (former names), so rewording a task in `config.json` no longer orphans anyone's progress. A task whose name you never edited follows the new wording; one you renamed keeps your name. Export schema is now **v4** (adds `id` per task and `taskId` on dependencies); v2 and v3 files still import.
- **Field-level import review.** A small hand-rolled schema layer (`js/schema.js`, no dependencies) now powers the sanitizers. The import review lists exactly what will be repaired or skipped, by record and field — for example *Work order 3 ("Fix sink") — priority: "urgent!!" is not allowed; reset to "medium"* — including task rows that match nothing in this version and unknown departments. Repairs made while loading saved data are recorded and logged to the console instead of happening silently.
- **Type checking.** `npm run typecheck` (TypeScript over JSDoc, `strict`, no build step, no migration to `.ts`) now runs in CI. Shared shapes live in `js/types.js`. The state, storage, import/export schema, sanitizers, task identity, sync envelope, demo and utility modules are fully checked; the views and a few large modules are marked `// @ts-nocheck` until converted, and a test stops the checked set from shrinking.
- **Sync hardening (client and server).** The client checks the server's reply envelope (`state`, `version`) and shows a clear message instead of a TypeError when the reply is malformed. The sync server now rejects pushes that are not shaped like a workspace (wrong section types, oversized lists, `__proto__` keys, extreme nesting, a non-integer `expectedVersion`, a passphrase over 200 characters).
- **Live demo** at `?demo=1`: a fictional company with gaps, an overloaded teammate, blocked work, and work orders in every stage, with a permanent "Fictional data only" banner, one-click reset, isolated storage (`pm-ops-demo-*` keys), and Team Sync disabled. Deployed to GitHub Pages by `.github/workflows/pages.yml` after the production build passes its own browser tests.
- **In-product privacy messaging**: a Portfolio notice, a *Data & Privacy* dialog, a first-run note, a once-per-session confirmation before exporting resident data, and honest *Beta · trusted-team sync* labelling for Team Sync.
- Playwright browser suite (security fuzzing, CSV, data safety, privacy, demo, layout, smoke, and built-site tests) running in CI; Dependabot and a weekly production-dependency audit.

### Changed
- **CI guardrails.** A failed weekly dependency audit now opens (or updates) a GitHub issue labelled `dependency-audit` instead of only turning a run red; the audit can be run by hand with a simulated failure to prove it. Nav tabs carry a `data-view` and tests select them by that, not by label text, so renaming a tab cannot break the suite.
- Tests now import the shipped ES modules directly (Vitest + jsdom). The hand-maintained `.cjs` copies, which had already drifted apart, and the `js/data.js` shim are gone.
- Development tooling requires **Node.js 22.12+** (Node 20 reached end-of-life). The app itself still only needs a browser.

## [1.0.0] - 2026-07-17

### Changed
- Renamed the project and repository from `paragon-ops-map` to `pm-ops-map`
- Removed internal references to the original single-company prototype this tool was built from — including real employee names and company branding in the starter config, docs, and git history
- Reframed as a general-purpose, open-source PMC (property management coordination) tool for any property management team, not a specific company's internal tool
