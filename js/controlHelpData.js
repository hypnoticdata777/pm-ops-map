/** Practical control help is separate from approved glossary definitions.
 * @typedef {{id:string,title:string,description:string,examples:readonly string[],note:string}} ControlHelpEntry
 */
/** JSON import/export and five CSV exports, three handbook controls, Copy/Paste State and the maintenance demo overview are covered; other control help remains planned. @type {ReadonlyArray<ControlHelpEntry>} */
export const CONTROL_HELP_ENTRIES = Object.freeze([
  {
    id:'export-json',
    title:'Export JSON',
    description:'Download a complete copy of your workspace, even when the board is filtered.',
    examples:['Keep a separate backup of your workspace.','Move your workspace to another browser using JSON export and import.'],
    note:'Find and check the downloaded file; the app cannot confirm it was saved. JSON files are unencrypted and can include tenant information. Keep the copy somewhere you trust.',
  },
  {
    id:'import-json',
    title:'Import JSON',
    description:'Load a workspace file previously exported from PM Ops Map. You’ll see a review before confirming the import.',
    examples:['Restore a workspace from a separate backup.','Bring a workspace from another browser or device.'],
    note:'Export your current workspace first if you want to keep a separate copy. Confirming an import updates matching tasks and replaces included team, work-order and portfolio data. Only import files you trust.',
  },
  {
    "id": "export-csv",
    "title": "Export CSV",
    "description": "Download the task list for a spreadsheet, including department, task, owner, status, priority and due date. All tasks are included, even when the board is filtered.",
    "examples": [
      "Review who owns each task.",
      "Prepare a task-status report in a spreadsheet."
    ],
    "note": "CSV is a spreadsheet extract. Use Export JSON to keep a workspace copy you can restore with Import JSON. Find and check the downloaded file before sharing it."
  },
  {
    "id": "properties-csv",
    "title": "Properties CSV",
    "description": "Download all property records for a spreadsheet, including unit counts, owners or clients, notes and document links.",
    "examples": [
      "Prepare a property inventory.",
      "Review unit counts across properties."
    ],
    "note": "CSV is a spreadsheet extract. Use Export JSON to keep a workspace copy you can restore with Import JSON. Notes and document links can contain private information; check the unencrypted file before sharing it."
  },
  {
    "id": "tenants-csv",
    "title": "Tenants CSV",
    "description": "Download all tenant records for a spreadsheet, including contact details, property and unit, lease dates, rent and balances.",
    "examples": [
      "Review lease end dates.",
      "Review outstanding tenant balances."
    ],
    "note": "CSV is a spreadsheet extract. Use Export JSON to keep a workspace copy you can restore with Import JSON. This unencrypted file contains tenant information. A sensitive-data confirmation may appear before export; protect the downloaded copy and check it before sharing."
  },
  {
    "id": "vendors-csv",
    "title": "Vendors CSV",
    "description": "Download all vendor records for a spreadsheet, including trade, contact details and document links.",
    "examples": [
      "Prepare a vendor contact sheet.",
      "Review which trades have a vendor listed."
    ],
    "note": "CSV is a spreadsheet extract. Use Export JSON to keep a workspace copy you can restore with Import JSON. Contact details and document links can be private; check the unencrypted file before sharing it."
  },
  {
    "id": "work-orders-csv",
    "title": "Work Orders CSV",
    "description": "Download all work orders for a spreadsheet, including status, priority, assignee, vendor, target date, estimated cost and notes. Records hidden by work-order filters are included.",
    "examples": [
      "Review maintenance assignments and status.",
      "Compare recorded estimated costs across work orders."
    ],
    "note": "CSV is a spreadsheet extract. Use Export JSON to keep a workspace copy you can restore with Import JSON. This unencrypted file can include tenant names and private notes. A sensitive-data confirmation may appear before export; protect the downloaded copy and check it before sharing."
  },
  {
    id:'maintenance-overview',
    title:'Tighten maintenance flow',
    description:'Practice giving a fictional repair a clear owner and a visible next step. Start with the example, save an owner, move it to Scheduled, then review how to follow through.',
    examples:['Find an unassigned repair and save a named owner.','Move the repair to Scheduled so the next stage is visible.'],
    note:'This exercise does not upload a work-order CSV, contact a technician or book a visit. Scheduling and completion are recorded statuses; real coordination and repair verification still need to happen. Compatible PM Ops Map workspace JSON imports can include work orders, through import review.',
  },
  {
    "id": "handbook-md",
    "title": "Handbook .md",
    "description": "Download an editable Markdown text handbook built from your current workspace, with operating summaries and starter procedures.",
    "examples": [
      "Adapt the starter procedures for your team.",
      "Prepare a draft handbook for team review."
    ],
    "note": "Review and adapt this draft before operational use. It is not a verified policy or a workspace backup; use JSON export/import for recovery. The unencrypted file can contain private workspace details. A sensitive-data confirmation may appear before downloading."
  },
  {
    "id": "handbook-html",
    "title": "Handbook .html",
    "description": "Download a self-contained, formatted handbook to open and read in a browser. It is a snapshot of your current workspace.",
    "examples": [
      "Read the operating handbook in a browser.",
      "Review a formatted draft with your team."
    ],
    "note": "Review and adapt this draft before operational use. The downloaded snapshot does not update when the workspace changes and is not a workspace backup; use JSON export/import for recovery. The unencrypted file can contain private details. A sensitive-data confirmation may appear before downloading."
  },
  {
    "id": "handbook-print",
    "title": "Print Handbook",
    "description": "Open the current handbook in a new browser window and request printing. Your browser may also offer saving as PDF.",
    "examples": [
      "Print a draft for a team review meeting.",
      "Save a PDF copy if your browser offers that option."
    ],
    "note": "Your browser controls printing and PDF options; popups may need to be allowed. Review and adapt the draft before operational use. It is not a workspace backup; use JSON export/import for recovery. Printed or saved copies can contain private details. A sensitive-data confirmation may appear first."
  },
  {
    "id": "copy-state",
    "title": "Copy State",
    "description": "Copy the complete workspace as JSON text to this device’s clipboard, including records hidden by filters.",
    "examples": [
      "Transfer workspace text to another browser for Paste State.",
      "Inspect the copied JSON in a trusted text editor."
    ],
    "note": "The text is unencrypted and may remain in clipboard history or device clipboard sharing. Copy State does not configure cross-device sharing; transfer the text using a method you trust. Browser clipboard access can be unavailable or denied. Use Export JSON if copying is unavailable. A sensitive-data confirmation may appear before copying."
  },
  {
    "id": "paste-state",
    "title": "Paste State",
    "description": "Read compatible PM Ops Map workspace JSON from the clipboard and open an import review. Your workspace changes only after you confirm a valid import.",
    "examples": [
      "Load workspace text previously created by Copy State.",
      "Review a workspace transferred from another browser before importing it."
    ],
    "note": "Confirming updates matching tasks and replaces included team, work-order and portfolio data. Export your current workspace first if you want a separate copy. Browser clipboard reading can be unavailable or denied; Import JSON is the file-based alternative. Paste only trusted workspace JSON, not a CSV or arbitrary text."
  },
]);
/** @param {string} id */
export const getControlHelp = id => CONTROL_HELP_ENTRIES.find(entry=>entry.id===id);
