/* Run with node .scripts/check-codex91.js. Uses an isolated device and no personal records. */
'use strict';
const path = require('node:path');
const assert = require('node:assert/strict');
const D = require('./lib/device.cjs');
const root = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const shared = path.resolve(process.env.OOT_SHARED || 'C:/Users/zpull/WorldTable/static/shared');

async function test() {
  const errors = [];
  const browser = await D.loadPlaywright().chromium.launch({headless:true});
  try {
    const {page} = await D.device(browser,{root,shared,errors});
    page.setDefaultTimeout(15000);
    const click = selector => page.locator(selector).first().click();
    await page.setViewportSize({width:350,height:800});
    for (const level of [1,2,3,4]) {
      assert.equal(await page.locator('#view > *').count(),1);
      assert.equal(await page.locator('#view .levels button').count(),4);
      await click('#lv-'+level);
      await page.waitForSelector('#v73-start');
      const keys = await page.evaluate(()=>v73Deal().parts[3].items.map(x=>x.q?.id || x.c?.id));
      assert.ok(keys.length && keys.every(key=>key.startsWith(['','i-','cms:','a-','m-'][level])));
      await click('#v91-book');
      const key = await page.evaluate(()=>v91ChapterKey(v73Primer()));
      await click('#v91-finish');
      assert.notEqual(await page.evaluate(()=>v91ChapterKey(v73Primer())),key);
      await click('#nav-home');
    }
    await click('#nav-cms');
    assert.equal(await page.locator('[data-go="cmssubject"]').count(),44);
    await page.fill('#v91-find','rhone');
    assert.equal(await page.locator('[data-arg="rhone"]:visible').count(),1);
    await page.fill('#v91-find','champagne');
    await click('[data-arg="champagne"]');
    await click('#v91-map');
    await click('#v91-resume');
    await click('#v91-read');
    await click('#v91-test');
    const ids = await page.evaluate(()=>V73.run.parts[0].items.map(x=>x.q.id));
    assert.equal(ids.length,10);
    for (const id of ids) {
      const choice = await page.evaluate(()=>{
        const q = v73Item(V73.run).q;
        return q.opts?.length ? (q.a + 1) % q.opts.length : null;
      });
      if (choice === null) {
        await page.fill('#v73-sa','incorrect for exercise');
        await click('#v73-check');
      } else await click('[data-v73="opt"][data-i="'+choice+'"]');
      await click('#v73-next');
    }
    await click('#v73-close');
    assert.equal(await page.locator('#v91-next').count(),0);
    await click('#v91-retry');
    assert.deepEqual(await page.evaluate(()=>V73.run.parts[0].items.map(x=>x.q.id).sort()),ids.slice().sort());
    await click('#v73-close');
    await click('#v91-test');
    assert.equal(await page.evaluate(ids=>V73.run.parts[0].items.filter(x=>ids.includes(x.q.id)).length,ids),0);
    await click('#v73-close');
    await click('#v91-key summary');
    await click('#v91-say');
    await click('#v91-next');
    await page.waitForSelector('.v53-subject[data-subject="alsace"]');
    await click('#nav-home');
    await page.reload();
    await page.waitForFunction(()=>V32.booted && v32HasHouse());
    await page.evaluate(()=>Promise.resolve(V27_BOOT_PACK));
    page.once('dialog', dialog=>dialog.type()==='confirm' ? dialog.accept() : dialog.dismiss());
    await click('#lv-2');
    await page.waitForSelector('#v91-resume');
    assert.match(await page.innerText('#v91-resume'),/Alsace/);
    assert.match(await page.innerText('.v91-course'),/1 of 44/);
    await click('#nav-cms');
    await click('#v91-progress');
    await click('tr[data-subject="champagne"] button');
    await page.waitForSelector('#v91-retry');
    const issues = await page.evaluate(()=>{
      const list = [];
      for(const s of v73Subjects()) {
        v91Go('cmssubject',s.id);
        const el = document.querySelector('#v91-key');
        if(!el || !el.querySelector('.v91-answer') || !document.querySelector('#v53-sec-rows')) {list.push(s.id);continue;}
        el.open = true;
        if(document.documentElement.scrollWidth>innerWidth+1) list.push(s.id+' width');
        if(s.regions.some(r=>!v39Find(r))) list.push(s.id+' region');
        const questions=v91Round(s);
        if(new Set(questions.map(q=>q.id)).size!==10) list.push(s.id+' recall');
      }
      return list;
    });
    assert.deepEqual(issues,[]);
    assert.deepEqual(errors,[]);
    console.log('Codex 91 passed. Checked 44 subjects, rotation, missed questions, mobile width, maps, progress and reload.');
  } finally {await browser.close();}
}
test().catch(e=>{console.error(e);process.exitCode=1;});
