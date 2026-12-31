/* node .scripts/check-codex93.js [published Codex directory] */
'use strict';
const path=require('node:path'), assert=require('node:assert/strict');
const D=require('./lib/device.cjs');
async function test(){
  const browser=await D.loadPlaywright().chromium.launch({headless:true}),errors=[];
  try {
    const root=path.resolve(process.argv[2]||path.join(__dirname,'..'));
    const shared=path.resolve(process.env.OOT_SHARED||'C:/Users/zpull/WorldTable/static/shared');
    const {page:p}=await D.device(browser,{root,shared,errors,hash:'#/v/champagne'});
    p.setDefaultTimeout(7000);
    await p.setViewportSize({width:350,height:820});
    await p.waitForSelector('details:has(#v93-practical)>summary');
    const facts=await p.evaluate(()=>{
      const bank=Object.values(LEVELS).flatMap(l=>l.bank);
      const questions=bank.filter(q=>V93.changed.includes(q.id));
      function check(q,txt){
        const sp=saListSpec(q);
        return sp?gradeList(sp,txt).ok:matchSA(q,txt);
      }
      function grade(id,...answers){
        const q=questions.find(q=>q.id===id);
        return answers.map(a=>check(q,a));
      }
      return {
        count:new Set(questions.map(q=>q.id)).size,
        bad:questions.filter(q=>q.sa?!check(q,q.ans):!q.opts[q.a]).map(q=>q.id),
        cru:grade('a-206dpbh5','Aÿ, Bouzy, Avize','Bouzy','Aÿ, Ay, Avize','Oger, Le Mesnil-sur-Oger, Bouzy','Le Mesnil-sur-Oger, Bouzy','not Aÿ, Bouzy, Avize, Oiry'),
        grapes:grade('a-pnip9bif','Fromenteau and Pinot Gris','Chardonnay, Pinot Blanc','Arbanne, Chardonnay rosé','Pinot Blanc and Fromenteau','Voltis and Petit Meslier'),
        sugar:grade('c-fgcif6ll','under 6 grams per litre','0 to 6 g/L','0-6','less than six grams per litre'),
        ages:grade('a-zaksjdys','36 months','12 36','36 12'),
        yield:grade('m-pgwwavp3','10400','12400 15500','9,000','12,400 and 15,500 kg/ha'),
        refs:v93Cases().every(c=>c.refs.length && c.refs.every(k=>V93.sources[k][1].startsWith('https://')))
      };
    });
    assert.deepEqual(facts,{count:33,bad:[],cru:[true,false,false,true,false,false],grapes:[false,false,true,true,false],sugar:[false,true,true,false],ages:[false,true,false],yield:[false,true,false,true],refs:true});
    const box=p.locator('#v93-practical'), summary=p.locator('details:has(#v93-practical)>summary');
    await p.waitForFunction(()=>v93Cases().length===7);
    await summary.click();
    await p.click('#v91-reveal93');
    assert.match(await box.innerText(),/\$60/);
    await p.click('#v91-retry93');
    const seen=new Set();
    for(let n=0;n<7;n++){
      seen.add(await box.locator('h3').innerText());
      await p.click('#v91-reveal93');
      assert.ok(await box.locator('a').count());
      assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      await p.click('#v91-got93');
    }
    assert.equal(seen.size,7);
    await box.getByText('Practise again').click();
    await p.click('#v91-reveal93');
    await box.getByText('Rehearse this pour').click();
    await p.waitForSelector('#v92-pick');
    assert.equal(await p.evaluate(()=>V92.s.id),'dbz9e960');
    assert.equal(await p.inputValue('#v92-pick'),'');
    await p.goBack();
    await p.waitForSelector('#v91-got93');
    await p.evaluate(()=>v91Go('cmssubject','champagne'));
    await p.waitForSelector('.v53-subject #v93-practical');
    assert.equal(await box.count(),1);
    await p.reload();
    await p.waitForSelector('.v53-subject details:has(#v93-practical)>summary');
    assert.match(await summary.innerText(),/7 challenges/);
    assert.deepEqual(await p.evaluate(()=>{
      const q=LEVELS.certified.bank.find(x=>x.id==='c-fgcif6ll');
      const test=mode=>{
        S.view='quiz'; S.mode=mode; S.pool=[q]; S.idx=0;
        return !!revealBlock(q,true,true).querySelector('.exp + p a[href*="eur-lex"]');
      };
      return ['practice','mock','sim','finals'].map(test);
    }),[true,false,false,false]);
    await p.evaluate(()=>v91Go('home'));
    assert.equal(await box.count(),0);
    const fresh=await D.device(browser,{root,shared,errors,hash:'#/v/cmssubject/champagne'});
    await fresh.page.waitForSelector('.v53-subject details:has(#v93-practical)>summary',{timeout:8000});
    assert.match(await fresh.page.innerText('details:has(#v93-practical)>summary'),/7 challenges/);
    assert.deepEqual(errors,[]);
    console.log('Passed 33 question checks, positive and negative answers, seven cases, retry, first pour, Back, Certified and Home.');
  } finally {await browser.close();}
}
test().catch(e=>{console.error(e);process.exitCode=1;});
