// Teste: node testes/cardapio.test.js  (com `python3 -m http.server 8765` rodando na pasta do projeto)
const {chromium,devices}=require('playwright');
const URL='http://localhost:8765/';
// Conferência independente: preços lidos das fotos do cardápio impresso
const ESPERADO={
 'Frapê Chocolate Alpino Suíço':'25,90','Frapê Napolitano':'25,90','Frapê Ovo Maltine':'26,90','Frapê Capuccino':'25,90','Frapê Chocolate':'25,90','Frapê Caramelo Salgado':'26,90','Frapê Banoffe':'26,90','Frapê Oreo':'25,90','Frapê Oreo com Menta':'26,90','Frapê Pistache':'28,90','Frapê Paçoca':'25,90',
 'Iced Coffee Latte':'18,90','Iced Coffee Latte Vanilla':'20,90','Iced Coffee Latte Alpino Suíço':'20,90','Iced Coffee Avelã':'20,90','Iced Coffee Ovo Maltine':'20,90','Iced Coffee Banoffe':'20,90','Iced Coffee Caramelo Salgado':'20,90','Iced Coffee Mocha':'20,90','Iced Coffee Nesquik':'20,90','Iced Coffee Pistache':'22,90','Citros Coffee':'21,90','Iced Tanjal Coffee':'20,90',
 'Lemonade Thailand':'20,90','ChocoMint':'20,90','Red Cream':'21,90','Iced Matcha Latte':'19,90','Iced Red Fruits':'23,90',
 'Cold Mango':'21,00','Cold Brew':'18,00','Cold Frederik Passion':'21,00','Cold Citros':'20,00','Cold Brew Americano':'21,00',
 'Latte':'15,90','Capuccino':'16,90','Expresso Black':'9,90','Expresso Doppio':'14,00','Capuccino Ovomaltine':'17,90','Mocha Frederik':'17,90','Capuccino Banoffe':'17,90','Capuccino Paçoca':'17,90','Capuccino Avelã':'17,90','Latte Caramelo':'17,90','Matcha Latte':'17,90','Latte Pistache':'19,90','Chocolate Quente':'19,90','Capuccino Bom Jesus':'17,90','Capuccino Alpino':'17,90','Café Filtrado':'9,90',
 'Matte Cranberry':'14,90','Matte Limão':'14,90','Matte Maçã Verde':'14,90','Matte Tradicional':'11,90','Matte Abacaxi com Menta':'15,90','Matte Abacaxi com Gengibre':'15,90','Matte Pêssego':'15,90','Matte Limão Siciliano':'14,90','Matte Capim Santo e Limão':'15,90','Matte Menta':'15,90','Matte Tangerina':'14,90','Matte Maracujá':'15,90',
 'Shake Proteico':'25,90','Soda Italiana':'18,90','Soda Italiana Frederik':'19,90','Red Bull Coffee':'22,90',
 'Havaí':'Consulte','Kailua':'Consulte','Bali':'Consulte','Koloa':'Consulte','Suco de Laranja Natural':'Consulte'
};
let falhas=0;const ok=(c,m)=>{if(!c){falhas++;console.log('FALHOU:',m)}};
(async()=>{
 const b=await chromium.launch();const errs=[];
 const c=await b.newContext({...devices['iPhone 13']});const p=await c.newPage();p.on('pageerror',e=>errs.push(e.message));
 await p.clock.setFixedTime(new Date('2026-12-25T13:00:00Z')); // 10h em Recife
 await p.goto(URL);await p.waitForTimeout(800);
 const lidos=await p.$$eval('.it:has(h3)',els=>els.map(e=>[e.querySelector('h3').textContent.trim(),(e.querySelector('.pr').textContent.match(/\d+,\d\d/)||[e.querySelector('.pr').textContent.trim()])[0]]));
 ok(lidos.length===Object.keys(ESPERADO).length,`itens na tela ${lidos.length} x esperados ${Object.keys(ESPERADO).length}`);
 for(const [n,v] of lidos) ok(ESPERADO[n]&&ESPERADO[n].toLowerCase()===v.toLowerCase(),`preço de ${n}: tela ${v} x cardápio ${ESPERADO[n]}`);
 ok(await p.$$eval('.cat',s=>s.length)===13,'13 categorias');
 ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'sem rolagem lateral no celular');
 ok((await p.textContent('#status')).includes('Aberto'),'status aberto às 10h');
 ok((await p.getAttribute('#wa-hero','href')).startsWith('https://wa.me/558195331875'),'link do WhatsApp');
 await p.fill('#q','pistache');await p.waitForTimeout(200);
 const vis=await p.$$eval('.it:has(h3)',e=>e.filter(x=>x.offsetParent).map(x=>x.querySelector('h3').textContent));
 ok(vis.length===4&&vis.every(t=>/pistache/i.test(t)||t==='Shake Proteico'),'busca "pistache" → '+vis.join(', '));
 await p.fill('#q','xyzabc');await p.waitForTimeout(200);ok(await p.isVisible('#none'),'mensagem de busca sem resultado');
 const c2=await b.newContext({viewport:{width:390,height:800}});const p2=await c2.newPage();
 await p2.clock.setFixedTime(new Date('2026-12-26T03:30:00Z')); // 00h30 em Recife
 await p2.goto(URL);ok((await p2.textContent('#status')).includes('Fechado'),'status fechado à 00h30');
 for(const [w,h] of [[1920,1080],[1280,720]]){
  const c3=await b.newContext({viewport:{width:w,height:h}});const p3=await c3.newPage();p3.on('pageerror',e=>errs.push(e.message));
  await p3.clock.install();await p3.goto(URL+'?tv=1');await p3.waitForTimeout(500);
  for(let pg=0;pg<2;pg++){
   const sobra=await p3.evaluate(()=>{const g=document.querySelector('.tv-grid').getBoundingClientRect().bottom;return Math.min(...[...document.querySelectorAll('.tv-col')].map(c=>g-c.lastElementChild.getBoundingClientRect().bottom))});
   ok(sobra>=0,`modo TV ${w}x${h} página ${pg+1} cabe na tela`);
   await p3.clock.runFor(15100);await p3.waitForTimeout(300);
  }
 }
 const p4=await (await b.newContext()).newPage();await p4.goto(URL);await p4.emulateMedia({media:'print'});
 ok(!(await p4.isVisible('.bar'))&&!(await p4.isVisible('.ctas')),'impressão esconde busca e botões');
 const pdf=await p4.pdf({format:'A4',preferCSSPageSize:true});const pags=(pdf.toString('latin1').match(/\/Type\s*\/Page[^s]/g)||[]).length;
 ok(pags<=4,'impressão em até 4 páginas A4 ('+pags+')');
 ok(errs.length===0,'erros de JavaScript: '+errs.join(' | '));
 await b.close();console.log(falhas?`${falhas} FALHA(S)`:'TUDO OK');process.exit(falhas?1:0);
})();
