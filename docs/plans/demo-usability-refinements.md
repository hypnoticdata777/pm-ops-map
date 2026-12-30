# Guided demo usability refinements

This is the guided-demo delivery workstream, separate from the architecture phases in ROADMAP.md. The real seven-step setup and existing business tools remain available.

## Baseline and position

- Foundation PR #101 and maintenance PR #102 are merged. Implementation baseline: master `a616586`.
- The operator reported that the maintenance experience worked well on iPhone, then requested stronger branding, a smaller sticky demo disclosure, work-order quick filters and practical control help. Device/OS and the exact tested deployed revision were not independently recorded.
- This feedback starts a bounded phase 3 refinement loop. Four remaining guided scenarios resume only after its combined validation gate.

| Refinement | Scope | State |
|---|---|---|
| 3A | Stronger application identity and compact sticky DEMO disclosure | Merged in PR #103; operator reports successful iPhone header/disclosure check |
| 3B | All/Open/Unassigned/Completed work-order filters in real app and demo | Merged in PR #104; operator reports successful iPhone filter check |
| 3C | Tap/keyboard question-mark help with purpose and examples | Partial: JSON help merged (#105, #111); CSV export help merged (#117); 3C-R1 closed on user iPhone report; handbook help merged (#119); clipboard help merged (#120); 3C-R2 closed on scoped user-reported 8/8 iPhone 17 Pro Max checks; Team Sync help on review branch |
| 3C-R1 | Maintenance goal header/help and visible work-order priority | Merged in #118; closed on latest user-reported iPhone check |
| 3C-R2 | Short help, glossary return and visible demo reset | Merged in #121; closed on scoped user-reported 8/8 iPhone 17 Pro Max checks |
| 3D | Combined regression and fresh iPhone validation of refinements | Pending 3A–3C |
| 4 | Operation overview, ownership, workload, operational-gap scenarios | Resume after 3D passes |
| 5 | Cross-scenario documentation, browser and delivery review | After phase 4; publication is a separate deliberate action |

## 3A implementation

- A larger PM Ops Map wordmark and a property-management kicker identify the application at entry. The main header scrolls normally.
- One compact sticky strip retains PM Ops Map and the DEMO badge. Its native details/summary disclosure starts collapsed; the summary remains visible when details are closed.
- Expanded details retain fictional-data guidance, Demo choices, confirmed Reset demo and a normal-workspace link. The latter explicitly targets index.html so direct file:// builds do not navigate to a directory listing.
- Opening/closing the disclosure does not save a new preference, change records or affect real-workspace data.
- Choosing a demo from the strip and explicit tour-step navigation collapse the details before locating the heading.
- `demoLayout.js` measures current banner height plus a gap and exposes a CSS clearance variable. Toggle, ResizeObserver, window resize and visual-viewport resize keep it current. Explicit heading/target navigation uses the same measurement; the old 180px assumption is removed.
- Resize correction preserves focus and does not scroll a modal's underlying page. Expanded content can scroll within a short viewport while the summary remains reachable.

### Acceptance checklist

- [ ] Verify the current revision and deployed baseline before review/merge.
- [ ] Identify PM Ops Map at chooser entry and during maintenance.
- [ ] Verify collapsed default, keyboard Enter/Space, visible focus and touch-friendly actions.
- [ ] Reach all expanded actions in portrait, short landscape and zoomed layouts.
- [ ] Keep headings and highlighted targets clear of collapsed and expanded strip heights.
- [ ] Preserve confirmed/canceled reset, real-workspace return and demo isolation.
- [ ] Verify source, production Pages sub-path and extracted desktop file:// builds.
- [ ] Record fresh physical iPhone observations after deployment. Chromium phone width is not Safari proof.

Automated results and review status belong in the PR. The checklist is an acceptance reference, not a claim of physical-device execution.

## Later refinements and return path

3B keeps counts based on the whole workspace; Unassigned overlaps Open. Filter choice is temporary view state outside exports/sync. Explicit tour handoffs reveal the example without overriding user filtering on every redraw.

3C explains existing controls without activating them. Reuse glossary wording where applicable, with purpose/examples in a shared help catalogue and accessible dialog behavior. No new backend or runtime package is needed.

3D validates all refinements together on the actual deployed revision, including a fresh iPhone run. Resolve blocking issues here before expanding the scenario catalogue.

Phase 4 proceeds through operation overview, ownership, workload and gap scenarios, with detailed rules, implementation, tests, docs and review for each. Phase 5 reviews the full experience and delivery package. Later backlog work requires separate prioritization; this loop does not authorize merging, tags or release publication automatically.

## 3B implementation checkpoint

`domain/workOrders.js` defines pure filter/count rules. `workOrderFilters.js` holds transient UI selection; it has no persistence. Work Orders uses delegated actions, four count buttons, aria-pressed, active-view text and empty recovery. Totals stay workspace-wide; Unassigned is open AND the normalized UNASSIGNED sentinel, not every name absent from the roster.

`maintenanceDemo.js` checks whether its existing example is hidden by the current filter. The tour offers Show example instead of a deletion/reset warning. Explicit tour navigation uses the normal app adapter to select All before rendering. Ordinary edits/refreshes retain the selected filter. Imports recompute results; reload/restoration reload starts at All. Exports/sync keep the full data model.

Tradeoffs: one filter at a time, no property/priority combination in this phase, empty status columns retained, and no saved filter after reload. These keep the view understandable without expanding schema or backend scope. The first 3C slice adds Export JSON help; remaining control help is pending. 3D validates the complete refinement loop before phase 4.

## 3C first slice: Export JSON help

Only the Export JSON question mark is implemented here. A sibling button opens one native read-only dialog using controlHelp.js and a known-ID catalogue in controlHelpData.js. The explanation includes two common uses, full-workspace scope despite filtering, and download/privacy limits. It renders text safely, supports Escape/Close and keyboard focus return, and never calls the exporter or requests permissions.

No new storage keys, packages, backend, export schema or confirmation changes. Remaining handbook/clipboard/sync/audit/backups/alerts/reset help is planned, not implemented. This partial slice does not complete 3C or the 3D gate. The operator subsequently reported successful iPhone filter and Export-help checks; see the dated report below.

## 3C next slice: Import JSON help

Add a sibling question mark outside the import label, using the same native dialog and an import-json catalogue entry. Explain backup restoration and browser/device transfer, review before confirmation, matching-task updates and replacement of included team/work-order/portfolio data. Do not describe imports as append-only or every import as replacing every section. Help does not open the file picker or call the importer. Focus fallback follows the active help ID after redraw. Import logic, confirmation, schema and persistence remain unchanged. Other control help and 3D remain pending.

## User-reported iPhone checkpoint

On 2026-12-08, the operator reported that the hosted app header, DEMO disclosure, work-order filters and Export JSON question mark worked well on a physical iPhone, with filter screenshots supplied. Device/iOS version and exact deployed commit were not recorded. This is scoped user-reported evidence; Import JSON help, import/export recovery and the complete 3D walkthrough remain unverified on that device.

## 3C next slice: five CSV export explanations

Import JSON help merged in PR #111. Add sibling question marks for Export CSV (tasks), Properties CSV, Tenants CSV, Vendors CSV and Work Orders CSV. Reuse the known-ID catalogue, existing native dialog, safe text rendering, keyboard/focus handling and styles; do not change exporters or privacy confirmation logic.

Each entry explains the file contents, two common uses and that CSV is a spreadsheet extract. JSON export/import is the restore path. All category records are exported despite view filters. Tenant/work-order explanations describe unencrypted copies and the sensitive-data confirmation that may appear; property/vendor exports can also contain private notes, links or contact details. Do not promise a confirmed saved file or a complete workspace backup from CSV.

Check all five help controls in real/demo modes, no downloads/confirmations/storage changes from help, actual CSV downloads, cancellation of the existing privacy prompt, hidden work-order inclusion, phone wrapping, short landscape and the extracted offline build. This slice keeps 3C partial. Import/CSV help and the full 3D walkthrough still need physical-device checks; earlier iPhone feedback remains scoped to the previously tested controls.

## Current checkpoint: 3C-R1 maintenance demo clarity

PR #117 is merged. New iPhone feedback identifies unclear separation between the maintenance goal and its step headings, plus an orange priority dot with no visible text. Follow [3C-R1: Maintenance demo clarity](maintenance-demo-clarity.md): goal/header explanation, labeled work-order priorities, then verification/docs/device check. This is one refinement inside incomplete 3C. Return to handbook help immediately afterward; remaining toolbar help precedes 3D and guided-demo phase 4. Work-order CSV importing is a separate backlog item, not supported behavior or a dependency for this return.

## Handbook-help checkpoint (partial 3C)

Handbook help merged in PR #119. The later user-reported iPhone sign-off closes 3C-R1 (#118). The operator requested branch cleanup and handbook help for Handbook .md, Handbook .html and Print Handbook. Reuse the existing read-only dialog/styles, explain editable Markdown versus an HTML snapshot versus a browser print request, and include review/privacy/recovery limits. PDF availability is browser-dependent, not a guaranteed app download. No handbook generator or printing behavior changes were included. Clipboard help merged in #120. Team Sync help is the current review slice; audit/backups/alerts/reset help and 3D remain pending. The verified merged-branch cleanup is recorded in [branch cleanup](../branch-cleanup.md).

## Latest user checkpoint and clipboard help

The operator reported completing the R1 iPhone check and supplied goal-header/priority-label screenshots; close 3C-R1 as scoped user acceptance without inventing a device/OS version or exact commit. Handbook help merged in #119. Copy/Paste State help merged in #120 as a partial 3C slice, reusing the read-only dialog and existing actions. Date-chip editing and choosing visible work-order stages are separate future proposals in [work-order usability backlog](work-order-usability-backlog.md). Remaining control help and 3D are pending; the latest screenshots do not validate clipboard recovery or all browsers.

## Completed refinement: 3C-R2

Clipboard help merged in #120. R2 merged in #121 and closed on scoped user-reported 8/8 live iPhone 17 Pro Max checks. [Shorter help and clearer demo reset](help-brevity-demo-reset.md) added a concise first layer across the 13 help entries present at that time, retained More details, related terms returning to the same help, and confirmed Start fresh on the chooser. Native details and the existing glossary/reset are reused. No always-reset setting or work-order redesign. This bounded refinement returns to remaining 3C help; 3D and phase 4 remain pending.

## Team Sync help checkpoint (partial 3C)

Read-only toolbar help uses the existing brief/detail dialog and approved Team Sync/Workspace terms. The fictional demo hides the entire control pair. Guidance covers the self-hosted beta, automatic incoming updates, whole-workspace conflicts, shared access, HTTPS, locally unencrypted passphrase storage and disconnect/backup limits. Connection behavior is unchanged. See [Team Sync help](team-sync-help.md). R2’s eight user-reported live iPhone 17 Pro Max checks cover brief help, details, glossary return, closing without advancement, saved resume, reset cancellation, confirmed reset and phone usability. They do not validate this new Team Sync help or complete 3D. No OS version or exact deployed commit was supplied.
