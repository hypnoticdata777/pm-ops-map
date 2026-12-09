/** Practical control help is separate from approved glossary definitions.
 * @typedef {{id:string,title:string,description:string,examples:readonly string[],note:string}} ControlHelpEntry
 */
/** Export and Import JSON are covered; other control help remains planned. @type {ReadonlyArray<ControlHelpEntry>} */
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
]);
/** @param {string} id */
export const getControlHelp = id => CONTROL_HELP_ENTRIES.find(entry=>entry.id===id);
