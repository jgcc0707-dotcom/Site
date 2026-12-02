const { chromium, devices } = require('playwright');
const S = require('path').join(__dirname, 'capturas') + '/'; require('fs').mkdirSync(S, { recursive: true });
const BASE = process.env.BASE_URL || 'http://localhost:4173/';
const txt = (s) => s.replace(/ /g, ' ');
let step = 0;
const shot = (p, n) => p.screenshot({ path: `${S}${String(++step).padStart(2, '0')}-${n}.png` });
const assert = (c, m) => { if (!c) { console.log('✗ FALHOU:', m); process.exitCode = 1; } else console.log('✓', m); };

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ ...devices['iPhone 13'] });
  await ctx.addInitScript(() => { window.__opened = []; window.open = (u) => { window.__opened.push(u); return null; }; });
  const p = await ctx.newPage();
  const errs = []; p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => m.type() === 'error' && !m.text().includes('maps') && errs.push(m.text()));

  await p.goto(BASE, { waitUntil: 'networkidle' });
  await shot(p, 'home');
  assert(await p.getByRole('heading', { level: 1 }).isVisible(), 'home carregou');
  await p.getByRole('link', { name: /Fazer meu pedido/i }).first().click();
  await p.waitForTimeout(600);
  assert((await p.locator('main section[id] li').count()) === 97, 'cardápio com 97 itens');
  await shot(p, 'cardapio');

  // pizza: tentar sem tamanho
  await p.getByRole('button', { name: /^Marguerita, número 02/ }).click();
  await p.waitForTimeout(400);
  let d = p.getByRole('dialog');
  await d.getByRole('button', { name: /^Adicionar/ }).click();
  await p.waitForTimeout(400);
  assert(await d.getByText('Selecione uma opção para continuar').isVisible(), 'exige tamanho');
  await d.getByText('Grande', { exact: true }).click();
  await d.getByRole('button', { name: 'Aumentar quantidade' }).click();
  await shot(p, 'pizza');
  await d.getByRole('button', { name: /^Adicionar/ }).click();
  await p.waitForTimeout(500);

  // bebida com opção
  await p.getByRole('button', { name: /^Coca-Cola 2 L/ }).click();
  await p.waitForTimeout(400);
  d = p.getByRole('dialog');
  await d.getByText('Zero Açúcar', { exact: true }).click();
  await d.getByRole('button', { name: /^Adicionar/ }).click();
  await p.waitForTimeout(500);

  await p.locator('button.btn-primary', { hasText: 'Ver pedido' }).click();
  await p.waitForTimeout(500);
  let c = p.getByRole('dialog', { name: 'Seu pedido' });
  assert(txt(await c.innerText()).includes('R$ 136,98'), 'subtotal 2×59,99 + 17 = 136,98');
  await shot(p, 'carrinho');

  // editar pizza para Broto
  await c.getByRole('button', { name: /Editar Pizza Marguerita/ }).click();
  await p.waitForTimeout(500);
  d = p.getByRole('dialog', { name: 'Marguerita' });
  await d.getByText('Broto', { exact: true }).click();
  await d.getByRole('button', { name: /^Salvar/ }).click();
  await p.waitForTimeout(500);
  assert(txt(await c.innerText()).includes('R$ 102,98'), 'edição: 2×42,99 + 17 = 102,98');

  // remover e desfazer
  await c.getByRole('button', { name: /Remover Coca-Cola/ }).click();
  await p.waitForTimeout(300);
  assert(txt(await c.innerText()).includes('R$ 85,98'), 'remoção: 85,98');
  await p.getByRole('button', { name: 'Desfazer' }).click();
  await p.waitForTimeout(300);
  assert(txt(await c.innerText()).includes('R$ 102,98'), 'desfazer remoção');

  // checkout com validação
  await c.getByRole('button', { name: 'Finalizar pedido' }).click();
  await p.waitForTimeout(400);
  await c.getByRole('button', { name: /Enviar pedido pelo WhatsApp/ }).click();
  await p.waitForTimeout(300);
  const ct = await c.innerText();
  assert(ct.includes('Informe seu nome') && ct.includes('Informe a rua') && ct.includes('Informe o bairro'), 'validação dos campos');
  await shot(p, 'checkout-erros');
  await c.getByLabel('Nome').fill('Cliente Teste');
  await c.getByLabel('Telefone (WhatsApp)').fill('18999990000');
  await c.getByRole('radio', { name: /Retirada/ }).click();
  await c.getByRole('button', { name: /Enviar pedido pelo WhatsApp/ }).click();
  await p.waitForTimeout(500);
  let url = await p.evaluate(() => window.__opened.at(-1));
  assert(url && url.startsWith('https://wa.me/551839083800?text='), 'abre wa.me da Brasita');
  let msg = decodeURIComponent(url.split('text=')[1]);
  console.log('--- mensagem 1 ---\n' + txt(msg));
  assert(txt(msg).includes('*Total: R$ 102,98*') && msg.includes('Retirada no local') && msg.includes('a combinar'), 'mensagem de retirada correta');
  await shot(p, 'enviado');
  await p.getByRole('button', { name: /limpar o pedido/ }).click();
  await p.waitForTimeout(400);

  // ---------------- painel
  await p.goto(BASE + '#/admin', { waitUntil: 'networkidle' });
  await p.waitForTimeout(500);
  await shot(p, 'admin');
  assert(await p.getByText('Modo local de prévia').isVisible(), 'painel exibe aviso do modo local');
  // tamanho grande com 2 sabores
  await p.getByRole('link', { name: 'Tamanhos' }).click();
  await p.getByRole('button', { name: 'Editar Grande' }).click();
  await p.getByLabel('Máximo de sabores').fill('2');
  await p.getByRole('button', { name: 'Salvar', exact: true }).click();
  await p.waitForTimeout(400);
  // borda
  await p.getByRole('link', { name: 'Bordas' }).click();
  await p.getByRole('button', { name: 'Adicionar' }).click();
  await p.getByLabel('Nome').fill('Catupiry');
  await p.locator('#be-grande').fill('12,00'); await p.locator('#be-grande').blur();
  await p.getByRole('button', { name: 'Salvar', exact: true }).click();
  await p.waitForTimeout(400);
  // adicional
  await p.getByRole('link', { name: 'Adicionais' }).click();
  await p.getByRole('button', { name: 'Adicionar' }).click();
  await p.getByLabel('Nome').fill('Bacon');
  await p.locator('#xe-price').fill('7'); await p.locator('#xe-price').blur();
  await p.getByRole('button', { name: 'Salvar', exact: true }).click();
  await p.waitForTimeout(400);
  // entrega e pagamento
  await p.getByRole('link', { name: 'Entrega e pagamento' }).click();
  await p.getByText('Valor fixo').click();
  await p.locator('#dl-fee').fill('8'); await p.locator('#dl-fee').blur();
  for (const m of ['Pix', 'Dinheiro']) { await p.locator('#dl-new').fill(m); await p.getByRole('button', { name: 'Adicionar', exact: true }).click(); }
  await p.locator('#dl-cash').selectOption('Dinheiro');
  await p.getByRole('button', { name: 'Salvar alterações' }).click();
  await p.waitForTimeout(500);
  await shot(p, 'admin-entrega');
  // desativar produto
  await p.getByRole('link', { name: 'Produtos' }).click();
  await p.locator('#ap-q').fill('Split');
  await p.getByRole('button', { name: /Editar Split/ }).click();
  await p.getByText('Ativo no cardápio').click();
  await p.getByRole('button', { name: 'Salvar produto' }).click();
  await p.waitForTimeout(500);
  await p.getByRole('link', { name: 'Visão geral' }).click();
  await p.waitForTimeout(300);
  await shot(p, 'admin-visao');

  // ---------------- site com as novas regras
  await p.goto(BASE + '#/cardapio', { waitUntil: 'networkidle' });
  await p.waitForTimeout(500);
  assert((await p.locator('main section[id] li').count()) === 96, 'produto desativado sumiu (96)');
  await p.getByRole('button', { name: /^Marguerita, número 02/ }).click();
  await p.waitForTimeout(400);
  d = p.getByRole('dialog');
  await d.getByText('Grande', { exact: true }).click();
  await d.locator('#busca-sabor').fill('lombo prime');
  await d.getByRole('button', { name: /Lombo Prime/ }).click();
  await d.getByText('Catupiry', { exact: true }).click();
  await d.getByText('Bacon', { exact: true }).click();
  await shot(p, 'meio-a-meio');
  assert(txt(await d.innerText()).includes('R$ 93,99'), 'meio a meio: maior (74,99) + borda 12 + bacon 7 = 93,99');
  await d.getByRole('button', { name: /^Adicionar/ }).click();
  await p.waitForTimeout(500);
  await p.locator('button.btn-primary', { hasText: 'Ver pedido' }).click();
  await p.waitForTimeout(400);
  c = p.getByRole('dialog', { name: 'Seu pedido' });
  await c.getByRole('button', { name: 'Finalizar pedido' }).click();
  await p.waitForTimeout(400);
  await c.getByRole('radio', { name: /Entrega/ }).click();
  await c.getByLabel('Rua').fill('Rua Exemplo');
  await c.getByLabel('Número').fill('100');
  await c.getByLabel('Bairro').fill('Centro');
  await c.getByLabel('Complemento').fill('Casa 2');
  await c.getByRole('radio', { name: 'Dinheiro' }).click();
  await c.getByLabel('Troco para quanto?').fill('50');
  await c.getByRole('button', { name: /Enviar pedido pelo WhatsApp/ }).click();
  await p.waitForTimeout(300);
  assert(txt(await c.innerText()).includes('O valor para troco deve ser maior que R$ 101,99'), 'troco menor que total é recusado');
  await c.getByLabel('Troco para quanto?').fill('150');
  await shot(p, 'checkout-entrega');
  await c.getByRole('button', { name: /Enviar pedido pelo WhatsApp/ }).click();
  await p.waitForTimeout(500);
  url = await p.evaluate(() => window.__opened.at(-1));
  msg = decodeURIComponent(url.split('text=')[1]);
  console.log('--- mensagem 2 ---\n' + txt(msg));
  assert(msg.includes('½ Marguerita (nº 02) + ½ Lombo Prime (nº 54)') || msg.includes('½ Marguerita (nº 02) + ½ Lombo Prime'), 'sabores na mensagem');
  assert(txt(msg).includes('Taxa de entrega: R$ 8,00') && txt(msg).includes('*Total: R$ 101,99*') && txt(msg).includes('*Troco para:* R$ 150,00 (troco de R$ 48,01)'), 'taxa, total e troco corretos');

  console.log('overflow:', await p.evaluate(() => document.documentElement.scrollWidth - innerWidth), 'erros:', errs);
  await b.close();
})();
