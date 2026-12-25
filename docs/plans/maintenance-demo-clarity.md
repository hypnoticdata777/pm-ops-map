# 3C-R1: Maintenance demo clarity

Status: closed on the latest user-reported physical iPhone check after merge in PR #118. Automated verification is recorded in #118. The operator replied to the focused checklist that testing was complete and supplied goal-header and priority-label screenshots. Exact device/iOS/browser version and deployed commit were not recorded. This is scoped user acceptance, not general browser certification.

## Location and naming

- Workstream: guided-demo phase 3 usability refinements, separate from the architecture phases in ROADMAP.md.
- Parent: **3C — practical help for controls**, still incomplete.
- Current refinement: **3C-R1 — Maintenance demo clarity**. R1 means the first bounded refinement inside 3C; it does not rename 3A/3B or introduce a new main phase.
- Three steps: **3C-R1.1 Goal and explanation**, **3C-R1.2 Visible priority**, **3C-R1.3 Verification and documentation**.
- Return point: **3C — handbook help** for Handbook .md, Handbook .html and Print Handbook. Then complete remaining control help, perform **3D — combined walkthrough**, and resume **guided-demo phase 4 — the four remaining scenarios**. Phase 5 is the final cross-scenario/delivery review. Release publication remains separate.

## Baseline and reason

JSON help merged in PRs #105 and #111. All five CSV export explanations merged in PR #117. Earlier reported iPhone checks cover the header, DEMO disclosure, work-order filters and Export JSON help. Latest iPhone feedback and screenshots identify a hard-to-distinguish maintenance goal heading and an unexplained orange dot on a completed card. Do not infer a pass of every Import/CSV help or recovery path from this feedback; exact iOS/browser version and deployed commit are not recorded.

Before 3C-R1, the active-tour renderer placed its scenario title and step heading in one visual panel. Work-order priority used a colored dot with a hover title, which was difficult to discover on touch devices. The completed gate-repair example has status completed and priority medium. These are independent properties.

## Verified capability boundaries

The app creates/edits work orders individually and exports all work orders as CSV. Compatible PM Ops Map JSON workspace import can include work orders, through the existing review/replacement flow. Portfolio CSV import is available separately for properties, tenants and vendors. There is no work-order CSV column-mapping import. Do not advertise arbitrary spreadsheet uploads, technician dispatch, appointment booking or verified repair completion in this tour.

Work-order CSV importing is a **separate unprioritized backlog item**, outside 3C-R1 and not a prerequisite for returning to handbook help. A later proposal must define accepted columns/formats, validation, preview, duplicates, property/vendor/person references, status/priority/date/cost handling, append-versus-replace semantics and recovery before implementation.

## 3C-R1.1 — Goal and explanation

- [x] Keep Tighten maintenance flow as the scenario name, in its own compact shaded/bordered header above step instructions.
- [x] Add a short purpose line: Give each repair a clear owner and a visible next step.
- [x] Add a question-mark control explaining the fictional exercise: identify an unassigned example repair, choose/save an owner, move it to Scheduled and understand follow-through.
- [x] Explain existing actions only; do not promise work-order CSV uploading or operational automation.
- [x] Retain a clear Step X of 5 and the current step title below the goal header.
- [x] Preserve tour conditions, saved progress, filter recovery, focus, highlight and navigation behavior.

Implementation files: `js/demoTour.js` for generated scenario header/help markup; `js/controlHelpData.js` for a known-ID maintenance explanation with examples/limits; `css/style.css` for scoped goal-header layout. Inspect `js/demoScenarios.js` for a consistent short description; edit wording there only if needed. Reuse the native dialog in index.html and delegated controlHelp.js behavior; no duplicate dialog or new preference is planned.

## 3C-R1.2 — Visible priority

- [x] Show a compact Medium priority label beside the orange indicator on that example.
- [x] Apply the same labeled badge pattern to High, Medium and Low priorities across work-order cards in real and demo modes, including completed cards.
- [x] Keep the dot decorative once the text states its meaning; do not rely on hover/color alone.
- [x] Preserve the recorded priority when a status changes. Completed remains a status, not a priority.
- [x] Check wrapping around location/title and controls at phone width.

Implementation files: `js/views/workorders.js` for the labeled card badge, `css/style.css` for a work-order-specific badge selector. Preserve existing priority colors and avoid changing shared task-dot styling or stored records. Update only intentionally changed DOM expectations in characterization tests if required; model/storage expectations must remain identical.

## 3C-R1.3 — Verification, documentation and return

- [x] Unit/browser checks: help opens without mutation or tour advancement, correct focus after closing/rerender, accurate priority labels at every status, no import/export regressions.
- [x] Tour checks: step navigation, saved assignment/scheduling, Show example filter recovery, restart/resume and real/demo isolation.
- [x] Inspect phone/desktop and short-landscape screenshots; keep heading/highlight scroll clearance correct despite the new header height.
- [x] Extend the existing verification suites, including the extracted-package maintenance journey. Run all repository-required type, glossary, unit, browser, server, audit, production and clean-artifact gates before pushing; record results in the implementation PR.
- [x] Update README, demo guide, browser support, code glossary, changelog and release/contributor guidance where affected; update this checklist, usability plan, guided-demo spec and ROADMAP in the same implementation PR. Record screenshot revision and viewport.
- [x] Complete review/merge of one implementation PR for both visual changes; do not mark all 3C complete.
- [x] Focused iPhone check: user reported testing complete after the goal/help/priority checklist and supplied goal-header/priority screenshots. The help interaction was user-reported, not independently observed. Keep this distinct from automated browser evidence.
- [x] Return to 3C handbook help preparation at the operator’s request; R1 now has user-reported device sign-off. Do not start CSV-import work or the four remaining scenarios as part of this refinement.

Verification suites: `js/__tests__/demo-tour.test.js`, `js/__tests__/maintenance-demo.test.js`, `js/__tests__/control-help.test.js`, existing work-order/characterization tests, `e2e/maintenance-demo.spec.js`, `e2e/demo-orientation.spec.js`, `e2e/control-help.spec.js`, and `e2e/release-artifact.spec.js` as applicable. Add cases to existing suites rather than duplicating them.

## Tradeoffs and completion boundary

The separate goal header and text priority badge take additional screen space. Keep the always-visible purpose to one short sentence; put detail behind the question mark and verify phone wrapping and short-landscape scrolling. Reuse existing help behavior and CSS conventions to limit maintenance and avoid a new dependency. A small coordinated PR covers the two related clarity issues; larger navigation redesign and work-order importing remain separate.

3C-R1 is complete only when both clarity changes have passed automated review and the focused deployed iPhone check is recorded. An outstanding device check must remain explicit even if a subsequent handbook-help proposal is prepared. 3D is the final combined walkthrough after the remaining 3C help is complete; prior individual checks do not automatically close it.

## Implementation checkpoint

Branch: `feat/maintenance-demo-clarity`, based on master `7359b59` and planning commit `93cff73`. The goal/help and priority-label changes are implemented. Automated coverage includes both a read-only help check after a tour redraw and real records retaining priority through all stages/reload. Safety mutations are rejected. Only 26 workOrdersView HTML hashes changed in the characterization baseline; model/persistence expectations are unchanged. Phone/desktop screenshots are recorded in docs/screenshots/README.md. The implementation PR carries final gate counts and clean-artifact provenance.

PR #118 is merged and its focused user-reported iPhone check closes 3C-R1. Handbook help merged in #119. Copy/Paste State help merged in #120. R2 merged in #121 and is closed on scoped user-reported 8/8 live iPhone 17 Pro Max checks. Team Sync help is the current partial 3C slice; remaining help, combined 3D validation and phase 4 remain pending. Future date-chip and board-view ideas are tracked separately in work-order-usability-backlog.md.

## Latest iPhone sign-off

The operator reported completing the focused check and supplied screenshots showing the separate Tighten maintenance flow goal box and readable Low/Medium priority badges, including completed cards. Accept the reported goal-help test without claiming independent observation of its opening/closing behavior. Close 3C-R1. New clipboard help, handbook help, clipboard/file recovery and the complete 3D walkthrough are not established by this evidence. Later date-editing and view-selection suggestions are captured in [work-order usability backlog](work-order-usability-backlog.md), not implemented here.
