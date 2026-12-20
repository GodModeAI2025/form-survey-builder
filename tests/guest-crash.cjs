// A guest submits once while a separate page holds the database. Crash the host and verify a single response.
'use strict';
const fs=require('node:fs'),path=require('node:path');
const assert=require('node:assert/strict');
const playwright=require('playwright');
const source=path.resolve(__dirname,'../index.html');
const engine=process.argv[2]||'chromium';
const name='Gastprobe793';
(async()=>{
  const b=await playwright[engine].launch(engine==='chromium'&&process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{});
  try{
    const ctx=await b.newContext({locale:'de-DE'});
    const url='https://test.invalid/form-survey-builder/';
    await ctx.route('**/*',r=>r.fulfill({contentType:'text/html',body:r.request().url()===url?fs.readFileSync(source):'<!doctype html>'}));
    async function open(app=true){
      const p=await ctx.newPage();p.setDefaultTimeout(7500);
      await p.goto(app?url:url+'block');
      if(app){
        await p.waitForFunction(()=>document.querySelector('#respBadge')?.textContent?.length>2);
        await p.waitForTimeout(230);
      }
      return p;
    }
    const a=await open(),blocker=await open(false);
    await a.evaluate(()=>Object.defineProperty(navigator,'clipboard',{value:{writeText:async url=>window.copiedUrl=url}}));
    await a.click('#btnShareLink');await a.waitForFunction(()=>window.copiedUrl);
    const guest=await ctx.newPage();
    await guest.goto(await a.evaluate(()=>window.copiedUrl));
    assert(!await guest.isVisible('#btnIO'));
    assert.equal(await a.innerText('#respBadge'),'(6)');
    await guest.click('#modeClassicBtn');
    await guest.fill('#respondentName',name);
    await guest.click('[data-rate][data-val="5"]');
    await guest.locator('#liveForm [type=radio]').first().check();
    await guest.locator('[data-multi]').first().check();
    await guest.click('[data-scale][data-val="9"]');
    const cdp=engine==='chromium'?await ctx.newCDPSession(a):null;
    await blocker.evaluate(async()=>{
      const results=await indexedDB.databases();
      if(!results.length)throw Error('Keine Datenbank');
      for(const row of results){
        const db=await new Promise((ok,no)=>{const r=indexedDB.open(row.name);r.onerror=no;r.onsuccess=()=>ok(r.result)});
        const table=db.objectStoreNames[0],tx=db.transaction(table,'readwrite'),store=tx.objectStore(table);
        const until=performance.now()+9000;
        function hold(){if(!window.unlock&&performance.now()<until)store.get('test').onsuccess=hold}
        hold();tx.oncomplete=()=>db.close();
      }
    });
    await guest.click('#liveForm [type=submit]');
    await guest.waitForSelector('#liveThanks');
    await blocker.waitForFunction(t=>Object.keys(localStorage).some(k=>k.includes(':pending:v1:')&&localStorage.getItem(k).includes(t)),name);
    if(cdp){
      const crashed=a.waitForEvent('crash');
      cdp.send('Page.crash').catch(()=>{});await crashed;
    }else await a.close();
    await blocker.evaluate(()=>window.unlock=true);
    await guest.close();await blocker.close();
    const q=await open();
    await q.locator('.pending-edit').filter({hasText:'wiederhergestellt'}).waitFor();
    let previous;
    for(let i=0;i<2;i++){
      await q.waitForFunction(()=>document.querySelector('#respBadge').textContent==='(7)');
      await q.click('#btnIO');
      const [file]=await Promise.all([q.waitForEvent('download'),q.click('#btnExportJson')]);
      const data=JSON.parse(fs.readFileSync(await file.path(),'utf8'));
      assert.equal(data.responses.length,7);
      const rows=data.responses.filter(r=>r.respondent===name);
      assert.equal(rows.length,1);
      const values=Object.values(rows[0].answers);
      assert(values.includes(5)&&values.includes(9));
      if(previous)assert.deepEqual(rows[0],previous);
      previous=rows[0];await q.reload();
    }
    console.log(JSON.stringify({engine,version:b.version(),crashed:!!cdp,previous:6,responses:7,unique:true,exports:2}));
  }finally{await b.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
