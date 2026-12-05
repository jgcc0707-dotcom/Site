(() => {
'use strict';
const C = window.URBAN, MENU = window.URBAN_MENU;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const brl = v => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const img = f => `img/menu/${f}.webp`;
const priceHtml = i => `<span class="price">${i.aPartir ? '<small>a partir de</small>' : ''}${brl(i.preco)}</span>`;
const ALL = MENU.flatMap(c => c.itens.map(i => ({ ...i, cat: c })));
const byId = Object.fromEntries(ALL.map(i => [i.id, i]));
const waLink = txt => C.whatsapp ? `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(txt)}` : '';
const fullAddr = `${C.endereco.rua}, ${C.endereco.cidade}, ${C.endereco.cep}`;
const mapsSearch = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Urban Café, ' + fullAddr);
const mapsRoute = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(fullAddr);

/* ---------- loader ---------- */
const ready = () => document.body.classList.add('ready');
/* tela de carregamento: fica no mínimo 3,2 s e some devagar */
const T0 = performance.now(), MIN_LOADER = RM ? 0 : 3200;
addEventListener('load', () => setTimeout(ready, Math.max(0, MIN_LOADER - (performance.now() - T0))));
setTimeout(ready, 5500);

/* ---------- header / drawer / nav ---------- */
const top = $('#top');
const onScroll = () => top.classList.toggle('scrolled', scrollY > 30);
addEventListener('scroll', onScroll, { passive: true }); onScroll();

const burger = $('#burger'), drawer = $('#drawer');
const setDrawer = open => {
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  drawer.hidden = !open; document.body.style.overflow = open ? 'hidden' : '';
  $$('a', drawer).forEach((a, k) => a.style.setProperty('--i', k));
};
burger.addEventListener('click', () => setDrawer(drawer.hidden));
drawer.addEventListener('click', e => { if (e.target.closest('a')) setDrawer(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && !drawer.hidden) setDrawer(false); });

const navLinks = $$('.nav a');
const navIO = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) navLinks.forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
$$('main > section[id]').forEach(s => navIO.observe(s));

/* ---------- reveal ---------- */
const revIO = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); revIO.unobserve(e.target); }
}), { rootMargin: '0px 0px -8% 0px' });
const observeRv = root => $$('.rv:not(.in)', root).forEach(el => revIO.observe(el));
observeRv(document);

/* ---------- parallax suave (fora do início; as fotos do início ficam paradas) ---------- */
const pars = $$('.par');
if (!RM) {
  const tick = () => {
    pars.forEach(p => {
      const r = p.getBoundingClientRect();
      if (r.bottom < -100 || r.top > innerHeight + 100) return;
      const c = (r.top + r.height / 2 - innerHeight / 2);
      p.style.transform = `translate3d(0, ${(c * +p.dataset.speed).toFixed(1)}px, 0)`;
    });
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

/* ---------- horários / aberto agora ---------- */
const DIAS = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
const nowSP = () => {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Sao_Paulo', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
    .formatToParts(new Date()).map(x => [x.type, x.value]));
  return { d: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), m: +p.hour * 60 + +p.minute };
};
const toMin = s => { const [h, m] = s.split(':'); return +h * 60 + +m; };
const fmtH = s => s.replace(':00', 'h').replace(':', 'h');
const status = () => {
  const { d, m } = nowSP(), h = C.horarios[d];
  if (h && m >= toMin(h[0]) && m < toMin(h[1])) return { open: true, txt: `Aberto agora · até ${fmtH(h[1])}` };
  if (d === 1) return { open: false, unknown: true, txt: 'Segunda: horário não informado' };
  for (let k = 0; k < 7; k++) {
    const dd = (d + k) % 7, hh = C.horarios[dd];
    if (!hh) continue;
    if (k === 0 && m >= toMin(hh[0])) continue;
    const quando = k === 0 ? 'hoje' : k === 1 ? 'amanhã' : DIAS[dd].toLowerCase();
    return { open: false, txt: `Fechado agora · abre ${quando} às ${fmtH(hh[0])}` };
  }
  return { open: false, txt: '' };
};
const renderHours = () => {
  const { d } = nowSP(), st = status();
  const order = [2, 3, 4, 5, 6, 0, 1];
  $('#hoursTable').innerHTML = '<tbody>' + order.map(k => {
    const h = C.horarios[k];
    return `<tr class="${k === d ? 'today' : ''}"><td>${DIAS[k]}</td>${h ? `<td>${fmtH(h[0])} às ${fmtH(h[1])}</td>` : '<td class="na">Não informado</td>'}</tr>`;
  }).join('') + '</tbody>';
  const n = $('#nowStatus'); n.textContent = st.txt; n.className = 'now ' + (st.open ? 'open' : st.unknown ? '' : 'closed');
  const eb = $('#statusHero');
  if (st.open) { eb.textContent = 'Aberto agora · Presidente Prudente'; eb.parentElement.classList.add('open'); }
  else { eb.textContent = 'Presidente Prudente · SP'; eb.parentElement.classList.remove('open'); }
};
renderHours(); setInterval(renderHours, 60000);

/* ---------- textos editáveis ---------- */
if (C.historia) $('#historia').textContent = C.historia;
$('#addrRua').textContent = C.endereco.rua; $('#addrCid').textContent = C.endereco.cidade; $('#addrCep').textContent = C.endereco.cep;
$('#igPosts').textContent = C.instagramNumeros.posts; $('#igFol').textContent = C.instagramNumeros.seguidores;
$('#btnRota').href = mapsRoute; $('#btnMaps').href = mapsSearch; $('#btnMaps2').href = mapsSearch;
$('#ano').textContent = new Date().getFullYear();
if (C.whatsapp) { const f = $('#fabWa'); f.href = waLink('Olá, Urban Café!'); f.hidden = false; }

/* ---------- mapa (iframe carregado só quando visível) ---------- */
if (!window.URBAN_PREVIEW) {
  const mapIO = new IntersectionObserver(es => {
    if (!es[0].isIntersecting) return; mapIO.disconnect();
    const f = document.createElement('iframe');
    f.title = 'Mapa: Urban Café, ' + fullAddr; f.loading = 'lazy'; f.referrerPolicy = 'no-referrer-when-downgrade';
    f.src = 'https://www.google.com/maps?q=' + encodeURIComponent(fullAddr) + '&output=embed';
    $('#mapBox').appendChild(f);
  }, { rootMargin: '300px' });
  mapIO.observe($('#mapBox'));
}

/* ---------- marquee ---------- */
const mqTxt = MENU.filter(c => c.grupo !== 'destaque').map(c => `<span>${esc(c.nome)}</span>`).join('');
$('#mq').innerHTML = mqTxt + mqTxt;

/* ---------- destaques ---------- */
const dest = MENU.find(c => c.grupo === 'destaque');
$('#destRail').innerHTML = dest.itens.map(i => `
  <button class="dcard" data-item="${i.id}" aria-label="${esc(i.nome)} — ver detalhes">
    <div class="ph"><img loading="lazy" src="${img(i.foto)}" alt="${esc(i.nome)}"></div>
    <div class="tx"><h3>${esc(i.nome)}</h3><p>${esc(i.desc)}</p>${priceHtml(i)}</div>
  </button>`).join('');
const rail = $('#destRail');
const step = () => ($('.dcard', rail)?.offsetWidth || 300) + 22;
$('#destPrev').onclick = () => rail.scrollBy({ left: -step(), behavior: RM ? 'auto' : 'smooth' });
$('#destNext').onclick = () => rail.scrollBy({ left: step(), behavior: RM ? 'auto' : 'smooth' });

/* ---------- experiência ---------- */
const EXP = [
  ['e1', 'cafe-da-manha', 'salada-de-frutas', 'Café da manhã', 'Bolinhos, frutas e o primeiro café'],
  ['e2', 'cafes', 'latte', 'Cafés & lattes', 'Espresso moído na hora'],
  ['e3', 'urbanccino-cafe', 'caramelo-cafe', 'Urbanccinos', 'Gelados com chantilly'],
  ['e4', 'toasts', 'pesto-toast', 'Toasts & chapa', 'Para comer sem pressa'],
  ['e5', 'sobremesas', 'cheesecake-de-frutas-vermelhas', 'Sobremesas', 'A última colherada']
];
const expFoto = id => byId[id]?.foto || MENU.find(c => c.id === id)?.itens.find(i => i.foto)?.foto;
$('#expGrid').innerHTML = EXP.map(([cls, cat, f, t, s], k) => {
  const ph = byId[f]?.foto || expFoto(cat);
  return `<a class="exp ${cls} rv" style="--d:${k * .08}s" href="#cat-${cat}" data-cat="${cat}">
    <img loading="lazy" src="${img(ph)}" alt="">
    <span class="cap"><b>${t}</b><span>${s}</span></span></a>`;
}).join('');
observeRv($('#expGrid'));
$('#expGrid').addEventListener('click', e => {
  const a = e.target.closest('[data-cat]'); if (!a) return;
  e.preventDefault(); resetMenu(false); goCat(a.dataset.cat);
});

/* ---------- cardápio ---------- */
let grupo = 'todos', q = '';
const menuEl = $('#menu'), catNav = $('#catNav');
const hl = (s, words) => {
  let out = esc(s); if (!words.length) return out;
  const n = norm(out);
  // mark matches preserving original accents
  const ranges = [];
  words.forEach(w => { let i = n.indexOf(w); while (i > -1) { ranges.push([i, i + w.length]); i = n.indexOf(w, i + w.length); } });
  if (!ranges.length) return out;
  ranges.sort((a, b) => a[0] - b[0]);
  let res = '', last = 0;
  ranges.forEach(([a, b]) => { if (a < last) return; res += out.slice(last, a) + '<mark>' + out.slice(a, b) + '</mark>'; last = b; });
  return res + out.slice(last);
};
const renderMenu = () => {
  const words = norm(q.trim()).split(/\s+/).filter(Boolean);
  let total = 0, html = '', nav = '';
  MENU.forEach(c => {
    if (grupo !== 'todos' && c.grupo !== grupo && !(grupo === 'gelado' && c.id === 'especial-primavera-2026')) return;
    const its = c.itens.filter(i => !words.length || words.every(w => norm(i.nome + ' ' + i.desc + ' ' + c.nome).includes(w)));
    if (!its.length) return;
    total += its.length;
    const ph = its.filter(i => i.foto), np = its.filter(i => !i.foto);
    nav += `<a href="#cat-${c.id}" data-c="${c.id}">${esc(c.nome)}</a>`;
    html += `<section class="mcat" id="cat-${c.id}" aria-labelledby="h-${c.id}">
      <div class="mcat-h"><h3 id="h-${c.id}">${esc(c.nome)}</h3><span>${its.length} ${its.length > 1 ? 'itens' : 'item'}</span></div>
      ${ph.length ? `<div class="grid">${ph.map(i => `
        <div class="mi-w">
          <button class="mi" data-item="${i.id}" aria-label="${esc(i.nome)}, ${i.aPartir ? 'a partir de ' : ''}${brl(i.preco)} — ver detalhes">
            <span class="ph"><img loading="lazy" src="${img(i.foto)}" alt="" width="320" height="320"></span>
            <span class="tx"><h4>${hl(i.nome, words)}</h4>${i.desc ? `<p>${hl(i.desc, words)}</p>` : ''}${priceHtml(i)}</span>
          </button>
          <button class="add" data-add="${i.id}" aria-label="Adicionar ${esc(i.nome)} à sacola">+</button>
        </div>`).join('')}</div>` : ''}
      ${np.length ? `<div class="list">${np.map(i => `
        <div class="lr-w">
          <button class="lr" data-item="${i.id}" aria-label="${esc(i.nome)}, ${i.aPartir ? 'a partir de ' : ''}${brl(i.preco)} — ver detalhes">
            <h4>${hl(i.nome, words)}</h4>${priceHtml(i)}${i.desc ? `<p>${hl(i.desc, words)}</p>` : ''}
          </button>
          <button class="add add-sm" data-add="${i.id}" aria-label="Adicionar ${esc(i.nome)} à sacola">+</button>
        </div>`).join('')}</div>` : ''}
    </section>`;
  });
  menuEl.innerHTML = html; catNav.innerHTML = nav;
  $('#menuEmpty').hidden = total > 0;
  $('#menuCount').textContent = total ? `${total} ${total > 1 ? 'itens' : 'item'}${words.length || grupo !== 'todos' ? ' encontrados' : ' no cardápio'}` : '';
  $$('.mcat', menuEl).forEach(s => catIO.observe(s));
};
const catIO = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  $$('a', catNav).forEach(a => {
    const on = a.dataset.c === e.target.id.slice(4); a.classList.toggle('on', on);
    if (on) catNav.scrollTo({ left: a.offsetLeft - 20, behavior: RM ? 'auto' : 'smooth' });
  });
}), { rootMargin: '-30% 0px -65% 0px' });
const goCat = id => { const s = $('#cat-' + id); if (s) s.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' }); };
catNav.addEventListener('click', e => { const a = e.target.closest('a'); if (!a) return; e.preventDefault(); goCat(a.dataset.c); });

let qT;
const qIn = $('#q'), qClear = $('#qClear');
qIn.addEventListener('input', () => {
  qClear.hidden = !qIn.value; clearTimeout(qT);
  qT = setTimeout(() => { q = qIn.value; renderMenu(); }, 140);
});
qClear.addEventListener('click', () => { qIn.value = ''; q = ''; qClear.hidden = true; renderMenu(); qIn.focus(); });
const setGrupo = g => {
  grupo = g;
  $$('#filters .chip').forEach(b => { const on = b.dataset.g === g; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
};
$('#filters').addEventListener('click', e => {
  const b = e.target.closest('.chip'); if (!b) return;
  setGrupo(b.dataset.g); renderMenu();
  const t = $('#menuTools').getBoundingClientRect().top;
  if (t < 0) $('#menuTools').scrollIntoView({ behavior: RM ? 'auto' : 'smooth' });
});
const resetMenu = (render = true) => { qIn.value = ''; q = ''; qClear.hidden = true; setGrupo('todos'); renderMenu(); };
$('#resetMenu').addEventListener('click', () => resetMenu());
renderMenu();

/* ---------- item dialog ---------- */
const dlg = $('#itemDlg');
let dlgQty = 1;
const openItem = id => {
  const i = byId[id]; if (!i) return;
  dlgQty = 1;
  $('#dlgBody').className = 'dlg-body' + (i.foto ? '' : ' nophoto');
  $('#dlgBody').innerHTML = `
    ${i.foto ? `<div class="dlg-ph"><img src="${img(i.foto)}" alt="${esc(i.nome)}"></div>` : ''}
    <div class="dlg-tx">
      <p class="kicker">${esc(i.cat.nome)}</p>
      <h3 id="dlgTitle">${esc(i.nome)}</h3>
      ${i.desc ? `<p>${esc(i.desc)}</p>` : ''}
      ${priceHtml(i)}
      ${i.aPartir ? '<p class="fine">Item com opções (tamanho, leite ou adicionais): escreva sua escolha na observação. O valor final é confirmado pela loja.</p>' : ''}
      <label class="fld"><span>Observação (opcional)</span>
        <textarea id="dlgObs" rows="2" maxlength="140" placeholder="${i.aPartir ? 'Ex.: tamanho, tipo de leite, cobertura…' : 'Ex.: sem chantilly, leite sem lactose…'}"></textarea></label>
      <div class="dlg-actions">
        <div class="qty" role="group" aria-label="Quantidade">
          <button type="button" data-q="-1" aria-label="Diminuir">−</button><output id="dlgQ">1</output><button type="button" data-q="1" aria-label="Aumentar">+</button>
        </div>
        <button class="btn btn-rose grow" id="dlgAdd" data-id="${i.id}">Adicionar · <span id="dlgTot">${brl(i.preco)}</span></button>
      </div>
      <p class="fine">Retirada na loja · pagamento na retirada (PIX, dinheiro, crédito ou débito).</p>
    </div>`;
  dlg.showModal();
};
$('#dlgBody').addEventListener('click', e => {
  const q = e.target.closest('[data-q]');
  if (q) {
    dlgQty = Math.max(1, Math.min(30, dlgQty + +q.dataset.q));
    $('#dlgQ').textContent = dlgQty;
    $('#dlgTot').textContent = brl(byId[$('#dlgAdd').dataset.id].preco * dlgQty);
  }
  const a = e.target.closest('#dlgAdd');
  if (a) { addToBag(a.dataset.id, dlgQty, $('#dlgObs').value.trim()); dlg.close(); }
});
document.addEventListener('click', e => {
  const ad = e.target.closest('[data-add]');
  if (ad) { addToBag(ad.dataset.add, 1, ''); ad.classList.remove('pop'); void ad.offsetWidth; ad.classList.add('pop'); return; }
  const b = e.target.closest('[data-item]'); if (b) openItem(b.dataset.item);
  if (e.target.closest('[data-close]')) e.target.closest('dialog').close();
  if (e.target.closest('[data-open-bag]')) { e.preventDefault(); openBag(); }
});

/* ---------- sacola / pedido ---------- */
const PAGTOS = ['PIX / Transferência', 'Dinheiro', 'Crédito', 'Débito'];
let bag = [];
try { bag = JSON.parse(localStorage.getItem('urban-bag') || '[]').filter(l => byId[l.id]); } catch (e) { bag = []; }
const saveBag = () => { try { localStorage.setItem('urban-bag', JSON.stringify(bag)); } catch (e) {} };
const bagCount = () => bag.reduce((s, l) => s + l.q, 0);
const bagTotal = () => bag.reduce((s, l) => s + byId[l.id].preco * l.q, 0);
const hasVar = () => bag.some(l => byId[l.id].aPartir);
const toast = msg => {
  const t = $('#toast'); t.textContent = msg; t.hidden = false; t.classList.remove('show'); void t.offsetWidth; t.classList.add('show');
  clearTimeout(toast.t); toast.t = setTimeout(() => { t.classList.remove('show'); }, 2200);
};
function addToBag(id, q, obs) {
  const l = bag.find(x => x.id === id && x.obs === obs);
  if (l) l.q += q; else bag.push({ id, q, obs });
  saveBag(); renderBag(); toast(`${byId[id].nome} adicionado à sacola`);
}
const bagBar = $('#bagBar'), bagDlg = $('#bagDlg');
function renderBag() {
  const n = bagCount(), tot = bagTotal();
  bagBar.hidden = !n;
  document.body.classList.toggle('has-bag', !!n);
  $('#bagN').textContent = n; $('#bagT').textContent = brl(tot);
  $$('[data-bag-count]').forEach(el => { el.textContent = n; el.hidden = !n; });
  $('#bagItems').innerHTML = bag.length ? bag.map((l, k) => {
    const i = byId[l.id];
    return `<li class="bl">
      ${i.foto ? `<img src="${img(i.foto)}" alt="" width="64" height="64">` : '<span class="bl-ph" aria-hidden="true">✦</span>'}
      <div class="bl-tx"><b>${esc(i.nome)}</b>${l.obs ? `<small>Obs.: ${esc(l.obs)}</small>` : ''}
        <span class="price">${i.aPartir ? '<small>a partir de</small>' : ''}${brl(i.preco * l.q)}</span></div>
      <div class="qty qty-sm" role="group" aria-label="Quantidade de ${esc(i.nome)}">
        <button type="button" data-bq="${k}" data-d="-1" aria-label="${l.q === 1 ? 'Remover' : 'Diminuir'} ${esc(i.nome)}">${l.q === 1 ? '×' : '−'}</button><output>${l.q}</output><button type="button" data-bq="${k}" data-d="1" aria-label="Aumentar ${esc(i.nome)}">+</button>
      </div></li>`;
  }).join('') : '<li class="bag-empty">Sua sacola está vazia. <a href="#cardapio" data-close>Ver cardápio</a></li>';
  $('#bagTotal').innerHTML = (hasVar() ? '<small>a partir de</small> ' : '') + brl(tot);
  $('#bagVarNote').hidden = !hasVar();
  $('#bagForm').hidden = !bag.length;
}
$('#bagItems').addEventListener('click', e => {
  const b = e.target.closest('[data-bq]'); if (!b) return;
  const l = bag[+b.dataset.bq]; l.q += +b.dataset.d;
  if (l.q < 1) bag.splice(+b.dataset.bq, 1);
  saveBag(); renderBag();
});
function openBag() {
  const st = status();
  $('#bagStatus').textContent = st.open ? st.txt : (st.txt ? st.txt + '. Você pode enviar o pedido e a loja confirma quando abrir.' : '');
  $('#bagStatus').className = 'bag-status ' + (st.open ? 'open' : 'closed');
  renderBag(); bagDlg.showModal();
}
$('#bagBar').addEventListener('click', openBag);
$$('[data-bagcta]').forEach(a => a.addEventListener('click', e => { if (bag.length) { e.preventDefault(); openBag(); } }));
$$('input[name=pg]').forEach(r => r.addEventListener('change', () => { $('#trocoW').hidden = $('input[name=pg]:checked').value !== 'Dinheiro'; }));
$('#bagForm').addEventListener('input', () => { $('#bagErr').hidden = true; });
$('#bagClear').addEventListener('click', () => { bag = []; saveBag(); renderBag(); });
const orderText = f => {
  const L = ['*Pedido pelo site — Urban Café*', ''];
  bag.forEach(l => { const i = byId[l.id]; L.push(`${l.q}x ${i.nome} — ${i.aPartir ? 'a partir de ' : ''}${brl(i.preco * l.q)}`); if (l.obs) L.push(`   Obs.: ${l.obs}`); });
  L.push('', `*Total: ${hasVar() ? 'a partir de ' : ''}${brl(bagTotal())}*`);
  if (hasVar()) L.push('_(itens com opções: valor final a confirmar)_');
  L.push('', '*Retirada na loja*', `${C.endereco.rua} — ${C.endereco.cidade}`);
  L.push(`Horário de retirada: ${f.hora || 'assim que possível'}`);
  L.push(`Pagamento na retirada: ${f.pg}${f.pg === 'Dinheiro' && f.troco ? ` (troco para ${f.troco})` : ''}`);
  L.push('', `Nome: ${f.nome}`);
  if (f.tel) L.push(`Telefone: ${f.tel}`);
  if (f.obs) L.push(`Observações: ${f.obs}`);
  return L.join('\n');
};
$('#bagForm').addEventListener('submit', e => {
  e.preventDefault();
  const fd = new FormData(e.target), f = Object.fromEntries(fd.entries());
  const err = $('#bagErr');
  if (!f.nome || !f.nome.trim()) { err.textContent = 'Informe seu nome para a retirada.'; err.hidden = false; $('#fNome').focus(); return; }
  if (!f.pg) { err.textContent = 'Escolha a forma de pagamento.'; err.hidden = false; $('input[name=pg]').focus(); return; }
  err.hidden = true;
  const txt = orderText(f);
  if (C.whatsapp) {
    window.open(waLink(txt), '_blank', 'noopener');
    $('#bagDone').hidden = false;
  } else {
    // sem WhatsApp configurado: copia o pedido e abre o cardápio online oficial
    try { navigator.clipboard.writeText(txt); } catch (x) {}
    window.open(C.cardapioOnline, '_blank', 'noopener');
  }
});
$('#bagSend').textContent = C.whatsapp ? 'Enviar pedido pelo WhatsApp' : 'Finalizar no cardápio online';
renderBag();
$$('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d) d.close(); }));

/* ---------- galeria + lightbox ---------- */
const GAL = ['pink-coffee', 'pesto-toast', 'cafe-para-coar-na-mesa', 'iced-morango', 'cappuccino-com-nutella', 'panqueca-frutas-vermelhas',
  'chocolate-nutella', 'suchas', 'croque-monsieur', 'pink-pancake', 'nutella-mocha', 'cheesecake-de-frutas-vermelhas',
  'ovos-cremosos-caprese', 'mate-mel-e-limao', 'brownie-especial-urban', 'affogato-especial', 'salada-de-frutas', 'tortinha-banoffee']
  .map(id => byId[id]).filter(i => i && i.foto);
$('#gal').innerHTML = GAL.map((i, k) => `<button class="gi" data-g="${k}" aria-label="Ampliar foto: ${esc(i.nome)}"><img loading="lazy" src="${img(i.foto)}" alt="${esc(i.nome)}"><span>${esc(i.nome)}</span></button>`).join('');
const lb = $('#lb'); let gk = 0;
const showG = k => { gk = (k + GAL.length) % GAL.length; const i = GAL[gk]; $('#lbImg').src = img(i.foto); $('#lbImg').alt = i.nome; $('#lbCap').textContent = i.nome; };
$('#gal').addEventListener('click', e => { const b = e.target.closest('.gi'); if (!b) return; showG(+b.dataset.g); lb.showModal(); });
$('#lbPrev').onclick = () => showG(gk - 1); $('#lbNext').onclick = () => showG(gk + 1);
lb.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') showG(gk - 1); if (e.key === 'ArrowRight') showG(gk + 1); });
let tx0 = null;
lb.addEventListener('touchstart', e => { tx0 = e.touches[0].clientX; }, { passive: true });
lb.addEventListener('touchend', e => { if (tx0 == null) return; const dx = e.changedTouches[0].clientX - tx0; if (Math.abs(dx) > 50) showG(gk + (dx < 0 ? 1 : -1)); tx0 = null; });

/* ---------- avaliações Google ---------- */
const G = C.google || {};
if (G.nota) {
  $('#gNota').textContent = G.nota.toLocaleString('pt-BR', { minimumFractionDigits: 1 });
  $('#gStars').style.setProperty('--p', (G.nota / 5 * 100) + '%');
  $('#gStars').parentElement.setAttribute('aria-label', `Nota ${G.nota} de 5 no Google`);
}
$('#gVer').href = G.url || mapsSearch; $('#gAvaliar').href = G.url || mapsSearch;
const revs = (C.avaliacoes || []).filter(r => r && r.texto);
const st = n => '★'.repeat(Math.round(n || 5)) + '☆'.repeat(5 - Math.round(n || 5));
$('#revList').innerHTML = revs.map((r, k) => `
  <figure class="rev rv" style="--d:${k * .07}s">
    <p class="rev-st" aria-label="${r.estrelas || 5} de 5 estrelas">${st(r.estrelas)}</p>
    <blockquote>${esc(r.texto).replace(/\n/g, '<br>')}</blockquote>
    ${r.detalhes ? `<p class="rev-det">${esc(r.detalhes)}</p>` : ''}
    <figcaption><span class="rev-av" aria-hidden="true">${esc((r.nome || '?').trim()[0])}</span><span class="rev-who"><b>${esc(r.nome || '')}</b><span>${r.quando ? esc(r.quando) + ' · ' : ''}Google</span></span></figcaption>
  </figure>`).join('');
$('#revList').hidden = !revs.length;
observeRv($('#revList'));

/* ---------- instagram ---------- */
$('#igGrid').innerHTML = ['iced-matcha', 'pink-matcha', 'latte', 'banana-toast', 'berry-iced-matcha', 'tortinha-de-chocolate-com-frutas-vermelhas']
  .map(id => byId[id]).filter(i => i && i.foto).slice(0, 6).map(i => `<img loading="lazy" src="${img(i.foto)}" alt="">`).join('');

/* ---------- contato ---------- */
const cards = [];
if (C.whatsapp) cards.push(['WhatsApp', 'Fale com a equipe', waLink('Olá, Urban Café!'), 'Conversar']);
if (C.telefone) cards.push(['Telefone', C.telefone, 'tel:' + C.telefone.replace(/\D/g, ''), 'Ligar']);
if (C.email) cards.push(['E-mail', C.email, 'mailto:' + C.email, 'Escrever']);
cards.push(['Instagram', '@' + C.instagram + ' · mensagens pelo direct', 'https://ig.me/m/' + C.instagram, 'Enviar mensagem']);
cards.push(['Cardápio online', 'Peça para retirar na loja', C.cardapioOnline, 'Fazer pedido']);
cards.push(['Linktree', 'Todos os links oficiais', C.linktree, 'Abrir']);
$('#ctCards').innerHTML = cards.map(([t, s, h, a]) => `<a class="ct" href="${h}" ${h.startsWith('http') ? 'target="_blank" rel="noopener"' : ''}><i>${a}</i><b>${t}</b><span>${esc(s)}</span></a>`).join('');
})();
