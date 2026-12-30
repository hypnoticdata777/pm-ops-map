# Browser validation status

## Evidence, not historical minimum-version promises

The prior README minimums (Chrome 80+, Firefox 74+, Safari 13.1+, Edge 80+) are withdrawn as unverified. The current app uses native `HTMLDialogElement.showModal()`, modern JavaScript, and dynamic viewport CSS. A browser running some earlier screens is not evidence that the whole application works there.

Recorded checks for glossary implementation commit `8dd2c70`, merged through PR #94:

| Environment | Recorded result | Limit |
|---|---|---|
| Playwright 1.61.0 Chromium on Linux | 91 source browser tests passed | Not a claim about every Chrome version or operating system |
| Production build, Pages-style path and desktop `file://` | 36 browser tests passed | Does not verify a published release ZIP or iPhone Files behavior |
| Chromium at 390 × 844 and 844 × 390 | Glossary layout, search, keyboard/focus, and contextual help passed | Viewport emulation, not physical iPhone Safari |
| Playwright WebKit | Launch blocked by missing host libraries | No WebKit compatibility result |
| Physical iPhone Safari | Not yet verified | Use the hosted app as the intended mobile entry point |
| Firefox and Edge-specific runs | Not recorded for this release | Do not advertise tested support or minimum versions |

A user-agent or viewport setting does not change Chromium into Safari. Passing Chromium checks cannot establish iOS storage, on-screen keyboard, download, or Files integration behavior.

## Validation still required

Before expanding the advertised browser support policy, record browser/OS versions, tested revision, delivery mode, and results for setup, glossary, task edits, work orders, reload/persistence, and JSON export/import recovery. Include an actual iPhone Safari pass and document failures rather than substituting emulation results.

Desktop local builds must retain their assets beside `index.html`. Export before moving or replacing a build; browser storage continuity across file locations and browsers is not guaranteed. A packaged release will need its own extracted-artifact verification under the [release specification](releases.md).

## Guided demo and orientation refinements

Foundation PR #101 and maintenance PR #102 are merged. The operator reported successful maintenance use on iPhone and requested a clearer header and smaller demo strip. Exact device/OS and the tested deployed revision were not independently recorded; this is scoped user feedback, not general Safari certification.

Refinement 3A adds a stronger application header, a collapsed native DEMO disclosure and live sticky-banner clearance. Source/production browser checks cover portrait and short landscape, keyboard toggling, reset/return actions and tour-target visibility. The operator subsequently reported successful iPhone use of the header and DEMO disclosure; see the dated report below. The later 3B–3D refinements and phase 4 scenarios are not implied by this evidence.

## Work-order quick filters (3B)

3A is merged in PR #103. 3B adds source/production coverage for all four views, workspace-wide counts, keyboard focus, live edits/deletion, reload, export/import and tour recovery. The operator subsequently reported successful iPhone filter use and supplied screenshots; see the dated report below.

## JSON control help (partial 3C)

Automated checks cover touch-sized layout, keyboard containment/Escape/focus return, short landscape and negative download/confirmation/storage assertions. Import JSON help additionally checks that no file picker opens, that canceling the existing review preserves storage, and that confirming an actual exported file still works. The dated report below covers Export JSON help only; new Import JSON help and the combined 3D gate remain pending on a physical device.

## User-reported iPhone check — 2026-12-08

On 2026-12-08, the operator reported that the hosted app header, DEMO disclosure, work-order filters and Export JSON question mark worked well on a physical iPhone, with filter screenshots supplied. Device/iOS version and exact deployed commit were not recorded. This is scoped user-reported evidence; Import JSON help, import/export recovery and the complete 3D walkthrough remain unverified on that device.

## CSV export help (partial 3C)

Automated checks cover all five question marks in real/demo modes, unchanged storage, no download or privacy confirmation from help, keyboard/focus return, phone-width wrapping and short-landscape containment. Actual export actions are checked for expected CSV fields; hidden work orders stay included and the existing sensitive-data prompt can still cancel export. Extracted-artifact checks open each explanation without requesting a download. Physical iPhone checks of these new controls remain pending. Import JSON help merged in PR #111; no new device result has been reported for it.

## 3C-R1 goal help and labeled priority

Automated coverage exercises the separated maintenance goal/step structure, read-only help without tour/storage mutation, keyboard focus after a redraw, phone/short-landscape containment, sticky-banner clearance, completed-card priorities and real work orders retaining labels through all stages/reload. The extracted-package maintenance journey opens this help and verifies the completed example’s Medium priority label. The later scoped user-reported iPhone sign-off below closes the R1 header/help/badge check.

## Handbook help (partial 3C)

Automated checks cover all three explanations in real/demo modes, keyboard closing/focus, phone/short-landscape layout and no download/popup/confirmation/storage changes from help. Existing Markdown/HTML downloads are checked. The print test observes a new window and intercepts its print call; it does not validate an OS print dialog, physical printer or iPhone PDF integration. Handbook help still needs its own physical iPhone check; the later R1 sign-off below is limited to the goal/help/priority change.

## Latest R1 device sign-off and clipboard-help scope

The operator replied to the R1 checklist that iPhone testing was complete and supplied screenshots of the separate maintenance goal and visible Low/Medium priority labels, including completed records. Accept this as the scoped user-reported R1 goal/help/priority sign-off. The help opening/closing was not independently observed; device/iOS/browser version and exact deployed commit are unknown. Close R1, not all 3C/3D or general Safari compatibility.

Clipboard-help automation checks real/demo modes, keyboard/focus and short landscape, no clipboard read/write/permission query/confirmation/storage changes from help, and existing copy/paste review/cancel/confirm plus denied-access behavior using deterministic mocks. These checks do not prove actual OS clipboard sharing, Safari prompts or cross-device transfer. New clipboard/handbook help and full recovery remain separate device checks.

## 3C-R2 short help and chooser reset

Automated coverage checks visible critical warnings, collapsed/expanded details, keyboard access to all help controls, related terms and all glossary return paths, exactly one open dialog, focus after redraw and unchanged workspace data. Chooser coverage cancels then confirms Start fresh after a saved assignment, clears resume, restores the fictional assignee and preserves real keys. Extracted-artifact coverage repeats glossary navigation and reset after tour completion. The operator subsequently reported all eight focused R2 checks passed on a live iPhone 17 Pro Max. OS version and exact deployed revision were not supplied; this does not establish native clipboard recovery, live Team Sync or the combined 3D gate.

## Team Sync help

Source and production checks cover read-only help, glossary return, narrow/short-landscape layout, the existing setup entry and demo hiding. Extracted-file coverage opens the new help without network access. No live server connection is required or newly claimed. This help needs its own deployed iPhone check.
