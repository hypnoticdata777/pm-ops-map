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
 await page.keyboard.press('Tab');await expect(dialog(page).getByRole('button',{name:'Close',exact:true})).toBeFocused();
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
