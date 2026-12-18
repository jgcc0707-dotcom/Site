const {chromium,devices}=require('playwright');
(async()=>{
const b=await chromium.launch();const errs=[];
const out=__dirname+'/capturas/';require('fs').mkdirSync(out,{recursive:true});
// Friday 20:30 SP (open) = 23:30Z
for(const [name,opt,time] of [['mob',devices['iPhone 13'],'2026-12-18T23:30:00Z'],['desk',{viewport:{width:1366,height:850}},'2026-12-18T23:30:00Z'],['monday',{viewport:{width:390,height:844}},'2026-12-21T22:00:00Z'],['tab',{viewport:{width:820,height:1180}},'2026-12-19T12:00:00Z']]){
 const ctx=await b.newContext(opt);const p=await ctx.newPage();
 await p.clock.setFixedTime(new Date(time));
 p.on('pageerror',e=>errs.push(name+': '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push(name+' console: '+m.text())});
 await p.goto(''+(process.env.URL||'http://localhost:8766')+'/index.html');await p.waitForTimeout(600);
 console.log(name,'status:',await p.textContent('#stHero'),'| chat first:',(await p.textContent('#log')).slice(0,60));
 const ow=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);console.log(name,'overflowX',ow);
 await p.screenshot({path:out+name+'-top.png'});
 if(name==='mob'){
  await p.screenshot({path:out+'mob-full.png',fullPage:true});
  // add pizza G with borda
  await p.click('[data-open="p3"] >> nth=0');await p.click('#pBorda input[value="1"]');await p.click('#pPlus');
  console.log('add btn',await p.textContent('#pAdd'));
  await p.screenshot({path:out+'mob-modal.png'});
  await p.click('#pAdd');
  // monte sua
  await p.click('#gMod [data-open="p87"]');await p.click('#pSize input[value="1"]');
  await p.click('#pAdd');console.log('err 87:',await p.isVisible('#pErr'));
  for(const n of ['p1','p8','p18','p21','p44','p54','p56'])await p.click(`#pSab input[value="${n}"]`,{force:true}).catch(()=>{});
  console.log('checked',await p.$$eval('input[name=sab]:checked',x=>x.length),'disabledLeft',await p.$$eval('input[name=sab]:disabled',x=>x.length));
  await p.click('#pAdd');
  await p.click('[data-addb="be8"] >> nth=0');await p.click('[data-addb="be8"] >> nth=1');await p.click('[data-addb="po2"] >> nth=0');
  await p.click('#barBtn');await p.waitForTimeout(300);
  console.log('cart:',(await p.textContent('#cItems')).replace(/\s+/g,' ').slice(0,400));
  console.log('sum:',(await p.textContent('#cSum')).replace(/\s+/g,' '));
  await p.screenshot({path:out+'mob-cart.png'});
  await p.click('#cNext');await p.click('#cNext');console.log('err:',await p.textContent('#fErr'));
  await p.fill('#nome','Teste');await p.fill('#fone','18 99999-0000');await p.fill('#rua','Rua A');await p.fill('#bairro','Centro');
  await p.click('label:has(#modD)');await p.check('input[name=pay][value="2"]');await p.fill('#troco','200');
  await p.click('#cNext');console.log('err2:',await p.textContent('#fErr'));
  await p.fill('#rua','Rua A, 10');await p.click('#cNext');
  console.log('step3 total',await p.textContent('#rTot'),await p.textContent('#rTx'));
  await p.screenshot({path:out+'mob-resumo.png'});
  const [pop0]=await Promise.all([ctx.waitForEvent('page',{timeout:1500}).catch(()=>null),p.click('#cSend',{force:true})]);
  console.log('popup without check:',!!pop0,'still step3:',await p.isVisible('#s3'));
  await p.check('#okRev');
  const href=await p.getAttribute('#cSend','href');console.log(decodeURIComponent(href.split('text=')[1]));
  await p.evaluate(()=>{document.querySelector('#cSend').removeAttribute('target');document.querySelector('#cSend').addEventListener('click',e=>e.preventDefault())});
  await p.click('#cSend');await p.waitForTimeout(500);console.log('done:',await p.textContent('#doneMsg'));
  await p.screenshot({path:out+'mob-done.png'});
  await p.click('[data-close] >> nth=1').catch(()=>{});
  await p.reload();await p.waitForTimeout(400);console.log('persist n',await p.textContent('#cartN'));
  // atendimento
  for(const o of ['1','3','5'])await p.click(`[data-op="${o}"]`);await p.waitForTimeout(400);
  await p.locator('#atendimento').screenshot({path:out+'mob-att.png'});
  await p.fill('#q','frango');await p.waitForTimeout(200);console.log('frango hits',await p.$$eval('#cardapio .it:not([hidden]),#cardapio .row:not([hidden])',x=>x.length));
  await p.fill('#q','40');console.log('40 hits',await p.$$eval('#cardapio .it:not([hidden])',x=>x.map(e=>e.querySelector('b').textContent)));
 }
 if(name==='desk'){await p.screenshot({path:out+'desk-full.png',fullPage:true})}
 await ctx.close();
}
console.log('ERRORS',errs);await b.close();
})();
