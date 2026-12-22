const {test,expect}=require('@playwright/test');
test('hra se spustí, zobrazí mapu a otevře kolekce bez JavaScript chyb',async({page,context})=>{
 const pageErrors=[],consoleErrors=[];
 page.on('pageerror',e=>pageErrors.push(e.message));
 page.on('console',m=>{if(m.type()==='error'&&!/tile\.openstreetmap\.org|basemaps\.cartocdn\.com/.test(m.text()))consoleErrors.push(m.text())});
 await context.grantPermissions(['geolocation']);await context.setGeolocation({latitude:49.7475,longitude:13.3776});
 await page.route(/tile\.openstreetmap\.org|basemaps\.cartocdn\.com/,route=>route.abort());
 await page.goto('/');
 await expect(page.locator('#map.leaflet-container')).toBeVisible({timeout:15000});
 await expect(page.locator('#collectionValue')).toBeVisible();
 await expect(page.locator('#collectionValue')).toContainText('$');
 await page.getByRole('button',{name:/Kolekce/}).click();
 await expect(page.locator('#infoModal')).not.toHaveClass(/hidden/);
 await expect(page.locator('#infoContent')).toContainText('Tvůj sběratelský přehled');
 await expect(page.locator('.collection-card').first()).toBeVisible();
 expect(pageErrors, 'JavaScript page errors').toEqual([]);
 expect(consoleErrors, 'Browser console errors').toEqual([]);
});
test('mobilní rozvržení nemá vodorovné přetékání',async({page})=>{
 await page.goto('/');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth)).toBe(false);
});
