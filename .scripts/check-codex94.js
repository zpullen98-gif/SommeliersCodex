/* node .scripts/check-codex94.js [published Codex directory] */
'use strict';
const path=require('node:path'), assert=require('node:assert/strict');
const D=require('./lib/device.cjs');
async function test(){
  const browser=await D.loadPlaywright().chromium.launch({headless:true}),errors=[];
  try {
    const root=path.resolve(process.argv[2]||path.join(__dirname,'..'));
    const shared=path.resolve(process.env.OOT_SHARED||'C:/Users/zpull/WorldTable/static/shared');
    const {page:p}=await D.device(browser,{root,shared,errors,hash:'#/v/brennans'});
    p.setDefaultTimeout(7500);
    await p.setViewportSize({width:350,height:820});
    const summary='details:has(#v94-practical)>summary', box=p.locator('#v94-practical');
    await p.waitForSelector(summary);
    assert.match(await p.innerText(summary),/11 challenges/);
    const report=await p.evaluate(()=>{
      const bank=Object.values(LEVELS).flatMap(l=>l.bank);
      const qs=bank.filter(q=>V94.changed.includes(q.id));
      const correct=(q,txt)=>saListSpec(q)?gradeList(saListSpec(q),txt).ok:matchSA(q,txt);
      const grade=(id,txt)=>correct(qs.find(q=>q.id===id),txt);
      const valid=k=>V93.sources[k] && V93.sources[k][1].startsWith('https://');
      return {
        count:new Set(qs.map(q=>q.id)).size,
        bad:qs.filter(q=>!V94.refs[q.id].every(valid)||(q.sa?!correct(q,q.ans):!q.opts[q.a])).map(q=>q.id),
        lists:qs.filter(q=>q.list).map(q=>[correct(q,q.items[0]),correct(q,q.ans.split(', ').reverse().join(', '))]),
        check:[grade('a-kpyi8t6m','Batard Montrachet'),grade('a-kpyi8t6m','Batard Montrachet, Montrachet'),
          grade('a-62mb28xz','Les Suchots, Les Suchots'),grade('a-62mb28xz','Les Suchots and Cros Parantoux'),
          grade('a-0jbek27m','35'),grade('a-0jbek27m','42 and 49'),grade('a-0jbek27m','49 42'),
          grade('m-o0uj0uoy','Clos de Beze'),grade('m-efo2as8e','La Grande Rue')],
        refs:v94Cases().every(c=>c.refs.length && c.refs.every(valid))
      };
    });
    assert.deepEqual(report,{count:32,bad:[],lists:Array(6).fill([false,true]),check:[false,true,false,true,false,true,false,false,false],refs:true});
    await p.click(summary);
    await p.click('#v91-reveal94');
    assert.match(await box.innerText(),/\$36/);
    await p.click('#v91-retry94');
    const seen=new Set(),pours=[],bottles=[];
    let map=false;
    for(let i=0;i<11;i++){
      const title=await box.locator('h3').innerText();
      seen.add(title);
      await p.click('#v91-reveal94');
      assert.ok(await box.locator('a').count());
      assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),title);
      const links=await box.locator('button').allTextContents();
      for(const label of links.slice(2)){
        if (label==='Burgundy map' && map) continue;
        await box.getByText(label,{exact:true}).click();
        if (label==='Burgundy map'){
          await p.waitForFunction(()=>S.view==='region' && S._v39region==='burgundy');
          map=true;
        } else if(label==='Rehearse this pour'){
          await p.waitForSelector('#v92-pick');
          pours.push(await p.evaluate(()=>V92.s.id));
        } else {
          await p.waitForSelector('#v28-h');
          bottles.push(await p.evaluate(()=>v28State().open));
        }
        await p.goBack();
        await p.waitForSelector('#v91-got94');
        assert.equal(await box.locator('h3').innerText(),title);
      }
      await p.click('#v91-got94');
    }
    assert.equal(seen.size,11);
    assert.equal(map,true);
    assert.equal(new Set(bottles).size,6);
    assert.deepEqual(pours,['3yc5tjh0','vd2rxnay','y0ihoyc7']);
    await box.getByText('Practise again').click();
    await p.evaluate(()=>v91Go('cmssubject','burgundy'));
    await p.waitForSelector('.v53-subject #v94-practical');
    assert.equal(await box.count(),1);
    assert.deepEqual(await p.evaluate(()=>{
      const q=LEVELS.certified.bank.find(x=>x.id==='c-ok1p7ozd');
      return ['practice','mock','sim','finals'].map(mode=>{
        S.view='quiz'; S.mode=mode; S.pool=[q]; S.idx=0;
        return revealBlock(q,true,false).querySelectorAll('.exp + p a[href*="bourgogne-wines"]').length;
      });
    }),[2,0,0,0]);
    await p.evaluate(()=>v91Go('home'));
    assert.equal(await box.count(),0);
    const fresh=await D.device(browser,{root,shared,errors,hash:'#/v/cmssubject/burgundy'});
    await fresh.page.waitForSelector(summary,{timeout:8000});
    assert.match(await fresh.page.innerText(summary),/11 challenges/);
    assert.deepEqual(errors,[]);
    console.log('Passed 32 Burgundy edits, six list graders, 11 challenges, six bottle cards, three guest pours, Atlas, retry, Back, exam boundaries and fresh course entry.');
  } finally {await browser.close();}
}
test().catch(e=>{console.error(e);process.exitCode=1;});
