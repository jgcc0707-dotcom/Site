/**
 * Pedido presencial pelo cardápio.
 * O cliente monta o pedido no celular e, ao finalizar, mostra a tela do pedido no balcão
 * (ou envia ao balcão pelo WhatsApp, se o número estiver configurado em data.js).
 * Não há pagamento nem envio automático para um sistema da loja — o pagamento é feito no caixa.
 */
(() => {
  'use strict';
  const D = window.NEMUI;
  const C = D.config;
  const UI = window.NemuiUI;
  if (!C.pedidoPresencial || !UI) return;
  const { esc, brl, priceHTML, all } = UI;
  const $ = (s, el = document) => el.querySelector(s);
  const KEY = 'nemui:pedido:v1';
  const params = new URLSearchParams(location.search);
  const mesaURL = (params.get('mesa') || '').replace(/[^\w-]/g, '').slice(0, 6);

  /* ---------------------------------------------------- estado */
  let bag = [];
  try {
    bag = JSON.parse(localStorage.getItem(KEY) || '[]').filter((l) => all.some((i) => i.nome === l.nome));
  } catch {
    bag = [];
  }
  const save = () => {
    try {
      localStorage.setItem(KEY, JSON.stringify(bag));
    } catch {
      /* navegação privada */
    }
    renderBar();
  };
  const unit = (l) => all.find((i) => i.nome === l.nome).preco;
  const total = () => Math.round(bag.reduce((t, l) => t + unit(l) * l.qtd, 0) * 100) / 100;
  const count = () => bag.reduce((n, l) => n + l.qtd, 0);
  const detail = (l) => [l.opcao, l.aveia && 'Leite de aveia', l.obs && `Obs.: ${l.obs}`].filter(Boolean);

  function add(line) {
    const same = bag.find((l) => l.nome === line.nome && l.opcao === line.opcao && l.aveia === line.aveia && l.obs === line.obs);
    if (same) same.qtd = Math.min(20, same.qtd + line.qtd);
    else bag.push({ ...line, id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6) });
    save();
  }

  /* ---------------------------------------------------- formulário dentro do detalhe do produto */
  function form(item) {
    const op = item.opcoes;
    return `
      <form class="order-form" data-order-form="${esc(item.nome)}" novalidate>
        ${op ? `<fieldset class="of-group" data-required>
          <legend>${esc(op.titulo)} <span class="req">obrigatório</span></legend>
          <div class="of-options">${op.itens.map((o) => `<label class="of-pill"><input type="radio" name="opcao" value="${esc(o)}"><span>${esc(o)}</span></label>`).join('')}</div>
          <p class="of-error" hidden>Escolha uma opção.</p>
        </fieldset>` : ''}
        ${item.tags.includes('leite') ? `<label class="of-check"><input type="checkbox" name="aveia"><span>Trocar por leite vegetal de aveia</span></label>` : ''}
        <label class="of-label" for="of-obs">Observação <span>(opcional)</span></label>
        <input id="of-obs" name="obs" class="of-input" maxlength="80" placeholder="${item.cat.id === 'salgadas' ? 'Ex.: sem kimchi, bem tostado…' : 'Ex.: menos gelo, sem açúcar…'}" autocomplete="off">
        <div class="of-row">
          <div class="qty" role="group" aria-label="Quantidade">
            <button type="button" data-qty="-1" aria-label="Diminuir quantidade">−</button>
            <output name="qtd" aria-live="polite">1</output>
            <button type="button" data-qty="1" aria-label="Aumentar quantidade">+</button>
          </div>
          <button type="submit" class="btn btn-dark of-submit"><span>Adicionar</span><span data-sum>${brl(item.preco)}</span></button>
        </div>
      </form>`;
  }

  document.addEventListener('click', (e) => {
    const q = e.target.closest('[data-qty]');
    if (q) {
      const f = q.closest('form');
      const out = f.querySelector('output');
      const n = Math.max(1, Math.min(20, +out.textContent + +q.dataset.qty));
      out.textContent = n;
      const item = all.find((i) => i.nome === f.dataset.orderForm);
      if (item) f.querySelector('[data-sum]').textContent = brl(item.preco * n);
    }
  });
  document.addEventListener('change', (e) => {
    const g = e.target.closest('[data-required]');
    if (g) {
      g.classList.remove('invalid');
      g.querySelector('.of-error').hidden = true;
    }
  });
  document.addEventListener('submit', (e) => {
    const f = e.target.closest('[data-order-form]');
    if (!f) return;
    e.preventDefault();
    const item = all.find((i) => i.nome === f.dataset.orderForm);
    const req = f.querySelector('[data-required]');
    const opcao = f.querySelector('input[name="opcao"]:checked')?.value || '';
    if (req && !opcao) {
      req.classList.add('invalid');
      req.querySelector('.of-error').hidden = false;
      req.scrollIntoView({ behavior: 'smooth', block: 'center' });
      req.querySelector('input').focus();
      return;
    }
    const qtd = +f.querySelector('output').textContent;
    add({ nome: item.nome, qtd, opcao, aveia: !!f.querySelector('input[name="aveia"]')?.checked, obs: f.querySelector('input[name="obs"]').value.trim() });
    UI.closeSheet();
    toast(`${qtd}× ${item.nome} no pedido`);
  });

  /* ---------------------------------------------------- barra do pedido */
  const bar = document.createElement('div');
  bar.className = 'order-bar';
  bar.hidden = true;
  bar.innerHTML = `<button type="button" data-open-bag><span class="ob-count" aria-hidden="true"></span><span>Ver meu pedido</span><span class="ob-total"></span></button>`;
  document.body.appendChild(bar);
  function renderBar() {
    const n = count();
    bar.hidden = n === 0;
    document.body.classList.toggle('has-order', n > 0);
    bar.querySelector('.ob-count').textContent = n;
    bar.querySelector('.ob-total').textContent = brl(total());
    bar.querySelector('button').setAttribute('aria-label', `Ver meu pedido: ${n} ${n === 1 ? 'item' : 'itens'}, ${brl(total())}`);
  }

  const tst = document.createElement('div');
  tst.className = 'toast';
  tst.setAttribute('role', 'status');
  document.body.appendChild(tst);
  let tt;
  function toast(msg) {
    tst.textContent = msg;
    tst.classList.add('show');
    clearTimeout(tt);
    tt = setTimeout(() => tst.classList.remove('show'), 2200);
  }

  /* ---------------------------------------------------- sacola + finalização */
  let cliente = { nome: '', mesa: mesaURL, local: 'mesa' };
  try {
    cliente = { ...cliente, nome: JSON.parse(localStorage.getItem('nemui:cliente') || '{}').nome || '', mesa: mesaURL || '' };
  } catch {
    /* sem armazenamento */
  }

  function bagHTML(err = {}) {
    if (!bag.length) {
      return `<div class="sheet-content center"><h2 id="sheet-title">Seu pedido está vazio</h2><p class="desc">Escolha algo no cardápio para começar.</p><button type="button" class="btn btn-dark" data-close>Ver cardápio</button></div>`;
    }
    return `
      <div class="sheet-content">
        <p class="eyebrow"><span lang="ja">ご注文</span> · pedido</p>
        <h2 id="sheet-title">Meu pedido</h2>
        <ul class="bag">${bag
          .map(
            (l) => `<li>
            <div class="bag-top"><span class="bag-name">${esc(l.nome)}</span><span class="bag-price">${brl(unit(l) * l.qtd)}</span></div>
            ${detail(l).length ? `<p class="bag-detail">${detail(l).map(esc).join(' · ')}</p>` : ''}
            <div class="bag-actions">
              <div class="qty sm" role="group" aria-label="Quantidade de ${esc(l.nome)}">
                <button type="button" data-line-qty="-1" data-id="${l.id}" aria-label="Diminuir">−</button>
                <output>${l.qtd}</output>
                <button type="button" data-line-qty="1" data-id="${l.id}" aria-label="Aumentar">+</button>
              </div>
              <button type="button" class="bag-remove" data-remove="${l.id}">Remover</button>
            </div>
          </li>`,
          )
          .join('')}</ul>
        <div class="bag-total"><span>Total</span><span>${brl(total())}</span></div>

        <form class="checkout" data-checkout novalidate>
          <fieldset class="ck-where">
            <legend>Onde você está?</legend>
            <label class="of-pill"><input type="radio" name="local" value="mesa" ${cliente.local === 'mesa' ? 'checked' : ''}><span>Na mesa</span></label>
            <label class="of-pill"><input type="radio" name="local" value="viagem" ${cliente.local === 'viagem' ? 'checked' : ''}><span>Para levar</span></label>
          </fieldset>
          <div class="ck-grid">
            <div>
              <label class="of-label" for="ck-nome">Seu nome</label>
              <input id="ck-nome" name="nome" class="of-input ${err.nome ? 'invalid' : ''}" value="${esc(cliente.nome)}" autocomplete="given-name" maxlength="40" aria-invalid="${!!err.nome}" ${err.nome ? 'aria-describedby="e-nome"' : ''}>
              ${err.nome ? `<p class="of-error" id="e-nome">${err.nome}</p>` : ''}
            </div>
            <div class="ck-mesa" ${cliente.local === 'viagem' ? 'hidden' : ''}>
              <label class="of-label" for="ck-mesa">Mesa <span>(opcional)</span></label>
              <input id="ck-mesa" name="mesa" class="of-input" value="${esc(cliente.mesa)}" inputmode="numeric" maxlength="6">
            </div>
          </div>
          <p class="ck-note">${esc(C.pagamento)}</p>
          <button type="submit" class="btn btn-dark ck-submit">Finalizar pedido</button>
          <button type="button" class="btn-text" data-close>+ Continuar escolhendo</button>
        </form>
      </div>`;
  }

  function openBag(err) {
    UI.showSheet(bagHTML(err));
  }

  const code = () => {
    const a = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
    return a[Math.floor(Math.random() * a.length)] + String(Math.floor(Math.random() * 90) + 10);
  };

  function message(ref) {
    const L = [`*Pedido no salão — ${C.nome}*`, `Código: ${ref}`, cliente.local === 'viagem' ? 'Para levar' : cliente.mesa ? `Mesa ${cliente.mesa}` : 'No salão', `Nome: ${cliente.nome}`, ''];
    bag.forEach((l) => {
      L.push(`${l.qtd}x ${l.nome} — ${brl(unit(l) * l.qtd)}`);
      detail(l).forEach((d) => L.push(`   • ${d}`));
    });
    L.push('', `*Total: ${brl(total())}*`);
    return L.join('\n');
  }

  function confirmHTML(ref) {
    const wa = C.whatsapp ? `https://wa.me/${C.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(message(ref))}` : '';
    return `
      <div class="sheet-content ticket">
        <p class="eyebrow"><span lang="ja">ありがとう</span> · obrigado</p>
        <h2 id="sheet-title">${wa ? 'Envie ou mostre no balcão' : 'Mostre esta tela no balcão'}</h2>
        <div class="ticket-card">
          <div class="ticket-head">
            <div><span class="ticket-label">Código</span><span class="ticket-code">${ref}</span></div>
            <div class="ticket-where"><span class="ticket-label">${cliente.local === 'viagem' ? 'Para levar' : 'Mesa'}</span><span class="ticket-mesa">${cliente.local === 'viagem' ? '—' : esc(cliente.mesa || '—')}</span></div>
          </div>
          <p class="ticket-name">${esc(cliente.nome)}</p>
          <ul class="ticket-items">${bag.map((l) => `<li><span><b>${l.qtd}×</b> ${esc(l.nome)}${detail(l).length ? `<small>${detail(l).map(esc).join(' · ')}</small>` : ''}</span><span>${brl(unit(l) * l.qtd)}</span></li>`).join('')}</ul>
          <div class="ticket-total"><span>Total</span><span>${brl(total())}</span></div>
        </div>
        <p class="ck-note">${esc(C.pagamento)} O pedido só é preparado depois de confirmado no balcão.</p>
        ${wa ? `<a class="btn btn-dark" href="${wa}" target="_blank" rel="noopener noreferrer">Enviar para o balcão pelo WhatsApp</a>` : ''}
        <button type="button" class="btn btn-line" data-new-order>Novo pedido</button>
      </div>`;
  }

  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-open-bag]')) openBag();
    const lq = e.target.closest('[data-line-qty]');
    if (lq) {
      const l = bag.find((x) => x.id === lq.dataset.id);
      if (l) {
        l.qtd = Math.max(1, Math.min(20, l.qtd + +lq.dataset.lineQty));
        save();
        keepForm();
        openBag();
        $(`[data-line-qty="${lq.dataset.lineQty}"][data-id="${l.id}"]`)?.focus();
      }
    }
    const rm = e.target.closest('[data-remove]');
    if (rm) {
      const idx = bag.findIndex((x) => x.id === rm.dataset.remove);
      const [removed] = bag.splice(idx, 1);
      save();
      keepForm();
      openBag();
      toast(`${removed.nome} removido`);
    }
    if (e.target.closest('[data-new-order]')) {
      bag = [];
      save();
      UI.closeSheet();
    }
  });
  document.addEventListener('change', (e) => {
    if (e.target.name === 'local' && e.target.closest('[data-checkout]')) {
      cliente.local = e.target.value;
      $('.ck-mesa').hidden = cliente.local === 'viagem';
    }
  });
  function keepForm() {
    const f = $('[data-checkout]');
    if (!f) return;
    cliente.nome = f.nome.value;
    if (f.mesa) cliente.mesa = f.mesa.value;
  }
  document.addEventListener('submit', (e) => {
    const f = e.target.closest('[data-checkout]');
    if (!f) return;
    e.preventDefault();
    keepForm();
    cliente.nome = cliente.nome.trim();
    cliente.mesa = cliente.mesa.replace(/[^\w-]/g, '');
    if (cliente.nome.length < 2) {
      openBag({ nome: 'Informe seu nome para chamarmos você.' });
      $('#ck-nome').focus();
      return;
    }
    try {
      localStorage.setItem('nemui:cliente', JSON.stringify({ nome: cliente.nome }));
    } catch {
      /* sem armazenamento */
    }
    tst.classList.remove('show');
    UI.showSheet(confirmHTML(code()));
  });

  window.NemuiOrder = { enabled: true, form };
  renderBar();
})();
