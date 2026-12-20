// Playwright. Isolierte Browserkontexte, ausschließlich synthetische Daten.
const assert=require('node:assert/strict'),pw=require('playwright'),fs=require('node:fs'),path=require('node:path'),os=require('node:os'),{pathToFileURL}=require('node:url')
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'offline-test-')),src=fs.readFileSync(path.resolve(__dirname,'../index.html'),'utf8'),file=path.join(dir,'index.html'),url=pathToFileURL(file).href
const errors=[],requests=[]
const hooks='dbSet,state,schema,cleanAnswers,compressJson,mergeData,attach:wireDataChannel,persist'
const cut=src.lastIndexOf('})();',src.indexOf('// Native Schaltflächen')-1)
assert.ok(cut>0)
fs.writeFileSync(file,src.slice(0,cut)+'\nwindow.testApi={'+hooks+'};\n'+src.slice(cut))
async function twoWindows(browser,localFile,source,action){
 for(const web of [false,true]){
  const context=await browser.newContext({viewport:{width:1280,height:940}})
  try{
   const target=web?'https://offline.invalid/example/index.html':localFile
   await context.route(/^https?:/,route=>route.request().url().split('?')[0]===target?route.fulfill({contentType:'text/html',body:source}):route.abort())
   const a=await context.newPage(),b=await context.newPage()
   for(const p of [a,b]){
    p.setDefaultTimeout(5800)
    p.on('dialog',d=>d.accept())
    await p.goto(target);await p.waitForTimeout(325)
   }
   const token='Synchronprobe841'
   const [menu,control]=await action(a,b,token)
   await b.bringToFront()
   await b.waitForFunction(t=>document.body.innerText.includes(t)||[...document.querySelectorAll('input,textarea')].some(e=>e.value===t),token)
   if(control==='#btnExpMd')await b.locator('[data-rec]').filter({hasText:token}).click()
   if(menu)await b.click(menu)
   const [file]=await Promise.all([b.waitForEvent('download'),b.click(control)])
   const data=fs.readFileSync(await file.path(),'utf8')
   assert.ok(data.includes(token),'Empfangener Inhalt fehlt im Export')
   if(control==='#io-exp')assert.doesNotMatch(data,/secretNote|secretIniBonus|SL-Detail/)
   console.log(web?'Gemeinsamer Testursprung OK':'Lokale Datei OK')
  }finally{await context.close()}
 }
}

const fileAction=async(a,b,token)=>{
  await a.fill('#formTitleInput',token);await a.press('#formTitleInput','Tab')
  await b.bringToFront()
  await b.waitForFunction(t=>document.querySelector('#formTitleInput').value===t,token)
  await a.evaluate(()=>Object.defineProperty(navigator,'clipboard',{value:{writeText:async url=>window.copiedUrl=url}}))
  await a.click('#btnShareLink')
  await a.waitForFunction(()=>window.copiedUrl)
  const guest=await a.context().newPage()
  guest.setDefaultTimeout(5800)
  await guest.goto(await a.evaluate(()=>window.copiedUrl))
  const backup=async tab=>{
   await tab.bringToFront()
   await tab.click('#btnIO')
   const [file]=await Promise.all([tab.waitForEvent('download'),tab.click('#btnExportJson')])
   const data=JSON.parse(fs.readFileSync(await file.path(),'utf8'))
   await tab.keyboard.press('Escape')
   return data
  }
  await guest.click('#modeClassicBtn')
  await guest.fill('#respondentName','GastB')
  await guest.click('[data-rate][data-val="5"]')
  await guest.locator('#liveForm [type=radio]').first().check()
  await guest.locator('[data-multi]').first().check()
  await guest.click('[data-scale][data-val="9"]')
  await guest.click('#liveForm [type=submit]')
  await guest.waitForSelector('#liveThanks')
  assert.ok(!(await guest.isVisible('#btnIO')))
  for(const tab of [a,b]){
   await tab.bringToFront()
   await tab.waitForFunction(()=>document.querySelector('#respBadge').textContent==='(7)')
  }
  const extract=data=>{
   assert.equal(data.responses.length,7)
   const rows=data.responses.filter(r=>r.respondent==='GastB')
   assert.equal(rows.length,1)
   assert.ok(Object.values(rows[0].answers).includes(9))
   return rows[0]
  }
  const initial=extract(await backup(b))
  await a.reload()
  await a.waitForFunction(()=>document.querySelector('#respBadge').textContent==='(7)')
  assert.deepEqual(extract(await backup(a)),initial)
  await guest.close()
  return ['#btnIO','#btnExportJson']
}
async function main(engine){
 const browser=await pw[engine].launch(engine==='chromium'?{executablePath:process.env.CHROMIUM_PATH}:{})
 async function page(profile='',context){
  const c=context||await browser.newContext({offline:engine==='chromium'&&profile!=='rtc',timezoneId:'Europe/Berlin'})
  await c.route(/^https?:/,r=>r.abort())
  const p=await c.newPage();p.setDefaultTimeout(12000)
  p.on('pageerror',e=>errors.push(String(e)))
  p.on('request',r=>{if(/^https?:/.test(r.url()))requests.push(r.url())})
  p.on('dialog',d=>d.dismiss())
  if(profile==='absent')await p.addInitScript(()=>{
    Object.defineProperty(window,'toolManager',{value:undefined})
    Object.defineProperty(document,'modelContext',{value:undefined})
  })
  if(['draft','chrome','both'].includes(profile))await p.addInitScript(mode=>{
    // Testdoubles für die beiden Plattformprofile, niemals in der Anwendung
    window.registered=[]
    if(mode!=='chrome')Object.defineProperty(window,'toolManager',{value:{registerTool:t=>registered.push(['draft',t])}})
    if(mode!=='draft')Object.defineProperty(document,'modelContext',{value:{registerTool:t=>registered.push(['chrome',t])}})
  },profile)
  await p.goto(url);await p.waitForTimeout(150)
  assert.ok(await p.evaluate(()=>!!window.testApi),errors.join('\n'))
  return p
 }
 try{
 await twoWindows(browser,url,src,fileAction)
 if(engine==='chromium'){
  const leader=await page('rtc'),visitor=await page('rtc')

  for(const tab of [leader,visitor]){
   await tab.setViewportSize({width:320,height:820})
   await tab.click('#btnCollab');await tab.fill('#stunInput','')
   assert.match(await tab.textContent('#rtcProgress'),/Nicht verbunden/)
   assert.ok(await tab.isDisabled('#rtcDisconnect'))
  }
  await visitor.fill('#sdpRemote','{}');await visitor.click('#btnRtcGuest')
  await visitor.waitForFunction(()=>document.querySelector('#rtcProgress').textContent.includes('vollständige Angebot'))
  for(let i=0;i<2;i++){
   await leader.click('#btnRtcHost');await leader.waitForFunction(()=>document.querySelector('#rtcProgress').textContent.startsWith('Angebot bereit'))
   await visitor.fill('#sdpRemote',await leader.inputValue('#sdpLocal'))
   await visitor.click('#btnRtcGuest');await visitor.waitForFunction(()=>document.querySelector('#rtcProgress').textContent.startsWith('Antwort bereit'))
   await leader.fill('#sdpRemote',await visitor.inputValue('#sdpLocal'));await leader.click('#btnRtcAccept')
   for(const tab of [leader,visitor]){
    await tab.waitForFunction(()=>document.querySelector('#rtcProgress').textContent.startsWith('Nachrichtenkanal offen'))
    assert.equal(await tab.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true)
   }
   await leader.click('#rtcDisconnect')
   for(const tab of [leader,visitor])await tab.waitForFunction(()=>document.querySelector('#rtcProgress').textContent.startsWith('Nicht verbunden'))
  }
  await visitor.context().close();await leader.context().close()
 }
 const p=await page(),click=s=>p.locator(s).click(),fill=(s,v)=>p.locator(s).fill(v),val=s=>p.inputValue(s),txt=s=>p.locator(s).textContent()
 const visual=await page()
 await visual.click('[data-view=analytics]')
 for(const width of [320,390,1366])for(const colorScheme of ['dark','light']){
  await visual.setViewportSize({width,height:820});await visual.emulateMedia({colorScheme})
  const labels=await visual.locator('.chart-box svg text').evaluateAll(nodes=>nodes.map(el=>{
   const style=getComputedStyle(el)
   return [style.fill,parseFloat(style.fontSize)*el.getScreenCTM().a,style.color]
  }))
  assert.ok(labels.length>=2)
  assert.ok(labels.every(([ink,h])=>h>=11.5&&(colorScheme==='light'||ink!=='rgb(34, 30, 50)'&&ink!=='rgb(102, 99, 118)')),JSON.stringify(labels))
  assert.ok(await visual.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
 }
 await visual.context().close()
 assert.equal(await p.locator('[data-act=dup]').first().innerText(),'Duplizieren')
 assert.match(await p.locator('[data-act=up]').first().getAttribute('aria-label'),/Frage .* nach oben verschieben/)
 for(const width of [320,390,768,1280]){
  await p.setViewportSize({width,height:860});await p.emulateMedia({colorScheme:width%3?'dark':'light'})
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Breite '+width)
 }
 await p.keyboard.press('Tab');assert.notEqual(await p.evaluate(()=>document.activeElement.tagName),'BODY')
 const expected={"get_survey_summary": ["fields", "responses"]}
 const absent=await page('absent')
 assert.equal(await absent.evaluate(()=>!!window.toolManager||!!document.modelContext),false)
 await absent.context().close()
 for(const profile of ['both','draft','chrome']){
  const t=await page(profile),results=await t.evaluate(async()=>{
    const data=[]
    for(const [kind,x] of registered){
      const props=kind==='draft'?x.naturalLanguageProperties:x
      const input=x.name==='check_json'?{json:'{"private":"SYNTHETIC_1729"}'}:{}
      const value=await x.execute(input)
      data.push({kind,name:x.name,props:JSON.parse(JSON.stringify(props)),value})
      if(x.name==='check_json'&&(await x.execute({json:'{'})).valid!==false)throw Error('JSON')
    }
    return data
  })
  assert.deepEqual(results.map(x=>x.name).sort(),Object.keys(expected).sort())
  for(const {kind,name,props,value} of results){
   assert.equal(kind,profile==='chrome'?'chrome':'draft')
   assert.ok(props.description.length)
   const {inputSchema:input,outputSchema:output}=props
   assert.equal(input.type,'object');assert.equal(input.additionalProperties,false)
   assert.deepEqual(input.required,name==='check_json'?['json']:[])
   assert.deepEqual(Object.keys(input.properties),input.required)
   assert.equal(output.type,'object');assert.equal(output.additionalProperties,false)
   assert.deepEqual(Object.keys(output.properties).sort(),[...expected[name]].sort())
   assert.deepEqual(output.required.sort(),[...expected[name]].sort())
   assert.deepEqual(Object.keys(value).sort(),[...expected[name]].sort())
   for(const key of expected[name]){
    const flag=key==='requested'||key==='valid'
    assert.equal(output.properties[key].type,flag?'boolean':'integer')
    if(flag)assert.equal(value[key],key==='valid')
    else assert.ok(Number.isSafeInteger(value[key])&&value[key]>=0)
   }
   assert.equal(props.annotations.readOnlyHint,!('requested' in value))
  }
  await t.context().close()
 }
 await p.emulateMedia({colorScheme:'light'})
 const narrow=await page()
 for(const width of [320,390]){
  await narrow.setViewportSize({width,height:800})
  for(const view of ["analytics"]){
   await narrow.locator('[data-view="'+view+'"]').first().click()
   const region=narrow.locator('[role=region][aria-label*="horizontal"]:visible').first()
   await region.locator('td,th').first().waitFor({state:'attached'})
   await region.focus()
   await narrow.keyboard.press('ArrowRight')
   assert.ok(await region.evaluate(r=>r.clientWidth<=innerWidth&&r.scrollWidth>=r.clientWidth&&
     [...r.querySelectorAll('td,th')].every(c=>!c.offsetWidth||c.offsetWidth>=4*parseFloat(getComputedStyle(c).fontSize))&&
     document.documentElement.scrollWidth<=innerWidth+1))
  }
 }
 await narrow.context().close()
 if(engine==='chromium'){
  const one=await page(),two=await page('',one.context())
  for(const tab of [one,two])await tab.clock.setFixedTime(new Date('2026-10-10T09:00:00Z'))
  await Promise.all([one.fill('#formTitleInput','Titel A'),two.fill('#formDescInput','Beschreibung B')])
  for(const tab of [one,two])await tab.waitForFunction(()=>testApi.state.form.title==='Titel A'&&testApi.state.form.description==='Beschreibung B')
  for(const tab of [one,two]){await tab.reload();await tab.waitForFunction(()=>testApi.state.form?.title==='Titel A'&&testApi.state.form.description==='Beschreibung B');await tab.focus('#formTitleInput')}
  await Promise.all([one.fill('#formTitleInput','Zweig A'),two.fill('#formTitleInput','Zweig B')])
  await one.waitForSelector('[data-resolve="title"]')
  await one.locator('[data-resolve="title"]').filter({hasText:/Zweig A$/}).click()
  await two.waitForFunction(()=>testApi.state.form.title==='Zweig A'&&!document.querySelector('[data-resolve="title"]'))
  await one.reload();await one.waitForFunction(()=>testApi.state.form?.title==='Zweig A')
  await one.context().close()
 }
 const history=await page()
 await history.evaluate(async()=>{
  const {state,persist,mergeData,schema}=testApi
  state.form.fields=[{id:'color',label:'Lieblingsfarbe',type:'text'}]
  state.responses=[]
  const record=(id,answers)=>state.responses.push({id,formId:state.form.id,schema:schema(state.form),submittedAt:new Date().toISOString(),answers})
  record('r1',{color:'Rot'});record('r2',{color:'Blau'})
  const saved=structuredClone({form:state.form,responses:state.responses})
  await persist(true,true)
  state.form.fields[0].label='Geburtsort';record('r3',{color:'Probeort'})
  state.form.fields.unshift({...state.form.fields[0],id:'copy'});record('r4',{copy:'Stadt',color:'Dorf'})
  state.form.fields.reverse();state.form.fields.shift()
  state.form.fields.unshift({id:'new',label:'Spitzname',type:'text'})
  record('r5',{new:'Testname'})
  state.responses.push({id:'legacy',formId:state.form.id,answers:{color:'Altbestand'}})
  await persist();mergeData(saved);mergeData(saved);await persist()
 })
 await history.reload();await history.waitForFunction(()=>testApi.state.responses.length===6)
 await history.click('[data-view=analytics]')
 assert.equal(await history.locator('#reportVersion option').count(),5)
 assert.match(await history.textContent('#respTableWrap'),/Lieblingsfarbe.*Rot.*Blau/s)
 await history.selectOption('#reportVersion','4')
 assert.match(await history.textContent('#respTableWrap'),/Unbekannte Frage.*Altbestand/s)
 const dl=history.waitForEvent('download');await history.click('#btnExportCsv')
 const [headers,...rows]=fs.readFileSync(await (await dl).path(),'utf8').split(/\r?\n/).map(x=>x.split(';'))
 assert.equal(rows.length,6)
 for(const [value,title] of [['Rot','Lieblingsfarbe'],['Blau','Lieblingsfarbe'],['Probeort','Geburtsort'],['Testname','Spitzname'],['Altbestand','Unbekannte Frage']]){
  const row=rows.find(r=>r.includes('"'+value+'"'))
  assert.ok(headers[row.indexOf('"'+value+'"')].includes(title))
 }
 await history.context().close()
 const initial=await p.evaluate(()=>testApi.state.responses.length)
 await p.evaluate(()=>{testApi.state.form.fields=[{id:'one',type:'text',required:true,label:'Testfrage'}]})
 await click('[data-view=live]');await p.check('#previewOnly')
 await fill('[data-fid=one]','Vorschau');await p.evaluate(()=>document.querySelector('#liveForm').requestSubmit())
 assert.equal(await p.evaluate(()=>testApi.state.responses.length),initial)
 const token=await p.evaluate(()=>testApi.compressJson({form:{...testApi.state.form,id:'fixture',fields:[{id:'q',label:'Frage',type:'single',required:true,options:['Ja','Nein']},{id:'r',label:'Details',type:'text',required:true,condition:{fieldId:'q',op:'eq',value:'Ja'}}]}}))
 for(const mode of ['Classic','Card']){
 const q=await page();await q.goto(url+'#form='+token);await q.reload();await q.click('#mode'+mode+'Btn')
 await q.click('[value="Ja"]');if(mode==='Card')await q.click('#btnCardNext')
 await q.fill('[data-fid=r]','privat');if(mode==='Card')await q.click('#btnCardPrev')
 await q.click('[value="Nein"]');assert.ok(await q.isHidden('[data-fid=r]'))
 await q.evaluate(()=>{const form=document.querySelector('#liveForm');form.requestSubmit();form.requestSubmit()})
 assert.deepEqual(await q.evaluate(()=>testApi.state.responses.map(x=>x.answers)),[{q:'Nein'}])
 await q.goto(url);await q.reload();await q.waitForFunction(()=>testApi.state.form?.id&&testApi.state.form.id!=='fixture')
 }

 if(engine==='chromium'){
  const owner=await page()
  const old=await owner.evaluate(async()=>{
    const {state,persist,compressJson}=testApi
    state.form.fields=[{id:'alt',label:'Bisher',type:'text'},{id:'weg',label:'Entfernt',type:'text'}]
    state.responses=[]
    await persist(true,true)
    const token=await compressJson({form:state.form})
    state.form.fields=[{id:'alt',label:'Geändert',type:'text'},{id:'neu',label:'Neue Frage',required:true,type:'text'}]
    await persist();return token
  })
  const respondent=await owner.context().newPage()
  await respondent.goto(url+'#form='+old);await respondent.click('#modeClassicBtn')
  await respondent.fill('[data-fid=alt]','Erste Antwort');await respondent.fill('[data-fid=weg]','Zweite Antwort')
  await respondent.evaluate(()=>document.querySelector('#liveForm').requestSubmit())
  await owner.waitForFunction(()=>testApi.state.pending.length===1)
  await owner.reload();await owner.waitForFunction(()=>testApi.state.pending.length===1&&!testApi.state.responses.length)
  await owner.click('[data-view=analytics]');await owner.click('#pendingList summary')
  assert.ok(await owner.getByRole('button',{name:/Original als JSON sichern · Antwort/}).count())
  assert.match(await owner.textContent('#pendingList'),/Bisher.*Erste Antwort.*Entfernt.*Zweite Antwort/s)
  const original=owner.waitForEvent('download')
  await owner.getByText('Original als JSON sichern',{exact:true}).click()
  assert.deepEqual(JSON.parse(fs.readFileSync(await (await original).path(),'utf8')).response.answers,{alt:'Erste Antwort',weg:'Zweite Antwort'})
  await owner.locator('#pendingList select').first().selectOption('alt')
  await owner.locator('#pendingList select').last().selectOption('neu')
  owner.removeAllListeners('dialog');owner.on('dialog',d=>d.accept())
  await owner.getByText('Zuordnung übernehmen',{exact:true}).click()
  await owner.waitForFunction(()=>testApi.state.responses[0]?.answers.neu==='Zweite Antwort'&&!testApi.state.pending.length)
  await owner.context().close()
  const host=await page('rtc'),guest=await page('rtc')
  const connect=async()=>{
   for(const [p,init] of [[host,true],[guest,false]])await p.evaluate(init=>{
    const pc=window.peer=new RTCPeerConnection({iceServers:[]})
    const attach=ch=>{window.link=ch;window.packets=[];ch.addEventListener('message',e=>packets.push(e.data));testApi.attach(ch)}
    if(init)attach(pc.createDataChannel('offline'));else pc.ondatachannel=e=>attach(e.channel)
    window.negotiate=async desc=>{
     if(desc)await pc.setRemoteDescription(desc)
     await pc.setLocalDescription(desc?await pc.createAnswer():await pc.createOffer())
     if(pc.iceGatheringState!=='complete')await new Promise(r=>pc.onicegatheringstatechange=()=>{if(pc.iceGatheringState==='complete')r()})
     return pc.localDescription.toJSON()
    }
   },init)
   const offer=await host.evaluate(()=>negotiate()),answer=await guest.evaluate(d=>negotiate(d),offer)
   await host.evaluate(d=>peer.setRemoteDescription(d),answer)
   for(const p of [host,guest])await p.waitForFunction(()=>window.link?.readyState==='open')
  }
  for(const tab of [host,guest])await tab.clock.setFixedTime(new Date('2026-10-10T09:00:00Z'))
  await host.fill('#formTitleInput','Teamtitel');await guest.fill('#formDescInput','Teamtext')
  await host.evaluate(()=>{const f=testApi.state.form;f.fields[1].label='Bedingte Frage';return testApi.persist()})
  await guest.evaluate(()=>{const f=testApi.state.form;f.fields.pop();return testApi.persist()})
  await connect()
  for(const tab of [host,guest])await tab.waitForFunction(()=>testApi.state.form.title==='Teamtitel'&&testApi.state.form.description==='Teamtext')
  for(const tab of [host,guest])await tab.waitForFunction(()=>{
    const f=testApi.state.form.fields
    return f.length===6&&f[1].label==='Bedingte Frage'&&f[1].condition.fieldId===f[0].id
  })
  await host.evaluate(()=>link.close());await guest.waitForFunction(()=>link.readyState==='closed')
  for(const tab of [host,guest])await tab.evaluate(()=>peer.close())
  await host.fill('#formTitleInput','Titel links');await guest.fill('#formTitleInput','Titel rechts')
  await connect()
  for(const tab of [host,guest])await tab.waitForSelector('[data-resolve=title]')
  await guest.locator('[data-resolve=title]').filter({hasText:'Titel rechts'}).click()
  await host.waitForFunction(()=>testApi.state.form.title==='Titel rechts'&&!document.querySelector('[data-resolve=title]'))
  for(const tab of [host,guest]){
    await tab.reload();await tab.waitForFunction(()=>testApi.state.form?.title==='Titel rechts'&&testApi.state.form.description==='Teamtext')
    assert.equal(await tab.locator('[data-resolve=title]').count(),0)
    assert.equal(await tab.evaluate(()=>testApi.state.form.fields.length),6)
  }
  await connect()
  const backup=await host.evaluate(()=>{
    const {state}=testApi
    const responses=[1,2,3].map(i=>({...state.responses[0],id:'geprüft'+i}))
    return {form:state.form,responses,pending:[{...responses[0],id:'offen',answers:{alt:'NOCH_UNGEPRUEFT'}}]}
  })
  await host.evaluate(async data=>{testApi.mergeData(data);testApi.mergeData(data);await testApi.persist()},backup)
  const verifyOpen=t=>t.waitForFunction(()=>testApi.state.responses.length===9&&testApi.state.pending.length===1)
  await verifyOpen(host);await verifyOpen(guest)
  await host.click('[data-view=analytics]')
  const csvOpen=host.waitForEvent('download')
  await host.click('#btnExportCsv')
  const rows=fs.readFileSync(await (await csvOpen).path(),'utf8')
  assert.equal(rows.includes('NOCH_UNGEPRUEFT'),false);assert.equal(rows.split('\r\n').length,10)
  for(const t of [host,guest]){await t.reload();await verifyOpen(t)}
  await connect()
  await host.evaluate(()=>link.send('{'))
  await host.waitForTimeout(140)
  await host.evaluate(async()=>{const {state,persist}=testApi;state.responses.push({id:'new',formId:state.form.id,schema:testApi.schema(state.form),answers:state.responses[0].answers,submittedAt:new Date().toISOString()});await persist()})
  await guest.waitForFunction(()=>testApi.state.responses.some(x=>x.id==='new'))
  await host.click('[data-view=analytics]')
  host.removeAllListeners('dialog');host.on('dialog',d=>d.accept())
  assert.equal(await host.locator('#reportVersion option').count(),2)
  await host.selectOption('#reportVersion','1')
  await host.click('[data-del-resp="new"]')
  await guest.waitForFunction(()=>testApi.state.deletedResponses.includes('new'))
  await guest.evaluate(()=>{testApi.state.form.title='Folgeänderung';return testApi.persist()})
  await host.waitForFunction(()=>testApi.state.form.title==='Folgeänderung')
  assert.ok(!await host.evaluate(()=>testApi.state.responses.some(r=>r.id==='new')))
  await host.evaluate(()=>link.close());await guest.waitForFunction(()=>link.readyState==='closed')
  for(const p of [host,guest])await p.evaluate(()=>peer.close())
  await guest.evaluate(()=>{testApi.state.sharedOnly=true;testApi.state.responses=[]})
  await connect()
  await guest.waitForFunction(()=>packets.length>0)
  await host.evaluate(()=>testApi.persist())
  await guest.waitForTimeout(140)
  assert.ok(await guest.evaluate(()=>packets.every(raw=>!JSON.parse(raw).responses)))
  for(const p of [host,guest])await p.evaluate(()=>peer.close())
 }

 // Testdoubles for both storage backends, scoped to this temporary page.
 const denied=await page()
 await denied.evaluate(async()=>{
   const fail=()=>{throw new DOMException('Test','QuotaExceededError')}
   IDBDatabase.prototype.transaction=fail
   Storage.prototype.setItem=fail
   await testApi.dbSet("workspace",{})
 })
 assert.ok(await denied.isVisible('#writeProblem'))
 assert.doesNotMatch(await denied.locator('body').innerText(),/Lokal gespeichert/)
 await denied.context().close()
 {
  const screen=await page()
  await screen.setViewportSize({width:320,height:800})
  await screen.click('[data-view=analytics]')
  const buttons=screen.locator('[data-del-resp]'),ids=()=>buttons.evaluateAll(list=>list.map(b=>b.dataset.delResp))
  const before=await ids()
  assert.ok(before.length>=3)
  const target=screen.getByRole('button',{name:'Antwort 3 löschen',exact:true})
  assert.equal(await target.count(),1)
  assert.equal(await target.getAttribute('data-del-resp'),before[2])
  await target.press('Enter')
  assert.deepEqual(await ids(),before)
  screen.removeAllListeners('dialog')
  screen.on('dialog',d=>d.accept())
  await target.click()
  await screen.waitForFunction(()=>document.querySelectorAll('[data-del-resp]').length===5)
  assert.deepEqual(await ids(),before.filter(x=>x!==before[2]))
  await screen.reload();await screen.click('[data-view=analytics]')
  assert.deepEqual(await ids(),before.filter(x=>x!==before[2]))
  assert.ok(await screen.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1))
  await screen.context().close()
 }
 assert.deepEqual(errors,[]);assert.deepEqual(requests,[])
 console.log(engine,'OK')
 }finally{await browser.close()}
}
;(async()=>{try{for(const engine of (process.argv.slice(2).length?process.argv.slice(2):['chromium','webkit']))await main(engine)}finally{fs.rmSync(dir,{recursive:true,force:true})}})().catch(e=>{console.error(e);process.exitCode=1})
