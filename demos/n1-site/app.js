(() => {
  'use strict';
  const D = window.N1;
  const C = D.config;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const norm = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const brl = (n) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wa = (C.whatsapp || '').replace(/\D/g, '');
  const ig = (C.instagram || '').replace(/^@/, '');
  const img = (f) => `img/${f}.webp`;

  const allItems = D.categorias.flatMap((c) => c.grupos.flatMap((g) => g.itens.map((i) => ({ ...i, cat: c.id, catNome: c.nome, grupo: g.titulo }))));
  const keyOf = (i) => `${i.cat}::${i.grupo}::${i.nome}::${i.desc}`;
  allItems.forEach((i) => (i.key = keyOf(i)));
  const byKey = Object.fromEntries(allItems.map((i) => [i.key, i]));
  const count = (id) => D.categorias.find((c) => c.id === id).grupos.reduce((n, g) => n + g.itens.length, 0);

  /* ------------------------------------------------ navegação */
  const nav = $('.nav');
  const burger = $('#burger');
  const links = $('#nav-links');
  burger.addEventListener('click', () => {
    const open = burger.getAttribute('aria-expanded') !== 'true';
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    links.classList.toggle('open', open);
    nav.classList.add('solid');
  });
  links.addEventListener('click', (e) => {
    if (e.target.closest('a')) {
      burger.setAttribute('aria-expanded', 'false');
      links.classList.remove('open');
    }
  });
  const onScroll = () => {
    nav.classList.toggle('solid', scrollY > 40 || links.classList.contains('open'));
    $('#fab-top').classList.toggle('show', scrollY > 900);
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  $('#fab-top').addEventListener('click', () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));
  $('[data-count="pizzas"]').textContent = count('pizzas') + count('pizzas-doces');

  /* ------------------------------------------------ diferenciais */
  const dif = [
    { t: 'Rodízio de pizzas', s: `${D.rodizio.salgadas.length} sabores salgados e ${D.rodizio.doces.length} doces`, f: 'pizza-3', go: 'rodizio' },
    { t: 'Variedade de sabores', s: `${count('pizzas')} pizzas salgadas no cardápio`, f: 'calabresa', go: 'pizzas' },
    { t: 'Pratos executivos', s: 'Carne bovina ou frango', f: 'parmegiana', go: 'executivos' },
    { t: 'Pizzas doces', s: `${count('pizzas-doces')} sabores`, f: 'kitkat', go: 'pizzas-doces' },
    { t: 'Bebidas e coquetéis', s: 'Chopp, vinhos, sucos e drinks', f: 'drinks-bar', go: 'coqueteis' },
  ];
  $('#dif').innerHTML = dif
    .map((d) => `<li class="rv"><a class="dif-card" href="#cardapio" data-go="${d.go}"><img src="${img(d.f)}" alt="" loading="lazy"><span class="tag-ilus">Imagem ilustrativa</span><span class="dif-body"><b>${esc(d.t)}</b><span>${esc(d.s)}</span><i>Ver no cardápio →</i></span></a></li>`)
    .join('');

  /* ------------------------------------------------ cardápio */
  const tabs = [{ id: 'rodizio', nome: 'Rodízio de pizzas' }, ...D.categorias.map((c) => ({ id: c.id, nome: c.nome }))];
  let active = 'rodizio';
  let term = '';

  $('#tabs').innerHTML = tabs.map((t, k) => `<button class="tab" role="tab" type="button" id="tab-${t.id}" aria-controls="panel-${t.id}" aria-selected="${k === 0}" tabindex="${k === 0 ? 0 : -1}" data-tab="${t.id}">${esc(t.nome)}</button>`).join('');

  const hl = (text) => {
    if (!term) return esc(text);
    const n = norm(text);
    let out = '';
    let i = 0;
    let k = n.indexOf(term);
    while (k !== -1) {
      out += esc(text.slice(i, k)) + `<mark>${esc(text.slice(k, k + term.length))}</mark>`;
      i = k + term.length;
      k = n.indexOf(term, i);
    }
    return out + esc(text.slice(i));
  };
  const priceHTML = (p) => (p != null ? `<span class="price">${brl(p)}</span>` : '');
  const photoHTML = (i, cls) =>
    i.foto
      ? `<div class="${cls}"><img src="${img(i.foto)}" alt="${esc(i.nome)} (imagem ilustrativa)" loading="lazy"><span class="tag-ilus">Ilustrativa</span></div>`
      : '';

  function card(i) {
    return `<article class="card">
      <div class="card-ph">${i.foto ? `<img src="${img(i.foto)}" alt="${esc(i.nome)} (imagem ilustrativa)" loading="lazy"><span class="tag-ilus">Imagem ilustrativa</span>` : `<div class="card-mono" aria-hidden="true"><span>${esc(i.nome)}</span></div>`}</div>
      <div class="card-body"><h4>${hl(i.nome)}</h4>${i.desc ? `<p>${hl(i.desc)}</p>` : ''}
        <div class="card-foot">${priceHTML(i.preco) || '<span></span>'}<button type="button" class="add" data-add="${esc(i.key)}" aria-label="Adicionar ${esc(i.nome)} ao pedido">+ Adicionar</button></div>
      </div></article>`;
  }
  function row(i) {
    return `<li class="row">${photoHTML(i, 'row-ph')}<div class="row-info"><h4>${hl(i.nome)}</h4>${i.desc ? `<p>${hl(i.desc)}</p>` : ''}</div>${priceHTML(i.preco)}<button type="button" class="add add-sm" data-add="${esc(i.key)}" aria-label="Adicionar ${esc(i.nome)} ao pedido">+</button></li>`;
  }

  function rodizioPanel() {
    const s = D.rodizio.salgadas.filter((x) => !term || norm(x).includes(term));
    const d = D.rodizio.doces.filter((x) => !term || norm(x).includes(term));
    if (term && !s.length && !d.length && !norm('rodizio de pizzas').includes(term)) return '';
    return `<section class="panel" role="tabpanel" id="panel-rodizio" aria-labelledby="tab-rodizio">
      <div class="panel-head"><h3>Rodízio de pizzas</h3><p>${D.rodizio.salgadas.length} salgadas · ${D.rodizio.doces.length} doces</p></div>
      <div class="rod">
        ${s.length ? `<div class="rod-card"><img class="bg" src="${img('pizza-3')}" alt="" loading="lazy"><h4><small>Salgadas</small>Sabores do rodízio</h4><ul class="flavors">${s.map((x) => `<li>${hl(x)}</li>`).join('')}</ul></div>` : ''}
        ${d.length ? `<div class="rod-card doce"><img class="bg" src="${img('nutella')}" alt="" loading="lazy"><h4><small>Doces</small>Para fechar a noite</h4><ul class="flavors">${d.map((x) => `<li>${hl(x)}</li>`).join('')}</ul></div>` : ''}
      </div>
      ${wa ? `<a class="btn btn-green rod-cta" target="_blank" rel="noopener noreferrer" href="https://wa.me/${wa}?text=${encodeURIComponent('Olá, Nº 1! Gostaria de informações sobre o rodízio de pizzas.')}">Consultar o rodízio no WhatsApp</a>` : ''}
    </section>`;
  }

  function catPanel(c) {
    let n = 0;
    const groups = c.grupos
      .map((g) => {
        const its = g.itens.map((i) => byKey[keyOf({ ...i, cat: c.id, grupo: g.titulo })]).filter((i) => !term || norm(`${i.nome} ${i.desc}`).includes(term));
        n += its.length;
        if (!its.length) return '';
        const head = g.titulo ? `<p class="grp">${esc(g.titulo)}</p>` : '';
        return c.layout === 'cards' ? `${head}<div class="cards">${its.map(card).join('')}</div>` : `${head}<ul class="list">${its.map(row).join('')}</ul>`;
      })
      .join('');
    if (!n) return '';
    return `<section class="panel" role="tabpanel" id="panel-${c.id}" aria-labelledby="tab-${c.id}">
      <div class="panel-head"><h3>${esc(c.nome)}</h3><p>${c.nota ? `${esc(c.nota)} · ` : ''}${n} ${n === 1 ? 'item' : 'itens'}</p></div>${groups}</section>`;
  }

  function render() {
    const html = [rodizioPanel(), ...D.categorias.map(catPanel)].join('');
    $('#panels').innerHTML = html || `<p class="empty">Nenhum item encontrado para “${esc($('#busca').value.trim())}”.</p>`;
    const visible = $$('.panel').map((p) => p.id.replace('panel-', ''));
    $$('.tab').forEach((t) => (t.hidden = !visible.includes(t.dataset.tab)));
    if (term) {
      $$('.panel').forEach((p) => (p.hidden = false));
      const n = $$('.panel .card, .panel .row').length + $$('#panel-rodizio .flavors li').length;
      $('#search-info').hidden = false;
      $('#search-info').textContent = n ? `${n} ${n === 1 ? 'resultado' : 'resultados'} para “${$('#busca').value.trim()}”` : '';
    } else {
      $('#search-info').hidden = true;
      show(active, false);
    }
    syncAdded();
  }

  function show(id, scroll = true, focus = false) {
    if (term) {
      const el = $(`#panel-${id}`);
      if (el) scrollTo({ top: el.getBoundingClientRect().top + scrollY - barOffset(), behavior: reduce ? 'auto' : 'smooth' });
      return;
    }
    active = id;
    $$('.tab').forEach((t) => {
      const on = t.dataset.tab === id;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      if (on) {
        const bar = t.parentElement;
        bar.scrollTo({ left: t.offsetLeft - (bar.clientWidth - t.offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' });
        if (focus) t.focus();
      }
    });
    $$('.panel').forEach((p) => {
      const on = p.id === `panel-${id}`;
      p.hidden = !on;
      if (on && !reduce) {
        p.classList.remove('in');
        void p.offsetWidth;
        p.classList.add('in');
      }
    });
    if (scroll) {
      const top = $('#cardapio').getBoundingClientRect().top + scrollY + $('#cardapio .sec-head').offsetHeight;
      if (scrollY > top + 10 || scroll === 'force') scrollTo({ top: top - 60, behavior: reduce ? 'auto' : 'smooth' });
    }
  }
  const barOffset = () => (innerWidth <= 860 ? 64 : 76) + $('#menu-bar').offsetHeight + 8;

  $('#tabs').addEventListener('click', (e) => {
    const t = e.target.closest('[data-tab]');
    if (t) show(t.dataset.tab);
  });
  $('#tabs').addEventListener('keydown', (e) => {
    const ids = $$('.tab').filter((t) => !t.hidden).map((t) => t.dataset.tab);
    const k = ids.indexOf(active);
    const m = { ArrowRight: k + 1, ArrowLeft: k - 1, Home: 0, End: ids.length - 1 };
    if (e.key in m) {
      e.preventDefault();
      show(ids[(m[e.key] + ids.length) % ids.length], false, true);
    }
  });
  let tmr;
  $('#busca').addEventListener('input', (e) => {
    $('#busca-x').hidden = !e.target.value;
    clearTimeout(tmr);
    tmr = setTimeout(() => {
      term = norm(e.target.value.trim());
      render();
    }, 120);
  });
  $('#busca-x').addEventListener('click', () => {
    $('#busca').value = '';
    $('#busca-x').hidden = true;
    term = '';
    render();
    $('#busca').focus();
  });
  document.addEventListener('click', (e) => {
    const g = e.target.closest('[data-go]');
    if (g) {
      e.preventDefault();
      if (term) $('#busca-x').click();
      show(g.dataset.go, 'force');
    }
  });

  /* ------------------------------------------------ pedido */
  const KEY = 'n1:pedido:v1';
  let order = [];
  try {
    order = (JSON.parse(localStorage.getItem(KEY) || '[]') || []).filter((l) => byKey[l.key]);
  } catch {
    order = [];
  }
  const save = () => {
    try {
      localStorage.setItem(KEY, JSON.stringify(order));
    } catch {
      /* sem armazenamento */
    }
    bar();
    syncAdded();
  };
  const qtd = () => order.reduce((n, l) => n + l.q, 0);
  const allPriced = () => order.every((l) => byKey[l.key].preco != null);
  const total = () => order.reduce((t, l) => t + (byKey[l.key].preco || 0) * l.q, 0);
  function bar() {
    const n = qtd();
    $('#order-bar').hidden = !n;
    document.body.classList.toggle('has-order', n > 0);
    $('#ob-n').textContent = n;
    $('#ob-t').textContent = n && allPriced() ? brl(total()) : '';
  }
  function syncAdded() {
    $$('[data-add]').forEach((b) => {
      const l = order.find((x) => x.key === b.dataset.add);
      b.classList.toggle('added', !!l);
      if (!b.classList.contains('add-sm')) b.textContent = l ? `✓ No pedido (${l.q})` : '+ Adicionar';
      else b.textContent = l ? String(l.q) : '+';
    });
  }
  let toastT;
  const toast = (t) => {
    const el = $('#toast');
    el.textContent = t;
    el.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(() => el.classList.remove('show'), 2000);
  };
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-add]');
    if (!a) return;
    const l = order.find((x) => x.key === a.dataset.add);
    if (l) l.q = Math.min(30, l.q + 1);
    else order.push({ key: a.dataset.add, q: 1 });
    save();
    toast(`${byKey[a.dataset.add].nome} adicionado`);
  });

  /* folha (pedido e galeria) */
  const sheet = $('#sheet');
  let lastFocus;
  function openSheet(html) {
    $('#sheet-body').innerHTML = html;
    if (sheet.hidden) {
      lastFocus = document.activeElement;
      sheet.hidden = false;
      document.body.style.overflow = 'hidden';
      requestAnimationFrame(() => requestAnimationFrame(() => sheet.classList.add('open')));
    }
    $('.sheet-panel').focus();
  }
  function closeSheet() {
    sheet.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => (sheet.hidden = true), reduce ? 0 : 380);
    lastFocus?.focus();
  }
  sheet.addEventListener('click', (e) => e.target.closest('[data-close]') && closeSheet());
  document.addEventListener('keydown', (e) => {
    if (sheet.hidden) return;
    if (e.key === 'Escape') closeSheet();
    if (e.key === 'Tab') {
      const f = $$('button, a[href], input, textarea', sheet).filter((x) => !x.disabled);
      if (e.shiftKey && document.activeElement === f[0]) (e.preventDefault(), f.at(-1).focus());
      else if (!e.shiftKey && document.activeElement === f.at(-1)) (e.preventDefault(), f[0].focus());
    }
  });

  let form = { nome: '', modo: 'mesa', obs: '' };
  function orderHTML(err = '') {
    if (!order.length) return `<div class="sh"><h2 id="sheet-title">Seu pedido está vazio</h2><p class="muted">Escolha itens no cardápio para montar seu pedido.</p><button class="btn btn-green" type="button" data-close>Ver cardápio</button></div>`;
    return `<div class="sh">
      <h2 id="sheet-title">Meu pedido</h2>
      <p class="muted">${wa ? 'Ao finalizar, o pedido abre pronto no WhatsApp da Nº 1.' : 'Ao finalizar, o pedido é copiado para você enviar à Nº 1.'}</p>
      <ul class="ol">${order
        .map((l) => {
          const i = byKey[l.key];
          return `<li><span class="n">${esc(i.nome)}<small>${esc(i.catNome)}${i.preco != null ? ` · ${brl(i.preco * l.q)}` : ''}</small></span>
          <span class="qty"><button type="button" data-q="-1" data-k="${esc(l.key)}" aria-label="Diminuir ${esc(i.nome)}">−</button><output>${l.q}</output><button type="button" data-q="1" data-k="${esc(l.key)}" aria-label="Aumentar ${esc(i.nome)}">+</button></span></li>`;
        })
        .join('')}</ul>
      ${allPriced() ? `<div class="tot"><span>Total</span><span>${brl(total())}</span></div>` : '<p class="muted">Valores confirmados pela casa no atendimento.</p>'}
      <div class="modes" role="radiogroup" aria-label="Como deseja">
        ${[['mesa', 'Na mesa'], ['retirada', 'Retirada'], ['entrega', 'Entrega']].map(([v, t]) => `<label><input type="radio" name="modo" value="${v}" ${form.modo === v ? 'checked' : ''}><span>${t}</span></label>`).join('')}
      </div>
      <div class="fld"><label for="o-nome">Seu nome</label><input id="o-nome" value="${esc(form.nome)}" maxlength="40" autocomplete="given-name" ${err ? 'aria-invalid="true" aria-describedby="o-err"' : ''}>${err ? `<p class="err" id="o-err">${err}</p>` : ''}</div>
      <div class="fld"><label for="o-obs">${form.modo === 'entrega' ? 'Endereço e observações' : form.modo === 'mesa' ? 'Mesa e observações' : 'Observações'} <span>(opcional)</span></label><textarea id="o-obs" rows="2" maxlength="240">${esc(form.obs)}</textarea></div>
      <button class="btn btn-green" type="button" id="send">${wa ? 'Enviar pedido pelo WhatsApp' : 'Copiar pedido'}</button>
      <button class="link" type="button" data-close>Continuar escolhendo</button>
    </div>`;
  }
  const keep = () => {
    if ($('#o-nome')) form = { nome: $('#o-nome').value, modo: $('input[name="modo"]:checked')?.value || form.modo, obs: $('#o-obs').value };
  };
  $('#open-order').addEventListener('click', () => openSheet(orderHTML()));
  $$('[data-order-cta]').forEach((b) =>
    b.addEventListener('click', (e) => {
      if (qtd()) {
        e.preventDefault();
        openSheet(orderHTML());
      }
    }),
  );
  sheet.addEventListener('click', async (e) => {
    const q = e.target.closest('[data-q]');
    if (q) {
      keep();
      const l = order.find((x) => x.key === q.dataset.k);
      l.q += +q.dataset.q;
      if (l.q < 1) order = order.filter((x) => x !== l);
      save();
      openSheet(orderHTML());
      return;
    }
    if (e.target.closest('#send')) {
      keep();
      if (form.nome.trim().length < 2) {
        openSheet(orderHTML('Informe seu nome.'));
        $('#o-nome').focus();
        return;
      }
      const modo = { mesa: 'Na mesa', retirada: 'Retirada', entrega: 'Entrega' }[form.modo];
      const msg = [C.mensagemWhatsapp, '', ...order.map((l) => `${l.q}x ${byKey[l.key].nome}${byKey[l.key].preco != null ? ` — ${brl(byKey[l.key].preco * l.q)}` : ''}`), ...(allPriced() ? ['', `Total: ${brl(total())}`] : []), '', `Nome: ${form.nome.trim()}`, `Modalidade: ${modo}`, ...(form.obs.trim() ? [`Obs.: ${form.obs.trim()}`] : [])].join('\n');
      if (wa) {
        window.open(`https://wa.me/${wa}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
        openSheet(`<div class="sh"><h2 id="sheet-title">Pedido enviado ao WhatsApp</h2><p class="muted">Confira a mensagem e toque em enviar. A casa confirma o pedido pela conversa.</p><button class="btn btn-green" type="button" id="clear">Limpar pedido</button><button class="link" type="button" data-close>Fechar</button></div>`);
      } else {
        try {
          await navigator.clipboard.writeText(msg);
          openSheet(`<div class="sh"><h2 id="sheet-title">Pedido copiado</h2><p class="muted">Cole a mensagem na conversa com a Nº 1${ig ? ` (Instagram @${esc(ig)})` : ''} ou mostre esta lista no atendimento.</p>${ig ? `<a class="btn btn-green" href="https://ig.me/m/${encodeURIComponent(ig)}" target="_blank" rel="noopener noreferrer">Abrir conversa no Instagram</a>` : ''}<button class="link" type="button" id="clear">Limpar pedido</button></div>`);
        } catch {
          openSheet(orderHTML('Não foi possível copiar automaticamente. Tente novamente.'));
        }
      }
      return;
    }
    if (e.target.closest('#clear')) {
      order = [];
      save();
      closeSheet();
    }
  });
  sheet.addEventListener('change', (e) => {
    if (e.target.name === 'modo') {
      keep();
      openSheet(orderHTML());
      $(`input[name="modo"][value="${form.modo}"]`)?.focus();
    }
  });

  /* ------------------------------------------------ galeria */
  $('#gal').innerHTML = D.galeria
    .map((g, k) => `<li class="${g.classe || ''} rv"><button type="button" data-gal="${k}" aria-label="Ampliar foto: ${esc(g.legenda)}"><img src="${img(g.foto)}" alt="${esc(g.legenda)} (imagem ilustrativa)" loading="lazy"><span class="gal-cap">${esc(g.legenda)}</span></button></li>`)
    .join('');
  $('#gal').addEventListener('click', (e) => {
    const b = e.target.closest('[data-gal]');
    if (!b) return;
    const g = D.galeria[+b.dataset.gal];
    openSheet(`<div class="lb"><img src="${img(g.foto)}" alt="${esc(g.legenda)} (imagem ilustrativa)"><p id="sheet-title">${esc(g.legenda)} <span class="muted" style="font:400 .8rem var(--sans)">· imagem ilustrativa</span></p></div>`);
  });

  /* ------------------------------------------------ contato */
  const mapsQ = `Pizzaria Nº 1, ${C.endereco}${C.cidade ? `, ${C.cidade}` : ', Presidente Prudente - SP'}`;
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsQ)}`;
  $('#map').src = `https://maps.google.com/maps?q=${encodeURIComponent(mapsQ)}&hl=pt-BR&z=16&output=embed`;
  const cards = [];
  if (C.endereco)
    cards.push(`<div class="ct-card rv"><h3>Endereço</h3><p>${esc(C.endereco)}</p>${C.cidade ? `<p class="muted">${esc(C.cidade)}</p>` : ''}<a class="btn btn-green" href="${mapsUrl}" target="_blank" rel="noopener noreferrer">Abrir no Google Maps</a></div>`);
  if (C.horarios.length) cards.push(`<div class="ct-card rv"><h3>Horários</h3><table>${C.horarios.map(([d, h]) => `<tr><td>${esc(d)}</td><td>${esc(h)}</td></tr>`).join('')}</table></div>`);
  const ch = [];
  if (wa) ch.push(`<a class="btn btn-gold" href="https://wa.me/${wa}" target="_blank" rel="noopener noreferrer">WhatsApp</a>`);
  if (ig) ch.push(`<a class="btn btn-line" href="https://www.instagram.com/${encodeURIComponent(ig)}/" target="_blank" rel="noopener noreferrer">@${esc(ig)}</a>`);
  if (C.telefone) ch.push(`<a class="btn btn-line" href="tel:${C.telefone.replace(/\D/g, '')}">${esc(C.telefone)}</a>`);
  if (ch.length) cards.push(`<div class="ct-card rv"><h3>Fale com a gente</h3><div style="display:flex;flex-wrap:wrap;gap:8px">${ch.join('')}</div></div>`);
  $('#ct-cards').innerHTML = cards.join('');

  /* ------------------------------------------------ rodapé */
  $('#foot-cats').innerHTML = tabs.map((t) => `<li><a href="#cardapio" data-go="${t.id}">${esc(t.nome)}</a></li>`).join('');
  $('#foot-contact').innerHTML = [
    C.endereco && `<li><a href="${mapsUrl}" target="_blank" rel="noopener noreferrer">${esc(C.endereco)}</a></li>`,
    ...C.horarios.map(([d, h]) => `<li>${esc(d)} · ${esc(h)}</li>`),
    wa && `<li><a href="https://wa.me/${wa}" target="_blank" rel="noopener noreferrer">WhatsApp</a></li>`,
    C.telefone && `<li><a href="tel:${C.telefone.replace(/\D/g, '')}">${esc(C.telefone)}</a></li>`,
    ig && `<li><a href="https://www.instagram.com/${encodeURIComponent(ig)}/" target="_blank" rel="noopener noreferrer">@${esc(ig)}</a></li>`,
  ]
    .filter(Boolean)
    .join('');
  $('#ano').textContent = new Date().getFullYear();
  if (wa) {
    const f = $('#fab-wa');
    f.href = `https://wa.me/${wa}?text=${encodeURIComponent('Olá, Nº 1!')}`;
    f.hidden = false;
  }

  /* ------------------------------------------------ SEO: dados estruturados */
  const ld = document.createElement('script');
  ld.type = 'application/ld+json';
  ld.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: C.nome,
    servesCuisine: ['Pizza', 'Brasileira'],
    address: { '@type': 'PostalAddress', streetAddress: C.endereco, addressCountry: 'BR' },
    ...(ig ? { sameAs: [`https://www.instagram.com/${ig}/`] } : {}),
    ...(C.telefone ? { telephone: C.telefone } : {}),
    hasMenu: { '@type': 'Menu', hasMenuSection: D.categorias.map((c) => ({ '@type': 'MenuSection', name: c.nome, hasMenuItem: c.grupos.flatMap((g) => g.itens.map((i) => ({ '@type': 'MenuItem', name: i.nome, ...(i.desc ? { description: i.desc } : {}), ...(i.preco != null ? { offers: { '@type': 'Offer', price: i.preco.toFixed(2), priceCurrency: 'BRL' } } : {}) }))) })) },
  });
  document.head.appendChild(ld);

  /* ------------------------------------------------ início */
  render();
  bar();
  const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))), { rootMargin: '0px 0px -8% 0px' });
  const watch = () => $$('.rv:not(.in)').forEach((el) => io.observe(el));
  watch();
  new MutationObserver(watch).observe(document.body, { childList: true, subtree: true });
})();
