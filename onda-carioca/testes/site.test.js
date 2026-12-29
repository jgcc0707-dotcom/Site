// Teste rápido: node testes/site.test.js (com servidor em http://localhost:8767)
const { chromium } = require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext();await ctx.route(/wa\.me/,r=>r.abort());
await ctx.clock.install({time:new Date('2026-12-29T12:00:00')});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto('http://localhost:8767/');let ok=true;const t=(c,m)=>{console.log((c?'ok   ':'FALHA ')+m);ok=ok&&c;};
t(await p.$$eval('.room',e=>e.length)===3,'3 quartos');
t(await p.evaluate(()=>{const s=[...document.querySelectorAll('img[src^="img/"]')].map(i=>i.getAttribute('src'));return new Set(s).size===s.length}),'nenhuma foto repetida');
await p.click('#send');t(await p.$$eval('.f.bad',e=>e.length)===3,'validação bloqueia envio vazio');
await p.fill('#in','2027-01-10');await p.dispatchEvent('#in','change');await p.fill('#out','2027-01-12');await p.fill('#nome','Ana');await p.selectOption('#room','casal');
t(await p.isDisabled('[data-s=ch][data-d="1"]'),'capacidade do quarto casal limita hóspedes');
await p.click('#send');const h=decodeURIComponent(await p.getAttribute('#send','href'));
t(h.startsWith('https://wa.me/5522998165037?text='),'link do WhatsApp com número oficial');
t(h.includes('Entrada: 10/01/2027')&&h.includes('Saída: 12/01/2027 (2 noites)')&&h.includes('Quarto: Quarto Casal'),'mensagem organizada');
t(errs.length===0,'sem erros de JavaScript');console.log(ok?'TUDO OK':'HÁ FALHAS');await b.close();process.exit(ok?0:1);})();
