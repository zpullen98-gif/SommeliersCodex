/* Run with node .scripts/check-dinner.js [published Codex directory] */
'use strict';
const assert=require('node:assert/strict'), path=require('node:path'), D=require('./lib/device.cjs');
(async()=>{
 const browser=await D.loadPlaywright().chromium.launch({headless:true,channel:process.env.PLAYWRIGHT_CHANNEL||'chrome'}),errors=[];
 try {
  const root=path.resolve(process.argv[2]||path.join(__dirname,'..'));
  const shared=path.resolve(process.env.OOT_SHARED||'C:/Users/zpull/WorldTable/static/shared');
  const {page:p}=await D.device(browser,{root,shared,errors,hash:'#/v/brennans'});
  p.setDefaultTimeout(8000);
  await p.setViewportSize({width:350,height:820});
  const fold=p.locator('#dinner-pairings'), buttons=fold.locator('button');
  const names=['Lobster Louie','Gulf Fish Amandine','Scallop Vadouvan','Lamb Shank en Croûte','Beef Fillet','Redfish en Papillote','Bloody Bull Oysters','Tuna Crudo','Lamb and Celeriac','Dark Chocolate Crémeux'];
  for (const [i,name] of names.entries()) {
   await fold.locator('summary').waitFor();
   if(!await fold.evaluate(x=>x.open))await fold.locator('summary').click();
   assert.equal(await buttons.count(),10);
   const text=await buttons.nth(i).innerText();
   assert.ok(text.includes(name)&&text.includes('Glass ·')&&text.includes('Bottle ·')&&!text.includes('undefined'),text);
   await buttons.nth(i).click();
   const card=p.locator('.v64-dish');
   await card.waitFor();
   assert.ok((await card.innerText()).includes(name),name);
   assert.equal(await card.locator('#v64-bottles details').count(),4,name);
   for(const selector of ['#v64-glass details','#v64-bottles details:first-of-type']) {
    const detail=card.locator(selector).first();
    await detail.locator('summary').click();
    assert.ok((await detail.innerText()).length>42,name);
   }
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),name);
   await p.goBack();
  }
  assert.deepEqual(errors,[]);
  console.log('Dinner rehearsal passed. Ten dishes with glasses, forty bottle explanations and mobile navigation.');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
