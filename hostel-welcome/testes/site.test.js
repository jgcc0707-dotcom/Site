// Teste: node testes/site.test.js  (com servidor em http://localhost:8769)
const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext();
let waUrl='';
await ctx.route(/wa\.me|google\.com\/maps|waze|booking\.com|instagram|linktr/,r=>{if(/wa\.me/.test(r.request().url()))waUrl=r.request().url();r.abort()});
await ctx.clock.install({time:new Date('2026-12-30T12:00:00')});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8769/');let ok=true;const t=(c,m)=>{console.log((c?'ok    ':'FALHA ')+m);ok=ok&&c;};
t(await p.$$eval('.room',e=>e.length)===6,'6 acomodações');
t(await p.evaluate(()=>{const s=[...document.querySelectorAll('img[src^="img/"]')].map(i=>i.getAttribute('src')).filter(x=>!x.includes('logo'));return new Set(s).size===s.length}),'nenhuma foto repetida na página');
t(await p.evaluate(()=>[...document.images].every(i=>i.complete&&(i.naturalWidth>0||!i.src.includes('img/'))||i.loading==='lazy')),'imagens carregam');
t((await p.textContent('.top')).includes('15:00')&&(await p.textContent('.top')).includes('12:00'),'barra superior com check-in/out');
t(await p.$$eval('[data-wa]',a=>a.every(x=>x.href.startsWith('https://wa.me/5511910907060'))),'botões de WhatsApp com número oficial');
// form validation
await p.click('#rf button[type=submit]');t((await p.textContent('#f-err')).includes('datas'),'validação de datas');
await p.fill('#f-in','2027-01-10');await p.dispatchEvent('#f-in','change');
t(await p.inputValue('#f-out')==='2027-01-11','saída sugerida automaticamente');
await p.fill('#f-out','2027-01-13');
await p.selectOption('#f-tipo','Suíte Dupla Standard');
await p.click('[data-st=ad][data-d="1"]');
t(await p.isDisabled('[data-st=ad][data-d="1"]')&&await p.isDisabled('[data-st=cr][data-d="1"]'),'capacidade da suíte limita a 2 hóspedes');
await p.click('#rf button[type=submit]');t((await p.textContent('#f-err')).includes('nome'),'validação do nome');
await p.fill('#f-nome','Ana');await p.check('#f-pet');
const [pop]=await Promise.all([ctx.waitForEvent('page'),p.click('#rf button[type=submit]')]);
await p.waitForTimeout(500);const h=decodeURIComponent(waUrl);
t(h.startsWith('https://wa.me/5511910907060?text='),'abre WhatsApp oficial');
t(h.includes('Acomodação: Suíte Dupla Standard')&&h.includes('Entrada: 10/01/2027')&&h.includes('Saída: 13/01/2027 (3 noites)')&&h.includes('Hóspedes: 2 adultos')&&h.includes('pet')&&h.includes('Nome: Ana'),'mensagem completa');
await pop.close();
// lightbox
await p.click('.room .ph[data-set=familia]');t(await p.$eval('#lbx',d=>d.open),'lightbox abre');
t((await p.textContent('#lb-cp')).includes('1 de 9'),'conjunto do quarto família');
await p.keyboard.press('ArrowRight');t((await p.textContent('#lb-cp')).includes('2 de 9'),'seta avança');
await p.keyboard.press('Escape');t(!(await p.$eval('#lbx',d=>d.open)),'Esc fecha');
await p.click('#gal button >> nth=0');t((await p.textContent('#lb-cp')).includes('de 8'),'galeria com 8 fotos');await p.keyboard.press('Escape');
// json-ld
t(await p.$$eval('script[type="application/ld+json"]',s=>{try{s.forEach(x=>JSON.parse(x.textContent));return true}catch(e){return false}}),'JSON-LD válido');
// mobile
const m=await b.newPage({viewport:{width:375,height:800}});await m.goto('http://localhost:8769/');
t(await m.evaluate(()=>document.documentElement.scrollWidth<=375),'sem rolagem lateral no celular');
await m.click('.burger');t(await m.isVisible('#drawer nav'),'menu do celular abre');
t(errs.length===0,'sem erros de JavaScript'+(errs.length?': '+errs.join('; '):''));
console.log(ok?'TUDO OK':'HÁ FALHAS');await b.close();process.exit(ok?0:1);})();
