const {test,expect}=require('@playwright/test');
test('hra se spustí, zobrazí mapu a otevře kolekce',async({page,context})=>{
 const pageErrors=[];const consoleErrors=[];page.on('pageerror',e=>pageErrors.push({message:e.message,stack:e.stack}));page.on('console',m=>{if(m.type()==='error')consoleErrors.push(m.text())});
 await page.addInitScript(()=>{window.__earlyErrors=[];window.addEventListener('error',e=>window.__earlyErrors.push({message:e.message,filename:e.filename,line:e.lineno,column:e.colno,stack:e.error&&e.error.stack}));});
 await context.grantPermissions(['geolocation']);await context.setGeolocation({latitude:49.7475,longitude:13.3776});
 await page.route(/tile\.openstreetmap\.org|basemaps\.cartocdn\.com/,route=>route.abort());
 await page.goto('/');
 await page.waitForTimeout(1000);
 if(!(await page.locator('#map').evaluate(el=>el.classList.contains('leaflet-container')))) console.log('MAP STARTUP DEBUG',JSON.stringify({pageErrors,consoleErrors,mapDebug:await page.locator('#mapDebug').textContent(),leaflet:await page.evaluate(()=>typeof window.L),mapClass:await page.locator('#map').getAttribute('class'),scriptUrls:await page.locator('script').evaluateAll(xs=>xs.map(x=>x.src)),earlyErrors:await page.evaluate(()=>window.__earlyErrors)}));
 await expect(page.locator('#map.leaflet-container')).toBeVisible({timeout:15000});
 await expect(page.locator('#accountValue')).toHaveText(/—|\$0\.00/);
 await page.getByRole('button',{name:/Kolekce/}).click();
 await expect(page.locator('#infoModal')).not.toHaveClass(/hidden/);
 await expect(page.locator('#infoContent')).toContainText('Tvůj sběratelský přehled');
 await expect(page.locator('.collection-card').first()).toBeVisible();
 const pricing=await page.evaluate(()=>{
 const value=(collection,rarity)=>{const base=LOVEC_CATALOG.collectionBaseValuesUSD[collection];const custom=LOVEC_CATALOG.collectionRarityMarkupPct[collection];const pct=(custom||LOVEC_CATALOG.rarityMarkupPct)[rarity]||0;return Math.round(base*(1+pct/100)*100)/100};
 return {dogCommon:value('dogs','common'),dogRare:value('dogs','rare'),lamborghiniLegendary:value('lamborghini','legendary'),ferrariLegendary:value('ferrari','legendary'),stampCommon:value('stamps','common'),stampRare:value('stamps','rare'),stampEpic:value('stamps','epic')};
 });
 expect(pricing).toEqual({dogCommon:1,dogRare:1.25,lamborghiniLegendary:625000,ferrariLegendary:750000,stampCommon:1,stampRare:10,stampEpic:25});
 await page.locator('#closeInfo').click();
 await page.getByRole('button',{name:'Burza'}).click();
 await expect(page.locator('#infoContent')).toContainText('Jak bude burza fungovat');
 await page.locator('#closeInfo').click();
 await page.getByRole('button',{name:'Pošta'}).click();
 await expect(page.locator('#infoContent')).toContainText('Soukromá pošta');
 await page.locator('#closeInfo').click();
 await page.getByRole('button',{name:'Žebříček'}).click();
 await expect(page.locator('#infoContent')).toContainText('Žebříček hráčů');
 expect(pageErrors).toEqual([]);
});
test('mobilní rozvržení nemá vodorovné přetékání',async({page})=>{
 await page.goto('/');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth)).toBe(false);
});
