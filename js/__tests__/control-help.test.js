import fs from 'node:fs';
import { beforeEach, afterEach, test, expect, vi } from 'vitest';
import { initControlHelp, openControlHelp, closeControlHelp } from '../controlHelp.js';
import * as data from '../controlHelpData.js';
const html=fs.readFileSync('index.html','utf8');let dialog,button;
beforeEach(()=>{
 document.body.innerHTML=html.match(/<body[^>]*>([\s\S]*)<\/body>/)[1];document.body.style.overflow='';
 dialog=document.getElementById('control-help-dialog');button=document.getElementById('export-json-help');
 dialog.showModal=vi.fn(()=>dialog.setAttribute('open',''));
 dialog.close=vi.fn(()=>{dialog.removeAttribute('open');dialog.dispatchEvent(new Event('close'));});
 initControlHelp();
});
afterEach(()=>{closeControlHelp();vi.restoreAllMocks();});
test('scoped help entries describes the whole export and does not promise a saved backup',()=>{
 expect(data.CONTROL_HELP_ENTRIES).toHaveLength(13);const entry=data.getControlHelp('export-json');
 expect(entry.examples).toHaveLength(2);expect(entry.description).toContain('filtered');expect(entry.note).toContain('cannot confirm');expect(entry.note).toContain('unencrypted');
 expect(data.getControlHelp('unknown')).toBeUndefined();
});
test('help is a sibling control and opening does not call export or write storage',()=>{
 const exportFn=vi.fn();window.exportJSON=exportFn;const store=vi.spyOn(Storage.prototype,'setItem');
 button.focus();button.click();expect(dialog.open).toBe(true);expect(exportFn).not.toHaveBeenCalled();expect(store).not.toHaveBeenCalled();
 expect(button.closest('button[onclick],label')).toBeNull();expect(dialog.querySelectorAll('li')).toHaveLength(2);
 expect(document.activeElement.id).toBe('control-help-close');expect(document.body.style.overflow).toBe('hidden');
 document.getElementById('control-help-close').click();expect(document.activeElement).toBe(button);expect(document.body.style.overflow).toBe('');
});
test('initialization is idempotent and unknown IDs do nothing',()=>{
 initControlHelp();initControlHelp();openControlHelp('unknown',button);expect(dialog.showModal).not.toHaveBeenCalled();
 button.click();expect(dialog.showModal).toHaveBeenCalledTimes(1);expect(dialog.querySelectorAll('li')).toHaveLength(2);
});
test('catalogue text is rendered as text, not markup',()=>{
 vi.spyOn(data,'getControlHelp').mockReturnValue({id:'export-json',title:'<img src=x onerror=alert(1)>',description:'<b>test</b>',examples:['<script>bad()</script>'],note:'<a href=x>note</a>'});
 button.click();expect(dialog.querySelector('img,script,a')).toBeNull();expect(dialog.textContent).toContain('<img');
});
test('close restores a replacement opener after toolbar redraw',()=>{
 button.click();button.remove();const replacement=document.createElement('button');replacement.dataset.controlHelp='export-json';document.body.append(replacement);
 closeControlHelp();expect(document.activeElement).toBe(replacement);
});
test('workspace shortcuts stay out of help and another modal is not stacked',()=>{
 document.getElementById('onboarding-modal').classList.add('visible');button.click();expect(dialog.open).toBe(false);
 document.getElementById('onboarding-modal').classList.remove('visible');button.click();const globalKey=vi.fn();document.addEventListener('keydown',globalKey);
 document.getElementById('control-help-close').dispatchEvent(new KeyboardEvent('keydown',{key:'z',ctrlKey:true,bubbles:true}));
 expect(globalKey).not.toHaveBeenCalled();document.removeEventListener('keydown',globalKey);
});

test('import help stays outside the file label, opens no picker and changes no data',()=>{
 const help=document.getElementById('import-json-help');const input=document.getElementById('import-file-input');
 const picker=vi.spyOn(input,'click');const importer=vi.fn();window.importJSON=importer;
 const store=vi.spyOn(Storage.prototype,'setItem');help.click();
 expect(help.closest('label')).toBeNull();expect(picker).not.toHaveBeenCalled();expect(importer).not.toHaveBeenCalled();expect(store).not.toHaveBeenCalled();
 expect(dialog.textContent).toContain('review before confirming');expect(dialog.textContent).toContain('replaces included');expect(dialog.querySelectorAll('li')).toHaveLength(2);
 closeControlHelp();expect(document.activeElement).toBe(help);
});
test('a redrawn import opener receives focus rather than the export help control',()=>{
 const help=document.getElementById('import-json-help');help.click();const replacement=help.cloneNode(true);help.replaceWith(replacement);
 closeControlHelp();expect(document.activeElement).toBe(replacement);
});

const csvHelpCases=[{"id": "export-csv", "fn": "exportCSV", "title": "Export CSV"}, {"id": "properties-csv", "fn": "exportPropertiesCSV", "title": "Properties CSV"}, {"id": "tenants-csv", "fn": "exportTenantsCSV", "title": "Tenants CSV"}, {"id": "vendors-csv", "fn": "exportVendorsCSV", "title": "Vendors CSV"}, {"id": "work-orders-csv", "fn": "exportWorkOrdersCSV", "title": "Work Orders CSV"}];
for(const {id,fn,title} of csvHelpCases)test(`${title} help explains spreadsheet scope without calling an exporter`,()=>{
 const trigger=document.querySelector(`button[data-control-help="${id}"]`);expect(trigger).not.toBeNull();
 const exporter=vi.fn();window[fn]=exporter;const store=vi.spyOn(Storage.prototype,'setItem');const confirmation=vi.spyOn(window,'confirm');
 trigger.click();expect(dialog.open).toBe(true);expect(dialog.querySelector('h2').textContent).toBe(title);expect(dialog.querySelectorAll('li')).toHaveLength(2);
 expect(dialog.textContent).toContain('spreadsheet extract');expect(dialog.textContent).toContain('restore with Import JSON');
 expect(trigger.closest('button[onclick],label')).toBeNull();expect(exporter).not.toHaveBeenCalled();expect(store).not.toHaveBeenCalled();expect(confirmation).not.toHaveBeenCalled();
 const replacement=trigger.cloneNode(true);trigger.replaceWith(replacement);closeControlHelp();expect(document.activeElement).toBe(replacement);
});

test('maintenance overview uses the shared read-only dialog and accurately limits the exercise',()=>{
 const trigger=document.createElement('button');trigger.dataset.controlHelp='maintenance-overview';document.body.append(trigger);const store=vi.spyOn(Storage.prototype,'setItem');
 trigger.click();expect(dialog.open).toBe(true);expect(dialog.textContent).toContain('fictional repair');expect(dialog.textContent).toContain('Scheduled');expect(dialog.textContent).toContain('does not upload a work-order CSV');
 expect(dialog.querySelectorAll('li')).toHaveLength(2);expect(store).not.toHaveBeenCalled();closeControlHelp();expect(document.activeElement).toBe(trigger);
});

const handbookHelpCases=[{"id": "handbook-md", "title": "Handbook .md", "fn": "downloadOperationsHandbook"}, {"id": "handbook-html", "title": "Handbook .html", "fn": "downloadOperationsHandbookHTML"}, {"id": "handbook-print", "title": "Print Handbook", "fn": "printOperationsHandbook"}];
for(const {id,title,fn} of handbookHelpCases)test(`${title} help opens no download or print action`,()=>{
 const trigger=document.querySelector(`button[data-control-help="${id}"]`);expect(trigger).not.toBeNull();const action=vi.fn();window[fn]=action;
 const popup=vi.spyOn(window,'open').mockReturnValue(null);const confirmation=vi.spyOn(window,'confirm');const store=vi.spyOn(Storage.prototype,'setItem');trigger.click();
 expect(dialog.open).toBe(true);expect(dialog.querySelector('h2').textContent).toBe(title);expect(dialog.querySelectorAll('li')).toHaveLength(2);expect(dialog.textContent).toContain('draft');expect(dialog.textContent).toContain('JSON export/import for recovery');
 expect(trigger.closest('button[onclick],label')).toBeNull();expect(action).not.toHaveBeenCalled();expect(popup).not.toHaveBeenCalled();expect(confirmation).not.toHaveBeenCalled();expect(store).not.toHaveBeenCalled();closeControlHelp();expect(document.activeElement).toBe(trigger);
});

const clipboardHelpCases=[{"id": "copy-state", "title": "Copy State", "fn": "copyStateToClipboard"}, {"id": "paste-state", "title": "Paste State", "fn": "pasteStateFromClipboard"}];
for(const {id,title,fn}of clipboardHelpCases)test(`${title} help requests no clipboard access or action`,()=>{
 const old=Object.getOwnPropertyDescriptor(navigator,'clipboard');const readText=vi.fn(),writeText=vi.fn();Object.defineProperty(navigator,'clipboard',{configurable:true,value:{readText,writeText}});
 try{const trigger=document.querySelector(`button[data-control-help="${id}"]`);expect(trigger).not.toBeNull();const action=vi.fn();window[fn]=action;const store=vi.spyOn(Storage.prototype,'setItem');const confirmation=vi.spyOn(window,'confirm');trigger.click();
 expect(dialog.querySelector('h2').textContent).toBe(title);expect(dialog.querySelectorAll('li')).toHaveLength(2);expect(dialog.textContent).toContain('clipboard');expect(action).not.toHaveBeenCalled();expect(readText).not.toHaveBeenCalled();expect(writeText).not.toHaveBeenCalled();expect(store).not.toHaveBeenCalled();expect(confirmation).not.toHaveBeenCalled();
 const replacement=trigger.cloneNode(true);trigger.replaceWith(replacement);closeControlHelp();expect(document.activeElement).toBe(replacement);
 }finally{if(old)Object.defineProperty(navigator,'clipboard',old);else delete navigator.clipboard;}
});
