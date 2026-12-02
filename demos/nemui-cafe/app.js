(() => {
  'use strict';
  const D = window.NEMUI;
  const IL = window.NEMUI_ILUS;
  const C = D.config;
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const brl = (n) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  const priceHTML = (n) => `<span class="price"><small>R$</small>${n.toLocaleString('pt-BR', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}</span>`;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const all = D.categorias.flatMap((c) => c.itens.map((i) => ({ ...i, cat: c })));
  const glossFor = (item) => D.glossario.filter((g) => item.nome.toLowerCase().includes(g.termo.toLowerCase()) || (item.cat.id === 'salgadas' && g.termo === 'Shokupan' && /queijo quente|tamago|chapa/i.test(item.nome)));

  const FILTERS = [
    { id: 'cafe', label: 'Com café' },
    { id: 'matcha', label: 'Matcha' },
    { id: 'leite', label: 'Pode ser com aveia' },
    { id: 'picante', label: 'Picante' },
  ];

  const tone = (item) => (item.tags.includes('matcha') ? 'matcha' : /morango|soda/i.test(item.nome) ? 'rose' : 'coffee');

  function art(item, { big = false } = {}) {
    if (item.foto) {
      return `<div class="art" data-tone="${tone(item)}"><img src="img/${item.foto}.webp" alt="${esc(item.nome)} (imagem ilustrativa)" loading="${big ? 'eager' : 'lazy'}" decoding="async"><span class="note">${big ? 'Imagem ilustrativa' : 'Ilustrativa'}</span></div>`;
    }
    return `<div class="art" data-tone="${tone(item)}" role="img" aria-label="Ilustração: ${esc(item.nome)}"><span class="ilus">${IL[item.ilustracao] || IL.xicara}</span><span class="note">Ilustrativa</span></div>`;
  }

  function badges(item) {
    const b = [];
    if (item.destaque) b.push(`<span class="badge house">${esc(item.destaque)}</span>`);
    if (item.tags.includes('picante')) b.push('<span class="badge spicy" title="Contém pimenta">Picante</span>');
    if (item.especial) b.push(`<span class="badge special">${esc(item.especial)}</span>`);
    return b.join('');
  }

  /* --------------------------------------------------------- destaques */
  $('#destaques').innerHTML = D.destaques
    .map((n) => all.find((i) => i.nome === n))
    .filter(Boolean)
    .map(
      (i) => `<li class="hl reveal"><button type="button" data-item="${esc(i.nome)}">${art(i)}<span class="hl-body"><span class="hl-tag">${esc(i.cat.nome)}</span><span class="hl-name">${esc(i.nome)}</span>${priceHTML(i.preco).replace('class="price"', 'class="price hl-price"')}</span></button></li>`,
    )
    .join('');

  /* --------------------------------------------------------- cardápio */
  let active = D.categorias[0].id;
  let filter = null;

  $('#tabs').innerHTML = D.categorias
    .map((c, k) => `<button class="tab" role="tab" id="tab-${c.id}" aria-controls="panel-${c.id}" aria-selected="${k === 0}" tabindex="${k === 0 ? 0 : -1}" data-tab="${c.id}">${esc(c.nome)}<small lang="ja">${esc(c.jp)}</small></button>`)
    .join('');

  function renderFilters() {
    const cat = D.categorias.find((c) => c.id === active);
    const usable = FILTERS.filter((f) => cat.itens.some((i) => i.tags.includes(f.id)) && cat.itens.some((i) => !i.tags.includes(f.id)));
    if (filter && !usable.some((f) => f.id === filter)) filter = null;
    $('#filters').innerHTML = usable.length
      ? `<button class="chip" type="button" aria-pressed="${!filter}" data-filter="">Todos</button>` + usable.map((f) => `<button class="chip" type="button" aria-pressed="${filter === f.id}" data-filter="${f.id}">${f.label}</button>`).join('')
      : '';
  }

  $('#panels').innerHTML = D.categorias
    .map(
      (c, k) => `
    <div class="panel" role="tabpanel" id="panel-${c.id}" aria-labelledby="tab-${c.id}" ${k ? 'hidden' : ''}>
      <div class="panel-head">
        <div class="panel-title"><span class="ilus-sm">${IL[c.ilustracao]}</span><div><h3>${esc(c.nome)}</h3><p><span lang="ja">${esc(c.jp)}</span> · <span data-count>${c.itens.length}</span> itens</p></div></div>
        ${c.nota ? `<p class="panel-note">* ${esc(c.nota)}</p>` : ''}
      </div>
      <ul class="items">${c.itens
        .map(
          (i) => `<li class="item" data-tags="${i.tags.join(' ')}"><button type="button" data-item="${esc(i.nome)}"><span class="item-info"><span class="item-name">${esc(i.nome)}</span>${i.desc ? `<span class="item-desc">${esc(i.desc)}</span>` : ''}<span class="item-foot">${priceHTML(i.preco)}${badges(i)}</span></span>${art(i)}</button></li>`,
        )
        .join('')}</ul>
      <p class="empty" hidden>Nenhum item com este filtro.</p>
      ${c.id === 'salgadas' ? `<dl class="glossary">${D.glossario.map((g) => `<div><dt>${esc(g.termo)}</dt><dd>${esc(g.texto)}</dd></div>`).join('')}</dl>` : ''}
    </div>`,
    )
    .join('');

  function applyFilter() {
    const panel = $(`#panel-${active}`);
    let n = 0;
    panel.querySelectorAll('.item').forEach((li) => {
      const show = !filter || li.dataset.tags.split(' ').includes(filter);
      li.hidden = !show;
      if (show) n++;
    });
    panel.querySelector('[data-count]').textContent = n;
    panel.querySelector('.empty').hidden = n > 0;
    document.querySelectorAll('.chip').forEach((b) => b.setAttribute('aria-pressed', String((b.dataset.filter || null) === filter)));
  }

  function setTab(id, { focus = false, scroll = false } = {}) {
    if (!D.categorias.some((c) => c.id === id)) return;
    active = id;
    document.querySelectorAll('.tab').forEach((t) => {
      const on = t.dataset.tab === id;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      if (on && focus) t.focus();
      if (on) t.scrollIntoView({ inline: 'center', block: 'nearest', behavior: reduce ? 'auto' : 'smooth' });
    });
    document.querySelectorAll('.panel').forEach((p) => {
      const on = p.id === `panel-${id}`;
      p.hidden = !on;
      if (on && !reduce) {
        p.classList.remove('enter');
        void p.offsetWidth;
        p.classList.add('enter');
      }
    });
    renderFilters();
    applyFilter();
    if (scroll) $('#cardapio').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
    history.replaceState(null, '', `#${id}`);
  }

  $('#tabs').addEventListener('click', (e) => {
    const t = e.target.closest('[data-tab]');
    if (t) setTab(t.dataset.tab);
  });
  $('#tabs').addEventListener('keydown', (e) => {
    const ids = D.categorias.map((c) => c.id);
    const k = ids.indexOf(active);
    const map = { ArrowRight: k + 1, ArrowLeft: k - 1, Home: 0, End: ids.length - 1 };
    if (e.key in map) {
      e.preventDefault();
      setTab(ids[(map[e.key] + ids.length) % ids.length], { focus: true });
    }
  });
  $('#filters').addEventListener('click', (e) => {
    const b = e.target.closest('[data-filter]');
    if (!b) return;
    filter = b.dataset.filter || null;
    applyFilter();
  });
  document.addEventListener('click', (e) => {
    const g = e.target.closest('[data-goto]');
    if (g) {
      e.preventDefault();
      setTab(g.dataset.goto, { scroll: true });
      if (g.dataset.goto === 'geladas') {
        filter = 'matcha';
        applyFilter();
      }
    }
  });

  /* --------------------------------------------------------- detalhe */
  const sheet = $('#sheet');
  let lastFocus = null;
  function showSheet(html) {
    $('#sheet-body').innerHTML = html;
    const panel = $('.sheet-panel');
    panel.scrollTop = 0;
    if (sheet.hidden) {
      lastFocus = document.activeElement;
      sheet.hidden = false;
      document.body.style.overflow = 'hidden';
      requestAnimationFrame(() => requestAnimationFrame(() => sheet.classList.add('open')));
    }
    panel.focus();
  }
  function openItem(nome) {
    const i = all.find((x) => x.nome === nome);
    if (!i) return;
    const gl = glossFor(i);
    const order = window.NemuiOrder?.enabled;
    const wa = !order && C.whatsapp ? `https://wa.me/${C.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(`${C.mensagemWhatsapp} pedir: ${i.nome} (${brl(i.preco)})`)}` : '';
    showSheet(`
      ${art(i, { big: true })}
      <div class="sheet-content">
        <p class="eyebrow">${esc(i.cat.nome)}</p>
        <h2 id="sheet-title">${esc(i.nome)}</h2>
        ${i.desc ? `<p class="desc">${esc(i.desc)}</p>` : ''}
        ${priceHTML(i.preco)}
        <div class="tags">${badges(i)}${i.tags.includes('leite') ? '<span class="badge">Pode ser com leite de aveia</span>' : ''}</div>
        ${gl.map((g) => `<p class="gloss"><b>${esc(g.termo)}:</b> ${esc(g.texto)}</p>`).join('')}
        ${order ? window.NemuiOrder.form(i) : ''}
        ${wa ? `<a class="btn btn-dark" href="${wa}" target="_blank" rel="noopener noreferrer">Pedir pelo WhatsApp</a>` : ''}
      </div>`);
  }
  function closeItem() {
    sheet.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => (sheet.hidden = true), reduce ? 0 : 380);
    lastFocus?.focus();
  }
  window.NemuiUI = { showSheet, closeSheet: closeItem, all, esc, brl, priceHTML, art };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-item]');
    if (b) openItem(b.dataset.item);
    if (e.target.closest('[data-close]')) closeItem();
  });
  document.addEventListener('keydown', (e) => {
    if (sheet.hidden) return;
    if (e.key === 'Escape') closeItem();
    if (e.key === 'Tab') {
      const f = [...sheet.querySelectorAll('button:not([disabled]), a[href], input, textarea')];
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f.at(-1).focus(); }
      else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0].focus(); }
    }
  });

  /* --------------------------------------------------------- matcha */
  $('#matcha-art').innerHTML = IL.matcha;
  $('#matcha-text').textContent = D.matcha;

  /* --------------------------------------------------------- visite / rodapé (só o que foi configurado) */
  const ig = C.instagram ? C.instagram.replace(/^@/, '') : '';
  const cards = [];
  if (C.endereco) cards.push(`<div class="visit-card"><h3>Endereço</h3><p>${esc(C.endereco)}</p><a class="link" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${C.nome}, ${C.endereco}`)}" target="_blank" rel="noopener noreferrer">Como chegar →</a></div>`);
  if (C.horarios.length) cards.push(`<div class="visit-card"><h3>Horários</h3><ul>${C.horarios.map(([d, h]) => `<li><span>${esc(d)}</span><span>${esc(h)}</span></li>`).join('')}</ul></div>`);
  if (ig) cards.push(`<div class="visit-card"><h3>Instagram</h3><p><a href="https://www.instagram.com/${encodeURIComponent(ig)}/" target="_blank" rel="noopener noreferrer">@${esc(ig)}</a></p></div>`);
  if (C.whatsapp) cards.push(`<div class="visit-card"><h3>Pedidos e dúvidas</h3><p><a href="https://wa.me/${C.whatsapp.replace(/\D/g, '')}" target="_blank" rel="noopener noreferrer">WhatsApp</a></p></div>`);
  if (cards.length) $('#visit').innerHTML = cards.join('');
  else {
    $('#visite').hidden = true;
    document.querySelector('.topnav a[href="#visite"]')?.remove();
  }
  $('#footer-info').innerHTML = [
    C.endereco && `<li>${esc(C.endereco)}</li>`,
    ...C.horarios.map(([d, h]) => `<li>${esc(d)} · ${esc(h)}</li>`),
    ig && `<li><a href="https://www.instagram.com/${encodeURIComponent(ig)}/" target="_blank" rel="noopener noreferrer">@${esc(ig)}</a></li>`,
  ]
    .filter(Boolean)
    .join('');

  /* --------------------------------------------------------- flutuantes */
  const fabWa = $('#fab-wa');
  if (C.whatsapp) {
    fabWa.href = `https://wa.me/${C.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(C.mensagemWhatsapp)}`;
    fabWa.hidden = false;
  } else fabWa.remove();
  const fabTop = $('#fab-top');
  fabTop.hidden = false;
  fabTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));
  const topbar = $('.topbar');
  const onScroll = () => {
    const y = window.scrollY;
    fabTop.classList.toggle('show', y > 700);
    fabTop.tabIndex = y > 700 ? 0 : -1;
    topbar.classList.toggle('scrolled', y > 10);
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  // a barra do cardápio fica logo abaixo do cabeçalho
  const syncBar = () => document.documentElement.style.setProperty('--top', `${topbar.offsetHeight}px`);
  syncBar();
  addEventListener('resize', syncBar);

  /* --------------------------------------------------------- entrada suave */
  const io = new IntersectionObserver(
    (es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))),
    { rootMargin: '0px 0px -8% 0px' },
  );
  document.querySelectorAll('.reveal').forEach((el, k) => {
    el.style.transitionDelay = `${Math.min(k, 4) * 70}ms`;
    io.observe(el);
  });

  /* --------------------------------------------------------- link direto (#geladas etc.) */
  const h = location.hash.slice(1);
  if (D.categorias.some((c) => c.id === h)) setTimeout(() => setTab(h, { scroll: true }), 50);

  /* --------------------------------------------------------- dados estruturados */
  const ld = document.createElement('script');
  ld.type = 'application/ld+json';
  ld.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'CafeOrCoffeeShop',
    name: C.nome,
    alternateName: C.nomeJapones,
    slogan: C.frase,
    ...(C.endereco ? { address: C.endereco } : {}),
    ...(ig ? { sameAs: [`https://www.instagram.com/${ig}/`] } : {}),
    hasMenu: {
      '@type': 'Menu',
      hasMenuSection: D.categorias.map((c) => ({
        '@type': 'MenuSection',
        name: c.nome,
        hasMenuItem: c.itens.map((i) => ({ '@type': 'MenuItem', name: i.nome, ...(i.desc ? { description: i.desc } : {}), offers: { '@type': 'Offer', price: i.preco.toFixed(2), priceCurrency: 'BRL' } })),
      })),
    },
  });
  document.head.appendChild(ld);
})();
