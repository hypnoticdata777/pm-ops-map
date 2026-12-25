# Delivery and release packaging

## Current availability

The hosted application is the primary entry point. A public release ZIP is not advertised until a maintainer publishes and verifies an actual release asset. Implementing this pipeline does not create a tag or publish a release.

- [Open the hosted app](https://hypnoticdata777.github.io/pm-ops-map/): browser-local real workspace.
- [Try the isolated demo](https://hypnoticdata777.github.io/pm-ops-map/?demo=1): fictional data; Team Sync disabled.
- Build locally: `npm ci` then `npm run build`; open `dist/index.html` in a current compatible desktop browser with its assets intact.

GitHub's source archive is not the production package. Source should be served over HTTP or built first. Hosted, downloaded, and other-browser workspaces do not transfer automatically: export/import JSON through the review flow, or explicitly configure optional Team Sync. On iPhone, use the hosted URL; local app delivery through Files and physical Safari compatibility remain unverified.

## Prepare and verify a local candidate

Tooling requires Node.js 22.12+ and the `zip` / `unzip` command-line utilities (available on the pinned Ubuntu CI runner; macOS or Windows/WSL users must provide compatible utilities). The packaged application itself only needs a compatible browser.

```bash
npm ci
npm run glossary:check
npm run typecheck
npm test
npm run test:release:unit
npx playwright install chromium
npm run release:package
npm run test:release
```

`release:package` builds once, then packages that production output. `test:release` verifies the checksum, ZIP structure and per-file manifest, extracts to a fresh OS temporary directory, tests THAT copy over `file://`, then records verification bound to the ZIP and browser-report digests. It never tests `dist/` as a substitute for the archive.

Generated files are under ignored `release/`:

- `pm-ops-map-vX.Y.Z.zip` and its `.zip.sha256` sidecar.
- `release.json`: the same version/commit/file manifest included in the archive.
- `test-report.json` and `verification.json`: Chromium results and checksum-bound evidence.
- `RELEASE-NOTES.md`: draft notes and known limitations.

A local working tree may be dirty; its candidate is explicitly labelled `sourceDirty: true` and cannot be turned into a release by the draft script. Repackaging invalidates previous test evidence. Run `test:release` again after each new package.

To verify downloaded ZIP bytes, run from the folder containing the ZIP and checksum:

```bash
sha256sum -c pm-ops-map-vX.Y.Z.zip.sha256
# macOS alternative:
shasum -a 256 -c pm-ops-map-vX.Y.Z.zip.sha256
```

Replace X.Y.Z with the chosen version. A checksum detects mismatch against the sidecar; it is not a digital signature.

## Artifact contract

The ZIP uses an explicit allowlist of production assets and includes `index.html`, its asset folders, public seed configuration, license, `START-HERE.txt`, and `release.json`. Development folders, browser workspace data, caches, and arbitrary extra `dist/` files are not swept into the archive. New production asset paths require an intentional allowlist update.

The metadata records package version, existing release tag (or null for a candidate), source commit, dirty state, build time, and SHA-256 digests of packaged content. The outer checksum covers the entire ZIP, including metadata. Verification rejects unknown/duplicate paths, symlink entries, encrypted or unsupported archives, oversized expansion, checksum mismatch, and file-manifest mismatch before browser tests proceed.

## CI validation and draft preparation

`.github/workflows/release.yml` validates relevant pull requests, pushed `v*` tags, and manual runs naming an existing tag. Ordinary PR validation only uploads reviewable candidate artifacts; it cannot create a GitHub release.

For tag/manual release runs:

1. Require a stable `vMAJOR.MINOR.PATCH` tag that matches `package.json` and both root lockfile versions, resolves to the checked-out commit, and has a clean working tree.
2. Run glossary, type, app unit, release-tool unit, and source browser checks on pinned Ubuntu 24.04.
3. Build and package once; run extracted-ZIP browser checks with no default HTTP requests.
4. Upload the exact tested candidate, manifest, checksum, report, verification, and notes as an Actions artifact. The Actions download is a wrapper ZIP containing the actual application ZIP; extract the inner application ZIP for use.
5. A separate dependent job downloads that artifact by ID and checks its proof. Only this job has release-write permission. It verifies the remote tag still resolves to the tested source commit.
6. Create a **draft** release using `--verify-tag --draft`, attaching the existing tested ZIP, checksum, metadata, and verification. The write job does not rebuild the application.

The script never publishes, edits, deletes, or clobbers an existing release. If the tag already has a draft or published release, reruns stop and leave it untouched. Inspect existing drafts and failed-run evidence manually rather than assuming a rerun replaced their assets.

## Starting a draft after review

First merge the implementation and review the package/lock version. No first release version was selected or tag pushed by this implementation. The current package version alone does not prove that a public release exists.

Once the version and commit are chosen, a maintainer can create and push the matching tag to start validation. Alternatively, when an existing matching tag has no release yet:

```bash
gh workflow run release.yml --repo hypnoticdata777/pm-ops-map -f tag=vX.Y.Z
```

This command is an example: use an actual existing matching tag. Do not create a tag merely to retry an unrelated failed CI run.

## Publication gate

Review the draft assets, version/source identity, checksums, extracted-app test report, release notes, and browser limits. Publication remains an explicit maintainer action after that review. No workflow step marks the release public.

After publication, download and extract the public release asset, verify it again, then enable the README download link and record the version. The current implementation keeps the missing-download notice until that gate is satisfied.

Hosted Pages deployment is independent. Verify its deployed version and startup separately; passing hosted tests does not establish downloadable-artifact correctness.

## Recovery and remaining work

Five best-effort browser-local snapshots are not off-device backup. Export JSON separately, locate the saved file, and verify recovery through import review. Initiating a download is not proof that a durable backup was stored.

Recurring templates remain manual batches; workload counts tasks, not capacity; balances are operating context, not a ledger; assigning a vendor does not dispatch them. This packaging change adds none of those services.

The in-app backup explanation and seven-day export reminder are implemented. They distinguish browser-local snapshots from independent JSON copies and report a download request without claiming a saved backup. Later steps remain: physical iPhone Safari and broader browser checks; and review/publication of a first tested asset. See [browser validation status](browser-support.md).

## Demo foundation verification

Verify demo entry opens the goal chooser in the production sub-path and file:// build. Maintenance is playable; four scenarios remain Coming next; free exploration and the real setup checklist continue to work in their respective modes. Verify Demo choices, reload, reset confirmation, keyboard focus and real-workspace isolation. Verify the maintenance scenario through saved assignment, scheduling and finish without closing the repair. Fresh physical iPhone validation remains pending.

### Orientation refinement checks

Verify the compact DEMO summary starts collapsed, opens via touch/keyboard and retains every action. Check headings/targets with expanded and collapsed heights and a short landscape viewport. The normal-workspace link explicitly uses index.html so extracted file builds return to the application. Fresh physical iPhone checks apply to this new revision; the earlier positive maintenance report does not establish them.

### Work-order filter verification

Check all four filters, workspace-wide counts, selected/keyboard focus, empty recovery and live assignment/status updates. Verify filters do not change exports or persist after reload. In the extracted application, filter away the maintenance example, use Show example to reveal it, then complete the existing saved-state journey. Verify normal-workspace data is preserved. No public release is created by implementing filters.

### Export JSON help check

In the extracted app, open the question mark, confirm full-export guidance, then close it and verify no download occurred. Keep the normal export/import recovery journey intact. JSON import/export and five CSV export help entries are implemented; remaining toolbar help is planned and no public release is implied.

### Import JSON help check

In the extracted app, open Import JSON help and verify the review/replacement guidance; closing must not open a file picker. Continue the normal export/import recovery journey and confirm it still works. User-reported iPhone header/disclosure/filter/Export-help checks are recorded in browser-support.md; new Import help and full recovery require their own device check.

### CSV help checks

In the extracted app, open all five CSV question marks, confirm the spreadsheet-versus-JSON-restore guidance, close them and verify no download occurs. Keep the JSON recovery journey intact. Source/production checks must also verify actual CSV downloads, full category scope despite filters and canceled sensitive exports. CSV help does not authorize a public release or establish physical iPhone compatibility.

### 3C-R1 maintenance clarity

In the extracted demo, verify the separate goal header, open its question mark and confirm no progress/storage changes, then complete the existing maintenance journey. The completed gate repair must show Medium priority. Check phone/desktop wrapping, short-landscape help, sticky-banner clearance and priority independence from status in source/production runs. Keep the deployed iPhone check outstanding until reported. No work-order CSV importer or public release is included.

### Handbook control help

Open all three handbook question marks in the extracted app and check draft/recovery guidance without downloads. Source/production checks also cover real Markdown/HTML downloads and a print-window request. Retain the existing popup-blocked behavior and conditional sensitive-data confirmation. Browser PDF options are not guaranteed and require separate device testing. Opening help must never print or open a popup.

### Copy/Paste State help

In the extracted app, open/close both question marks with clipboard API counters and assert zero access. Preserve the existing JSON recovery journey. Source/production browser checks use deterministic clipboard mocks to cover actual Copy/Paste actions, review cancel/confirm and denied access. Do not claim native Safari clipboard or cross-device sharing was tested. The R1 iPhone sign-off is separate and does not validate clipboard help/recovery.

### 3C-R2 short help and Start fresh

In the extracted app, verify brief warnings stay visible while full guidance begins collapsed. Expand maintenance details, open a related glossary term, return and confirm only one dialog is open and focus is restored. After finishing the existing tour, cancel Start fresh and verify data/progress unchanged; confirm it, reload to the chooser without Resume/Review, and verify real-workspace preservation. Keep the existing dropdown reset and file-import recovery journey intact. Deployed iPhone acceptance remains separate.

### Team Sync help

In the extracted real app, open the Team Sync question mark and expand More details without connecting. Keep the no-network assertion. Source/production checks also cover glossary return, setup opening, phone/landscape bounds and hiding the complete pair in demo. The new help needs a separate deployed iPhone check; R2 has scoped user-reported 8/8 iPhone 17 Pro Max acceptance. No live sync, new release tag or publication is included.
