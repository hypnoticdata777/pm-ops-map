import { openDemoDetails, clickDemoButton } from './helpers/demo.js';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { test, expect } from '@playwright/test';

const entry=()=>process.env.PM_RELEASE_ENTRY;
const errors=new WeakMap();
test.beforeEach(async({page})=>{
  const problems=[]; errors.set(page,problems);
  page.on('pageerror',error=>problems.push(error.message));
  page.on('requestfailed',request=>problems.push(`Failed asset: ${request.url()} (${request.failure()?.errorText})`));
  page.on('request',request=>{if(/^https?:/.test(request.url()))problems.push(`Unexpected network: ${request.url()}`);});
  await page.goto(entry());
  await page.waitForSelector('#departments .department');
});
test.afterEach(async({page})=>expect(errors.get(page)).toEqual([]));
async function start(page) {
  await page.fill('#company-input','Release Verification Co');
  await page.getByRole('button',{name:'Start setup →'}).click();
  await expect(page.locator('#onboarding-modal')).not.toHaveClass(/visible/);
}
test('the extracted ZIP has its metadata, instructions, license and production assets',async({page})=>{
  const dir=path.dirname(fileURLToPath(entry()));
  expect(dir).not.toBe(path.resolve('dist'));
  const metadata=JSON.parse(fs.readFileSync(path.join(dir,'release.json'),'utf8'));
  expect(metadata.sourceCommit).toMatch(/^[a-f0-9]{40}$/);
  expect(fs.readFileSync(path.join(dir,'START-HERE.txt'),'utf8')).toContain('Export JSON');
  expect(fs.readFileSync(path.join(dir,'LICENSE.txt'),'utf8')).toContain('MIT');
  await expect(page.locator('#departments .task-item')).toHaveCount(262);
});
test('company setup and guide progress survive a reload from the extracted file',async({page})=>{
  await start(page);
  await expect(page.locator('#operation-setup')).toContainText('1 of 7 steps complete');
  await page.reload();
  await expect(page.locator('#company-heading')).toHaveText('RELEASE VERIFICATION CO');
  await expect(page.locator('#operation-setup')).toContainText('1 of 7 steps complete');
});
test('glossary opens and finds aliases without a server',async({page})=>{
  await start(page);
  await page.locator('#team-sync-help').click();
  await expect(page.locator('#control-help-warning')).toContainText('saved unencrypted');
  await page.locator('#control-help-details summary').click();
  await expect(page.locator('#control-help-description')).toContainText('automatically');
  await page.keyboard.press('Escape');
  await expect(page.locator('#team-sync-help')).toBeFocused();
  await page.locator('#glossary-open').click();
  await page.fill('#glossary-search','tenant');
  await expect(page.locator('#glossary-term-resident p')).toBeVisible();
  await page.keyboard.press('Escape');await expect(page.locator('#glossary-open')).toBeFocused();
});
test('responsibility edits persist across reload',async({page})=>{
  await start(page);
  const dept=page.locator('.department[data-id="leasing"]');
  await dept.locator('.department-header').click();
  const task=dept.locator('.task-item').first();
  await task.locator('.status-pill').click();
  const changed=await task.locator('.status-pill').textContent();
  await page.reload();
  await expect(page.locator('.department[data-id="leasing"] .task-item').first().locator('.status-pill')).toHaveText(changed);
});
test('a work order can be created, advanced and restored on reload',async({page})=>{
  await start(page);await page.locator('[data-view="workorders"]').click();
  await page.getByRole('button',{name:/New Work Order/}).click();
  await page.fill('#wo-property','Release Test Property');await page.fill('#wo-title','Verify repair workflow');
  await page.locator('#wo-submit-btn').click();
  await expect(page.locator('.wo-card',{hasText:'Verify repair workflow'})).toBeVisible();
  await page.locator('.wo-card',{hasText:'Verify repair workflow'}).getByRole('button',{name:/Scheduled/}).click();
  await page.reload();await page.locator('[data-view="workorders"]').click();
  await expect(page.locator('.wo-card',{hasText:'Verify repair workflow'})).toBeVisible();
  expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('pm-ops-workorders-v1'))[0].status)).toBe('scheduled');
});
test('portfolio and team records persist in the extracted application',async({page})=>{
  await start(page);await page.locator('[data-view="portfolio"]').click();
  await page.fill('#property-name','Release Registry Property');await page.fill('#property-units','2');await page.fill('#property-owner','Example Owner');
  await page.getByRole('button',{name:'Add Property',exact:true}).click();
  await page.fill('#vendor-name','Release Repair Vendor');await page.fill('#vendor-trade','General repairs');
  await page.getByRole('button',{name:'Add Vendor',exact:true}).click();
  await page.locator('[data-view="team"]').click();await page.fill('#new-emp-name','Release Operator');
  await page.getByRole('button',{name:'+ Add Employee',exact:true}).click();
  await page.reload();await page.locator('[data-view="portfolio"]').click();
  await expect(page.locator('#portfolio-view-inner')).toContainText('Release Registry Property');
  await expect(page.locator('#portfolio-view-inner')).toContainText('Release Repair Vendor');
  await page.locator('[data-view="team"]').click();await expect(page.locator('#team-view-inner')).toContainText('Release Operator');
});
test('JSON export and import recover the saved operating data after a reset',async({page},testInfo)=>{
  page.on('dialog',d=>d.accept());await start(page);
  const dept=page.locator('.department[data-id="leasing"]');await dept.locator('.department-header').click();
  await dept.locator('.task-item').first().locator('.status-pill').click();
  const changed=await dept.locator('.task-item').first().locator('.status-pill').textContent();
  let helpDownloads=0;const recordHelpDownload=()=>helpDownloads++;
  page.on('download',recordHelpDownload);
  await page.getByRole('button',{name:'JSON export help',exact:true}).click();
  await expect(page.locator('#control-help-dialog')).toContainText('even when the board is filtered');
  await page.locator('#control-help-dialog').getByRole('button',{name:'Close',exact:true}).click();
  for(const label of ['Tasks CSV help','Properties CSV help','Tenants CSV help','Vendors CSV help','Work orders CSV help']){
    await page.getByRole('button',{name:label,exact:true}).click();
    await expect(page.locator('#control-help-dialog')).toContainText('spreadsheet extract');
    await expect(page.locator('#control-help-dialog')).toContainText('restore with Import JSON');
    await page.locator('#control-help-dialog').getByRole('button',{name:'Close',exact:true}).click();
    await expect(page.getByRole('button',{name:label,exact:true})).toBeFocused();
  }
  for(const label of ['Markdown handbook help','HTML handbook help','Handbook print help']){
    await page.getByRole('button',{name:label,exact:true}).click();
    await expect(page.locator('#control-help-dialog')).toContainText('draft');
    await expect(page.locator('#control-help-dialog')).toContainText('JSON export/import for recovery');
    await page.locator('#control-help-dialog').getByRole('button',{name:'Close',exact:true}).click();
  }
  await page.evaluate(()=>{window.__offlineClipboardCalls=0;Object.defineProperty(navigator,'clipboard',{configurable:true,value:{readText:async()=>{window.__offlineClipboardCalls++;return '';},writeText:async()=>{window.__offlineClipboardCalls++;}}});});
  for(const label of ['Copy State help','Paste State help']){
    await page.getByRole('button',{name:label,exact:true}).click();await expect(page.locator('#control-help-dialog')).toContainText('clipboard');
    await page.locator('#control-help-dialog').getByRole('button',{name:'Close',exact:true}).click();
  }
  expect(await page.evaluate(()=>window.__offlineClipboardCalls)).toBe(0);
  expect(helpDownloads).toBe(0);page.removeListener('download',recordHelpDownload);
  const downloadPromise=page.waitForEvent('download');
  await page.locator('.stats-actions').getByRole('button',{name:/Export JSON/}).click();
  const file=testInfo.outputPath('workspace.json');await (await downloadPromise).saveAs(file);
  await page.evaluate(()=>{localStorage.removeItem('pm-ops-data-v1');});await page.reload();
  let helpPickers=0;const recordHelpPicker=()=>helpPickers++;
  page.on('filechooser',recordHelpPicker);
  await page.getByRole('button',{name:'JSON import help',exact:true}).click();
  await expect(page.locator('#control-help-dialog')).toContainText('replaces included');
  await page.locator('#control-help-dialog').getByRole('button',{name:'Close',exact:true}).click();
  expect(helpPickers).toBe(0);page.removeListener('filechooser',recordHelpPicker);
  await page.setInputFiles('#import-file-input',file);
  await page.locator('#import-confirm-btn').click();
  await expect(page.locator('.department[data-id="leasing"] .task-item').first().locator('.status-pill')).toHaveText(changed);
});

test('the extracted demo opens its chooser and supports exploration without changing real data',async({page})=>{
  await start(page);
  const before=await page.evaluate(()=>Object.fromEntries(Object.entries(localStorage)));
  await page.goto(`${entry()}?demo=1`);
  await expect(page.locator('#sync-controls')).toBeHidden();
  await expect(page.locator('#team-sync-help')).toBeHidden();
  await expect(page.locator('#demo-details')).not.toHaveAttribute('open');
  expect((await page.locator('#demo-banner').boundingBox()).height).toBeLessThanOrEqual(60);
  await expect(page.getByRole('heading',{name:'What would you like to try?'})).toBeVisible();
  await expect(page.locator('#demo-tour').getByText('Coming next',{exact:true})).toHaveCount(4);
  await page.getByRole('button',{name:'Explore freely',exact:true}).click();
  await page.locator('#wo-tab').click();await expect(page.locator('#workorders-view')).toHaveClass(/active/);
  await clickDemoButton(page, 'Demo choices');
  await page.locator('#demo-tour article').filter({hasText:'Tighten maintenance flow'}).getByRole('button',{name:'Try this demo'}).click();
  const guidance=page.locator('#demo-tour');const repair=page.locator('#wo-card-demo-wo-1');
  await expect(guidance.locator('.demo-tour-goal')).toContainText('Give each repair a clear owner');
  const priorHelp=await page.evaluate(()=>Object.fromEntries(Object.entries(localStorage)));
  const overview=page.getByRole('button',{name:'Maintenance demo help',exact:true});await overview.click();
  const overviewHelp=page.locator('#control-help-dialog');
  await expect(overviewHelp.locator('#control-help-details')).not.toHaveAttribute('open');
  await expect(overviewHelp.locator('#control-help-warning')).toContainText('Demo only');
  await overviewHelp.locator('summary').click();
  await expect(overviewHelp).toContainText('does not upload a work-order CSV');
  await overviewHelp.getByRole('button',{name:'Scheduled',exact:true}).click();
  await expect(page.locator('#glossary-dialog')).toBeVisible();await expect(page.locator('dialog[open]')).toHaveCount(1);
  await page.locator('#glossary-back-help').click();await expect(overviewHelp).toBeVisible();await expect(overviewHelp.locator('#control-help-details')).toHaveAttribute('open');
  await overviewHelp.getByRole('button',{name:'Close',exact:true}).click();await expect(overview).toBeFocused();
  expect(await page.evaluate(()=>Object.fromEntries(Object.entries(localStorage)))).toEqual(priorHelp);
  await expect(page.locator('#wo-card-demo-wo-6 .wo-priority-badge')).toHaveText('Medium priority');
  const filters=page.getByRole('group',{name:'Work-order filters'});
  await filters.getByRole('button',{name:/^Completed work orders/}).click();
  await expect(page.locator('.wo-card')).toHaveCount(1);
  await expect(guidance).toContainText('hidden by your work-order filter');
  await guidance.getByRole('button',{name:'Show example',exact:true}).click();
  await expect(filters.getByRole('button',{name:/^All work orders/})).toHaveAttribute('aria-pressed','true');
  await guidance.getByRole('button',{name:'Next',exact:true}).click();
  await repair.getByRole('button',{name:'Edit',exact:true}).click();
  await page.locator('#wo-assignee').selectOption('Marcus Reyes');await page.locator('#wo-submit-btn').click();
  await guidance.getByRole('button',{name:'Next',exact:true}).click();
  await repair.getByRole('button',{name:/Scheduled/}).click();
  await guidance.getByRole('button',{name:'Next',exact:true}).click();
  await guidance.getByRole('button',{name:'Next',exact:true}).click();
  await guidance.getByRole('button',{name:'Finish',exact:true}).click();
  await expect(guidance).toContainText('Demo walkthrough complete');
  await expect(guidance).toContainText('Status: Scheduled');
  const after=await page.evaluate(()=>Object.fromEntries(Object.entries(localStorage).filter(([key])=>!key.startsWith('pm-ops-demo-'))));
  expect(after).toEqual(before);
  await guidance.getByRole('button',{name:'Try another demo',exact:true}).click();
  await expect(guidance.getByRole('button',{name:'Review Tighten maintenance flow'})).toBeVisible();
  const beforeReset=await page.evaluate(()=>Object.fromEntries(Object.entries(localStorage)));
  page.once('dialog',d=>d.dismiss());await guidance.getByRole('button',{name:'Start fresh',exact:true}).click();
  expect(await page.evaluate(()=>Object.fromEntries(Object.entries(localStorage)))).toEqual(beforeReset);
  page.once('dialog',d=>d.accept());const resetLoad=page.waitForEvent('load');await guidance.getByRole('button',{name:'Start fresh',exact:true}).click();await resetLoad;
  await expect(guidance.getByRole('button',{name:/^(Resume|Review) Tighten/})).toHaveCount(0);
  expect(await page.evaluate(()=>Object.fromEntries(Object.entries(localStorage).filter(([key])=>!key.startsWith('pm-ops-demo-'))))).toEqual(before);
  await openDemoDetails(page);await page.locator('#demo-banner').getByRole('link',{name:/Use your own workspace/}).click();
  await expect(page.locator('#company-heading')).toHaveText('RELEASE VERIFICATION CO');
});
