/** Practical control help is separate from approved glossary definitions.
 * @typedef {{id:string,title:string,description:string,examples:readonly string[],note:string}} ControlHelpEntry
 */
/** JSON import/export and five CSV exports plus the maintenance demo overview are covered; other control help remains planned. @type {ReadonlyArray<ControlHelpEntry>} */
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
]);
/** @param {string} id */
export const getControlHelp = id => CONTROL_HELP_ENTRIES.find(entry=>entry.id===id);
