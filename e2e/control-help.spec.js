import { test,expect } from '@playwright/test';
async function real(page){await page.goto('index.html');await page.locator('#company-input').fill('Help Test Co');await page.getByRole('button',{name:/Start setup/}).click();}
const help=page=>page.getByRole('button',{name:'JSON export help',exact:true});
const dialog=page=>page.locator('#control-help-dialog');
test('phone: help explains the full export without a download, confirmation or storage change',async({page})=>{
 await page.setViewportSize({width:390,height:844});await real(page);let downloads=0,confirmations=0;
 page.on('download',()=>downloads++);page.on('dialog',d=>{confirmations++;d.dismiss();});
 const before=await page.evaluate(()=>Object.fromEntries(Object.entries(localStorage)));await help(page).click();
 await expect(dialog(page)).toBeVisible();await expect(dialog(page)).toContainText('even when the board is filtered');
 await expect(dialog(page).locator('li')).toHaveCount(2);await expect(dialog(page)).toContainText('cannot confirm it was saved');
 await expect(dialog(page).getByRole('button',{name:'Close',exact:true})).toBeFocused();
 await dialog(page).getByRole('button',{name:'Close',exact:true}).click();await expect(help(page)).toBeFocused();
 expect(downloads).toBe(0);expect(confirmations).toBe(0);expect(await page.evaluate(()=>Object.fromEntries(Object.entries(localStorage)))).toEqual(before);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});
test('keyboard help traps focus, Escape restores opener, then Export still downloads normally',async({page})=>{
 await real(page);await help(page).focus();await page.keyboard.press('Enter');
 await page.keyboard.press('Tab');await expect(dialog(page).locator('summary')).toBeFocused();
 await page.keyboard.press('Shift+Tab');await expect(dialog(page).getByRole('button',{name:'Close',exact:true})).toBeFocused();
 await page.keyboard.press('Escape');await expect(dialog(page)).not.toBeVisible();await expect(help(page)).toBeFocused();
 const pending=page.waitForEvent('download');await page.locator('.stats-actions').getByRole('button',{name:/Export JSON/}).click();expect((await pending).suggestedFilename()).toMatch(/\.json$/);
});
test('demo help is available alongside a filtered view; short landscape content remains reachable',async({page})=>{
 await page.setViewportSize({width:844,height:320});await page.goto('index.html?demo=1');await page.getByRole('button',{name:'Explore freely',exact:true}).click();await page.locator('#wo-tab').click();
 await page.getByRole('group',{name:'Work-order filters'}).getByRole('button',{name:/^Completed work orders/}).click();await help(page).click();
 await expect(dialog(page)).toContainText('complete copy');const bounds=await dialog(page).boundingBox();expect(bounds.y).toBeGreaterThanOrEqual(0);expect(bounds.y+bounds.height).toBeLessThanOrEqual(320);
 await dialog(page).getByRole('button',{name:'Close',exact:true}).click();await expect(page.locator('.wo-card')).toHaveCount(1);
 await expect(page.getByRole('group',{name:'Work-order filters'}).getByRole('button',{name:/^Completed work orders/})).toHaveAttribute('aria-pressed','true');
});
for(const demo of [false,true])test(`import help: ${demo?'demo':'real app'} opens no file picker and preserves storage`,async({page})=>{
 await page.setViewportSize({width:390,height:844});
 if(demo){await page.goto('index.html?demo=1');await page.getByRole('button',{name:'Explore freely',exact:true}).click();}else await real(page);
 let pickers=0;page.on('filechooser',()=>pickers++);
 const before=await page.evaluate(()=>Object.fromEntries(Object.entries(localStorage)));
 const trigger=page.getByRole('button',{name:'JSON import help',exact:true});await trigger.click();
 await expect(dialog(page)).toContainText('review before confirming');await expect(dialog(page)).toContainText('replaces included');await expect(dialog(page).locator('li')).toHaveCount(2);
 await page.keyboard.press('Tab');await expect(dialog(page).locator('summary')).toBeFocused();
 await page.keyboard.press('Escape');await expect(trigger).toBeFocused();expect(pickers).toBe(0);
 expect(await page.evaluate(()=>Object.fromEntries(Object.entries(localStorage)))).toEqual(before);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
});
test('Import JSON still opens a picker and reviews a real export before cancel or confirmation',async({page},testInfo)=>{
 await real(page);await page.getByRole('button',{name:'JSON import help',exact:true}).click();await dialog(page).getByRole('button',{name:'Close',exact:true}).click();
 const pending=page.waitForEvent('download');await page.locator('.stats-actions').getByRole('button',{name:/Export JSON/}).click();const file=testInfo.outputPath('workspace.json');await(await pending).saveAs(file);
 const before=await page.evaluate(()=>Object.fromEntries(Object.entries(localStorage)));
 const picker=page.waitForEvent('filechooser');await page.locator('label.btn-import').click();await(await picker).setFiles(file);
 const review=page.locator('#import-review-modal');await expect(review).toHaveClass(/visible/);await review.getByRole('button',{name:'Cancel',exact:true}).click();
 expect(await page.evaluate(()=>Object.fromEntries(Object.entries(localStorage)))).toEqual(before);
 await page.setInputFiles('#import-file-input',file);await expect(review).toHaveClass(/visible/);await page.locator('#import-confirm-btn').click();await expect(review).not.toHaveClass(/visible/);await expect(page.locator('#save-toast')).toContainText('imported');
});

const csvExports=[
 {id:'export-csv',label:'Tasks CSV help',action:'Export CSV',column:'Department',suffix:'.csv'},
 {id:'properties-csv',label:'Properties CSV help',action:'Properties CSV',column:'Units',suffix:'-properties.csv'},
 {id:'tenants-csv',label:'Tenants CSV help',action:'Tenants CSV',column:'Lease End',suffix:'-tenants.csv'},
 {id:'vendors-csv',label:'Vendors CSV help',action:'Vendors CSV',column:'Trade',suffix:'-vendors.csv'},
 {id:'work-orders-csv',label:'Work orders CSV help',action:'Work Orders CSV',column:'Estimated Cost',suffix:'-work-orders.csv'},
];
for(const demo of [false,true])test(`CSV help: ${demo?'demo':'real app'} all five explanations preserve data and request no download`,async({page})=>{
 await page.setViewportSize({width:390,height:844});
 if(demo){await page.goto('index.html?demo=1');await page.getByRole('button',{name:'Explore freely',exact:true}).click();}else await real(page);
 let downloads=0,confirmations=0;page.on('download',()=>downloads++);page.on('dialog',async d=>{confirmations++;await d.dismiss();});
 const before=await page.evaluate(()=>Object.fromEntries(Object.entries(localStorage)));
 for(const item of csvExports){
  const trigger=page.getByRole('button',{name:item.label,exact:true});await trigger.click();
  await expect(dialog(page).getByRole('heading',{name:item.action,exact:true})).toBeVisible();await expect(dialog(page)).toContainText('spreadsheet extract');await expect(dialog(page)).toContainText('restore with Import JSON');await expect(dialog(page).locator('li')).toHaveCount(2);
  await page.keyboard.press('Tab');await page.keyboard.press('Shift+Tab');await expect(dialog(page).getByRole('button',{name:'Close',exact:true})).toBeFocused();
  await page.keyboard.press('Escape');await expect(trigger).toBeFocused();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 }
 expect(downloads).toBe(0);expect(confirmations).toBe(0);expect(await page.evaluate(()=>Object.fromEntries(Object.entries(localStorage)))).toEqual(before);
});
test('CSV actions still download the correct files and filtered work orders are included',async({page})=>{
 await page.goto('index.html?demo=1');await page.getByRole('button',{name:'Explore freely',exact:true}).click();await page.locator('#wo-tab').click();
 await page.getByRole('group',{name:'Work-order filters'}).getByRole('button',{name:/^Completed work orders/}).click();await expect(page.locator('.wo-card')).toHaveCount(1);
 let confirmations=0;page.on('dialog',async d=>{confirmations++;await d.accept();});
 for(const item of csvExports){
  const pending=page.waitForEvent('download');await page.locator('.stats-actions').getByRole('button',{name:new RegExp(item.action+'$')}).click();const download=await pending;
  expect(download.suggestedFilename()).toContain(item.suffix);
  const fs=await import('node:fs/promises');const csv=await fs.readFile(await download.path(),'utf8');expect(csv.split('\n')[0]).toContain(item.column);
  if(item.id==='work-orders-csv'){expect(csv).toContain('No hot water in unit 7C');expect(csv).toContain('Gate keypad repaired');}
 }
 expect(confirmations).toBe(1);await expect(page.locator('.wo-card')).toHaveCount(1);
});
test('CSV privacy confirmation can still cancel; long help fits short landscape',async({page})=>{
 await page.setViewportSize({width:844,height:320});await page.goto('index.html?demo=1');await page.getByRole('button',{name:'Explore freely',exact:true}).click();
 for(const label of ['Tenants CSV help','Work orders CSV help']){
  await page.getByRole('button',{name:label,exact:true}).click();await expect(dialog(page)).toContainText('unencrypted');
  const bounds=await dialog(page).boundingBox();expect(bounds.y).toBeGreaterThanOrEqual(0);expect(bounds.y+bounds.height).toBeLessThanOrEqual(320);
  await page.keyboard.press('Escape');await expect(page.getByRole('button',{name:label,exact:true})).toBeFocused();
 }
 let downloads=0,confirmations=0;page.on('download',()=>downloads++);page.on('dialog',async d=>{confirmations++;await d.dismiss();});
 await page.getByRole('button',{name:/Tenants CSV$/}).click();await page.getByRole('button',{name:/Work Orders CSV$/}).click();
 expect(confirmations).toBe(2);expect(downloads).toBe(0);
});

const handbookHelp=[['Markdown handbook help','Handbook .md'],['HTML handbook help','Handbook .html'],['Handbook print help','Print Handbook']];
for(const demo of [false,true])test(`handbook help: ${demo?'demo':'real app'} is read-only and keyboard accessible`,async({page})=>{
 await page.setViewportSize({width:390,height:844});if(demo){await page.goto('index.html?demo=1');await page.getByRole('button',{name:'Explore freely',exact:true}).click();}else await real(page);
 let downloads=0,popups=0,confirmations=0;page.on('download',()=>downloads++);page.on('popup',()=>popups++);page.on('dialog',async d=>{confirmations++;await d.dismiss();});const before=await page.evaluate(()=>Object.fromEntries(Object.entries(localStorage)));
 for(const [label,title]of handbookHelp){const trigger=page.getByRole('button',{name:label,exact:true});await trigger.click();await expect(dialog(page).getByRole('heading',{name:title,exact:true})).toBeVisible();await expect(dialog(page)).toContainText('draft');await expect(dialog(page)).toContainText('JSON export/import for recovery');await expect(dialog(page).locator('li')).toHaveCount(2);
 await page.keyboard.press('Tab');await page.keyboard.press('Shift+Tab');await expect(dialog(page).getByRole('button',{name:'Close',exact:true})).toBeFocused();await page.keyboard.press('Escape');await expect(trigger).toBeFocused();}
 expect(downloads).toBe(0);expect(popups).toBe(0);expect(confirmations).toBe(0);expect(await page.evaluate(()=>Object.fromEntries(Object.entries(localStorage)))).toEqual(before);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 await page.setViewportSize({width:844,height:320});await page.getByRole('button',{name:'Handbook print help',exact:true}).click();const box=await dialog(page).boundingBox();expect(box.y).toBeGreaterThanOrEqual(0);expect(box.y+box.height).toBeLessThanOrEqual(320);await page.keyboard.press('Escape');
});
test('handbook actions retain Markdown/HTML downloads and the print-window request',async({page})=>{
 await page.addInitScript(()=>{const open=window.open;window.open=function(...args){const child=open.apply(window,args);if(child)child.print=()=>{child.__handbookPrintRequested=true;};return child;};});
 await real(page);
 for(const [name,extension]of [['Handbook .md','.md'],['Handbook .html','.html']]){const pending=page.waitForEvent('download');await page.getByRole('button',{name:new RegExp(name.replace('.','\\.')+'$')}).click();const file=await pending;expect(file.suggestedFilename()).toContain('operations-handbook'+extension);const fs=await import('node:fs/promises');const content=await fs.readFile(await file.path(),'utf8');expect(content).toContain('Operations Handbook');if(extension==='.md')expect(content).toContain('# Help Test Co');else expect(content.trim()).toMatch(/^<html>/i);}
 const pending=page.waitForEvent('popup');await page.getByRole('button',{name:'Print Handbook',exact:true}).click();const popup=await pending;await expect(popup.locator('body')).toContainText('Help Test Co Operations Handbook');await expect.poll(()=>popup.evaluate(()=>window.__handbookPrintRequested)).toBe(true);await popup.close();
});

async function mockClipboard(page){await page.addInitScript(()=>{
 window.__clipboardTest={read:0,write:0,permissions:0,text:''};
 Object.defineProperty(navigator,'clipboard',{configurable:true,value:{async readText(){window.__clipboardTest.read++;return window.__clipboardTest.text;},async writeText(text){window.__clipboardTest.write++;window.__clipboardTest.text=text;}}});
 if(navigator.permissions){const query=navigator.permissions.query.bind(navigator.permissions);navigator.permissions.query=(...args)=>{window.__clipboardTest.permissions++;return query(...args);};}
});}
for(const demo of [false,true])test(`clipboard help: ${demo?'demo':'real app'} reads no clipboard or permissions and changes no data`,async({page})=>{
 await mockClipboard(page);await page.setViewportSize({width:390,height:844});if(demo){await page.goto('index.html?demo=1');await page.getByRole('button',{name:'Explore freely',exact:true}).click();}else await real(page);
 let confirmations=0;page.on('dialog',async d=>{confirmations++;await d.dismiss();});const storage=await page.evaluate(()=>Object.fromEntries(Object.entries(localStorage)));const calls=await page.evaluate(()=>({...window.__clipboardTest}));
 for(const name of ['Copy State help','Paste State help']){const trigger=page.getByRole('button',{name,exact:true});await trigger.click();await expect(dialog(page)).toContainText('clipboard');await expect(dialog(page).locator('li')).toHaveCount(2);await page.keyboard.press('Tab');await page.keyboard.press('Shift+Tab');await expect(dialog(page).getByRole('button',{name:'Close',exact:true})).toBeFocused();await page.keyboard.press('Escape');await expect(trigger).toBeFocused();}
 expect(await page.evaluate(()=>({...window.__clipboardTest}))).toEqual(calls);expect(confirmations).toBe(0);expect(await page.evaluate(()=>Object.fromEntries(Object.entries(localStorage)))).toEqual(storage);await expect(page.locator('#import-review-modal')).not.toHaveClass(/visible/);expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 await page.setViewportSize({width:844,height:320});await page.getByRole('button',{name:'Paste State help',exact:true}).click();const box=await dialog(page).boundingBox();expect(box.y).toBeGreaterThanOrEqual(0);expect(box.y+box.height).toBeLessThanOrEqual(320);await page.keyboard.press('Escape');
});
test('Copy and Paste State retain clipboard transfer, review, cancel and confirm',async({page})=>{
 await mockClipboard(page);await real(page);await page.getByRole('button',{name:/Copy State$/,exact:false}).click();await expect(page.locator('#save-toast')).toContainText('State copied');
 const copy=await page.evaluate(()=>({...window.__clipboardTest}));expect(copy.write).toBe(1);expect(copy.read).toBe(0);expect(JSON.parse(copy.text).schema).toBe('pm-ops-map-state');
 await page.evaluate(()=>{const payload=JSON.parse(window.__clipboardTest.text);payload.company='Clipboard Restored Co';window.__clipboardTest.text=JSON.stringify(payload);});const before=await page.evaluate(()=>Object.fromEntries(Object.entries(localStorage)));
 await page.getByRole('button',{name:/Paste State$/}).click();const review=page.locator('#import-review-modal');await expect(review).toHaveClass(/visible/);await expect(review).toContainText('Clipboard Restored Co');await review.getByRole('button',{name:'Cancel',exact:true}).click();expect(await page.evaluate(()=>Object.fromEntries(Object.entries(localStorage)))).toEqual(before);
 await page.getByRole('button',{name:/Paste State$/}).click();await page.locator('#import-confirm-btn').click();await expect(page.locator('#company-heading')).toHaveText('CLIPBOARD RESTORED CO');expect(await page.evaluate(()=>window.__clipboardTest.read)).toBe(2);
});
test('clipboard denial keeps the workspace and import review unchanged',async({page})=>{
 await page.addInitScript(()=>Object.defineProperty(navigator,'clipboard',{configurable:true,value:{readText:async()=>{throw Error('Denied');},writeText:async()=>{throw Error('Denied');}}}));await real(page);const before=await page.evaluate(()=>Object.fromEntries(Object.entries(localStorage)));let messages=[];page.on('dialog',async d=>{messages.push(d.message());await d.dismiss();});
 await page.getByRole('button',{name:/Copy State$/}).click();await expect(page.locator('#save-toast')).toContainText('Clipboard access denied');await page.getByRole('button',{name:/Paste State$/}).click();await expect.poll(()=>messages.join(' ')).toContain('Could not read PM Ops state');await expect(page.locator('#import-review-modal')).not.toHaveClass(/visible/);expect(await page.evaluate(()=>Object.fromEntries(Object.entries(localStorage)))).toEqual(before);
});

test('R2: short help starts collapsed with visible warnings and keyboard access to every control',async({page})=>{
 await real(page);
 const names=['JSON export help','JSON import help','Copy State help','Paste State help'];
 for(const name of names){
  const trigger=page.getByRole('button',{name,exact:true});await trigger.click();const help=dialog(page);await expect(help.locator('#control-help-details')).not.toHaveAttribute('open');await expect(help.locator('#control-help-description')).not.toBeVisible();await expect(help.locator('#control-help-warning')).toBeVisible();
  const words=await help.evaluate(root=>['control-help-summary','control-help-action','control-help-warning'].map(id=>root.querySelector('#'+id).textContent).join(' ').trim().split(/\s+/).length);expect(words).toBeLessThanOrEqual(70);
  await help.locator('summary').click();await expect(help.locator('#control-help-description')).toBeVisible();await help.locator('summary').click();await help.getByRole('button',{name:'Close',exact:true}).focus();await page.keyboard.press('Tab');await expect(help.locator('summary')).toBeFocused();await page.keyboard.press('Shift+Tab');await expect(help.getByRole('button',{name:'Close',exact:true})).toBeFocused();
  await page.keyboard.press('Shift+Tab');await expect(help.getByRole('button',{name:'Terms & Help',exact:true})).toBeFocused();await page.keyboard.press('Tab');await expect(help.getByRole('button',{name:'Close',exact:true})).toBeFocused();await page.keyboard.press('Escape');await expect(trigger).toBeFocused();
 }
 for(const [name,warning]of [['JSON export help',/Unencrypted/],['JSON import help',/replace workspace data/],['Paste State help',/replace data/],['Copy State help',/Unencrypted/]]){await page.getByRole('button',{name,exact:true}).click();await expect(dialog(page).locator('#control-help-warning')).toContainText(warning);await page.keyboard.press('Escape');}
});
test('R2: glossary returns to expanded help on every close path without stacked dialogs or data changes',async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto('index.html?demo=1');await page.locator('#demo-tour article').filter({hasText:'Tighten maintenance flow'}).getByRole('button',{name:'Try this demo'}).click();
 const before=await page.evaluate(()=>Object.fromEntries(Object.entries(localStorage)));
 await page.evaluate(()=>{window.__maxDialogs=0;new MutationObserver(()=>{window.__maxDialogs=Math.max(window.__maxDialogs,document.querySelectorAll('dialog[open]').length);}).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']});});
 const trigger=page.getByRole('button',{name:'Maintenance demo help',exact:true});await trigger.click();const help=dialog(page),glossary=page.locator('#glossary-dialog');await expect(help.locator('#control-help-warning')).toBeVisible();await expect(help.locator('#control-help-note')).not.toBeVisible();await help.locator('summary').click();
 for(const exit of ['back','escape','close','backdrop']){
  await help.getByRole('button',{name:'Scheduled',exact:true}).click();await expect(glossary).toBeVisible();await expect(help).not.toBeVisible();await expect(page.locator('#glossary-search')).toHaveValue('Scheduled');await expect(page.locator('dialog[open]')).toHaveCount(1);
  await page.evaluate(()=>window.renderWorkOrdersView());
  if(exit==='back')await glossary.getByRole('button',{name:'Back to help',exact:true}).click();else if(exit==='escape')await page.keyboard.press('Escape');else if(exit==='close')await glossary.getByRole('button',{name:'Close',exact:true}).click();else await page.mouse.click(2,2);
  await expect(help).toBeVisible();await expect(glossary).not.toBeVisible();await expect(help.locator('#control-help-details')).toHaveAttribute('open');await expect(help.getByRole('button',{name:'Scheduled',exact:true})).toBeFocused();expect(await page.evaluate(()=>document.body.style.overflow)).toBe('hidden');
 }
 await page.setViewportSize({width:844,height:320});await help.getByRole('button',{name:'Terms & Help',exact:true}).click();await expect(page.locator('#glossary-search')).toHaveValue('');await glossary.getByRole('button',{name:'Back to help',exact:true}).click();await expect(help).toBeVisible();await page.keyboard.press('Escape');await expect(trigger).toBeFocused();expect(await page.evaluate(()=>document.body.style.overflow)).toBe('');
 expect(await page.evaluate(()=>window.__maxDialogs)).toBe(1);expect(await page.evaluate(()=>Object.fromEntries(Object.entries(localStorage)))).toEqual(before);
 await page.getByRole('button',{name:'Terms & Help',exact:true}).click();await expect(glossary.getByRole('button',{name:'Back to help',exact:true})).toBeHidden();await page.keyboard.press('Escape');await expect(help).not.toBeVisible();
});
test('Team Sync help: phone glossary round trip is read-only and setup still opens',async({page})=>{
 await page.setViewportSize({width:390,height:844});await real(page);
 let requests=0,confirmations=0;page.on('request',r=>{if(r.url().includes('/api/'))requests++;});page.on('dialog',d=>{confirmations++;d.dismiss();});
 const before=await page.evaluate(()=>Object.fromEntries(Object.entries(localStorage)));
 const trigger=page.getByRole('button',{name:'Help with Team Sync',exact:true});await trigger.click();
 await expect(dialog(page).locator('#control-help-warning')).toBeVisible();await expect(dialog(page)).toContainText('saved unencrypted');
 await expect(page.locator('#sync-modal')).not.toHaveClass(/visible/);
 await dialog(page).locator('summary').click();await expect(dialog(page).locator('#control-help-description')).toContainText('automatically');
 await expect(dialog(page).locator('#control-help-note')).toContainText('does not delete the server copy');
 await dialog(page).getByRole('button',{name:'Team Sync',exact:true}).click();await expect(page.locator('#glossary-dialog')).toBeVisible();
 await page.getByRole('button',{name:'Back to help',exact:true}).click();await expect(dialog(page).locator('#control-help-details')).toHaveAttribute('open');
 await page.setViewportSize({width:844,height:320});const bounds=await dialog(page).boundingBox();expect(bounds.y).toBeGreaterThanOrEqual(0);expect(bounds.y+bounds.height).toBeLessThanOrEqual(320);
 await page.keyboard.press('Escape');await expect(trigger).toBeFocused();expect(requests).toBe(0);expect(confirmations).toBe(0);
 expect(await page.evaluate(()=>Object.fromEntries(Object.entries(localStorage)))).toEqual(before);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 await page.locator('#sync-status-pill').click();await expect(page.locator('#sync-modal')).toHaveClass(/visible/);
});
test('Team Sync and its help are both hidden in the fictional demo',async({page})=>{
 await page.goto('index.html?demo=1');await page.getByRole('button',{name:'Explore freely',exact:true}).click();
 await expect(page.locator('#sync-controls')).toBeHidden();await expect(page.locator('#team-sync-help')).toBeHidden();await expect(page.locator('#sync-status-pill')).toBeHidden();
});
