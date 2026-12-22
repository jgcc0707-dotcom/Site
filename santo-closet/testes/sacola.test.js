// Teste do fluxo (modelos exemplo): rode com o site servido em http://localhost:8768 (ou URL=...)
const {chromium,devices}=require('playwright');
const URL=(process.env.URL||'http://localhost:8768')+'/index.html';
let fail=0;const ok=(c,m)=>{console.log((c?'OK   ':'FALHA ')+m);if(!c)fail++};
(async()=>{const b=await chromium.launch();const errs=[];
for(const [n,o] of [['celular',devices['iPhone 13']],['celular 360',{viewport:{width:360,height:740}}],['tablet',{viewport:{width:820,height:1180}}],['computador',{viewport:{width:1440,height:900}}]]){
 const c=await b.newContext(o);const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
 await p.goto(URL);await p.waitForTimeout(500);
 ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),n+': sem rolagem lateral');
 if(n!=='celular'){await c.close();continue}
 ok(await p.$$eval('#grid .card',x=>x.length)===6,'6 modelos exemplo');
 await p.click('#tabs [data-cat="vestidos"]');ok(await p.$$eval('#grid .card',x=>x.length)===2,'filtro Vestidos = 2');
 await p.click('#tabs [data-cat=""]');await p.click('[data-tam="44"]');ok(await p.$$eval('#grid .card',x=>x.length)===6,'filtro tamanho 44 = 6');
 await p.click('[data-tam=""]');await p.fill('#q','jaqueta');ok(await p.$$eval('#grid .card',x=>x.length)===1,'busca "jaqueta" = 1');await p.fill('#q','');
 await p.click('#grid .add[data-open="p0"]');await p.click('#pAdd');ok(await p.textContent('#pErr')==='Escolha o tamanho','exige tamanho');
 ok(await p.$eval('#pSz input[value="44"]',i=>!i.disabled)&&await p.$eval('#ovP',()=>true),'tamanhos da peça');
 await p.click('#pSz label:has(input[value="40"])');await p.click('#pPl');await p.click('#pAdd');
 await p.click('#grid .add[data-open="p5"]');ok(await p.$$eval('#grid .tag.ex',x=>x.length)===6,'selo Modelo exemplo em todas as fotos');
 await p.click('#pSz label:has(input[value="42"])');await p.click('#pAdd');
 ok(await p.textContent('#bagN2')==='3','contador da sacola = 3');
 await p.click('.tabbar [data-bag]');await p.waitForTimeout(300);
 await p.click('#bSend');ok(await p.textContent('#fErr')==='Informe seu nome','valida nome');
 await p.fill('#nome','Cliente Teste');await p.fill('#fone','18 99999-0000');await p.check('#recE',{force:true});
 const href=await p.getAttribute('#bSend','href');ok(href.startsWith('https://wa.me/5518997285887?text='),'link do WhatsApp da loja');
 console.log(decodeURIComponent(href.split('text=')[1]));
 await p.click('[data-dq="0"]');ok(await p.textContent('#bagN2')==='2','diminuir quantidade');
 await p.reload();await p.waitForTimeout(300);ok(await p.textContent('#bagN2')==='2','sacola salva ao recarregar');
 await p.click('.tabbar [data-bag]');ok(await p.inputValue('#nome')==='Cliente Teste','dados salvos');
 await c.close();
}
ok(!errs.length,'nenhum erro de JavaScript '+errs.join(' | '));
console.log(fail?`\n${fail} FALHA(S)`:'\nTUDO OK');await b.close();process.exit(fail?1:0)})();
