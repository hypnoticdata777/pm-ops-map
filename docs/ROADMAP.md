# PM Ops Map Roadmap

The single source of truth for what has shipped, what is in progress, and what comes next. The README's [Roadmap](../README.md#roadmap) section is the short version; this is the detail. Update this file in the same PR that finishes (or re-scopes) a step.

**Current checkpoint:** 3C-R2 merged in #121 and is closed on the operator’s eight passed live iPhone 17 Pro Max checks. Team Sync help is the current partial 3C review slice. Audit/backups/alerts/reset help where applicable, combined 3D validation and guided-demo phase 4 remain pending. WO-UX-1/WO-UX-2 remain backlog only. Architecture Phase 1C remains in progress.

## Status at a glance

| Phase | Theme | Status |
|---|---|---|
| 0 | Trust: security, data safety, privacy, demo, dependency hygiene | ✅ Done |
| 1A | Foundations: stable task IDs, runtime schemas, JSDoc types (steps 1–3) | ✅ Done |
| 1B | Foundations: pure domain layer, one commit path (steps 4–5) | ✅ Done |
| 1C | Foundations: event delegation, E2E expansion (steps 6–7) | 🚧 In progress (Map & Review converted) |
| 2 | Positioning: Map → Assign → Review → Share | ✅ Done |
| 3 | Responsibility intelligence | 📋 Planned |
| 4 | Onboarding and responsibilities import | 🚧 Seven-step setup shipped; deeper audit and responsibility CSV mapping remain planned |
| 5 | Sync and deployment hardening, threat model | 📋 Planned |

## Principles that apply to every phase

- **Zero runtime npm dependencies in the client**, and it must keep working from `file://`. Tooling (tests, build, types) can have dependencies; the shipped app cannot.
- **Behavior stays identical unless a step says otherwise or it is fixing a bug.** Foundation work should be invisible to users.
- **Characterization or failing test first, then change the code.** After each fix, *mutation-check* it: temporarily re-introduce the bug and confirm the tests fail. A passing test you have never seen fail proves little.
- **Every change is verified, not just written.** Before every push run the gates below. For any UI change, look at screenshots at desktop and about 390px width.
- **Security conventions are mandatory** ([CONTRIBUTING](../CONTRIBUTING.md#security-conventions)). Anything new that can be imported (a field or a view) is added to the canary fuzz suite in `e2e/helpers/security.js`.
- **One reviewable chunk at a time.** Work ships as small PRs; later groups depend on earlier ones being merged.

### The gate list (all must pass before a push)

```bash
npm run typecheck
npx vitest run
npx playwright test
npm run test:e2e:pages          # production build, under /pm-ops-map/ and file://
(cd server && npm test)
npm audit --omit=dev            # and the same inside server/
npm run build
```

## Phase 0: Trust (done)

Shipped-module tests (Vitest + jsdom importing the real ES modules), XSS and CSV-injection fixes, import and sync validation, data-loss fixes (notes and custom fields in exports and backups, reset deleting backups), in-product privacy messaging, a hosted demo with isolated storage (`?demo=1`), Dependabot and a weekly audit, and GitHub Pages deployment. See the CHANGELOG.

## Phase 1: Foundations

**Why:** make the codebase cheap and safe to extend *before* building the Phase 3 features. Keep behavior identical unless fixing a bug.

### 1A: done

1. **Stable task IDs.** Every starter task has a permanent id (`maintenance-014`), assigned once by `npm run ids:assign`. Saved data, imports, backups, undo and dependencies match by id first, then starter name, then `aliases`. Export schema is v4 (v2/v3 still import). *Result:* rewording a task in `config.json` no longer orphans anyone's progress.
2. **Runtime schemas.** A small hand-rolled schema layer (`js/schema.js`) returning `{ value, errors[] }` with field paths. The import review names the field and record it repairs; sync replies are checked; storage load records its repairs; the sync server validates pushes.
3. **Types without a migration.** JSDoc types with `npm run typecheck` (strict) in CI. The data and boundary modules are fully checked; the rest carry `// @ts-nocheck — TODO(types)` until converted.

### 1B: done

**Status:** both steps are done. `js/domain/` holds workload, coverage and `planAssignments` (with a reason per assignment); `js/commit.js` is the one save-and-refresh path, used by auto-assign, undo, import, removing a person, applying a role template and loading the demo company. A static test (`commit-path.test.js`) keeps the hand-written blocks from coming back, and a golden file recorded before the refactor (`js/__tests__/golden/`) proves behavior did not change.

**Decided along the way (Nov 2026):** importing a workspace or loading the demo company now redraws the screen the user is on (map, team and work orders; the portfolio too after the demo company). Before, those screens kept showing the previous workspace until the user switched tabs. The behavior was preserved through the Phase 1B refactor, then changed deliberately in its own PR so the refactor stayed provably neutral. The golden file shows exactly which fields moved, and `screens-stay-current.test.js` states the promise in plain words.

4. **Pure domain layer** (`js/domain/`: no DOM, no shared-state imports).
   - **Coverage:** de-duplicate the near-identical copies in `launchPlan.js` and `handbook.js`. Today "covered" only means "not UNOWNED".
   - **Workload:** move `buildWorkloadMap` / `countUnowned` out of `state.js`.
   - **Assignment:** extract `planAssignments(state, options)` from `runAutoAssign` in `views/team.js`, returning a *reason per assignment*. Same algorithm, no preview UI yet.
   - Write **characterization tests of the current outputs first**, then move the code; views call the domain functions.
   - *Done when:* the domain modules import nothing from the DOM or shared state, views call them, and the characterization tests passed before and after the move.
5. **One commit path.** The "save + re-render" block (`saveToStorage`, `renderTrackingView`, `updateStats`, `populateOwnerFilter`, `renderLegend`, map/team refresh) is copy-pasted in `runAutoAssign`, `undoLastAction`, `_applyImportedState`, `setTaskOwner` and others. Replace it with one `commit()` helper (persist, re-render affected views, update beacons and stats), starting with the duplicated sites.
   - *Done when:* those sites use `commit()` with no behavior change.

### 1C: in progress

**Status:** `js/actions.js` is the delegation layer. The Map & Review (tracking) screen is converted: no inline handlers in what it renders, its functions are no longer on `window` (two modal close buttons in `index.html` still use `closeTaskNotes` / `closeCustomFields` until the modals are converted), and a browser characterization recorded on the old code (`e2e/tracking-interactions.spec.js`, `e2e/golden/tracking/`) passes unchanged. Next: team, work orders, portfolio, map and launch plan, then modals and the navigation, then the E2E expansion.

**Found along the way, and fixed:** pressing Enter in the task rename box did not save (the Enter handler marked the edit as saved and then blurred, and the blur handler skips saving once an edit is marked). The conversion left it as recorded so it stayed provably neutral; it was then fixed on its own (Nov 2026), with the recording updated for exactly the Enter step.

**Hidden couplings to fix in their own slice:** `launchPlan.js` finds the Map tab with `document.querySelector('[onclick*=map]')` (breaks when the navigation is converted; select by `data-view` instead), and still reaches `showNewWorkOrderModal`, `downloadOperationsHandbook` and `switchView` through `window` (the window-binding removal for those must turn them into imports first). The tracking slice removed the same kind of coupling for `applyFilter`.

6. **Event delegation.** Replace the ~139 inline `on*=` handlers and the `Object.assign(window, …)` block in `app.js` with `data-action` attributes and one delegated listener per view, **incrementally, one view at a time** (tracking → team → work orders → portfolio → map/launch plan → modals). Update `render-escaping.test.js` (it asserts exact `onclick` strings), CONTRIBUTING and the e2e scanner.
   - *Done when:* a test proves rendered HTML contains no `on*=` attributes, the `window` bindings are gone, and the XSS suite is still green.
7. **E2E expansion** (woven in as the other steps land): onboarding → edit → export → reset → import; auto-assign and undo; backup restore; a **Team Sync conflict against the real server**, spawned by Playwright with a temporary `DATA_DIR`. Wire into CI, keep total run time reasonable, and report `npm run test:coverage` before and after.

### Phase 1 PR split

| PR | Steps | Status |
|---|---|---|
| A | 1–3 | Merged (#64) |
| B | 4–5 | Merged (#78, then a follow-up finishing step 5) |
| C | 6–7 | After B |

## Phase 2: Positioning (done)

Reposition the product around **Map → Assign → Review → Share**: the README and navigation, explicit "context" views (Work Orders, Portfolio), and documented non-goals. See `docs/field-notes/` and the README's [Non-goals](../README.md#non-goals).

## Phase 3: Responsibility intelligence (planned)

Deepen the Map → Assign → Review → Share loop rather than widening the product. Candidate scope (to be refined when Phase 1B lands, since it builds directly on the domain layer):

- **Backup owners** for each responsibility
- **Review dates and cadence**
- **Criticality** of a responsibility
- **Coverage and readiness diagnostics** (beyond "is it unowned?")
- **Explainable auto-assign:** a preview showing the reason for each proposed assignment before anything is applied (builds on `planAssignments`)
- **Reports**

## Phase 4: Onboarding and responsibilities import (partially shipped)

**Shipped in PR #92:** one seven-step operation setup guide, starter-property contact guidance, solo/team roster confirmation, 12 existing starter responsibilities, maintenance review without closing real repairs, deferral/resume, and a final review. Detailed launch resources and the full responsibility map remain available. Local preferences do not change business schemas or sync payloads. See [the setup specification](operation-setup.md).

**Operator guidance:** Terms & Help adds 40 shared-source definitions, aliases, category filtering, and six contextual explanations. The generated user reference is separate from the developer code glossary.

**Remaining:**

- Deeper guided operational audits beyond the starter loop.
- **Responsibilities CSV import with column mapping** (portfolio CSV imports are already available and are a separate capability).
- Additional documented sample operating paths.

This product walkthrough does not finish Phase 1C event-delegation work for the remaining legacy views.

## Phase 5: Sync and deployment hardening (planned)

Make the optional, self-hosted **trusted-team** sync server safe to deploy, and write a **threat model**. Known issues to address (documented, not yet fixed):

- The in-memory rate limiter never evicts IPs and ignores `trust proxy`.
- `scryptSync` blocks the event loop on every poll.
- `writeFileSync` is not atomic.
- The passphrase minimum is only 4 characters.
- The passphrase is stored in plaintext in browser storage.
- The Docker image runs as root, and `ALLOWED_ORIGINS=*` is the default.

## Housekeeping and ongoing work

- **Type conversion backlog:** files marked `// @ts-nocheck — TODO(types)` (`grep -rn "ts-nocheck" js/`). A guard test (`js/__tests__/typecheck-guard.test.js`) lists them; delete a name when you convert the file.
- **Dependabot:** 14 PRs were open at the last review. Several are real major upgrades (for example Express 5, which needs a careful look at `req.ip`, body parsing and routing). They are not part of any phase above.
- **CI guardrails in place:** branch protection on `master`, Dependabot alerts and security updates, a weekly audit that opens an issue when it fails, tests that find nav tabs by `data-view` rather than label text, browser jobs pinned to a specific Ubuntu image (a test fails if one goes back to `ubuntu-latest`), and a weekly CI canary that runs the browser suite on the unpinned runner and opens a `ci-canary` issue when it fails (see CONTRIBUTING, "When CI is red and your change did not cause it").

## Out of scope for now

Anything that turns the map into a system of record, and any feature that requires an account to use the client app. Per the README's [Non-goals](../README.md#non-goals), PM Ops Map is not an accounting, rent-collection or payment platform; a tenant-facing portal or resident communications system; a maintenance dispatch or vendor marketplace; a document-storage system; or a full property-management system of record. The Portfolio and Work Orders views stay deliberately lightweight context around the responsibility map.


## Delivery accuracy and release packaging

Delivery documentation now distinguishes hosted use, source builds, and published assets. Versioned ZIP packaging, extracted-artifact checks, checksum-bound test evidence, and draft-only tag automation are implemented; the first release still requires explicit version/tag selection, artifact review, and publication. Backup guidance PR #100 is merged. Physical browser verification remains specific to the tested revision and flows. See [release packaging](releases.md).

## Guided demo delivery plan

The [guided demo specification](plans/guided-demo.md) defines a goal chooser and separate demo guidance without changing real setup completion. This is a delivery workstream, separate from the numbered architecture phases above.

| Demo phase | Scope | Status |
|---|---|---|
| 1 | Verify baseline, define behavior and maintenance acceptance criteria | Specification complete; no runtime changes |
| 2 | Chooser, isolated tour progress, guidance and navigation | Merged in PR #101 |
| 3 | Complete maintenance scenario and validate on iPhone | Merged in PR #102; operator reports successful maintenance use on iPhone |
| 4 | Operation overview, ownership, workload and gap scenarios | Planned |
| 5 | Final documentation, regression and delivery verification | Planned |

Before guided-demo phase 4, complete the [phase 3 usability refinement loop](plans/demo-usability-refinements.md):

| Refinement | Scope | Status |
|---|---|---|
| 3A | Stronger header, compact sticky DEMO disclosure, measured scroll clearance | Merged in PR #103; operator reports successful iPhone header/disclosure check |
| 3B | Work-order quick filters in app and demo | Merged in PR #104; operator reports successful iPhone filter check |
| 3C | Practical question-mark help | Partial: JSON help merged (#105, #111); CSV export help merged (#117); 3C-R1 closed on user iPhone report; handbook help merged (#119); clipboard help merged (#120); 3C-R2 closed on scoped user-reported 8/8 iPhone 17 Pro Max checks; Team Sync help on review branch |
| 3C-R1 | Maintenance demo clarity: three steps | Merged in #118; closed on latest user-reported iPhone check |
| 3C-R2 | Brief help, glossary return and chooser Start fresh | Merged in #121; closed on scoped user-reported 8/8 iPhone 17 Pro Max checks |
| 3D | Combined validation and fresh iPhone check | Pending 3A–3C |

These are guided-demo subphases, not the architecture phase numbers above. The dated operator report covers header/disclosure, filters and Export JSON help; it does not establish the new Import help or full recovery behavior. Resume the four remaining scenarios only after the combined 3D gate.

## Handbook-help checkpoint (partial 3C)

Handbook help merged in PR #119. The later user-reported iPhone sign-off closes 3C-R1 (#118). The operator requested branch cleanup and handbook help for Handbook .md, Handbook .html and Print Handbook. Reuse the existing read-only dialog/styles, explain editable Markdown versus an HTML snapshot versus a browser print request, and include review/privacy/recovery limits. PDF availability is browser-dependent, not a guaranteed app download. No handbook generator or printing behavior changes were included. Clipboard help merged in #120. Team Sync help is the current review slice; audit/backups/alerts/reset help and 3D remain pending. The verified merged-branch cleanup is recorded in [branch cleanup](branch-cleanup.md).

## Clipboard-help checkpoint (partial 3C)

Copy State and Paste State question marks explain complete-workspace JSON transfer, clipboard history/sharing and unavailable/denied access. Paste opens the existing import review and applies only after confirmation; included data can replace current data. Help itself must not read/write the clipboard, query permissions, import, confirm or persist anything. Existing clipboard actions are unchanged. The operator’s two new work-order ideas are logged in [usability backlog](plans/work-order-usability-backlog.md); no date shortcut or board-view redesign is included.

## Team Sync help checkpoint (partial 3C)

Read-only toolbar help uses the existing brief/detail dialog and approved Team Sync/Workspace terms. The fictional demo hides the entire control pair. Guidance covers the self-hosted beta, automatic incoming updates, whole-workspace conflicts, shared access, HTTPS, locally unencrypted passphrase storage and disconnect/backup limits. Connection behavior is unchanged. See [Team Sync help](plans/team-sync-help.md). R2’s eight user-reported live iPhone 17 Pro Max checks cover brief help, details, glossary return, closing without advancement, saved resume, reset cancellation, confirmed reset and phone usability. They do not validate this new Team Sync help or complete 3D. No OS version or exact deployed commit was supplied.
