/** Practical control help is separate from approved glossary definitions.
 * @typedef {{id:string,title:string,description:string,examples:readonly string[],note:string}} ControlHelpEntry
 */
/** Only Export JSON is covered in this first 3C slice. @type {ReadonlyArray<ControlHelpEntry>} */
export const CONTROL_HELP_ENTRIES = Object.freeze([
  {
    id:'export-json',
    title:'Export JSON',
    description:'Download a complete copy of your workspace, even when the board is filtered.',
    examples:['Keep a separate backup of your workspace.','Move your workspace to another browser using JSON export and import.'],
    note:'Find and check the downloaded file; the app cannot confirm it was saved. JSON files are unencrypted and can include tenant information. Keep the copy somewhere you trust.',
  },
]);
/** @param {string} id */
export const getControlHelp = id => CONTROL_HELP_ENTRIES.find(entry=>entry.id===id);
