/* Run against the source or the published wing with node .scripts/check-codex92.js [directory]. */
'use strict';
const path = require('node:path');
const assert = require('node:assert/strict');
const D = require('./lib/device.cjs');
const root = path.resolve(process.argv[2] || path.join(__dirname,'..'));
const shared = path.resolve(process.env.OOT_SHARED || 'C:/Users/zpull/WorldTable/static/shared');
async function check() {
  const browser = await D.loadPlaywright().chromium.launch({headless:true}), errors = [];
  try {
    const {page} = await D.device(browser,{root,shared,errors,hash:'#/v/shift'});
    page.setDefaultTimeout(5500);
    await page.setViewportSize({width:350,height:820});
    await page.waitForSelector('#v92-pick');
    const checkList = await page.evaluate(()=>{
      const all=v92Cases();
      return [all.length,new Set(all.map(c=>c.id)).size,
        all.every(c=>c.other && c.subject && c.region && v39Find(c.region) && v92Bottle(c.d)),
        v73Wines(v73House()).filter(w=>w.glass).length,
        v73Dishes(v73House()).filter(d=>v92Bottle(d)).length];
    });
    assert.deepEqual(checkList,[21,21,true,21,39]);
    const dinner = await page.evaluate(()=>v92Cases().filter(c=>['vd2rxnay','j69emzt9'].includes(c.id)).map(c=>[c.id,c.d.name,c.group]));
    assert.deepEqual(dinner,[['vd2rxnay','Gulf Fish Amandine','D'],['j69emzt9','Lamb Shank en Croûte','D']]);
    await page.evaluate(()=>v92Select('A','dbz9e960'));
    await page.selectOption('#v92-pick','dbz9e960');
    await page.fill('#v92-price','60');
    await page.click('.v92-form button');
    assert.match(await page.innerText('#v92-verdict'),/correct/);
    for(const [label,room] of [['Wine','cellar'],['Dish','housedish'],['Atlas','region'],['Theory','cmssubject']]){
      await page.locator('.v92-feedback > .v91-tools').last().locator('button').filter({hasText:label}).first().click();
      await page.waitForFunction(v=>S.view===v,room);
      await page.goBack();
      await page.waitForSelector('#v92-verdict');
    }
    await page.reload();
    await page.waitForSelector('#v92-verdict');
    await page.click('#v91-shift-again');
    assert.deepEqual(await page.evaluate(()=>V92.s.retry),['dbz9e960']);
    await page.evaluate(()=>v91Go('level'));
    await page.getByRole('button',{name:/Revisit service cases/}).click();
    assert.equal(await page.evaluate(()=>V92.s.group),'R');
    await page.selectOption('#v92-pick','nb66m5o8');
    await page.fill('#v92-price','30');
    await page.click('.v92-form button');
    assert.match(await page.innerText('#v92-verdict'),/Revisit/);
    await page.click('#v91-shift-next');
    assert.deepEqual(await page.evaluate(()=>V92.s.retry),['dbz9e960']);
    const rotation = await page.evaluate(()=>{
      V92.s.done=[]; v92Select('A');
      const served=[];
      for(let i=0;i<21;i++) {
        const c=v92Cases().find(x=>x.id===V92.s.id);
        served.push(c.id);
        document.querySelector('#v92-pick').value=c.id;
        document.querySelector('#v92-price').value=c.qty*v92Price(c.w);
        document.querySelector('.v92-form').requestSubmit();
        const challenge=document.querySelector('.v92-bottle');
        challenge.open=true;
        challenge.querySelector('button').click();
        if(!challenge.querySelector('.v92-result strong') || document.body.scrollWidth>350 ||
          /undefined|NaN/.test(document.querySelector('#v92-case').innerText)) throw Error(c.id);
        document.querySelector('#v91-shift-next').click();
      }
      return [new Set(served).size,V92.s.retry.length,V92.s.done.length];
    });
    assert.deepEqual(rotation,[21,0,21]);
    const drills=await page.evaluate(()=>{
      const dishes=v73Dishes(v73House()).filter(d=>v73KV(d,'pairing')?.bottles);
      for(const d of dishes) {
        v91Go('housedish',d.id);
        const fold=document.querySelector('#view .v92-bottle');
        if(!fold || fold.querySelectorAll('button').length!==2) throw Error(d.name);
        fold.open=true;fold.querySelector('button').click();
        if(!fold.innerText.includes('Difference') || /undefined|NaN/.test(fold.innerText)) throw Error(d.name);
      }
      return dishes.length;
    });
    assert.equal(drills,39);
    await page.evaluate(()=>v91Go('courttasting'));
    await page.click('#v91-speed');
    assert.equal(await page.evaluate(()=>S._v53tg.clock),1800);
    assert.equal(await page.evaluate(()=>V53_RUN_SECS),2700);
    await page.evaluate(()=>v53TastingStart(true));
    assert.equal(await page.evaluate(()=>S._v53tg.clock),2700);
    assert.match(await page.innerText('.v53-run .sub'),/45 minutes/);
    assert.equal(await page.evaluate(()=>{v71CourtRun('test');return S._v53tg.clock;}),null);
    await page.evaluate(()=>v91Go('home'));
    assert.equal(await page.locator('.levels button').count(),4);
    assert.deepEqual(errors,[]);
    console.log('Passed: 21 pours, 39 bottle pairs, 4 study links with Back, bookmark, retry, rotation, phone width, both timers and untimed test.');
  } finally { await browser.close(); }
}
check().catch(e=>{console.error(e);process.exitCode=1;});
