/* node .scripts/check-codex97.js [published Codex directory] */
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
    const summary='details:has(#v97-practical)>summary', box=p.locator('#v97-practical');
    await p.waitForSelector(summary);
    assert.match(await p.innerText(summary),/12 challenges/);
    const report=await p.evaluate(()=>{
      const bank=Object.values(LEVELS).flatMap(l=>l.bank);
      const qs=bank.filter(q=>V97.changed.includes(q.id));
      const correct=(q,txt)=>saListSpec(q)?gradeList(saListSpec(q),txt).ok:matchSA(q,txt);
      const grade=(id,txt)=>correct(qs.find(q=>q.id===id),txt);
      const valid=k=>V93.sources[k] && V93.sources[k][1].startsWith('https://');
      return {
        count:new Set(qs.map(q=>q.id)).size,
        bad:qs.filter(q=>!V97.refs[q.id].every(valid)||(q.sa?!correct(q,q.ans):!q.opts[q.a])).map(q=>q.id),
        lists:qs.filter(q=>q.list).map(q=>[correct(q,q.items[0]),correct(q,q.ans.split(', ').reverse().join(', '))]),
        check:[grade('c-p0bz578h','Quincy'),grade('c-p0bz578h','Reuilly and Quincy'),grade('c-p0bz578h','Reuilly, Reuilly'),grade('a-qyluccep','Chasselas'),
          grade('a-qyluccep','Chasselas with Sauvignon Blanc'),grade('m-35ce1a7e','Le Clos, Les Poyeux, Le Bourg, Brézé'),
          grade('m-nfea4ihb','Chenin Blanc, Sauvignon Blanc')],
        refs:v97Cases().every(c=>c.refs.length && c.refs.every(valid))
      };
    });
    assert.deepEqual(report,{count:56,bad:[],lists:Array(9).fill([false,true]),check:[false,true,false,true,false,false,false],refs:true});
    await p.evaluate(()=>{
      const q=LEVELS.certified.bank.find(x=>x.id==='c-p0bz578h');
      v73Quick('Centre-Loire','Name both',[q],'village');
    });
    assert.equal(await p.locator('.v95-reading').count(),0);
    await p.fill('#v73-sa','Reuilly, Quincy');
    await p.click('#v73-check');
    assert.equal(await p.getAttribute('#v73-mark','data-ok'),'1');
    assert.equal(await p.locator('.v95-reading a').count(),2);
    await p.evaluate(()=>v73Close());
    await p.click(summary);
    await p.click('#v91-reveal97');
    assert.match(await box.innerText(),/\$28/);
    await p.click('details:has(#v94-practical)>summary');
    await p.click('#v91-reveal94');
    await p.click('#v91-got94');
    assert.match(await box.innerText(),/\$28/);
    await p.click('details:has(#v94-practical)>summary');
    await p.click('#v91-retry97');
    const seen=new Set(),pours=[],bottles=[];
    let map=false;
    for(let i=0;i<12;i++){
      const title=await box.locator('h3').innerText();
      seen.add(title);
      await p.click('#v91-reveal97');
      assert.ok(await box.locator('a').count());
      assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),title);
      const links=await box.locator('button').allTextContents();
      for(const label of links.slice(2)){
        if (label==='Loire map' && map) continue;
        await box.getByText(label,{exact:true}).click();
        if (label==='Loire map'){
          await p.waitForFunction(()=>S.view==='region' && S._v39region==='loire');
          map=true;
        } else if(label==='Rehearse this pour'){
          await p.waitForSelector('#v92-pick');
          pours.push(await p.evaluate(()=>V92.s.id));
        } else {
          await p.waitForSelector('#v28-h');
          bottles.push(await p.evaluate(()=>v28State().open));
        }
        await p.goBack();
        await p.waitForSelector('#v91-got97');
        assert.equal(await box.locator('h3').innerText(),title);
      }
      await p.click('#v91-got97');
    }
    assert.equal(seen.size,12);
    assert.equal(map,true);
    assert.equal(new Set(bottles).size,11);
    assert.deepEqual(pours,['2zij5duw']);
    await box.getByText('Practise again').click();
    await p.evaluate(()=>v91Go('cmssubject','loire'));
    await p.waitForSelector('.v53-subject #v97-practical');
    assert.equal(await box.count(),1);
    assert.deepEqual(await p.evaluate(()=>{
      const q=LEVELS.certified.bank.find(x=>x.id==='c-p0bz578h');
      return ['practice','mock','sim','finals'].map(mode=>{
        S.view='quiz'; S.mode=mode; S.pool=[q]; S.idx=0;
        return revealBlock(q,true,true).querySelectorAll('.exp + p a[href*="vins-centre-loire"]').length;
      });
    }),[2,0,0,0]);
    await p.evaluate(()=>v91Go('home'));
    assert.equal(await box.count(),0);
    const fresh=await D.device(browser,{root,shared,errors,hash:'#/v/cmssubject/loire'});
    await fresh.page.waitForSelector(summary,{timeout:8000});
    assert.match(await fresh.page.innerText(summary),/12 challenges/);
    assert.deepEqual(errors,[]);
    console.log('Passed 56 Loire edits, nine list graders, 12 challenges, eleven bottle cards, one guest pour, Atlas, retry, Back, exam boundaries and fresh course entry.');
  } finally {await browser.close();}
}
test().catch(e=>{console.error(e);process.exitCode=1;});
