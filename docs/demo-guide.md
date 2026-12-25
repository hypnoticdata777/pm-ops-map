# Guided demo

Open the hosted app's **Show me an example first** button, or visit `?demo=1`. The original setup form stays in its tab. The demo uses fictional data and separate browser storage; practicing never completes real setup or copies example records into your operation.

## Recognize the application and demo

The larger **PM Ops Map** header marks the starting point. A compact **PM Ops Map · DEMO ▾** strip stays at the top while you scroll. Tap the strip, or focus its summary and use Enter/Space, to reveal the fictional-data explanation and demo actions. Expanded content scrolls if the screen is short.

Details start collapsed and do not create a saved preference. **Demo choices** returns to the chooser and collapses the details; starting or explicitly returning to a tour step also collapses them. The DEMO badge remains visible. Opening or closing this disclosure does not reset data. **Use your own workspace** opens the normal index.html in hosted and direct desktop file builds without copying example data.

## Choose a goal

**Tighten maintenance flow** is the first playable scenario. The other four goals remain labelled **Coming next**. **Explore freely** opens every existing demo tool without a tour. **Demo choices** returns to the chooser without deleting edits.

## Tighten maintenance flow

Choose **Try this demo** on the maintenance card. The tour opens Work Orders and follows the fictional “No hot water in unit 7C” report at Cedar Court Apartments.

1. **See the problem:** identify the unassigned repair and understand why work starts here. Choose Next.
2. **Give it an owner:** choose Edit on that repair, select a current roster member, and save. Marcus Reyes is the example maintenance contact; availability and qualifications are not verified. Canceling or choosing without saving does not complete the step. Guidance also appears inside the editor.
3. **Make the next stage visible:** assume access and timing have been agreed for this fictional exercise, then use the Scheduled action. A status change does not contact anyone or book a visit.
4. **Understand follow-through:** review the owner and stage. Real work still requires access coordination, follow-up, and verification before closeout. No repair must be closed to finish the tour.
5. **Review the result:** review the actual owner and status, then choose Finish. The acknowledgement records learning, not evidence that a technician was dispatched or a repair verified. Urgency and response rules remain your responsibility.

The tour enables Next after the required applied state exists; it does not advance automatically. Later stages also satisfy the scheduling exercise. If a condition is already satisfied, the tour says so instead of claiming you just performed the action.

## Work-order quick filters

The counts are buttons in both the demo and real app: All, Open, Unassigned, Completed. Totals cover the whole workspace even when fewer cards are visible. Unassigned is a subset of Open. The status columns remain visible; their counts describe the displayed records.

Choosing a filter preserves your selection through edits and tab changes, but reload starts at All. Assigning a repair can remove it from Unassigned; completing it can remove it from Open. The record still exists. An empty filter offers Show all work orders. JSON export still contains all work orders.

Starting/resuming or explicitly navigating a tour step reveals its example by selecting All. Ordinary redraws keep your filter. If it hides the example, guidance says so and offers Show example. A genuinely deleted record still explains reset/recovery; it is not described as filtered out.

[Selected filter](screenshots/13-work-order-filters.png) · [Empty-result recovery](screenshots/14-work-order-filter-empty.png). These are Chromium phone-width captures.

## Controls and recovery

- **Details and tour options** contains the expected result, current example summary, exploration and restart controls.
- **Back** changes guidance only; it does not undo edits.
- **Show highlighted control** scrolls to the relevant card or control. Written instructions accompany outlines.
- Opening another tab pauses the tour. **Return to this step** restores its screen and guidance.
- Reload opens the chooser with **Resume Tighten maintenance flow**. Previously completed guidance is offered as **Review Tighten maintenance flow**; conditions are checked again.
- **Restart guidance (keep demo edits)** returns to the first explanation without reverting assignments or statuses.
- Missing records, an empty roster, or reversed assignments block dependent steps and explain recovery. Do not change real-world status just to complete guidance.
- **Reset demo** asks before discarding all demo edits and progress and restoring fictional examples. Cancel preserves them. A full import or snapshot restore also clears tour progress because it replaces the underlying example data.
- If browser storage fails, guidance remains available in memory; progress may not survive reload. The app cannot guarantee workspace persistence when browser storage is unavailable.

At the finish, choose **Try another demo**, restart the guidance, explore freely, or **Set up my operation**. The last option opens the normal workspace: existing real data is preserved, and fictional data is not copied.

Completion history is browser-local and excluded from JSON exports, clipboard state and Team Sync. It is a historical acknowledgement, not an operational readiness or compliance guarantee.

[Phone-width maintenance guidance](screenshots/11-maintenance-demo.png).

## Browser evidence

The operator reported that maintenance worked well on iPhone before these orientation refinements. Device/OS and the exact deployed revision were not independently recorded. That observation supports the existing tour's usability, not every browser or recovery path. The operator subsequently reported successful iPhone header/disclosure checks; see the dated report below. Chromium phone-width checks do not establish Safari compatibility.

## Export JSON question-mark help

The ? beside Export JSON opens a read-only explanation in the demo and real app. It explains independent backup/transfer uses and that filtered-out records are included. Escape or Close returns focus to the help control; opening help does not download anything. Export JSON help merged in PR #105. Remaining toolbar help and the combined walkthrough are still pending.

[Phone-width Export JSON help](screenshots/15-export-json-help.png). Captured in Chromium; physical iPhone Safari validation of that exact captured revision was not recorded.

## Import JSON question-mark help

The ? beside Import JSON explains restoring a backup or moving a workspace from another browser/device. It describes the review before confirmation and warns that included data replaces current data. Export a separate copy first if you want to retain your current workspace. Reading help does not open the file picker or import anything; close it, then use the existing Import JSON control to select a PM Ops Map export. This remains partial 3C coverage.

[Phone-width Import JSON help](screenshots/16-import-json-help.png), captured in Chromium.

## User-reported iPhone check — 2026-12-08

On 2026-12-08, the operator reported that the hosted app header, DEMO disclosure, work-order filters and Export JSON question mark worked well on a physical iPhone, with filter screenshots supplied. Device/iOS version and exact deployed commit were not recorded. This is scoped user-reported evidence; Import JSON help, import/export recovery and the complete 3D walkthrough remain unverified on that device.

## CSV question-mark help

The ? beside each CSV export explains its contents and two uses. Export CSV means the task list; Properties, Tenants, Vendors and Work Orders CSV cover those records. All records in that category are included, even when a view is filtered. CSV files are spreadsheet extracts; use JSON export/import to restore a workspace. Check unencrypted files before sharing, particularly tenant information and work-order notes.

Opening help never starts a download or privacy confirmation. Close the help window, then use the export button to request a file. The existing sensitive-data confirmation may appear for tenant/work-order exports. Import JSON help is merged in PR #111; CSV help extends partial 3C coverage. Other control help and the final combined walkthrough remain planned. New Import/CSV help still needs physical iPhone testing.

[CSV help at phone width](screenshots/17-csv-export-help.png) · [CSV question-mark controls](screenshots/18-csv-help-controls.png). Chromium captures; physical iPhone checks remain pending.

## 3C-R1: Maintenance goal and priority labels

The shaded goal header stays above Step X of 5. Tap Maintenance demo help for the purpose, examples and limits; reading it does not advance the tour or save data. Close/Escape returns to the question mark, including after the tour redraws. Continue the existing saved-owner and Scheduled steps as before.

Work-order cards label High/Medium/Low priority as text beside the decorative color. The completed gate repair retains Medium priority: priority and status are separate. Labels apply in the real app too. This does not dispatch a technician, book access or verify a repair. Work-order CSV uploads/mapping are separate backlog work; compatible workspace JSON imports remain available through review.

PR #118 is merged and the latest user-reported iPhone check closes 3C-R1. Handbook help merged in #119; Copy/Paste State help is now the partial 3C slice. 3D remains the final combined walkthrough.

[Maintenance goal](screenshots/19-maintenance-goal.png) · [Overview help](screenshots/20-maintenance-overview-help.png) · [Completed priority label](screenshots/21-work-order-priority.png). Phone-width Chromium captures; the separate scoped user iPhone report subsequently closed 3C-R1.

## Handbook question marks

Handbook .md help explains an editable procedure draft; Handbook .html help explains a browser-readable snapshot; Print Handbook help explains the new window and browser print/PDF options. Each has two examples and reminders to review the draft and protect private output. JSON is the restore format. Reading help does not download, open a popup, print or alter data. The existing handbook actions remain available after closing help. Handbook help still needs its own physical iPhone check; the later user-reported R1 goal/help/priority check is recorded below.

[Handbook help at phone width](screenshots/22-handbook-help.png) · [Handbook controls](screenshots/23-handbook-controls.png). Chromium captures, not physical iPhone results.

## Clipboard help and current checkpoint

Copy State and Paste State have separate question marks with purpose, two examples, clipboard/privacy limits and the JSON-file fallback. Reading help causes no clipboard access or import. Use the actual buttons after closing help; Paste opens the existing review before confirmation. Only trusted PM Ops Map workspace JSON is compatible, not CSV or arbitrary text.

The latest user-reported iPhone check closes 3C-R1, supported by goal-header and priority-label screenshots. Exact browser/OS/version/commit were not recorded, and help interaction is user-reported. New clipboard help and full recovery still need their own device checks. Future date shortcuts and stage-selection ideas are recorded in plans/work-order-usability-backlog.md and are not implemented here.

[Paste State help](screenshots/24-clipboard-help.png) · [Clipboard help controls](screenshots/25-clipboard-controls.png). Phone-width Chromium captures; clipboard help/recovery still need device checks.

## Short help, glossary and a fresh demo (3C-R2)

Question marks show a purpose, Try action and essential warning first. More details expands the retained explanation/examples. Related terms open the existing glossary; Back to help, Close, Escape or the backdrop returns to the same help. Details stay expanded for that round trip. Closing help returns to its question mark. Standalone Terms & Help still closes to its original control.

The chooser groups Resume/Review, Start fresh and Explore freely. Start fresh uses the same confirmed reset as the DEMO dropdown: cancel keeps edits/progress; confirm restores fictional records and clears demo progress, including completed-tour acknowledgements. Your real workspace stays separate. There is no automatic reset preference. The operator reported all eight focused R2 checks passed on a live iPhone 17 Pro Max; OS version and exact deployed revision were not supplied.

[Brief help](screenshots/26-brief-help.png) · [More details](screenshots/27-help-details.png) · [Glossary return](screenshots/28-glossary-return.png) · [Start fresh chooser](screenshots/29-start-fresh.png). Chromium phone-width captures; the operator subsequently reported all eight focused R2 checks passed on a live iPhone 17 Pro Max; OS and exact deployed revision were not supplied.

## Team Sync help (real workspace only)

The real workspace has a question mark beside Team Sync. It explains the optional self-hosted beta and its data-sharing limits. Both the action and its help remain hidden in this fictional demo. This is another partial 3C slice; combined 3D and the other four scenarios remain pending.
