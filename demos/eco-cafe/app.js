(() => {
'use strict';
const C = window.ECO, MENU = window.ECO_MENU;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const brl = v => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const img = f => `img/menu/${f}.webp`;

/* tags derivadas só do texto oficial (nome + descrição) */
const TAGS = [
  ['sem-acucar', 'Sem açúcar', /sem (adicao de )?acucar|s\/ acucar|zero acucar|sem nenhum tipo de acucar|sem acucares|sem adicao de acucares/],
  ['sem-trigo', 'Sem trigo', /sem trigo|sem gluten/],
  ['sem-lactose', 'Sem lactose', /sem lactose|zero lactose/],
  ['proteico', 'Proteico', /protei|whey/],
  ['vegano', 'Vegano', /vegan/]
];
const ALL = MENU.flatMap(c => c.items.map(i => {
  const t = norm(i.n + ' ' + i.d);
  return { ...i, cat: c, tags: TAGS.filter(([, , re]) => re.test(t)).map(([k]) => k) };
}));
const byId = Object.fromEntries(ALL.map(i => [i.id, i]));
const byImg = Object.fromEntries(ALL.filter(i => i.img).map(i => [i.img, i]));
const tagName = Object.fromEntries(TAGS.map(([k, n]) => [k, n]));

const waLink = txt => C.whatsapp ? `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(txt)}` : '';
const fullAddr = `${C.endereco.rua}, ${C.endereco.cidade}, ${C.endereco.cep}`;
const geoQ = C.geo ? `${C.geo.lat},${C.geo.lng}` : fullAddr;
const mapsSearch = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Eco Café, ' + fullAddr);
const mapsRoute = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(geoQ);

/* ---------- header / drawer / nav ---------- */
const top = $('#top');
const onScroll = () => top.classList.toggle('scrolled', scrollY > 20);
addEventListener('scroll', onScroll, { passive: true }); onScroll();
const burger = $('#burger'), drawer = $('#drawer');
const setDrawer = open => {
  burger.setAttribute('aria-expanded', String(open));
  burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  drawer.hidden = !open; document.body.style.overflow = open ? 'hidden' : '';
  $$('nav a', drawer).forEach((a, k) => a.style.setProperty('--i', k));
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
  for (let k = 0; k < 8; k++) {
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
  $('#hoursTable').innerHTML = '<tbody>' + [1, 2, 3, 4, 5, 6, 0].map(k => {
    const h = C.horarios[k];
    return `<tr class="${k === d ? 'today' : ''}"><td>${DIAS[k]}</td>${h ? `<td>${fmtH(h[0])} às ${fmtH(h[1])}</td>` : '<td class="na">Fechado</td>'}</tr>`;
  }).join('') + '</tbody>';
  const n = $('#nowStatus'); n.textContent = st.txt; n.className = 'now ' + (st.open ? 'open' : 'closed');
  const eb = $('#heroStatus');
  eb.textContent = st.open ? 'Aberto agora · dentro do Eco Market' : 'Dentro do Eco Market · Presidente Prudente';
  eb.parentElement.classList.toggle('open', st.open);
};
renderHours(); setInterval(renderHours, 60000);

/* ---------- textos / links ---------- */
if (C.historia) $('#historia').textContent = C.historia;
$('#addrRua').textContent = C.endereco.rua; $('#addrComp').textContent = C.endereco.complemento;
$('#addrCid').textContent = C.endereco.cidade; $('#addrCep').textContent = C.endereco.cep;
$('#igPosts').textContent = C.instagramNumeros.posts; $('#igFol').textContent = C.instagramNumeros.seguidores;
['#igBtn', '#igGrid', '#footIg'].forEach(s => $(s).href = C.instagramUrl);
$('#footMenu').href = C.cardapioOnline;
$('#btnRota').href = mapsRoute; $('#mapLink').href = mapsSearch; $('#gLink').href = mapsSearch;
$('#ano').textContent = new Date().getFullYear();
if (C.ifood) { $('#ifoodBtn').href = C.ifood; $('#ifoodBtn').hidden = false; }
if (C.whatsapp) {
  $$('[data-wa]').forEach(a => a.href = waLink('Olá, Eco Café! Gostaria de fazer um pedido.'));
  $('#footTel').textContent = 'WhatsApp ' + C.telefoneExibicao;
  const f = $('#fabWa'); f.href = waLink('Olá, Eco Café!'); f.hidden = false;
} else $$('[data-wa]').forEach(a => a.hidden = true);

/* ---------- números do hero (calculados do cardápio) ---------- */
$('#fItens').textContent = ALL.length;
$('#fSemAcucar').textContent = ALL.filter(i => i.tags.includes('sem-acucar')).length;
$('#fSemTrigo').textContent = ALL.filter(i => /sem trigo/.test(norm(i.d))).length;
$('#fSemAcucar').nextElementSibling.textContent = 'itens sem açúcar na descrição';
$('#fSemTrigo').nextElementSibling.textContent = 'com massa ou pão sem trigo';

/* ---------- mapa ---------- */
if (!window.ECO_PREVIEW) {
  const mapIO = new IntersectionObserver(es => {
    if (!es[0].isIntersecting) return; mapIO.disconnect();
    const f = document.createElement('iframe');
    f.title = 'Mapa: Eco Café, ' + fullAddr; f.loading = 'lazy'; f.referrerPolicy = 'no-referrer-when-downgrade';
    f.src = 'https://www.google.com/maps?q=' + encodeURIComponent(geoQ) + '&z=17&output=embed';
    $('#mapBox').appendChild(f);
  }, { rootMargin: '300px' });
  mapIO.observe($('#mapBox'));
}

/* ---------- faixa ---------- */
const STRIP = ['Pão de fermentação natural', 'Ovos caipiras e orgânicos', 'Massa de waffle sem trigo', 'Doces sem açúcar', 'Café especial Unique', 'Matchás gelados', 'Smoothies proteicos', 'Brunch a qualquer hora'];
const sTxt = STRIP.map(s => `<span>${s}</span>`).join('');
$('#strip').innerHTML = sTxt + sTxt;

/* ---------- experiência ---------- */
const EXP = [
  ['brunch-a-qualquer-hora', 'ovos-cremosos', 'Brunch a qualquer hora', 'Ovos caipiras e orgânicos, omeletes, torta de frango com massa sem trigo e salada.'],
  ['toasts', 'avotoast', 'Toasts & sanduíches', 'Pão de fermentação natural e brioche: avotoast, ricota eggs, pastrami e os croques clássicos.'],
  ['waffles', 'waffle-de-frutas', 'Waffles', 'Massa sem trigo — do Waffle Eco ao Quarteco — e o waffle de pão de queijo da casa.'],
  ['cafes', 'espresso-nevado', 'Cafés & matchás', 'Espresso, café coado no Clever, cafés especiais Unique e matchás gelados.'],
  ['sobremesas', 'brownie-belga-cremoso', 'Doces', 'Bolos, tortas montadas na hora, cookies e brownies — muitos sem açúcar refinado.'],
  ['tambem-para-levar', 'pudim-de-chia-e-aveia', 'Para levar', 'Doce de leite, brigadeiro, geleia e pesto da casa, em potes para levar.']
];
$('#expGrid').innerHTML = EXP.map(([cat, ph, t, s], k) => {
  const c = MENU.find(x => x.id === cat); if (!c) return '';
  const p = byImg[ph] ? ph : c.items.find(i => i.img)?.img;
  return `<a class="exp-card rv" style="--d:${(k % 3) * .08}s" href="#cat-${cat}" data-cat="${cat}">
    <span class="ph"><img loading="lazy" src="${img(p)}" alt="" width="400" height="300"></span>
    <span class="tx"><span class="num">${c.items.length} itens</span><h3>${t}</h3><p>${s}</p><span class="go">Ver no cardápio <svg><use href="#i-arrow"/></svg></span></span></a>`;
}).join('');
observeRv($('#expGrid'));
$('#expGrid').addEventListener('click', e => {
  const a = e.target.closest('[data-cat]'); if (!a) return;
  e.preventDefault(); resetMenu(); goCat(a.dataset.cat);
});

/* ---------- cardápio ---------- */
$('#aviso').textContent = (window.ECO_AVISO || '').replace(/\s*\n\s*-?\s*/g, ' — ').replace(/^(.)(.*)$/, (m, a, b) => a + b.toLowerCase()).replace('celíacos', 'celíacos');
if (!window.ECO_AVISO) $('#aviso').hidden = true;
let grupo = 'todos', q = '', tag = '';
const menuEl = $('#menu'), catNav = $('#catNav');
$('#tags').innerHTML = '<span class="sr">Filtrar pela descrição do cardápio:</span>' + TAGS.map(([k, n]) => {
  const c = ALL.filter(i => i.tags.includes(k)).length;
  return `<button class="chip" data-t="${k}" aria-pressed="false"><svg><use href="#i-leaf"/></svg>${n} <small>${c}</small></button>`;
}).join('');
const hl = (s, words) => {
  const out = esc(s); if (!words.length) return out;
  const n = norm(out), ranges = [];
  words.forEach(w => { let i = n.indexOf(w); while (i > -1) { ranges.push([i, i + w.length]); i = n.indexOf(w, i + w.length); } });
  if (!ranges.length) return out;
  ranges.sort((a, b) => a[0] - b[0]);
  let res = '', last = 0;
  ranges.forEach(([a, b]) => { if (a < last) return; res += out.slice(last, a) + '<mark>' + out.slice(a, b) + '</mark>'; last = b; });
  return res + out.slice(last);
};
const priceHtml = i => `<span class="price">${brl(i.p)}</span>`;
const renderMenu = () => {
  const words = norm(q.trim()).split(/\s+/).filter(Boolean);
  let total = 0, html = '', nav = '';
  MENU.forEach(c => {
    if (grupo !== 'todos' && c.g !== grupo) return;
    const its = ALL.filter(i => i.cat === c && (!tag || i.tags.includes(tag)) && (!words.length || words.every(w => norm(i.n + ' ' + i.d + ' ' + c.n).includes(w))));
    if (!its.length) return;
    total += its.length;
    const ph = its.filter(i => i.img), np = its.filter(i => !i.img);
    nav += `<a href="#cat-${c.id}" data-c="${c.id}">${esc(c.n)}</a>`;
    html += `<section class="mcat" id="cat-${c.id}" aria-labelledby="h-${c.id}">
      <div class="mcat-h"><div><h3 id="h-${c.id}">${esc(c.n)}</h3>${c.note ? `<span class="note">${esc(c.note)}</span>` : ''}</div><span>${its.length} ${its.length > 1 ? 'itens' : 'item'}</span></div>
      ${ph.length ? `<div class="grid">${ph.map(i => `
        <div class="mi-w">
          <button class="mi" data-item="${i.id}" aria-label="${esc(i.n)}, ${brl(i.p)} — ver detalhes">
            <span class="ph"><img loading="lazy" src="${img(i.img)}" alt="" width="300" height="225"></span>
            <span class="tx"><h4>${hl(i.n, words)}</h4>${i.d ? `<p>${hl(i.d, words)}</p>` : ''}
              ${i.tags.length ? `<span class="tagl">${i.tags.map(t => `<span>${tagName[t]}</span>`).join('')}</span>` : ''}${priceHtml(i)}</span>
          </button>
          <button class="add" data-add="${i.id}" aria-label="Adicionar ${esc(i.n)} à sacola">+</button>
        </div>`).join('')}</div>` : ''}
      ${np.length ? `<div class="list">${np.map(i => `
        <div class="lr-w">
          <button class="lr" data-item="${i.id}" aria-label="${esc(i.n)}, ${brl(i.p)} — ver detalhes"><h4>${hl(i.n, words)}</h4>${priceHtml(i)}</button>
          <button class="add" data-add="${i.id}" aria-label="Adicionar ${esc(i.n)} à sacola">+</button>
        </div>`).join('')}</div>` : ''}
    </section>`;
  });
  menuEl.innerHTML = html; catNav.innerHTML = nav;
  $('#menuEmpty').hidden = total > 0;
  const filt = words.length || grupo !== 'todos' || tag;
  $('#menuCount').textContent = total ? `${total} ${total > 1 ? 'itens' : 'item'}${filt ? ' encontrados' : ' no cardápio'}${tag ? ` · “${tagName[tag]}” conforme a descrição oficial` : ''}` : '';
  $$('.mcat', menuEl).forEach(s => catIO.observe(s));
};
const catIO = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  $$('a', catNav).forEach(a => {
    const on = a.dataset.c === e.target.id.slice(4); a.classList.toggle('on', on);
    if (on) catNav.scrollTo({ left: a.offsetLeft - 20, behavior: RM ? 'auto' : 'smooth' });
  });
}), { rootMargin: '-35% 0px -60% 0px' });
const goCat = id => { const s = $('#cat-' + id); if (s) s.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' }); };
catNav.addEventListener('click', e => { const a = e.target.closest('a'); if (!a) return; e.preventDefault(); goCat(a.dataset.c); });
const toTools = () => { if ($('#menuTools').getBoundingClientRect().top < 0) $('#menu').scrollIntoView({ behavior: RM ? 'auto' : 'smooth' }); };

let qT;
const qIn = $('#q'), qClear = $('#qClear');
qIn.addEventListener('input', () => {
  qClear.hidden = !qIn.value; clearTimeout(qT);
  qT = setTimeout(() => { q = qIn.value; renderMenu(); }, 140);
});
qClear.addEventListener('click', () => { qIn.value = ''; q = ''; qClear.hidden = true; renderMenu(); qIn.focus(); });
const setGrupo = g => { grupo = g; $$('#filters .chip').forEach(b => { const on = b.dataset.g === g; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); };
const setTag = t => { tag = t; $$('#tags .chip').forEach(b => { const on = b.dataset.t === t; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); };
$('#filters').addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; setGrupo(b.dataset.g); renderMenu(); toTools(); });
$('#tags').addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; setTag(tag === b.dataset.t ? '' : b.dataset.t); renderMenu(); toTools(); });
const resetMenu = () => { qIn.value = ''; q = ''; qClear.hidden = true; setGrupo('todos'); setTag(''); renderMenu(); };
$('#resetMenu').addEventListener('click', resetMenu);
renderMenu();

/* ---------- item ---------- */
const dlg = $('#itemDlg');
let dlgQty = 1;
const openItem = id => {
  const i = byId[id]; if (!i) return;
  dlgQty = 1;
  $('#dlgBody').className = 'dlg-body' + (i.img ? '' : ' nophoto');
  $('#dlgBody').innerHTML = `
    ${i.img ? `<div class="dlg-ph"><img src="${img(i.img)}" alt="${esc(i.n)}"></div>` : ''}
    <div class="dlg-tx">
      <p class="kicker">${esc(i.cat.n)}</p>
      <h3 id="dlgTitle">${esc(i.n)}</h3>
      ${i.d ? `<p>${esc(i.d).replace(/\n/g, '<br>')}</p>` : ''}
      ${i.tags.length ? `<span class="tagl">${i.tags.map(t => `<span>${tagName[t]}</span>`).join('')}</span>` : ''}
      ${priceHtml(i)}
      ${i.cat.note ? `<p class="fine">${esc(i.cat.note)}.</p>` : ''}
      <label class="fld"><span>Observação (opcional)</span>
        <textarea id="dlgObs" rows="2" maxlength="140" placeholder="Ex.: sabor, variedade, sem algum ingrediente…"></textarea></label>
      <div class="dlg-actions">
        <div class="qty" role="group" aria-label="Quantidade">
          <button type="button" data-q="-1" aria-label="Diminuir">−</button><output id="dlgQ">1</output><button type="button" data-q="1" aria-label="Aumentar">+</button>
        </div>
        <button class="btn btn-dark grow" id="dlgAdd" data-id="${i.id}">Adicionar · <span id="dlgTot">${brl(i.p)}</span></button>
      </div>
    </div>`;
  dlg.showModal();
};
$('#dlgBody').addEventListener('click', e => {
  const qb = e.target.closest('[data-q]');
  if (qb) {
    dlgQty = Math.max(1, Math.min(30, dlgQty + +qb.dataset.q));
    $('#dlgQ').textContent = dlgQty;
    $('#dlgTot').textContent = brl(byId[$('#dlgAdd').dataset.id].p * dlgQty);
  }
  const a = e.target.closest('#dlgAdd');
  if (a) { addToBag(a.dataset.id, dlgQty, $('#dlgObs').value.trim()); dlg.close(); }
});
document.addEventListener('click', e => {
  const ad = e.target.closest('[data-add]');
  if (ad) { addToBag(ad.dataset.add, 1, ''); ad.classList.remove('pop'); void ad.offsetWidth; ad.classList.add('pop'); return; }
  const b = e.target.closest('[data-item]'); if (b) openItem(b.dataset.item);
  if (e.target.closest('[data-close]')) e.target.closest('dialog')?.close();
  if (e.target.closest('[data-open-bag]')) { e.preventDefault(); openBag(); }
});

/* ---------- sacola / pedido ---------- */
let bag = [];
try { bag = JSON.parse(localStorage.getItem('eco-bag') || '[]').filter(l => byId[l.id]); } catch (e) { bag = []; }
const saveBag = () => { try { localStorage.setItem('eco-bag', JSON.stringify(bag)); } catch (e) {} };
const bagCount = () => bag.reduce((s, l) => s + l.q, 0);
const bagTotal = () => bag.reduce((s, l) => s + byId[l.id].p * l.q, 0);
const toast = msg => {
  const t = $('#toast'); t.textContent = msg; t.hidden = false; t.classList.remove('show'); void t.offsetWidth; t.classList.add('show');
  clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2200);
};
function addToBag(id, q, obs) {
  const l = bag.find(x => x.id === id && x.obs === obs);
  if (l) l.q += q; else bag.push({ id, q, obs });
  saveBag(); renderBag(); toast(`${byId[id].n} adicionado à sacola`);
}
const bagDlg = $('#bagDlg');
function renderBag() {
  const n = bagCount(), tot = bagTotal();
  $('#bagBar').hidden = !n;
  document.body.classList.toggle('has-bag', !!n);
  $('#bagN').textContent = n; $('#bagT').textContent = brl(tot);
  $$('[data-bag-count]').forEach(el => { el.textContent = n; el.hidden = !n; });
  $('#bagItems').innerHTML = bag.length ? bag.map((l, k) => {
    const i = byId[l.id];
    return `<li class="bl">
      ${i.img ? `<img src="${img(i.img)}" alt="" width="58" height="58">` : '<span class="bl-ph" aria-hidden="true"><svg><use href="#i-leaf"/></svg></span>'}
      <div class="bl-tx"><b>${esc(i.n)}</b>${l.obs ? `<small>Obs.: ${esc(l.obs)}</small>` : ''}<span class="price">${brl(i.p * l.q)}</span></div>
      <div class="qty qty-sm" role="group" aria-label="Quantidade de ${esc(i.n)}">
        <button type="button" data-bq="${k}" data-d="-1" aria-label="${l.q === 1 ? 'Remover' : 'Diminuir'} ${esc(i.n)}">${l.q === 1 ? '×' : '−'}</button><output>${l.q}</output><button type="button" data-bq="${k}" data-d="1" aria-label="Aumentar ${esc(i.n)}">+</button>
      </div></li>`;
  }).join('') : '<li class="bag-empty">Sua sacola está vazia. <a href="#cardapio" data-close>Ver cardápio</a></li>';
  $('#bagTotal').textContent = brl(tot);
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
  $('#bagStatus').textContent = st.open ? st.txt : (st.txt ? st.txt + '. Você pode enviar o pedido e a loja responde quando abrir.' : '');
  $('#bagStatus').className = 'bag-status ' + (st.open ? 'open' : 'closed');
  $('#bagDone').hidden = true;
  renderBag(); bagDlg.showModal();
}
$('#bagBar').addEventListener('click', openBag);
const syncMode = () => {
  const ent = $('input[name=modo]:checked').value === 'Entrega';
  $('#endW').hidden = !ent; $('#entregaNote').hidden = !ent;
};
$$('input[name=modo]').forEach(r => r.addEventListener('change', syncMode));
$('#bagForm').addEventListener('input', () => { $('#bagErr').hidden = true; });
$('#bagClear').addEventListener('click', () => { bag = []; saveBag(); renderBag(); });
const orderText = f => {
  const L = ['*Pedido pelo site — Eco Café*', ''];
  bag.forEach(l => { const i = byId[l.id]; L.push(`${l.q}x ${i.n} — ${brl(i.p * l.q)}`); if (l.obs) L.push(`   Obs.: ${l.obs}`); });
  L.push('', `*Total dos itens: ${brl(bagTotal())}*`);
  if (f.modo === 'Entrega') L.push('', '*Entrega*', `Endereço: ${f.end}`, '_(taxa e prazo a confirmar)_');
  else L.push('', '*Retirada na loja*', `${C.endereco.rua} (${C.endereco.complemento})`);
  L.push(`Horário desejado: ${f.hora || 'assim que possível'}`);
  L.push('', `Nome: ${f.nome}`);
  if (f.obs) L.push(`Observações: ${f.obs}`);
  L.push('', 'Forma de pagamento: a combinar.');
  return L.join('\n');
};
$('#bagForm').addEventListener('submit', e => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(e.target).entries());
  const err = $('#bagErr');
  if (f.modo === 'Entrega' && !(f.end || '').trim()) { err.textContent = 'Informe o endereço de entrega.'; err.hidden = false; $('#fEnd').focus(); return; }
  if (!(f.nome || '').trim()) { err.textContent = 'Informe seu nome.'; err.hidden = false; $('#fNome').focus(); return; }
  err.hidden = true;
  window.open(waLink(orderText(f)), '_blank', 'noopener');
  $('#bagDone').hidden = false;
});
renderBag();
$$('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d) d.close(); }));

/* ---------- galeria + lightbox ---------- */
const GAL = ['waffle-de-frutas', 'avotoast', 'berry-matcha-latte', 'toast-caprese', 'quarteco', 'pistache-iced-latte-gelado',
  'croque-madame', 'smoothie-frutas-vermelhas', 'ricota-eggs', 'torta-de-morango-com-chocolate-s-acucar-montada-na-hora', 'mocha-gelado-da-eco',
  'omelete-e-salada', 'bolo-pao-de-mel-montado-na-hora', 'capuccino-italiano', 'banana-toast', 'parfait-de-iogurte', 'panqueca-kids', 'suco-verde']
  .map(k => byImg[k]).filter(Boolean);
$('#gal').innerHTML = GAL.map((i, k) => `<button class="gi" data-g="${k}" aria-label="Ampliar foto: ${esc(i.n)}"><img loading="lazy" src="${img(i.img)}" alt="${esc(i.n)}"><span>${esc(i.n)}</span></button>`).join('');
const lb = $('#lb'); let gk = 0;
const showG = k => { gk = (k + GAL.length) % GAL.length; const i = GAL[gk]; $('#lbImg').src = img(i.img); $('#lbImg').alt = i.n; $('#lbCap').textContent = i.n; };
$('#gal').addEventListener('click', e => { const b = e.target.closest('.gi'); if (!b) return; showG(+b.dataset.g); lb.showModal(); });
$('#lbPrev').onclick = () => showG(gk - 1); $('#lbNext').onclick = () => showG(gk + 1);
lb.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') showG(gk - 1); if (e.key === 'ArrowRight') showG(gk + 1); });
let tx0 = null;
lb.addEventListener('touchstart', e => { tx0 = e.touches[0].clientX; }, { passive: true });
lb.addEventListener('touchend', e => { if (tx0 == null) return; const dx = e.changedTouches[0].clientX - tx0; if (Math.abs(dx) > 50) showG(gk + (dx < 0 ? 1 : -1)); tx0 = null; });

/* ---------- instagram ---------- */
$('#igGrid').innerHTML = ['berry-matcha-latte', 'avotoast', 'waffle-eco', 'brownie-belga-cremoso', 'chocolate-quente-cremoso', 'toast-de-bacon-e-ovos']
  .map(k => byImg[k]).filter(Boolean).map(i => `<img loading="lazy" src="${img(i.img)}" alt="">`).join('');

/* ---------- avaliações (somente reais, coladas em config.js) ---------- */
const revs = (C.avaliacoes || []).filter(r => r && r.texto);
$('#revList').innerHTML = revs.map(r => `<figure class="rev"><p aria-label="${r.estrelas || 5} de 5 estrelas">${'★'.repeat(r.estrelas || 5)}</p>
  <blockquote>${esc(r.texto).replace(/\n/g, '<br>')}</blockquote><figcaption>${esc(r.nome)}${r.quando ? ' · ' + esc(r.quando) : ''} · ${esc(r.fonte || 'Google')}</figcaption></figure>`).join('');
$('#revList').hidden = !revs.length;
})();
