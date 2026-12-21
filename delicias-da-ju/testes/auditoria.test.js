// Auditoria: rode com o site servido em http://localhost:8767 (ou URL=...)
const {chromium,devices}=require('playwright');
const URL=(process.env.URL||'http://localhost:8767')+'/index.html';
const out=__dirname+'/capturas/';require('fs').mkdirSync(out,{recursive:true});
// preços conferidos manualmente contra o PDF oficial
const ESPERADO={'Pizzas tradicionais':[11,'R$ 39,90 R$ 66,90 R$ 76,90'],'Pizzas especiais':[8,'R$ 46,90 R$ 72,90 R$ 82,90'],'Pizzas gourmet':[6,'R$ 49,90 R$ 76,90 R$ 86,90'],'Pizzas doces':[6,'R$ 72,90']};
const OUTROS={'X-Tudo':'R$ 28,00','X-Tudão':'R$ 33,00','X-Frango Tudo':'R$ 37,00','X-Linguiça':'R$ 37,00','Misto quente':'R$ 18,00','X-Burguer':'R$ 16,00','X-Salada':'R$ 18,00','X-Egg':'R$ 24,00','X-Bacon':'R$ 25,00',
 'Porção de batata simples':'R$ 30,00','Porção de batata especial':'R$ 40,00','Porção de batata com calabresa':'R$ 68,90','Porção de frango à passarinho':'R$ 69,90','Porção de filé com fritas':'R$ 78,90',
 'Coca-Cola lata 350 ml':'R$ 6,00','Suco Tampico 2 L':'R$ 15,00','Água':'R$ 3,50','Coca-Cola 2,5 L':'R$ 18,00','Coca-Cola 1 L':'R$ 11,00','Xereta 2 L Limão':'R$ 9,00','Cerveja barrigudinha garrafa Skol':'R$ 5,00'};
let fail=0;const ok=(c,m)=>{console.log((c?'OK   ':'FALHA ')+m);if(!c)fail++};
(async()=>{
const b=await chromium.launch();const errs=[];
for(const [name,opt,time] of [['celular',devices['iPhone 13'],'2026-12-19T23:30:00Z'],['celular-pequeno',{viewport:{width:360,height:740}},'2026-12-22T12:00:00Z'],['tablet',{viewport:{width:820,height:1180}},'2026-12-21T22:00:00Z'],['computador',{viewport:{width:1440,height:900}},'2026-12-19T23:30:00Z']]){
 const ctx=await b.newContext(opt);const p=await ctx.newPage();await p.clock.setFixedTime(new Date(time));
 p.on('pageerror',e=>errs.push(name+': '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push(name+': '+m.text())});
 await p.goto(URL);await p.waitForTimeout(700);
 ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),name+': sem rolagem lateral');
 console.log('      status:',await p.textContent('#stHero'));
 await p.screenshot({path:out+name+'-topo.png'});
 if(name!=='celular')continue;
 // preços das pizzas
 for(const [cat,[n,pr]] of Object.entries(ESPERADO)){
  const r=await p.$$eval('#menuBody .cat',(cs,cat)=>{const c=cs.find(x=>x.querySelector('h3').textContent===cat);return [...c.querySelectorAll('.it')].map(i=>i.querySelector('.pp').innerText.replace(/\d+ fatias/g,'').replace(/\s+/g,' ').replace(/\u00a0/g,' ').trim())},cat);
  ok(r.length===n&&r.every(x=>x===pr),`${cat}: ${r.length} itens, todos ${pr}`);
 }
 const all=await p.$$eval('#menuBody .it,#menuBody .row',x=>Object.fromEntries(x.map(e=>[(e.querySelector('.tx b')||e.querySelector('span')).textContent,(e.querySelector('.pp')||e.querySelector(':scope>b')).textContent.replace(/\u00a0/g,' ')])));
 for(const [k,v] of Object.entries(OUTROS))ok(all[k]===v||(all[k]||'').includes(v),`${k} = ${v}`);
 ok(await p.$$eval('#menuBody .it,#menuBody .row',x=>x.length)===31+9+5+29,'total de 74 produtos no cardápio');
 // pedido
 await p.click('[data-open="gourmet-0"] >> nth=0');await p.click('#pSize input[value="1"]');await p.click('#pPlus');
 ok((await p.textContent('#pAdd')).includes('153,80'),'2× gourmet 8 fatias = R$ 153,80');await p.click('#pAdd');
 await p.click('#menuBody [data-open="doces-5"]');await p.click('#pAdd');
 await p.click('#menuBody [data-open="lanches-1"]');await p.fill('#pObs','sem milho');await p.click('#pAdd');
 await p.click('[data-addb="bebidas-1-0"] >> nth=0');await p.click('[data-addb="bebidas-1-0"] >> nth=1');
 await p.click('[data-addb="porcoes-3"] >> nth=0');
 // 153,80 + 72,90 + 33 + 36 + 69,90 = 365,60
 ok((await p.textContent('#barT')).replace(/\u00a0/g,' ')==='R$ 365,60','total do carrinho R$ 365,60');
 await p.click('#barBtn');await p.screenshot({path:out+'carrinho.png'});
 await p.click('[data-cm="3"]');ok((await p.textContent('#barT')).replace(/\u00a0/g,' ')==='R$ 347,60','diminuir quantidade recalcula (R$ 347,60)');
 await p.click('[data-cr="3"]');ok((await p.textContent('#barT')).replace(/\u00a0/g,' ')==='R$ 329,60','remover item recalcula (R$ 329,60)');
 await p.click('#cNext');await p.click('#cNext');ok((await p.textContent('#fErr'))==='Informe seu nome','valida nome');
 await p.fill('#nome','Cliente Teste');await p.fill('#fone','19 99999-0000');await p.fill('#rua','Rua A');await p.fill('#bairro','Jardim São Marcos');await p.check('input[name=pay][value="0"]');
 await p.click('#cNext');const fe=await p.textContent('#fErr');ok(fe==='Informe a rua e o número','exige número na rua ('+fe+')');
 await p.fill('#rua','Rua A, 10');await p.click('#cNext');
 ok((await p.textContent('#rTot')).replace(/\u00a0/g,' ')==='R$ 329,60','resumo mostra o total');
 await p.screenshot({path:out+'resumo.png'});
 const href=await p.getAttribute('#cSend','href');ok(href.startsWith('https://wa.me/5519978230336?text='),'link do WhatsApp correto');
 console.log(decodeURIComponent(href.split('text=')[1]));
 await p.evaluate(()=>{const a=document.querySelector('#cSend');a.removeAttribute('target');a.addEventListener('click',e=>e.preventDefault())});
 await p.click('#cSend');await p.waitForTimeout(500);ok(await p.isVisible('#s4'),'tela de pedido enviado');
 await p.click('#ovC [data-close]');await p.reload();await p.waitForTimeout(400);ok((await p.textContent('#cartN'))==='5','carrinho salvo ao recarregar');
 await p.fill('#q','costela');await p.waitForTimeout(150);ok(await p.$$eval('#menuBody .it:not([hidden])',x=>x.length)===1,'busca "costela" acha 1 item');
 await p.fill('#q','');await p.click('#chips a[href="#c-bebidas"]');await p.waitForTimeout(900);ok(await p.$eval('#chips a.on',a=>a.textContent)==='Bebidas','chip de categoria navega');
 ok(await p.$eval('#bgv',v=>v.src.endsWith('hero-v.mp4')),'vídeo vertical no celular');
 await ctx.close();
}
ok(!errs.length,'nenhum erro de JavaScript '+errs.join(' | '));
console.log(fail?`\n${fail} FALHA(S)`:'\nTUDO OK');await b.close();process.exit(fail?1:0);
})();
