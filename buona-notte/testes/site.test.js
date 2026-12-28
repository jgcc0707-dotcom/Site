// Teste do site Buona Notte: rode `python3 -m http.server 8766` dentro de buona-notte/ e depois `node testes/site.test.js`
const { chromium, devices } = require('playwright');
const URL = 'http://localhost:8766/';
const OUT = process.env.SHOTS || null;
let falhas = 0;
const ok = (c, m) => { console.log((c ? 'ok   ' : 'FALHOU ') + m); if (!c) falhas++; };
(async () => {
  const b = await chromium.launch();
  const errs = [];
  const ctx = await b.newContext({ ...devices['iPhone 13'] });
  await ctx.clock.install({ time: new Date('2026-12-28T12:00:00-03:00') });
  const p = await ctx.newPage();
  await ctx.route(/wa\.me|google\.com\/maps|airbnb/, r => r.abort());
  p.on('pageerror', e => errs.push(e.message));
  p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto(URL); await p.waitForLoadState('networkidle');
  const imgs = await p.$$eval('img', a => a.filter(i => i.complete && i.naturalWidth === 0 && !i.loading).length);
  ok(imgs === 0, 'imagens carregam');
  ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'sem rolagem lateral no celular');
  ok((await p.textContent('.demo')).includes('Modelo de demonstração'), 'faixa de demonstração');
  ok((await p.$$('.room')).length === 4, '4 quartos');
  ok((await p.$$eval('.room .tag', a => a.every(t => t.textContent === 'Banheiro compartilhado'))), 'banheiro compartilhado visível em todos');
  ok((await p.$$('#amen li')).length === 13, '13 comodidades');
  ok(await p.getAttribute('#entrada', 'min') === '2026-12-28', 'entrada mínima = hoje');
  // validação
  await p.click('#enviar');
  ok((await p.textContent('#e-nome')).length > 0 && (await p.textContent('#e-quarto')).length > 0, 'campos obrigatórios bloqueiam envio');
  ok(await p.getAttribute('#enviar', 'href') === '#', 'sem link enquanto inválido');
  // consultar quarto grupo
  await p.click('[data-pick="grupo"]'); await p.waitForTimeout(900);
  ok(await p.isChecked('#q-grupo'), 'botão do quarto seleciona Quarto Grupo');
  ok(await p.evaluate(() => document.activeElement.id) === 'nome', 'foco vai para o nome');
  await p.fill('#nome', 'Ana Teste');
  await p.fill('#entrada', '2027-01-10');
  ok(await p.getAttribute('#saida', 'min') === '2027-01-11', 'saída mínima = entrada + 1');
  await p.fill('#saida', '2027-01-10');
  ok(await p.inputValue('#saida') === '2027-01-11', 'saída igual à entrada é corrigida para o dia seguinte');
  await p.fill('#saida', '2027-01-13');
  for (let i = 0; i < 5; i++) await p.click('#mais', { force: true });
  ok(await p.inputValue('#hospedes') === '4', 'hóspedes limitados a 4 no Grupo');
  ok((await p.textContent('#sum')).includes('3 noites'), 'resumo mostra 3 noites');
  const href = await p.getAttribute('#enviar', 'href');
  const msg = decodeURIComponent(href.split('text=')[1]);
  ok(href.startsWith('https://wa.me/5511944551971?text='), 'link do WhatsApp com o número oficial');
  ok(msg === 'Olá! Gostaria de consultar a disponibilidade para uma reserva no Hostel Buona Notte.\n\nNome: Ana Teste\nEntrada: 10/01/2027\nSaída: 13/01/2027\nHóspedes: 4\nQuarto: Quarto Grupo\n\nPoderiam me informar a disponibilidade e os valores?', 'mensagem no formato pedido');
  // troca para casal: hóspedes caem para 2
  await p.check('#q-casal', { force: true });
  ok(await p.inputValue('#hospedes') === '2', 'trocar para Casal ajusta hóspedes para 2');
  ok(decodeURIComponent((await p.getAttribute('#enviar', 'href')).split('text=')[1]).includes('Quarto: Quarto Casal'), 'mensagem acompanha o quarto');
  // entrada no passado
  await p.fill('#entrada', '2026-12-01'); await p.click('#enviar');
  ok((await p.textContent('#e-entrada')).includes('antes de hoje'), 'entrada no passado é recusada');
  // lightbox
  await p.click('#gal button >> nth=2'); await p.waitForTimeout(400);
  ok(await p.evaluate(() => document.getElementById('lb').open), 'galeria amplia a foto');
  await p.keyboard.press('ArrowRight');
  ok((await p.textContent('#lbN')) === '4 de 12', 'seta avança a foto');
  await p.keyboard.press('Escape');
  // menu
  await p.click('#menuB'); await p.waitForTimeout(600);
  ok(await p.evaluate(() => document.getElementById('mnav').classList.contains('open')), 'menu abre no celular');
  await p.click('#mnav a[href="#localizacao"]'); await p.waitForTimeout(900);
  ok(!(await p.evaluate(() => document.getElementById('mnav').classList.contains('open'))), 'menu fecha ao navegar');
  ok((await p.getAttribute('#maps', 'href')).includes('Jo%C3%A3o%20Batista%20de%20Lacerda%2C%20240'), 'Google Maps com o endereço');
  ok(errs.length === 0, 'sem erros de JavaScript ' + errs.join(' | '));
  if (OUT) {
    const sh = await ctx.newPage(); await sh.goto(URL); await sh.waitForTimeout(1200);
    await sh.evaluate(() => document.querySelectorAll('.rv').forEach(e => e.classList.add('in')));
    await sh.screenshot({ path: OUT + 'm-hero.png' });
    for (const id of ['reservar', 'quartos', 'estrutura', 'avaliacoes', 'localizacao', 'informacoes', 'final']) {
      await sh.evaluate(i => document.getElementById(i).scrollIntoView(), id); await sh.waitForTimeout(700);
      await sh.screenshot({ path: OUT + 'm-' + id + '.png' });
    }
    for (const [w, h] of [[1440, 900], [768, 1024]]) {
      const d = await (await b.newContext({ viewport: { width: w, height: h } })).newPage();
      await d.goto(URL); await d.waitForTimeout(1200);
      await d.evaluate(() => document.querySelectorAll('.rv').forEach(e => e.classList.add('in')));
      ok(await d.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `sem rolagem lateral em ${w}px`);
      await d.screenshot({ path: OUT + `d${w}-full.png`, fullPage: true });
    }
  }
  await b.close();
  console.log(falhas ? `${falhas} FALHA(S)` : 'TUDO OK');
  process.exit(falhas ? 1 : 0);
})();
