# Contributing to PM Ops Map

Thanks for your interest in contributing. PM Ops Map is built to be simple — the goal is to keep it that way while making it more useful for real property management companies.

## Product Boundary

PM Ops Map's wedge is responsibility clarity: **Map → Assign → Review → Share**. Contributions should strengthen that workflow or make the resulting map easier to understand and hand off.

The project is not intended to become an accounting system, payment platform, tenant portal, document store, maintenance dispatch system, or full property-management system of record. The Portfolio and Work Orders views are lightweight context around the map, not authoritative records. Please keep that boundary in mind when proposing features.

## Ways to Contribute

### 1. Share Your Department Templates
If you've customized `config.json` for your company and built something useful — a new department, a better task breakdown, or a department specific to HOA or commercial PM — open a PR. Other companies benefit directly.

### 2. Report Issues
Found a bug or something that doesn't work in your browser? [Open an issue](https://github.com/hypnoticdata777/pm-ops-map/issues) with:
- What you expected to happen
- What actually happened
- Browser and OS

### 3. Submit a Feature
Before building something large, open an issue first to discuss it. The core app is intentionally simple — features that require an account/login to use the app itself, or break the "open index.html and it works" zero-setup experience, won't be merged into the client.

The one exception is `server/` — an optional, self-hosted sync server (see `server/README.md`) that lets a team share one workspace live instead of copy/pasting state between devices. It's a separate, independently deployable package with its own `package.json`, tests, and Docker setup. The main app must keep working with zero backend if you never touch it; changes to `server/` should keep that same "no accounts, just a workspace name and a passphrase" simplicity rather than growing into full user management.

Features that are welcome:
- New visualization options that work with the existing SVG engine
- Better mobile UX
- Drag-and-drop reordering
- Undo/redo
- Due dates and priority levels on tasks
- Audit trail / change log
- Improvements to the optional sync server (conflict handling, storage backends, deployment docs) that don't compromise its zero-account simplicity

## Getting Started Locally

```bash
git clone https://github.com/hypnoticdata777/pm-ops-map.git
cd pm-ops-map

# Option A — no build step (quickest)
python -m http.server 8000

# then open http://localhost:8000

# Option B — dev server with live reload
# Requires Node.js 22.12 or newer
npm install
npm start       # runs at localhost:8080
```

To work on the optional sync server:

```bash
cd server
npm install
npm start       # listens on :4000 — see server/README.md
```

## Project Structure

```
pm-ops-map/
├── config.json         Starter departments, tasks, owners, colors, and affinities
├── index.html          Main layout, modals and navigation (controls use data-action; see "Wiring controls")
├── css/style.css       Application styles
├── js/
│   ├── app.js          Browser entry point; registers each screen's actions (and, until the conversion finishes, the remaining window handlers)
│   ├── actions.js      Event delegation: data-action name -> function
│   ├── state.js        Shared in-memory state and constants
│   ├── storage.js      localStorage, profile, audit, and reset helpers
│   ├── io.js           JSON/CSV export, import, clipboard sync, and undo
│   ├── sync.js         Optional team sync client — talks to server/
│   ├── setupModel.js  Pure seven-step progress and starter coverage rules
│   ├── setupPreferences.js Local, demo-isolated walkthrough choices
│   ├── setupGuide.js  Guided UI and form handoffs
│   ├── launchPlan.js   Supporting launch resources and readiness checks
│   ├── handbook.js     Markdown handbook export
│   ├── schema.js       Hand-rolled schema layer: field helpers, record/collection validation, error paths
│   ├── normalize.js    Sanitizers for every path that loads outside data (built on schema.js)
│   ├── syncEnvelope.js Checks the shape of Team Sync server replies
│   ├── types.js        Shared JSDoc type definitions (no runtime code)
│   ├── taskIdentity.js Permanent task ids: stamping at boot and matching saved rows to tasks
│   ├── privacy.js      Data-handling guidance and export confirmations
│   ├── demoMode.js     ?demo=1 detection and storage-key namespacing
│   ├── demo.js         Hosted demo: seeding, banner, reset
│   ├── showcase.js     The fictional workspace the demo loads
│   ├── views/          Tracking, map, team, portfolio, and work order screens
│   └── __tests__/      Vitest unit tests — they import the shipped ES modules directly
├── scripts/            Maintenance scripts (assign-task-ids.mjs)
├── e2e/                Playwright browser tests (security regression suite)
└── server/             Optional sync server — separate package.json, own deps, own tests
```

Starter operating data lives in `config.json`. Runtime state is loaded by `app.js`, kept in `state.js`, and persisted by `storage.js`. Feature rendering lives in the relevant `js/views/` module.

## Editing `config.json` tasks

Every task has a permanent `id` (`<department>-<NNN>`, e.g. `maintenance-014`). Saved data, imports and backups find a task by that id, so its visible `name` is free to change.

- **Adding a task:** write `{ "name": "…", "owner": "UNOWNED" }` on its own line, then run `npm run ids:assign`. It adds ids to tasks that lack one and never changes an existing id. A test fails if any task has no id or two share one.
- **Rewording a task:** change `name` only — never the `id`. Also list the old wording in `"aliases": ["old name"]` so data saved *before ids existed* (and old exports) still finds the task. Data saved since ids shipped follows the id on its own.
- **Moving a task to another department:** keep its `id`; progress follows it.
- **Removing a task:** delete the line. Do not reuse its id for a different task.
- Keep each task on a single line; the id script refuses a layout it can't edit safely.

## Security Conventions

PM Ops Map renders data it did not create — imported JSON, pasted clipboard text, Team Sync snapshots, restored backups — so every contribution follows these rules:

1. **Never put user data inside JavaScript source.** Controls are wired with `data-action` (see "Wiring controls"), and the data they need travels in `data-*` attributes, escaped, never inside the attribute that names the action:
   ```js
   // Good
   `<button data-action="delete-work-order" data-id="${escapeHtml(wo.id)}">`
   // Bad — an id containing a quote runs attacker-controlled script
   `<button onclick="deleteWorkOrder('${wo.id}')">`
   ```
   Screens that have not been converted yet still use `onclick="fn(this.dataset.id)"`; the rule there is the same (read from `this.dataset`, never interpolate into the call).
2. **Escape every dynamic value** that goes into HTML with `escapeHtml()` — text, attributes, and `title`/`aria-label` alike. Numbers should go through `Number()`.
3. **Class names and `data-*` values must come from a known list.** Use `asStatus()` / `asPriority()` / `asHex()` from `js/state.js` rather than interpolating the raw value.
4. **Links:** only store and render `normalizeUrl(url)` (http/https only).
5. **Anything that loads outside data goes through `js/normalize.js`** (`sanitizeWorkspace`, `applySavedTasks`, `normalizeAuditLog`, …). Don't assign imported objects straight into shared state.
6. **Exported CSV cells** must go through the CSV helpers so spreadsheet formulas are neutralized.
7. **Storage keys** are defined once, in `js/storage.js`, through `namespacedKey()` (see `js/demoMode.js`). Never write a literal `'pm-ops-…'` key anywhere else: the hosted demo relies on every key being namespaced so it can't touch a real workspace, and a test fails if a literal key appears outside those two files.
8. **Exports** should call `confirmSensitiveExport()` before writing a file that can contain tenant information and `announceExport()` afterwards (see `js/privacy.js`); don't add a new export path that skips them.

`npm run test:e2e:pages` builds `dist/` and runs the smoke and demo suites against the production bundle served under a `/pm-ops-map/` sub-path and from `file://` — run it when you change the build, asset paths, or `index.html`'s script tags.

`npm run test:e2e` runs a browser suite (`e2e/security-xss.spec.js`) that injects a canary payload into every importable field and fails if any view turns it into markup or script. If you add a field or a view, extend `e2e/helpers/security.js`.

## Tests and UI wording

Browser tests find the nav tabs by `data-view` (`.nav-tab[data-view="map"]`), not by their visible text, so changing a tab's label is safe. If you add a tab, give it a `data-view` that matches both the view it opens and its `#<view>-view` container; `js/__tests__/nav-tabs.test.js` checks this. For other UI text, search `e2e/` and `js/__tests__/` for the old wording before you rename it, or select by `data-*` / `id` instead of text in new tests.

## Writing the history

Commit messages and PR descriptions are the project's long-term memory: a merge commit is read years later by someone who was not in the conversation. Write them for that reader.

**Voice.** Neutral and factual, about the project. No "I", no "you", no "as we discussed", and no requests to a reviewer (those belong in a comment on the PR, not in the text that becomes history).

**Structure.** Each PR description (see `.github/pull_request_template.md`) answers five questions:

- **Milestone:** what this marks in the project's story.
- **Evolution:** what existed before, what this changes, what it sets up next.
- **Why:** the reason, in terms of the user or the system.
- **Tradeoffs:** what was chosen and what it costs, plus the alternatives that were not taken and why.
- **Verification:** what was run and what it showed, including anything that failed or could not be checked.

A short example of the difference:

> Before: "I broke the logic on purpose in 11 ways and the golden file caught them. Please decide whether the map should refresh."
>
> After: "The refactor was verified against a golden file recorded beforehand; deliberately breaking the logic in 11 ways failed between 3 and 29 tests each. Whether the map redraws after an import is recorded in docs/ROADMAP.md as a product decision."

**Comments in code** follow the same idea: say *why*, not what the next line does. When a choice has a history or a cost, record it next to the code with a date, for example `History: until Nov 2026 this list stopped at 'portfolio'...` and `Tradeoff: ...`, so the next person does not have to rediscover it.

## Types (JSDoc + `npm run typecheck`)

The client is plain JavaScript with no build step, and it is type-checked with JSDoc comments: `npm run typecheck` runs `tsc` over `js/` (`allowJs`, `checkJs`, `strict`, `noEmit`). CI runs it before the tests.

- Shared shapes (Task, Employee, WorkOrder, Property, Tenant, Vendor, WorkspacePayload, ImportReport, …) live in `js/types.js`. Pull them into a file with `/** @import { Task } from './types.js' */`.
- Annotate with `@param` / `@returns` / `@type`. Don't use `any`: if a value really is untrusted, type it `unknown` and narrow it (see `normalize.js`); if you must reach for `any`, say why in a comment next to it.
- Files that are not converted yet start with `// @ts-nocheck — TODO(types): …`. To convert one, delete that line, fix what `npm run typecheck` reports, and remove it from `NOT_CONVERTED_YET` in `js/__tests__/typecheck-guard.test.js`. New files are checked from the start.

## Dependency Updates

Dependabot opens weekly update PRs (`.github/dependabot.yml`): minor and patch bumps are grouped, every major bump is its own PR, and the sync server's production dependencies (Express, cors) are grouped apart from test tooling. CI audits production dependencies of both packages on every push, and `.github/workflows/audit.yml` repeats that weekly so a newly published advisory fails loudly even when nobody is pushing. When a Dependabot PR is green, merge it; when it is a major bump, read the changelog first.

The client (`index.html`, `js/`, `css/`) has no runtime npm dependencies and should keep it — everything in the root `package.json` is test or build tooling.

## Wiring controls

A control says what it does with `data-action="name"`; one listener installed in `js/actions.js` looks the name up and calls the function. Nothing is global and no JavaScript is built from data.

```js
// in the view: markup carries the name, and the data it needs as data-* attributes
`<span class="status-pill" data-action="cycle-status">…</span>`   // the row around it has data-dept-id / data-task-idx

// in the view's actions table (exported, registered once in app.js)
export const trackingActions = {
  'cycle-status': el => { const { deptId, taskIdx } = _taskRef(el); cycleTaskStatus(deptId, taskIdx); },
};
```

- Click is `data-action`; other events are `data-action-dblclick`, `data-action-change` and `data-action-input`.
- A handler is called as `handler(element, event)`. `element` is the control that carries the attribute (what `this` was in an inline handler). Read data from `element.dataset` or from the element's row or modal.
- Ancestors with an action run too, innermost first, until a handler calls `event.stopPropagation()`. To also keep a later document-level listener (a click-outside closer) from seeing the click, use `event.stopImmediatePropagation()`.
- A name that is not registered logs `console.error`, and the browser test that clicks the control fails on it.
- Add the new name to the screen's actions table and use it in markup; `js/__tests__/tracking-delegation.test.js` shows the checks a converted screen gets (no `on*` attributes in anything it renders, every name registered, none unused, no window binding).
- Converted so far: the Map & Review screen. Remaining screens and modals are converted one at a time (see `docs/ROADMAP.md`, Phase 1C).

## Pull Request Guidelines

- Keep PRs focused — one change per PR
- If you're editing `config.json`, make sure the data structure matches the existing schema exactly
- If you're wiring a control, use `data-action` (below). If you're editing a handler on a screen that still uses `onclick`, update both `index.html` and the `Object.assign(window, ...)` block in `js/app.js`
- If you're editing a view, keep changes in the relevant `js/views/` module when possible
- No new runtime dependencies in the client app (`index.html`, `js/`, `css/`) — it should keep working as browser-native HTML, CSS, and JavaScript with zero installs. `server/` is a separate package and may have its own minimal dependencies.
- Run `npm run typecheck` and `npm test` before submitting — both must pass. If you touched rendering, import/export, or storage code, also run `npm run test:e2e` (one-time setup: `npx playwright install chromium`). If you touched `server/`, also run `npm test` inside `server/`.
- Test the real modules: import from `js/*.js` in your tests. Don't add `.cjs` mirrors or test-only copies of browser code.

## When CI is red and your change did not cause it

Sometimes a check fails because the ground moved, not the code: a runner image changed, a tool no longer installs, an action runtime was retired. The Nov 2026 case: `ubuntu-latest` began resolving to Ubuntu 26.04, the pinned Playwright could not install a browser there, and every pull request went red at `npx playwright install` before a single test ran.

- **Read the failing step first.** A failure in a setup or install step (before any test output) is about the environment, not your change. A failure with a test name is about your change.
- **Re-running does not pick up a fix.** "Re-run all jobs" reuses the merge snapshot the first run was made on, so it fails the same way. After the fix has reached `master`, use **Update branch** on the pull request (or merge `master` into it), which makes a new snapshot and a new run.
- **The browser jobs are pinned on purpose.** `ci.yml` (`e2e`) and `pages.yml` (`build`) run on a specific Ubuntu image, not `ubuntu-latest`, so the runner cannot change under a pull request. A test (`js/__tests__/ci-canary.test.js`) fails if a job that installs a browser goes back to a moving label.
- **A weekly canary watches what the pin hides.** `.github/workflows/canary.yml` runs the browser suite on the unpinned runner every Monday. If it fails, it opens an issue labelled `ci-canary` saying what is coming; pull requests are unaffected until the pin moves. Fix it before GitHub removes the pinned image: usually upgrade Playwright in its own change, then move the pin.
- **To prove the reporting works,** run Actions > CI canary > Run workflow with `simulate_failure` ticked; an issue should appear. Close it afterwards.
- **Annotations are early warnings.** The yellow notices on a run's summary page (a runner label migrating, a Node runtime being retired) are how GitHub announces these changes. If one names a date, the canary should be green before that date.

## Code Style

- Vanilla JS only — no frameworks, no build-time dependencies in runtime code
- 2-space indentation
- Descriptive variable names over comments
- Functions should do one thing

## License

By contributing, you agree your changes will be licensed under the [MIT License](LICENSE.txt).


## Changing the operation setup walkthrough

Read [the setup specification](docs/operation-setup.md) before changing the sequence. Keep step definitions and business-evidence rules in `js/setupModel.js`; presentation belongs in `js/setupGuide.js`, and local choices in `js/setupPreferences.js`. New modules remain strictly type-checked.

- Preserve the permanent IDs of the 12 starter responsibilities and test missing tasks and owners absent from the roster. Do not change company-wide coverage calculations implicitly.
- Deferred steps remain outstanding; a final review is not operational certification. A vacant-property exception applies to the selected property only. Do not require closing a real work order.
- Register local preference keys in `storage.js`, reset groups, and demo namespacing. Walkthrough acknowledgements are not exported or synced. Imports reset choices; normal background sync preserves choices while facts recalculate.
- Guide refreshes must preserve unsaved inputs and keyboard focus. Test form handoffs within the same view as well as switching views.
- Run unit tests, strict type checking, source browser tests, and production-build browser tests (`npm run test:e2e:pages`). `e2e/setup.spec.js` runs against both source and Pages builds; hostile-import tests cover guide text and owner choices.
- Inspect phone-width layouts. Chromium emulation does not establish iPhone Safari compatibility; record WebKit and real-device results separately.
- Update README, the setup specification, architecture notes, roadmap, changelog, and relevant screenshots when behavior changes. Keep historical field notes clearly labelled rather than rewriting their original findings.


## Maintaining operator terminology

`js/glossaryData.js` is the shared source for the in-app Terms & Help dialog and `docs/user-glossary.md`. Edit the source definitions, aliases, or categories, then run `npm run glossary:generate` and `npm run glossary:check`. Do not hand-edit the generated Markdown. A unit check rejects a stale reference during the normal test suite.

`js/glossary.js` implements read-only search, the native dialog, focus restoration/containment, and delegated contextual help. Use `glossaryLink(id, label)` only with defined IDs. Render definitions and search content as text, never as executable HTML. Contextual help is intentionally limited to six ambiguous terms; avoid adding buttons to every row.

Run the glossary unit tests, strict type check, and `e2e/glossary.spec.js` against source and the production build. Check portrait/landscape layouts, keyboard navigation, Escape from populated search, no-result recovery, and unchanged workspace storage. Keep physical iPhone Safari verification separate from Chromium phone emulation.


## Release tooling

See [release packaging](docs/releases.md). `npm run test:release:unit` uses Node’s built-in test runner and temporary fixture repositories; it covers archive safety, source/tag/version agreement, tampered content and reports, and draft-only GitHub behavior using mocked CLI calls. No release is created by those tests.

`npm run release:package` builds and packages an explicit production allowlist. `npm run test:release` verifies/extracts the ZIP and tests that temporary copy, then binds verification to the artifact and report hashes. Keep the release-only browser spec excluded from the normal source and Pages suites. Packaging requires `zip` and `unzip`; generated artifacts and traces stay ignored.

Release workflow validation is read-only and pinned to Ubuntu 24.04. Only the dependent draft job receives release-write permission, only for validated tag/manual events. Never add automatic publication or `--clobber` behavior; existing drafts and public releases are left untouched. Update the browser-job pin guard if adding a browser job.

### Backup reminder changes

`js/backupReminder.js` owns the independent JSON reminder. Register its preference through `BACKUP_REMINDER_KEY` in `js/storage.js`; keep it outside the portable workspace and Team Sync. Maintain demo isolation, seven-day expiry, reset/import behavior, and the existing sensitive-data export confirmation. A download request is not evidence of a saved or recoverable backup: do not persist export success or silently dismiss the reminder after export.

### Guided demo foundation

`demoScenarios.js` defines goals and future steps; only available scenarios with nonempty steps may start. Keep unfinished scenarios labelled Coming next. `demoTour.js` receives navigation and condition-check adapters; it must not import app.js or mutate operational data to advance guidance. `demoTourPreferences.js` validates demo-only progress and falls back to memory when persistence fails. Register keys centrally; never include tour progress in exports or sync.

Use stable IDs for highlights, refresh after feature rerenders, remove highlights on pause/exit, and validate saved state instead of click events. Navigation to another tab pauses a running tour. The chooser always appears on entry; resume is explicit. Keep controller fixture tests and real maintenance-flow tests. maintenanceDemo.js provides read-only state and target adapters; recheck dependent conditions at Finish, preserve edits on restart, and distinguish historical completion from current state. See [the specification](docs/plans/guided-demo.md) for completion/recovery rules.

### Demo disclosure and geometry

Use the native details/summary in index.html. demoLayout.js measures the actual strip and updates --demo-banner-clearance; do not reintroduce fixed banner offsets. Keep explicit navigation separate from resize correction, preserve focus, and never scroll the page beneath a modal field. Details have no saved preference. Update keyboard, portrait/landscape, reset/return, isolation and extracted-file checks when changing this component.

### Work-order filters

Keep count/filter rules pure in domain/workOrders.js and transient selection outside portable data. Unassigned means open plus the existing UNASSIGNED sentinel. Filter controls use workOrderActions and the shared action registry. Preserve keyboard focus across redraws and distinguish hidden tour targets from missing data. Explicit tour handoffs select All; ordinary renders do not. Update only the expected work-order DOM portions of characterization baselines for intentional UI changes; confirm model/storage outputs remain unchanged.

### Practical control help

Keep explanations/examples in controlHelpData.js and read-only dialog behavior in controlHelp.js. Use known IDs and textContent; do not couple help to business actions or persist help usage. Place triggers beside actions, never inside export buttons or import labels. Test that opening/closing help triggers no export, confirmation, permission or storage mutation. Help includes Close, More details and glossary controls; retain keyboard containment across visible controls and focus fallback when extending it. JSON import/export and all five CSV exports are the current partial 3C coverage. CSV explanations must match the actual columns/scope, distinguish spreadsheet extracts from JSON recovery, and describe sensitive-data confirmation as conditional/session-based. Import help must not activate the file picker; keep it outside the file-input label. Focus fallback must match the active help ID after a redraw.

### Maintenance clarity (3C-R1)

Keep the scenario goal and step hierarchy distinct; maintenance overview help uses the existing known-ID catalogue/dialog and must not advance/save the tour. Work-order priority text must use the same normalized priority as its decorative dot, including completed cards. Preserve task-dot styling and model/storage outputs. Characterization changes may update only workOrdersView DOM hashes for this intentional UI delta; inspect them independently of model/persistence assertions. Work-order CSV upload/mapping must not be advertised by this exercise.

### Handbook help and branch hygiene

Keep handbook control help separate from generators: Markdown is editable text, HTML is a generated snapshot, and printing opens a popup and calls browser print after the existing conditional privacy confirmation. PDF options depend on the browser. Help must cause no download, popup, print, confirmation or storage write. Use one review branch per bounded task, remove it after merge, and preserve open PR branches until their changes are deliberately resolved. See docs/branch-cleanup.md for the cleanup record.

### Clipboard help and deferred work-order feedback

Keep Copy/Paste explanations separate from io.js actions. Help must not read/write the clipboard or query permissions. Clipboard access/history/sharing depend on the browser/device; only compatible PM Ops Map JSON enters the existing import review, and confirmation can replace included data. Verify no action/storage mutation from help and retain cancel/denial behavior. WO-UX-1/WO-UX-2 are future proposals, not implicit clipboard-help scope or a new R1 detour.

### 3C-R2 help and reset conventions

Use summary/action/warning for the brief first layer, retained description/examples/note for native More details, and only approved glossary IDs in terms. Never hide a material replacement/privacy/automation warning just to meet a word budget. Render text with textContent. Use data-help-glossary for coordinated handoff, not standalone data-glossary routing; wait for close cleanup and clear the return callback after use. Tab must reach visible summaries and links, not remain trapped on Close. Test all glossary exits and body-scroll/focus restoration.

Chooser Start fresh delegates to the existing demo reset adapter, preserves confirmation, and must never clear real keys. Do not add a reset implementation or automatic preference in the tour controller. Cancel must preserve every checkpoint and edit; confirmed reset must clear resume/completion progress. No business/schema change is implied by shortening help.

### Team Sync help

Keep `#team-sync-help` separate from `#sync-status-pill`: status rendering replaces only the action button's contents. Demo mode hides the whole `#sync-controls` pair; preserve its hidden-state CSS rule. Help must not initiate a connection or inspect credentials. Assert no help-triggered requests/settings writes in an unconnected fixture; an already connected workspace can legitimately continue background polling. Wording must retain automatic-update, whole-workspace-conflict, shared-access, HTTPS, unencrypted local passphrase and disconnect/backup limits. Live-server hardening remains separate scope.
