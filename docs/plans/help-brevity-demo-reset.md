# 3C-R2: Shorter help and clearer demo reset

Status: implementation on `feat/help-brevity-demo-reset`; review/merge, final gate evidence and a focused deployed iPhone check are pending. This is one bounded refinement inside unfinished 3C, not a new main phase. 3C-R1 remains closed on its scoped user-reported iPhone sign-off. Clipboard help merged in PR #120.

## Reason and boundary

The operator found the maintenance help too wordy and could not readily discover Reset demo from Resume on the chooser. The app already has 40 approved Terms & Help glossary entries and a confirmed, namespaced reset. Reuse them. No new glossary/index, automatic reset preference, workspace schema, business action, dependency, work-order date shortcut or board-view redesign is included. WO-UX-1/WO-UX-2 remain future proposals.

## Steps and implementation

### 3C-R2.1 — Concise content

All 13 current help entries have one summary, a short Try action and an essential warning. This first layer stays below 70 guidance words per entry; warnings are not sacrificed to meet the target. Original descriptions, both examples and detailed notes are retained under More details. The original fields were independently compared before/after migration and retained exactly. Related term IDs point to approved definitions; glossary definitions and generated user-glossary.md remain unchanged.

Implementation: controlHelpData.js adds summary/action/warning/terms to existing checked-JSDoc entries. Existing detailed fields remain the canonical long guidance. Any later content edit must keep the brief and detailed guidance consistent.

### 3C-R2.2 — Help and glossary navigation

index.html separates the brief content, a native details disclosure and related terms. aria-describedby references the brief fields rather than collapsed detail, preventing the entire long explanation being read as the dialog description. controlHelp.js renders text safely and traps keyboard focus across visible controls, replacing Close-only trapping. Details start collapsed on a new help entry.

Related-term buttons use data-help-glossary, not data-glossary, so the standalone glossary listener cannot also open a second modal. The help's close event restores scroll locking before handing off to openGlossary. Only one native dialog is open. A one-shot onReturn hook in glossary.js returns Back, Close, Escape and backdrop exits to the same help, disclosure state and scroll position, with focus on the selected term. Closing that help returns to the original question mark or its redrawn replacement. Standalone Terms & Help retains its normal close/focus behavior, and the return hook is cleared after use. No search/disclosure state is persisted.

### 3C-R2.3 — Start fresh on the chooser

demoTour.js shortens the chooser introduction and groups Resume/Review (when available), Start fresh and Explore freely. Start fresh is available in the demo chooser even without a resume checkpoint. It delegates to an injected onStartFresh adapter; app.js passes the existing resetDemo function. demo.js only clarifies the confirmation text to mention demo edits/progress and real-workspace isolation. The demo-only namespace removal, reseeding and reload path remain unchanged. The existing DEMO dropdown reset also remains available.

Cancel preserves all data and checkpoints. Confirm removes demo edits, selected/resume/completion progress and restores fictional records on reload. Real workspace records remain untouched. Saved sessions stay the default; no always-reset setting is added.

### 3C-R2.4 — Verification and documentation

Coverage includes short visible warnings, retained details, keyboard reachability, no business/clipboard/storage action from help, all glossary return paths, standalone glossary behavior, redrawn opener focus, no stacked dialogs, reset cancellation, confirmed reset/resume clearing, real/demo isolation and existing maintenance/exports/imports. The extracted package checks glossary navigation and reset after a completed tour. Phone/desktop and short-landscape evidence are separate from physical iPhone results.

Final repository gates, mutation-check evidence and clean-artifact provenance belong in the implementation PR. After review/merge/deployment, ask the operator to check brief help → More details → glossary → back, then cancel/confirm Start fresh on iPhone. Do not mark this device check passed from Chromium emulation.

## Return route

3C-R2 → remaining 3C control help (sync, audit, backups, alerts/reset where applicable) → 3D combined walkthrough → guided-demo phase 4's four remaining scenarios → phase 5 final delivery review. New controls added later must use the same brief/detail pattern. Publication remains a separate action.

## Tradeoffs

Progressive disclosure adds a tap for detail but makes the first screen easier to scan. Critical replacement/privacy/automation limits remain visible. Reusing the glossary avoids competing definitions; coordinated dialog transitions add focus/scroll lifecycle code. A visible reset adds one chooser action but retains confirmation and session saving by default. The technical detail needed for uncommon failures stays available rather than being removed.

## Implementation checkpoint

Baseline master `965bdfc`; branch `feat/help-brevity-demo-reset`. Content/UI/reset implementation and focused checks are complete. All 747 app unit tests passed, including the existing real/demo reset guards. Additional checks cover all 13 concise entries and valid term IDs, safe text rendering in the new fields, glossary Back/Close/Escape/backdrop return after a redraw, standalone glossary behavior, and chooser reset cancel/confirm. Mutation checks reject retained stale expansion, a missing glossary return and an unwired reset adapter. Final source/production/offline gate counts and clean-artifact provenance belong in the PR.

Open items: review/merge/deploy, then a focused iPhone check of brief help → More details → glossary → back, and cancel/confirm Start fresh. Resume remains the default. Keep R2 open until its scoped device result is recorded, then continue the remaining 3C help.
