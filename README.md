<div align="center">

# PM Ops Map

**Set up your property-management operation, then keep it running.**
Set up one operating loop, assign ownership, review gaps, and expand across your portfolio.

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE.txt)
[![CI](https://github.com/hypnoticdata777/pm-ops-map/actions/workflows/ci.yml/badge.svg)](https://github.com/hypnoticdata777/pm-ops-map/actions)

**No database required. No login required. No backend required. No monthly fee.**

**[Open the app](https://hypnoticdata777.github.io/pm-ops-map/)** · **[Try the demo](https://hypnoticdata777.github.io/pm-ops-map/?demo=1)**

The app opens your browser-local workspace. The demo uses isolated fictional data and disables Team Sync.
A packaged release ZIP is not currently published; desktop local-build instructions are below.

</div>

---

## What Is It?

PM Ops Map is a free browser app for setting up a property-management operation and keeping its work organized. A seven-step guide connects company context, a first property, relevant contacts, people, essential responsibilities, maintenance review, and a final setup review. The full responsibility map helps the team assign clear owners, review gaps and blockers, and share an operating picture without adopting a new system of record.

The product is built around a practical operator problem: important work is often spread across spreadsheets, inboxes, individual memory, and property-management software screens, so leadership can see activity without seeing clear ownership. PM Ops Map turns that ambiguity into an editable responsibility map: what the company does, who owns each responsibility, what is blocked, and where operating risk is accumulating.

After setup, the ongoing responsibility workflow is:

1. **Map** the responsibilities across your departments.
2. **Assign** owners, priorities, due dates, and dependencies.
3. **Review** unowned work, blockers, workload, and readiness gaps.
4. **Share** the map as JSON, CSV, a handbook, or through the optional self-hosted sync server.

Open it, enter your company name, and you get:

- **260+ standard PM tasks** across 17 departments, all editable to match your company
- **Team assignment engine** with auto-assign, workload balancing, and role templates
- **Review signals** for unowned work, blockers, overdue tasks, workload balance, and setup gaps
- **Exports**: workspace JSON; task, portfolio, and work-order CSV; Markdown and printable HTML handbooks
- **Maintenance work orders and a lightweight registry** for properties, tenants, and vendors
- **Manually applied work-order templates** for weekly ops, monthly finance, compliance, and more
- **Five browser-local recovery snapshots** before supported bulk changes; export JSON for a separate copy
- **Optional team sync (beta)** — self-host a small sync server so a small, trusted team shares one live workspace instead of one browser

Everything saves to `localStorage` by default. Nothing goes to a server unless you turn on Team Sync yourself. Export your data anytime as JSON or CSV.

> **Your data is stored unencrypted in your browser.** Explore with fictional data, use real tenant details only on a device you control, and never enter ID numbers, bank or card numbers, or screening reports. See [Data & privacy](#data--privacy).

---

## Get Started

### Open your workspace (recommended)

1. Open **[the hosted app](https://hypnoticdata777.github.io/pm-ops-map/)** in your browser.
2. Enter company context and follow the seven-step guide, or import an existing workspace through its review flow.
3. Export JSON regularly and verify that you can find the downloaded file. Saving in the browser is not an off-device backup.

Workspace data is associated with this browser profile and site. It does not automatically follow you to another browser, device, or a downloaded copy. Use JSON export/import to move it, or explicitly configure optional Team Sync. On iPhone, use the hosted URL; opening local HTML through Files has not been verified as an app delivery method.

### Option A — Live Demo (no setup)

1. Open the **[live demo](https://hypnoticdata777.github.io/pm-ops-map/?demo=1)** — it opens a goal chooser. choose **Tighten maintenance flow** for a guided repair example, or **Explore freely** to use the fictional operation
2. Poke around: reassign an owner, change a status, open the Assign Owners workload bars
3. Made a mess? open **DEMO ▾** and choose **Reset demo** to restore it. Ready for your own data? **Use your own workspace →**

The demo is clearly labelled as fictional, keeps its data under separate browser-storage keys (so it can never touch a real workspace opened from the same site), and has Team Sync switched off. See [The live demo](#the-live-demo) below.
### Option B — Build a desktop local copy

There is no published release ZIP yet. GitHub's source-code archive is not the ready-to-open production build. With Node.js 22.12+ installed, build the app yourself:

```bash
git clone https://github.com/hypnoticdata777/pm-ops-map.git
cd pm-ops-map
npm ci
npm run build
# Open dist/index.html in a compatible desktop browser.
# Keep its asset folders beside index.html.
```

The production build includes its configuration and supports desktop `file://` use. The raw source checkout should be served over HTTP as described below. Export your workspace before moving or replacing a local build; do not assume browser storage transfers between file locations or delivery modes.

Versioned packaging, extracted-ZIP tests, and draft-release automation are available; see [release packaging](docs/releases.md). To build a local candidate, run `npm run release:package` then `npm run test:release`. Tooling also requires `zip` and `unzip`. Download links will be enabled only after an actual release asset is published.

### Option C — Run Locally from Source

```bash
git clone https://github.com/hypnoticdata777/pm-ops-map.git
cd pm-ops-map
python -m http.server 8000
# open http://localhost:8000
```

Or with Node: `npm install && npm start`

### Option D — Fork and Host Free on GitHub Pages

1. Fork this repo
2. **Settings → Pages → Build and deployment → Source: GitHub Actions** (the included workflow builds, tests, and publishes the site). Prefer no Actions? Choose *Deploy from a branch* → `master` / `(root)` instead — the app runs straight from source.
3. Your team's URL is live at `https://yourusername.github.io/pm-ops-map/` (add `?demo=1` for the demo)

---

## JSON and CSV control help

Tap the **?** beside **Export JSON** for a short explanation and two common uses: keeping an independent copy and moving a workspace to another browser. Help describes the complete export, including records hidden by filters, and reminds you to find/check the downloaded file and protect unencrypted tenant data. Opening help does not start an export.

Tap the **?** beside **Import JSON** to learn about restoring or moving a workspace, the review before confirmation, and which data importing replaces. Reading help does not open the file picker or change data. Export a separate copy first if you want to keep your current workspace.

The five CSV export controls also have a **?** with purpose and two examples. **Export CSV** covers tasks; the others cover properties, tenants, vendors and work orders. These spreadsheet extracts include records hidden by filters. Use **Export JSON** for a workspace copy you can restore with **Import JSON**. Reading CSV help does not download anything or trigger the privacy confirmation.

These are partial contextual-help coverage (3C); other toolbar explanations remain planned. The operator reports successful iPhone checks of the header, demo disclosure, filters and Export JSON help. Import JSON help, the new CSV help and full recovery still need device testing.

## Short help and Start fresh (3C-R2)

Question-mark help now starts with a short purpose, a Try action and an essential warning. Open **More details** for the full explanation and examples. Related terms open the existing **Terms & Help** glossary; Back to help, Close or Escape returns to the same help. Closing help returns to its question mark.

On the demo chooser, **Start fresh** sits with Resume/Review and Explore freely. It asks before clearing demo edits and progress and restoring the fictional data. Cancel keeps your session; your real workspace is preserved. The DEMO dropdown reset remains available, and session saving stays the default.

## Team Sync help

Tap **?** beside Team Sync in your real workspace for setup guidance and sharing/privacy limits. **More details** explains automatic updates, conflicts and disconnecting. Related terms open the existing glossary and return to the same help. Reading help does not connect to a server. Team Sync remains an optional self-hosted beta for a small, trusted team; it is unavailable in the fictional demo.

## Copy State and Paste State help

Tap **?** beside either clipboard control for its purpose and examples. Copy State places the full workspace as unencrypted JSON text on this device’s clipboard; device history/sharing can keep copies. Transfer the text using a method you trust. Paste State reads compatible workspace JSON and opens an import review; confirming can replace included data. Export a separate JSON copy first if you want to retain your current workspace. Browser clipboard access can be unavailable or denied; JSON export/import is the file-based alternative. Reading help does not access the clipboard or request permission.

## Handbook control help

The **?** beside **Handbook .md**, **Handbook .html** and **Print Handbook** explains the format and two common uses. Markdown is an editable text draft; HTML is a formatted browser-readable snapshot; Print opens a new window and requests printing, with PDF options controlled by your browser. Review and adapt the handbook before operational use. These outputs can contain private details and are not workspace backups; use JSON export/import for recovery. Reading help starts no download, popup or print request.

## Maintenance demo clarity (3C-R1)

The maintenance walkthrough separates **Tighten maintenance flow** and its short purpose from the current step. Its **?** explains the fictional assignment/scheduling exercise and the tool’s limits. Work-order cards show **High**, **Medium** or **Low priority** beside the color in both the real app and demo. A completed record can keep Medium priority; completion is its status.

The tool creates/edits work orders and imports compatible workspace JSON containing them. Work-order CSV upload/column mapping is not supported. PR #118 is merged and 3C-R1 is closed on the latest user-reported iPhone check. Handbook help merged in #119; clipboard help continues partial 3C. The remaining control help and 3D walkthrough are still pending.

## Work-order quick filters

In **Work Orders**, tap **All**, **Open**, **Unassigned**, or **Completed** to narrow the board. The selected button and “Showing” message identify the current view; **Show all work orders** restores every record when a filter has no matches. These controls work in the real app and demo.

Counts always cover the whole workspace. Unassigned means an open work order with no assignee and is included in Open; completed unassigned records appear under Completed or All. Filtering changes the view, not records or JSON exports. The selection lasts across tab changes and redraws but resets to All on page reload.

Maintenance guidance reveals its example on explicit step navigation. If your filter hides it, **Show example** switches to All without resetting data.

## The live demo

Open any copy of the site with **`?demo=1`** (for example [`…/pm-ops-map/?demo=1`](https://hypnoticdata777.github.io/pm-ops-map/?demo=1)) and you get a demo goal chooser instead of the real setup checklist. **Tighten maintenance flow** is playable; the other four scenarios remain **Coming next**. See the [demo guide](docs/demo-guide.md) for steps, resume, reset and recovery behavior. Choose **Explore freely** to open the populated fictional operation; **Demo choices** returns to the chooser. Reloading also returns to the chooser. What makes it safe to put on a public URL:

- **Always labelled.** A compact, sticky **PM Ops Map · DEMO ▾** strip identifies the example workspace. Tap or keyboard-activate it for fictional-data details, Demo choices, Reset demo, and the link back to your own workspace. Details start collapsed; the DEMO indicator remains visible.
- **Isolated storage.** Demo mode keeps everything under `pm-ops-demo-*` keys. Visiting, editing, or resetting the demo never reads, overwrites, or deletes a real workspace stored under the normal `pm-ops-*` keys on the same site.
- **Confirmed reset.** **Reset demo** asks before discarding demo edits and progress, then reloads the original fictional data. Opening Demo choices preserves edits.
- **No sync.** Team Sync is hidden and disabled, so the demo can't be pointed at a server.
- **Built to show the point.** Three departments nobody covers (compliance, reporting, systems), one teammate carrying far more than the others, a blocked dependency chain, overdue work, tenants in different lease and rent situations, and work orders in every column. Dates are computed relative to today, so it never goes stale. All names, `(555) 010-xxxx` phone numbers, and `example.com` addresses are made up.

[View the phone-width demo chooser](docs/screenshots/10-demo-chooser.png). This Chromium capture is not physical iPhone validation.

The site is deployed by [`.github/workflows/pages.yml`](.github/workflows/pages.yml): on every push to `master` it runs the unit tests, builds `dist/`, runs the browser suite against that build served under `/pm-ops-map/` (and straight from disk via `file://`), and only then publishes. **One-time setup:** *Settings → Pages → Source → GitHub Actions.*

---

## Who It's For

| Role | How they use it |
|------|----------------|
| **Operations Manager** | Audit ownership, spot gaps, run auto-assign to fill them |
| **CEO / Leadership** | See workload distribution and who is overloaded at a glance |
| **Department Leads** | Review responsibilities, track status, flag blockers |
| **Maintenance Coordinator** | Log work orders, assign vendors, advance jobs through the pipeline |
| **New Hires** | Understand their role and how it connects to the rest of the org |

---

## Screenshots

The operation setup image reflects the new guide. Other captures show earlier versions of the individual tools; see [screenshot provenance](docs/screenshots/README.md) for their scope.

<table>
<tr>
<td width="50%">

**Guided operation setup on day one**
![Seven-step operation setup guide on a phone](docs/screenshots/08-operation-setup.png)

</td>
<td width="50%">

**Every task, owned and tracked**
![Tracking view with a department expanded](docs/screenshots/03-tracking-tasks.png)

</td>
</tr>
<tr>
<td width="50%">

**Org flow at a glance**
![SVG map view showing departments and owners](docs/screenshots/04-map-view.png)

</td>
<td width="50%">

**Auto-assign and workload balancing**
![Team Manager with workload dashboard](docs/screenshots/05-team-manager.png)

</td>
</tr>
<tr>
<td width="50%">

**Maintenance pipeline**
![Work Orders kanban board](docs/screenshots/06-work-orders.png)

</td>
<td width="50%">

**Rent, leases, and delinquency**
![Portfolio tab showing lease and past-due chips](docs/screenshots/07-portfolio.png)

</td>
</tr>
</table>

---

## Features

### Task Tracking — The Core View

Every department as a collapsible card. Every task row shows priority, status, owner, and due date — all editable with a single click.

| Action | How |
|--------|-----|
| Rename a task | Double-click the task name → type → Enter |
| Reassign an owner | Click the owner badge → pick from dropdown |
| Change status | Click the status pill — cycles To Do → In Progress → Blocked → Done |
| Change priority | Click the colored dot — cycles High → Medium → Low |
| Set a due date | Click the calendar icon |
| Set a dependency | Click the dependency chip → search and select the blocking task |
| Add notes | Click 📝 — freeform notes saved per task |
| Add custom fields | Click 🏷️ — up to 10 key-value pairs per task (billing codes, unit refs, etc.) |
| Bulk edit | Enable bulk mode → check tasks → reassign or change status in one shot |

#### Filters

Search by keyword, owner, status, or priority — all four compose together. The search input debounces at 200ms so it doesn't stutter while you type. Clear all with one button.

---

### Bulk Select Mode

Enable **Bulk Select** from the filter bar to check multiple tasks at once. A floating action bar appears at the bottom of the screen with dropdowns to reassign all selected tasks to a new owner or change all their statuses in one click. Works across collapsed departments too.

---

### Per-Task Notes

Click the **📝** icon on any task to open a notes panel. Freeform text, up to 1,000 characters. Click **Save Notes** to persist it to `localStorage`; typing alone does not save it. The icon turns solid when a task has notes so nothing gets buried.

---

### Custom Task Fields

Click **🏷️** on any task to add your own key-value fields. Up to 10 per task. Good for things the default columns don't cover — billing codes, unit numbers, vendor reference IDs, permit numbers, inspection scores. Fields persist in `localStorage` alongside all other task data.

---

### Recurring Work Order Templates

Click **📅 Recurring Templates** in the Work Orders toolbar to pick from five built-in PM task templates:

| Template | Frequency |
|----------|-----------|
| Weekly Ops Check | Weekly |
| Monthly Financial Review | Monthly |
| Monthly Compliance Check | Monthly |
| Quarterly Property Inspections | Quarterly |
| Move Cycle (Move-In/Move-Out) | Per turn |

Pick a template, enter a property name and due date, and the app creates the matching work orders automatically. Every created work order is tagged with the template name in its notes. Frequency labels describe when you might apply a template; the app does not schedule future batches or create them automatically on a timer.

---

### Auto-Backup Snapshots

A configured workspace shows an independent JSON backup reminder. **Export JSON copy** uses the normal export confirmation; **Remind me in 7 days** hides the reminder for seven days in this browser. Exporting does not dismiss it or certify that a file was saved. Locate the file in Files or Downloads, keep it somewhere you trust, and use import review to inspect it before applying a restore (which replaces the workspace).

The reminder is hidden in hosted demo mode. Its browser-local dismissal is excluded from JSON and Team Sync, cleared by a full workspace import and the applicable workspace/company resets, and retained during background sync. If the browser cannot save the dismissal, the reminder remains visible.

The app attempts to save a recovery snapshot before applying imports, running auto-assignment, or accepting incoming Team Sync data. Outgoing sync pushes do not create a new local snapshot. Click **Backups** in the stats bar to see up to the last five snapshots, select one, and confirm restoration.

Each backup captures: all tasks and their state (including per-task notes and custom fields), the full team roster, all work orders, and the portfolio registry. Restoring one brings all of that back.

Snapshots are best-effort recovery points, not a guarantee against loss: they share browser storage with the workspace and can be lost through clearing site data, device loss, or storage failure. Export JSON to a separate location and verify the file is available.

Backups are full copies of your workspace — tenant records included — and live in this browser's `localStorage`. They are removed by the **Operating workspace** and **Everything** resets (see [Resetting and deleting your data](#resetting-and-deleting-your-data)).

---

### Team Manager — Auto-Assignment Engine

Add employees by name and badge color. Set **department affinities** on each card (click to toggle), then hit **⚡ Auto-Assign** to route every unowned task in one shot using two rules:

1. **Affinity match** — prefer employees tagged for that department
2. **Workload balance** — among matching employees, pick the one with the fewest tasks

If nobody has an affinity for a department, the engine falls back to the globally least-loaded person. With at least one team member, a completed assignment run fills unowned tasks; an empty roster cannot receive assignments. Workload means assigned task counts, not hours, effort, qualifications, or availability. Review the resulting assignments.

**Employee name validation** — names are capped at 60 characters and "UNOWNED" is blocked as a name.

#### Role Templates

| Template | Best for |
|----------|----------|
| **Solo PM** | One operator covering every lane |
| **2-Person Team** | Splitting front-office and back-office |
| **Maintenance-Heavy** | Teams where repairs, vendors, and turns dominate |
| **Leasing-Heavy** | Teams focused on pipeline, applications, and move-ins |

#### Role Playbooks

Click **Playbook** on any employee card for a full scrollable summary — workload metrics, status breakdown, priority focus, blockers, active work orders, and the full responsibility list. Download as Markdown for onboarding packets.

---

### Work Orders — Maintenance Pipeline

Four-stage kanban: **Submitted → Scheduled → In Progress → Completed**

Each work order captures: property, unit, tenant/resident, issue title, notes, priority, assignee, vendor, target date, and estimated cost. Cards are fully editable after creation. A pulsing red beacon on the tab means at least one open work order has no assignee.

---

### Portfolio & Data Quality

Track properties, tenants, and vendors in the **Portfolio tab**. Tenant records include monthly rent and lease start/end dates, with a color-coded chip that flags leases renewing within 60 days or already expired — surfaced both on the tenant card and in the Launch Plan's risk queue.

**Rent collection.** Each tenant tracks a balance due. Click **Payment** on a tenant card to record what came in — it reduces the balance, stamps the payment date, and logs it to the audit trail. Any tenant with an outstanding balance shows a past-due chip (escalating to a stronger warning once they owe a full month's rent) and rolls up into a Launch Plan risk item showing total dollars outstanding across the portfolio.

**Document links.** Properties, tenants, and vendors can each carry a link to an external document — a signed lease, a certificate of insurance, a deed — pasted from wherever you already store files (Google Drive, Dropbox, etc.). No file upload or storage backend involved; only `http(s)://` links are accepted and validated both on save and on render.

The detailed launch resources run four grouped checks: property owner/unit context; tenant property/unit/contact context; vendor trade/contact context; and open-work-order assignee, vendor, date, and property context. These contribute to a planning score; they do not certify operational readiness.

**Bulk import from CSV.** Already tracking properties, tenants, or vendors in a spreadsheet? Click **Import CSV** next to any of the three Portfolio forms to add them all at once instead of typing each one in — no need to change your existing sheet's column order, just the column names need to roughly match. Column headers match what **Export CSV** produces for that same record type, so the format can be exported and imported. Re-importing an edited export adds new records and can create duplicates; it does not update the originals. Import always adds new records; it never edits or removes existing ones, and shows a summary of skipped/warned rows before anything is saved.

**Spreadsheet safety.** Exported text cells that begin with `=`, `+`, `-`, or `@` get a leading apostrophe, so Excel and Google Sheets display them as text instead of running them as formulas ("CSV injection"). The importer removes that apostrophe again, so exporting, editing, and re-importing stays lossless. Imported rows go through the same validation as every other data source, and files over 5 MB are refused.

---

### Operations Handbook Export

One click generates a complete operations handbook from your current workspace:

- **Handbook .md** — full Markdown document (works in Notion, Confluence, or any editor)
- **Handbook .html** — self-contained printable HTML file, no extra tools needed
- **Print Handbook** — browser print dialog with clean formatting

The handbook includes: company profile, team roster, workload breakdown, full department SOP checklists, work order summary, and starter SOP templates (daily huddle, maintenance intake, owner reports, move-in handoffs).

---

### Map View — Org Flow Visualization

Custom SVG diagram: Company → Departments → Owners. Line thickness scales with task count. Click any owner circle to highlight their connections; click any department box to see its tasks in a slide-in panel. Hover for counts.

---

### Operation Setup & Supporting Launch Resources

New companies enter the seven-step operation setup guide. Detailed launch resources use portfolio size and operating focus (stability / maintenance / growth / compliance) to provide supporting coverage checks and a first-week checklist. Departments start collapsed so a brand-new company sees a short list of headers, not all 260+ tasks expanded at once — click any department to open it, or **Expand All** in the filter bar to see everything.

Click **"Show me an example first"** on onboarding to open the isolated demo in a separate tab. The existing **Load Demo Company** action remains in detailed launch resources and asks before replacing current workspace data.

---

### Audit Log

The rolling activity log records selected actions, including owner assignments, status and priority changes, task renames, auto-assign runs, work order advances and deletions, imports, paste-state operations, Team Sync connect/disconnect/sync events, and recorded rent payments. It is capped at 500 entries and can be cleared from the stats bar; it is not an immutable audit trail.

---

### Multi-Device Sync

No backend needed — use **Copy State** and **Paste State** in the stats bar to move your full workspace between devices via clipboard. The import flow validates the schema, shows a preview report, and asks for confirmation before overwriting.

---

### Team Sync (optional, self-hosted, beta)

> **Beta, built for a small team that trusts each other** — not enterprise collaboration. There is one shared passphrase and no individual accounts, roles, or way to revoke one person's access; edits sync as a whole workspace (a conflict means choosing whose version to keep); and the passphrase is saved unencrypted in each browser. Use `https://` for any server that isn't on your own machine — the app warns you if you don't.

For a team of more than one, Copy/Paste State is a manual chore. **Team Sync** in the stats bar connects this device to a small self-hosted sync server so your whole team shares one live workspace instead — no accounts, just a workspace name and a passphrase your team keeps between yourselves.

- The first device to connect to a workspace name creates it with its current data. Everyone else who connects with the same name and passphrase joins it.
- Changes (including per-task notes and custom fields) sync automatically in the background every ~8 seconds. If your local edits and a teammate's collide, you get the same import-preview-and-confirm screen used for file imports before anything overwrites your device.
- Skip this entirely and the app works exactly as it always has, saved only to this browser.

The server lives in [`server/`](server/) — see [`server/README.md`](server/README.md) for how to run it locally, deploy it with Docker Compose for durable team use, or use the Render deployment blueprint. Provider accounts, availability, and hosting costs are separate from the client app.

---

### Overdue Notifications

Grant browser notification permission from the stats bar (**🔔 Alerts**). With permission granted, the app attempts a check at startup and hourly while it remains open. Normal checks are gated by a stored calendar date, including dates on which no overdue work was found; later checks on the same date are skipped. Granting permission forces an immediate check. A permitted check sends a grouped notification if overdue tasks exist. This is not a background, email, or SMS reminder service.

---

## Data & privacy

PM Ops Map has no accounts and no server of its own. That keeps it simple, but it also means **nothing encrypts your data for you**: it is saved as plain text in this browser's `localStorage`, and anyone who can open the browser profile (or a file you exported) can read it. The app says so where it matters: a notice on the Portfolio tab, a note on first run, a **Data & Privacy** dialog in the toolbar, a heads-up before exporting resident data, and the Team Sync dialog.

| | What to enter |
|---|---|
| ✅ **Fine** | Fictional/demo data; process design (departments, responsibilities, owners, backups, SOP notes); limited context such as property names, unit counts, vendor trades |
| ⚠️ **Use with care** | Real tenant names, phone numbers, emails; rent, balances, lease dates — **only on a device you control** (screen lock, disk encryption, not a shared computer) |
| ⛔ **Don't enter without extra protection** | Social Security / passport / driver's-license numbers; bank or card numbers and payment credentials; credit, background, or screening reports; medical or other regulated records; the documents themselves (paste a link instead) |

**Every export is another copy.** JSON, CSV, and handbook files, automatic backups (the last 5 are kept in the browser), Copy State, and a Team Sync workspace each hold your data in the clear. Before an export that includes tenant records (JSON, tenants/work-orders CSV, handbook, Copy State) the app asks for confirmation once per session, and every export reminds you what the file is.

PM Ops Map is an operating *map*, not a system of record: portfolio and payment fields are context for ownership and workload, not a ledger, and the project does not aim to handle payment processing, document storage, or regulated records.

## Resetting and deleting your data

**Stats bar → Reset** offers four scopes. Each one asks for confirmation and only touches this browser:

| Scope | Removes | Keeps |
|-------|---------|-------|
| **Tasks only** | Task names, owners, statuses, due dates, dependencies, notes, custom fields | Team, work orders, portfolio, **automatic backups**, company setup |
| **Operating workspace** | Tasks, team, portfolio, work orders, audit log, launch checklist, walkthrough choices, **automatic backups** | Company profile, Team Sync connection |
| **Company setup** | Company profile, preferences, guide state, **the saved Team Sync connection (including its passphrase)** | Workspace data |
| **Everything** | All of the above — every PM Ops Map key in this browser | — |

A reset does **not** touch files you exported earlier (JSON, CSV, handbooks, playbooks), text you copied to the clipboard, or any copy of the workspace on a Team Sync server. Delete those separately.

## Customizing for Your Company

### Add or remove team members

Use **Team Manager** — no code required. Name + badge color + click **+ Add Employee**. Remove with ✕ (their tasks revert to UNOWNED).

### Customize departments and tasks

Edit `config.json` in the project root. No JavaScript needed.

```json
{
  "id": "leasing",
  "name": "Leasing & Marketing",
  "color": "#1976d2",
  "tasks": [
    { "name": "Follow up on expired listings", "owner": "UNOWNED" }
  ]
}
```

Add a new department the same way, using a new `id`. After adding tasks, run `npm run ids:assign` — every task carries a permanent id (like `leasing-006`) that keeps saved progress attached even if you reword the task later. See [CONTRIBUTING](CONTRIBUTING.md#editing-configjson-tasks).

### Fork and brand it

Change the company name on first launch (it's saved to `localStorage`). To revisit setup, choose **Open setup guide** (or **Resume setup review** after reviewing it). Use **Edit company details** in the Your operation step to change the profile. **Restart walkthrough** clears only walkthrough choices and keeps business records; no DevTools changes are needed.

---

## Documentation

Use the README for the product overview and setup path. Use the architecture notes when you want to understand, maintain, or explain the implementation.

| Document | Best for |
|----------|----------|
| [Operation setup](docs/operation-setup.md) | Seven-step behavior, local preferences, completion rules, and rollback |
| [Site walkthrough](docs/architecture/site-walkthrough.md) | Following startup, state hydration, and each main user journey from screen to code |
| [Problem, algorithm, pseudocode, and flowchart](docs/architecture/problem-algorithm-pseudocode-flowchart.md) | Understanding the operating problem and the affinity-first workload-balancing algorithm |
| [User glossary](docs/user-glossary.md) | Plain-language operator terms, aliases, and capability limits |
| [Code glossary](docs/architecture/code-glossary.md) | Looking up important files, functions, models, routes, and repository patterns |
| [Explain-the-code practice guide](docs/architecture/explain-the-code-practice-guide.md) | Preparing a recruiter walkthrough, technical interview explanation, or portfolio demo |
| [Delivery and release specification](docs/releases.md) | Current entry points and planned packaging/publication gates |
| [Browser validation status](docs/browser-support.md) | Recorded checks, unverified browsers, and device limits |
| [Sync server guide](server/README.md) | Running or deploying the optional shared-workspace service |
| [Roadmap](docs/ROADMAP.md) | What has shipped, what is in progress, and what each phase and step is for |
| [Contributing guide](CONTRIBUTING.md) | Making and validating changes |

If you are reviewing the repository for the first time, read the site walkthrough next and keep the code glossary open as a reference.

---

## Project Structure

```
pm-ops-map/
├── index.html              Main layout, navigation, all modals
├── config.json             Master data — departments, tasks, owners, colors, affinities
├── css/
│   └── style.css           All styles, responsive breakpoints, animations
├── js/
│   ├── app.js              Entry point — imports all modules, registers window globals
│   ├── state.js            Shared mutable state, constants, and setters
│   ├── demoScenarios.js    Demo goal catalogue and future scenario definitions
│   ├── maintenanceDemo.js Read-only maintenance tour state checks and targets
│   ├── controlHelp.js      Shared read-only native control-help dialog
│   ├── controlHelpData.js  Practical explanations/examples (Export JSON first)
│   ├── workOrderFilters.js Temporary work-order filter state, excluded from storage/export/sync
│   ├── demoLayout.js       Native demo disclosure and measured sticky-banner clearance
│   ├── demoTour.js         Chooser and shared guidance/navigation lifecycle
│   ├── demoTourPreferences.js Demo-only validated progress with memory fallback
│   ├── backupReminder.js   Independent JSON backup reminder and browser-local seven-day dismissal
│   ├── storage.js          localStorage persistence, backup snapshots, toast notifications
│   ├── ui.js               Stats bar, beacons, onboarding modal, notifications
│   ├── io.js               JSON/CSV export-import, clipboard sync, undo stack
│   ├── sync.js             Optional team sync client (connect/push/pull/auto-sync loop)
│   ├── setupModel.js       Seven-step rules and 12 starter responsibility IDs
│   ├── setupPreferences.js Local walkthrough choices and storage fallback
│   ├── setupGuide.js       Shared guide UI and handoffs to existing forms
│   ├── launchPlan.js       Supporting launch resources, quality checks, demo company
│   ├── glossaryData.js     Shared operator terms, definitions, categories, aliases
│   ├── glossary.js         Search, native Terms & Help dialog, contextual links
│   ├── handbook.js         Markdown + HTML operations handbook generator
│   ├── stateSchema.js      Versioned JSON export/import schema and validation
│   ├── normalize.js        Boundary sanitizers for imports, sync, backups, and storage loads
│   ├── taskIdentity.js     Permanent task ids: boot stamping and saved-row → task matching
│   ├── privacy.js          Data-handling guidance, Data & Privacy dialog, export confirmations
│   ├── demoMode.js         ?demo=1 detection and storage-key namespacing (no dependencies)
│   ├── demo.js             Hosted demo: seeding, banner, reset, sync disabled
│   ├── showcase.js         The fictional workspace the demo loads (pure, date-relative)
│   ├── templates.js        Role templates, SOP templates, demo workspace data
│   ├── utils.js            Pure utility functions
│   ├── views/
│   │   ├── tracking.js     Tracking view, filters, bulk mode, notes, custom fields
│   │   ├── map.js          SVG flow map and department panel
│   │   ├── team.js         Team Manager, auto-assign engine, playbooks, audit log
│   │   ├── portfolio.js    Property, tenant, and vendor registry
│   │   ├── workorders.js   Work Orders kanban board
│   │   └── recurring.js    Recurring work order templates
│   └── __tests__/          Vitest unit tests — import the shipped ES modules directly
│       ├── data.test.js    config.json structure tests
│       ├── utils.test.js   Utility function tests
│       ├── stateSchema.test.js
│       └── templates.test.js
├── scripts/                 Task IDs, glossary generation, release packaging/verification/draft guards
├── e2e/                     Playwright browser tests, including the XSS regression suite
├── server/                  Optional self-hosted sync server (own package.json, tests, Docker) — see server/README.md
├── docker-compose.yml       Runs the sync server locally with durable storage
├── render.yaml              One-click Render deploy for the sync server
├── .github/workflows/       ci.yml (test, audit, build, browser E2E), audit.yml (weekly), pages.yml (deploy the demo site)
├── CONTRIBUTING.md
├── SECURITY.md
├── LICENSE.txt
├── vitest.config.mjs         Test runner config (jsdom environment)
└── webpack.config.*.js       Optional build configs (not needed to run)
```

---

## Technology Stack

| Layer | Choice | Why |
|-------|--------|-----|
| Structure | HTML5 | No framework overhead |
| Styles | CSS3 (Flexbox, Grid) | Responsive without a CSS library |
| Logic | Vanilla JS ES Modules | Zero runtime dependencies |
| Visualization | Custom SVG | Full control over layout and interactivity |
| Persistence | localStorage | Survives page refresh, no backend |
| Build | Webpack 5 (optional) | Not required to run the app |

**Zero runtime dependencies.** Deploys as static files.

---

## Architecture

### Data flow

`config.json` is fetched when running from source over HTTP; the production build embeds it so desktop `file://` use does not require a configuration fetch. `app.js` stamps each task with its starter name (`_configName`), makes sure it has a permanent `id`, and passes the result to `state.js`; saved data is matched back by `id` first (see `js/taskIdentity.js`). Every module imports from `state.js`. UI edits mutate in-memory objects; `storage.js` persists them to `localStorage` after each change. Nothing goes to a server unless `sync.js` is connected to a Team Sync workspace.

### Module dependencies and initialization

The codebase has circular ES-module dependencies. For example, `ui.js → launchPlan.js → commit.js → ui.js` is an existing cycle. Successful startup depends on hydration and initialization order; do not add eager reads of uninitialized shared state during module evaluation.

Selected dependencies, not an exhaustive graph:

```text
app.js            → initialization, views, setup guide, glossary, storage and sync
ui.js             → launchPlan.js
launchPlan.js     → commit.js, setupGuide.js, glossary.js
commit.js         → ui.js and view refreshers
setupGuide.js     → setupModel.js, setupPreferences.js, storage.js, glossary.js
glossary.js       → glossaryData.js
storage.js        → state.js, utils.js, normalize.js, demoMode.js
```

### Adding a new HTML-callable function

ES modules do not automatically place functions on `window`. Every `onclick="fn()"` handler must be imported in `app.js` and added to `Object.assign(window, { ... })` at the bottom. If you add a legacy inline callback, register its binding or it will fail. New controls can instead use delegated `data-*` actions, as tracking and glossary controls do, without adding another global.

---

## Development

```bash
npm install
npm start          # webpack-dev-server with live reload → localhost:8080
npm test           # Vitest unit tests (run against the same ES modules the browser loads)
npm run test:coverage   # same, with a V8 coverage report
npm run test:e2e   # Playwright browser tests (first run: npx playwright install chromium)
npm run test:e2e:pages   # builds dist/, then tests it under a GitHub-Pages-style sub-path
npm run build      # Production bundle → dist/
npm run glossary:generate  # Regenerate docs/user-glossary.md from shared definitions
npm run glossary:check     # Verify the generated reference is current
npm run test:release:unit  # Packaging, archive validation, and draft-only guard tests
npm run release:package    # Build once and create release/ ZIP + checksum + metadata
npm run test:release       # Test a fresh extraction and record checksum-bound evidence
```

Requires Node.js 22.12+ for development, tests, and the optional build (the app itself only needs a browser). The optional sync server has its own independent test suite — see [`server/README.md`](server/README.md).

CI runs three jobs on every push and pull request: the app (`npm ci` → `npm run typecheck` → `npm test` → production dependency audit → `npm run build`), the browser E2E suite (`npm run test:e2e`), and the sync server (`cd server && npm ci && npm test && npm audit --omit=dev`). A scheduled workflow repeats the production audits weekly, and Dependabot keeps npm packages, GitHub Actions, and the server's Docker base image current.

---

## Browser Compatibility

The recorded automation evidence is Playwright Chromium on Linux, including phone-width and landscape layouts, Pages-style hosting, and desktop `file://` builds. The glossary uses native modal dialogs and modern JavaScript/CSS; the previous Chrome 80 / Firefox 74 / Safari 13.1 / Edge 80 minimums are not a verified support policy.

Firefox, WebKit, and comprehensive physical iPhone Safari validation remain outstanding; scoped user-reported iPhone checks are recorded separately. Use a current browser and consult [browser validation status](docs/browser-support.md) for evidence and limitations. Phone-width emulation is not a physical iPhone test.

---

## Roadmap

This is an actively developed proof of concept, not a finished product — here's the honest state of things.

**Shipped:**
- Task ownership tracking across 17 departments with auto-assign and workload balancing
- Maintenance work order pipeline (intake → scheduled → in progress → completed)
- Property, tenant, and vendor registry with lease dates, rent, and delinquency tracking
- Document links (lease PDFs, COIs, W9s) via external URL — no file storage needed
- CSV bulk import/export for the whole portfolio
- Optional self-hosted Team Sync so more than one person can use this at once
- Operations handbook export, audit log, auto-backups, seven-step operation setup and supporting first-week resources
- Phase 0 trust work: shipped-module tests, import/sync validation, XSS and CSV-safety fixes, privacy messaging, demo isolation, Dependabot, and GitHub Pages deployment
- Phase 1A foundations: permanent task IDs, runtime schemas (the import review names each repaired field), JSDoc type checking, sync reply checks, and browser regression coverage
- Phase 2 positioning: the Map → Assign → Review → Share responsibility workflow and documented product non-goals; the newer operation setup guide connects Portfolio and Work Orders as first-class steps

**Next up** (the full plan, with status and "done when" criteria for each step, is in [docs/ROADMAP.md](docs/ROADMAP.md)):
- Phase 1B foundations shipped: pure domain functions and a shared commit path. Phase 1C continues with event delegation for the remaining views and broader end-to-end tests.
- Responsibility intelligence: criticality, backup ownership, review cadence, readiness diagnostics, and transparent assignment previews.
- Remaining onboarding work: deeper guided audits and responsibility CSV import with column mapping. The seven-step operation setup guide has shipped.
- Sync and deployment hardening for the optional trusted-team server.

**Further out, not committed to:**
- Broader property-management system features that would turn the map into a system of record

## Non-goals

PM Ops Map is not intended to replace the systems that already hold operational records. It is not:

- an accounting, rent-collection, or payment platform;
- a tenant-facing portal or resident communications system;
- a maintenance dispatch or vendor marketplace;
- a document-storage system; or
- a full property-management system of record.

The Portfolio and Work Orders views provide useful context around the responsibility map. They are deliberately lightweight and should not be treated as authoritative accounting, leasing, maintenance, or document records.

If you're evaluating this for real use today: the core ownership/maintenance/portfolio workflow is solid and tested. Team Sync is genuinely useful for a small trusted team but intentionally skips enterprise auth. Treat it as what it is — a fast, honest way to see whether this kind of tool is worth building further for your company.

---

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). PRs welcome — especially department templates, mobile UX improvements, and visualization options.

Found a security issue? See [SECURITY.md](SECURITY.md) — please don't open a public issue for it.

---

## License

MIT — free to use, modify, and deploy. See [LICENSE.txt](LICENSE.txt).


## Operation setup walkthrough

A single seven-step guide connects company context, a starter property, relevant contacts, people, 12 essential responsibilities, maintenance review, and a final setup review. New companies enter the guide after saving company context. Existing users can open it without interrupting normal work. The guide stays above the work tools across views; Return to work keeps it compact.

- Choose a starter property. Resident context must belong to that property; a vacant-property exception applies only there. Vendor records remain company-wide.
- Add yourself as a solo operator or add a team, then confirm the roster. The 12 starter assignments require owners on that roster. The full 262-task map and its existing coverage calculations remain available.
- Review the maintenance lifecycle without completing a real repair. Practice opens the isolated demo in another tab; return to the original tab to continue real setup.
- Continue, defer, go back, or choose any step. Saving business records never automatically redirects you. Deferred work stays outstanding after finishing the review.
- Setup progress is separate from operating readiness. The full coverage, risk, seven-day plan, checklists, and weighted readiness score remain under **Coverage, risks and detailed launch resources**.

Walkthrough preferences use the local, versioned `pm-ops-setup-v1` key (namespaced in demo mode), not the portable workspace or sync payload. Facts are derived from current data. Importing/replacing a workspace clears personal acknowledgements; ordinary background sync updates preserve them and recalculate facts. Roster changes require confirmation again. **Restart walkthrough** only clears walkthrough choices; it keeps all business records. Browser storage failures show a warning when guide choices cannot be saved.

See [Operation setup design and release notes](docs/operation-setup.md) for starter IDs, verification, and rollback.


## Terms & Help

Open **Terms & Help** beside Data & Privacy in the toolbar to search the 40 approved operator definitions by term, alias, or definition, or filter by category. Tap a term to expand it. The glossary works offline in the production download and stores no search history or workspace changes. Close, Escape, or clicking the backdrop returns focus to the opener.

Contextual **Explain** buttons open definitions for responsibility owner, department affinity, Auto-Assign, coverage, workload, and readiness score. Responsibility owner and property owner remain distinct; task/responsibility and resident/tenant are search aliases. Done applies to responsibilities; Completed applies to work orders. These definitions describe current behavior rather than legal requirements or certification.

The [user glossary](docs/user-glossary.md) is generated from `js/glossaryData.js`; the separate [code glossary](docs/architecture/code-glossary.md) is for developers. After editing terminology, run `npm run glossary:generate` and verify with `npm run glossary:check`. Unit tests enforce that the checked-in reference matches the source.

[Phone-width glossary screenshot](docs/screenshots/09-user-glossary.png).
