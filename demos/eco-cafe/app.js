(() => {
'use strict';
const C = window.ECO, MENU = window.ECO_MENU;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const brl = v => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const img = f => `img/menu/${f}.webp`;
const hd = f => `img/menu/hd/${f}.webp`;
const srcset = f => `srcset="${img(f)} 600w, ${hd(f)} 1200w"`;
const priceHtml = i => `<span class="price">${brl(i.preco)}</span>`;

/* filtros derivados apenas do texto oficial (nome + descrição) */
const TAGS = [
  ['sem-acucar', 'Sem açúcar', /sem (adicao de )?acucar|s\/ acucar|zero acucar|sem nenhum tipo de acucar|sem adicao de acucares/],
  ['sem-trigo', 'Sem trigo', /sem trigo|sem gluten/],
  ['sem-lactose', 'Sem lactose', /sem lactose|zero lactose/],
  ['proteico', 'Proteico', /protei|whey/],
  ['vegano', 'Vegano', /vegan/]
];
const tagName = Object.fromEntries(TAGS.map(([k, n]) => [k, n]));
const ALL = MENU.flatMap(c => c.itens.map(i => {
  const t = norm(i.nome + ' ' + i.desc);
  return { ...i, cat: c, tags: TAGS.filter(([, , re]) => re.test(t)).map(([k]) => k) };
}));
const byId = Object.fromEntries(ALL.map(i => [i.id, i]));
const byFoto = Object.fromEntries(ALL.filter(i => i.foto).map(i => [i.foto, i]));
const tagHtml = i => i.tags.length ? `<span class="tagl">${i.tags.map(t => `<span>${tagName[t]}</span>`).join('')}</span>` : '';

const waLink = txt => C.whatsapp ? `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(txt)}` : '';
const fullAddr = `${C.endereco.rua}, ${C.endereco.cidade}, ${C.endereco.cep}`;
const geoQ = C.geo ? `${C.geo.lat},${C.geo.lng}` : fullAddr;
const mapsSearch = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Eco Café, ' + fullAddr);
const mapsRoute = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(geoQ);

/* ---------- loader ---------- */
const ready = () => document.body.classList.add('ready');
let seen = false; try { seen = !!sessionStorage.getItem('eco-seen'); sessionStorage.setItem('eco-seen', '1'); } catch (e) {}
const T0 = performance.now(), MIN_LOADER = RM || seen ? 0 : 1800;
if (seen) document.body.classList.add('fast');
addEventListener('load', () => setTimeout(ready, Math.max(0, MIN_LOADER - (performance.now() - T0))));
setTimeout(ready, seen ? 1200 : 2600);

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

/* ---------- parallax suave (fora do início) ---------- */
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
  const eb = $('#statusHero');
  eb.textContent = st.open ? 'Aberto agora · Eco Market' : 'Dentro do Eco Market';
  eb.parentElement.classList.toggle('open', st.open);
};
renderHours(); setInterval(renderHours, 60000);

/* ---------- textos / links ---------- */
if (C.historia) $('#historia').textContent = C.historia;
$('#addrRua').textContent = C.endereco.rua; $('#addrComp').textContent = C.endereco.complemento;
$('#addrCid').textContent = C.endereco.cidade; $('#addrCep').textContent = C.endereco.cep;
$('#igPosts').textContent = C.instagramNumeros.posts; $('#igFol').textContent = C.instagramNumeros.seguidores;
$('#igBtn').href = C.instagramUrl; $('#igGrid').href = C.instagramUrl;
$('#btnRota').href = mapsRoute; $('#btnMaps').href = mapsSearch; $('#btnMaps2').href = mapsSearch;
$('#ano').textContent = new Date().getFullYear();
if (C.ifood) { $('#ifoodBtn').href = C.ifood; $('#ifoodBtn').hidden = false; }
if (C.whatsapp) {
  const hi = waLink('Olá, Eco Café! Gostaria de fazer um pedido.');
  $('#ctaWa').href = hi; $('#footWa').href = hi;
  const f = $('#fabWa'); f.href = waLink('Olá, Eco Café!'); f.hidden = false;
} else { $('#ctaWa').href = '#cardapio'; $('#ctaWa').removeAttribute('target'); $('#footWa').hidden = true; }
const av = $('#aviso');
if (window.ECO_AVISO) av.textContent = window.ECO_AVISO.replace(/\s*\n\s*-?\s*/g, ' — ').replace(/^(.)(.*)$/s, (m, a, b) => a + b.toLowerCase()); else av.hidden = true;

/* ---------- mapa (iframe só quando visível) ---------- */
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
const mqTxt = ['Pão de fermentação natural', 'Ovos caipiras e orgânicos', 'Massa de waffle sem trigo', 'Doces sem açúcar', 'Café especial Unique', 'Matchás gelados', 'Brunch a qualquer hora']
  .map(s => `<span>${s}</span>`).join('');
$('#mq').innerHTML = mqTxt + mqTxt;

/* ---------- destaques ---------- */
const DEST = ['waffle-de-frutas', 'ricota-eggs', 'berry-matcha-latte', 'quarteco', 'pistache-iced-latte-gelado', 'croque-madame',
  'torta-de-morango-com-chocolate-s-acucar-montada-na-hora', 'avotoast', 'smoothie-frutas-vermelhas', 'bolo-pao-de-mel-montado-na-hora'].map(f => byFoto[f]).filter(Boolean);
$('#destRail').innerHTML = DEST.map(i => `
  <button class="dcard" data-item="${i.id}" aria-label="${esc(i.nome)} — ver detalhes">
    <span class="ph"><img loading="lazy" src="${img(i.foto)}" ${srcset(i.foto)} sizes="(max-width:640px) 80vw, 360px" alt="${esc(i.nome)}"></span>
    <span class="tx"><span class="t">${esc(i.nome)}</span><span class="d">${esc(i.desc)}</span>${priceHtml(i)}</span>
  </button>`).join('');
const rail = $('#destRail');
const step = () => ($('.dcard', rail)?.offsetWidth || 300) + 22;
$('#destPrev').onclick = () => rail.scrollBy({ left: -step(), behavior: RM ? 'auto' : 'smooth' });
$('#destNext').onclick = () => rail.scrollBy({ left: step(), behavior: RM ? 'auto' : 'smooth' });

/* ---------- experiência ---------- */
const EXP = [
  ['e1', 'brunch-a-qualquer-hora', 'ovos-cremosos', 'Brunch a qualquer hora', 'Ovos caipiras e orgânicos'],
  ['e2', 'matchas-gelados', 'berry-matcha-latte', 'Matchás gelados', 'Matchá, leite e frutas vermelhas'],
  ['e3', 'waffles', 'waffle-de-frutas', 'Waffles', 'Massa sem trigo'],
  ['e4', 'toasts', 'avotoast', 'Toasts', 'Pão de fermentação natural'],
  ['e5', 'sobremesas', 'brownie-belga-cremoso', 'Sobremesas', 'Bolos, tortas e cookies']
];
$('#expGrid').innerHTML = EXP.map(([cls, cat, f, t, s], k) => {
  const c = MENU.find(x => x.id === cat); if (!c) return '';
  const ph = byFoto[f] ? f : c.itens.find(i => i.foto)?.foto;
  return `<a class="exp ${cls} rv" style="--d:${k * .08}s" href="#cat-${cat}" data-cat="${cat}">
    <img loading="lazy" src="${img(ph)}" ${srcset(ph)} sizes="(max-width:1020px) 100vw, 45vw" alt="">
    <span class="cap"><b>${t}</b><span>${s}</span></span></a>`;
}).join('');
observeRv($('#expGrid'));
$('#expGrid').addEventListener('click', e => {
  const a = e.target.closest('[data-cat]'); if (!a) return;
  e.preventDefault(); resetMenu(); goCat(a.dataset.cat);
});

/* ---------- cardápio ---------- */
let bag = [];
try { bag = JSON.parse(localStorage.getItem('eco-bag') || '[]').filter(l => byId[l.id]); } catch (e) { bag = []; }
const qtyOf = id => bag.reduce((s, l) => s + (l.id === id ? l.q : 0), 0);
function syncAdds() {
  $$('[data-add]').forEach(b => {
    const n = qtyOf(b.dataset.add), nome = byId[b.dataset.add].nome;
    b.classList.toggle('in', n > 0);
    if (n) b.dataset.n = n; else delete b.dataset.n;
    $('b', b).textContent = n ? `${n} na sacola` : 'Adicionar';
    b.setAttribute('aria-label', n ? `Adicionar mais um ${nome} (${n} na sacola)` : `Adicionar ${nome} à sacola`);
  });
}
let grupo = 'todos', q = '', tag = '';
const menuEl = $('#menu'), catNav = $('#catNav');
$('#tags').innerHTML = TAGS.map(([k, n]) => `<button class="chip" data-t="${k}" aria-pressed="false">${n}<small>${ALL.filter(i => i.tags.includes(k)).length}</small></button>`).join('');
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
const renderMenu = () => {
  const words = norm(q.trim()).split(/\s+/).filter(Boolean);
  let total = 0, html = '', nav = '';
  MENU.forEach(c => {
    if (grupo !== 'todos' && c.grupo !== grupo) return;
    const its = ALL.filter(i => i.cat === c && (!tag || i.tags.includes(tag)) && (!words.length || words.every(w => norm(i.nome + ' ' + i.desc + ' ' + c.nome).includes(w))));
    if (!its.length) return;
    total += its.length;
    const ph = its.filter(i => i.foto), np = its.filter(i => !i.foto);
    nav += `<a href="#cat-${c.id}" data-c="${c.id}">${esc(c.nome)}</a>`;
    html += `<section class="mcat" id="cat-${c.id}" aria-labelledby="h-${c.id}">
      <div class="mcat-h"><div><h3 id="h-${c.id}">${esc(c.nome)}</h3>${c.nota ? `<span class="note">${esc(c.nota)}</span>` : ''}</div><span>${its.length} ${its.length > 1 ? 'itens' : 'item'}</span></div>
      ${ph.length ? `<div class="grid">${ph.map(i => `
        <div class="mi-w">
          <button class="mi" data-item="${i.id}" aria-label="${esc(i.nome)}, ${brl(i.preco)} — ver detalhes">
            <span class="ph"><img loading="lazy" src="${img(i.foto)}" ${srcset(i.foto)} sizes="(max-width:640px) 50vw, 290px" alt="" width="600" height="800"></span>
            <span class="tx"><span class="t">${hl(i.nome, words)}</span>${i.desc ? `<span class="d">${hl(i.desc, words)}</span>` : ''}${tagHtml(i)}${priceHtml(i)}</span>
          </button>
          <button class="add" data-add="${i.id}" aria-label="Adicionar ${esc(i.nome)} à sacola"><span aria-hidden="true">+</span><b>Adicionar</b></button>
        </div>`).join('')}</div>` : ''}
      ${np.length ? `<div class="list">${np.map(i => `
        <div class="lr-w">
          <button class="lr" data-item="${i.id}" aria-label="${esc(i.nome)}, ${brl(i.preco)} — ver detalhes">
            <span class="t">${hl(i.nome, words)}</span>${priceHtml(i)}${i.desc ? `<span class="d">${hl(i.desc, words)}</span>` : ''}
          </button>
          <button class="add add-sm" data-add="${i.id}" aria-label="Adicionar ${esc(i.nome)} à sacola"><span aria-hidden="true">+</span><b>Adicionar</b></button>
        </div>`).join('')}</div>` : ''}
    </section>`;
  });
  menuEl.innerHTML = html; catNav.innerHTML = nav;
  $('#menuEmpty').hidden = total > 0;
  const filt = words.length || grupo !== 'todos' || tag;
  $('#menuCount').textContent = total ? `${total} ${total > 1 ? 'itens' : 'item'}${filt ? ' encontrados' : ' no cardápio'}${tag ? ` · “${tagName[tag]}” conforme a descrição oficial` : ''}` : '';
  $$('.mcat', menuEl).forEach(s => catIO.observe(s));
  syncAdds();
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
const setGrupo = g => { grupo = g; $$('#filters .chip').forEach(b => { const on = b.dataset.g === g; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); };
const setTag = t => { tag = t; $$('#tags .chip').forEach(b => { const on = b.dataset.t === t; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }); };
const toTools = () => { if ($('#menuTools').getBoundingClientRect().top < 0) $('#menuTools').scrollIntoView({ behavior: RM ? 'auto' : 'smooth' }); };
$('#filters').addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; setGrupo(b.dataset.g); renderMenu(); toTools(); });
$('#tags').addEventListener('click', e => { const b = e.target.closest('.chip'); if (!b) return; setTag(tag === b.dataset.t ? '' : b.dataset.t); renderMenu(); toTools(); });
const resetMenu = () => { qIn.value = ''; q = ''; qClear.hidden = true; setGrupo('todos'); setTag(''); renderMenu(); };
$('#resetMenu').addEventListener('click', resetMenu);
renderMenu();
/* botão flutuante do WhatsApp sai de cima dos botões enquanto o cardápio está na tela */
new IntersectionObserver(es => document.body.classList.toggle('in-menu', es[0].isIntersecting), { rootMargin: '-80px 0px -120px 0px' }).observe($('#cardapio'));

/* ---------- item ---------- */
const dlg = $('#itemDlg');
let dlgQty = 1;
const openItem = id => {
  const i = byId[id]; if (!i) return;
  dlgQty = 1;
  $('#dlgBody').className = 'dlg-body' + (i.foto ? '' : ' nophoto');
  $('#dlgBody').innerHTML = `
    ${i.foto ? `<div class="dlg-ph"><img src="${hd(i.foto)}" alt="${esc(i.nome)}"></div>` : ''}
    <div class="dlg-tx">
      <p class="kicker">${esc(i.cat.nome)}</p>
      <h3 id="dlgTitle">${esc(i.nome)}</h3>
      ${i.desc ? `<p>${esc(i.desc).replace(/\n/g, '<br>')}</p>` : ''}
      ${tagHtml(i)}
      ${priceHtml(i)}
      ${i.cat.nota ? `<p class="fine">${esc(i.cat.nota)}.</p>` : ''}
      <label class="fld"><span>Observação (opcional)</span>
        <textarea id="dlgObs" rows="2" maxlength="140" placeholder="Ex.: sabor, variedade, sem algum ingrediente…"></textarea></label>
      <div class="dlg-actions">
        <div class="qty" role="group" aria-label="Quantidade">
          <button type="button" data-q="-1" aria-label="Diminuir">−</button><output id="dlgQ">1</output><button type="button" data-q="1" aria-label="Aumentar">+</button>
        </div>
        <button class="btn btn-rose grow" id="dlgAdd" data-id="${i.id}">Adicionar · <span id="dlgTot">${brl(i.preco)}</span></button>
      </div>
      <p class="fine">Retirada na loja ou entrega · a loja confirma pelo WhatsApp.</p>
      <button type="button" class="share" id="dlgShare"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7 8l5-5 5 5M5 13v6h14v-6"/></svg>Compartilhar este item</button>
      ${sug(i)}
    </div>`;
  $('#dlgBody').scrollTop = 0; dlg.scrollTop = 0;
  try { history.replaceState(null, '', '#item-' + i.id); } catch (e) {}
  if (!dlg.open) dlg.showModal();
};
/* sugestões: outros itens com foto da mesma categoria (depois, do mesmo grupo) */
const sug = i => {
  const pool = [...ALL.filter(x => x.cat === i.cat), ...ALL.filter(x => x.cat !== i.cat && x.cat.grupo === i.cat.grupo)]
    .filter(x => x.foto && x.id !== i.id && x.foto !== i.foto);
  const seenF = new Set(), out = [];
  for (const x of pool) { if (seenF.has(x.foto)) continue; seenF.add(x.foto); out.push(x); if (out.length === 3) break; }
  return out.length ? `<div class="sug"><p class="kicker">Também no cardápio</p><div class="sug-row">${out.map(x =>
    `<button type="button" class="sug-i" data-item="${x.id}" aria-label="${esc(x.nome)}, ${brl(x.preco)} — ver detalhes"><img src="${img(x.foto)}" alt="" loading="lazy" width="600" height="800"><span>${esc(x.nome)}</span><b>${brl(x.preco)}</b></button>`).join('')}</div></div>` : '';
};
dlg.addEventListener('close', () => { if (/^#item-/.test(location.hash)) try { history.replaceState(null, '', '#cardapio'); } catch (e) {} });
const shareItem = async id => {
  const i = byId[id], url = location.href.split('#')[0] + '#item-' + id;
  const data = { title: `${i.nome} · Eco Café`, text: `${i.nome} — ${brl(i.preco)} no Eco Café`, url };
  try { if (navigator.share) { await navigator.share(data); return; } } catch (e) { if (e.name === 'AbortError') return; }
  try { await navigator.clipboard.writeText(url); toast('Link do item copiado'); }
  catch (e) { prompt('Copie o link do item:', url); }
};
const fromHash = () => { const m = location.hash.match(/^#item-(.+)$/); if (m && byId[decodeURIComponent(m[1])]) openItem(decodeURIComponent(m[1])); };
addEventListener('hashchange', fromHash);
$('#dlgBody').addEventListener('click', e => {
  const qb = e.target.closest('[data-q]');
  if (qb) {
    dlgQty = Math.max(1, Math.min(30, dlgQty + +qb.dataset.q));
    $('#dlgQ').textContent = dlgQty;
    $('#dlgTot').textContent = brl(byId[$('#dlgAdd').dataset.id].preco * dlgQty);
  }
  if (e.target.closest('#dlgShare')) { shareItem($('#dlgAdd').dataset.id); return; }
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
const saveBag = () => { try { localStorage.setItem('eco-bag', JSON.stringify(bag)); } catch (e) {} };
const bagCount = () => bag.reduce((s, l) => s + l.q, 0);
const bagTotal = () => bag.reduce((s, l) => s + byId[l.id].preco * l.q, 0);
const toast = msg => {
  const t = $('#toast'); t.textContent = msg; t.hidden = false; t.classList.remove('show'); void t.offsetWidth; t.classList.add('show');
  clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2200);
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
      <div class="bl-tx"><b>${esc(i.nome)}</b>${l.obs ? `<small>Obs.: ${esc(l.obs)}</small>` : ''}<span class="price">${brl(i.preco * l.q)}</span></div>
      <div class="qty qty-sm" role="group" aria-label="Quantidade de ${esc(i.nome)}">
        <button type="button" data-bq="${k}" data-d="-1" aria-label="${l.q === 1 ? 'Remover' : 'Diminuir'} ${esc(i.nome)}">${l.q === 1 ? '×' : '−'}</button><output>${l.q}</output><button type="button" data-bq="${k}" data-d="1" aria-label="Aumentar ${esc(i.nome)}">+</button>
      </div></li>`;
  }).join('') : '<li class="bag-empty">Sua sacola está vazia. <a href="#cardapio" data-close>Ver cardápio</a></li>';
  $('#bagTotal').textContent = brl(tot);
  $('#bagForm').hidden = !bag.length;
  syncAdds();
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
  fillCli(); setHoras(st);
  renderBag(); bagDlg.showModal();
}
bagBar.addEventListener('click', openBag);
$$('[data-bagcta]').forEach(a => a.addEventListener('click', e => { if (bag.length) { e.preventDefault(); openBag(); } }));
const fillCli = () => {
  let c = null; try { c = JSON.parse(localStorage.getItem('eco-cli') || 'null'); } catch (e) {}
  if (!c) return;
  const F = $('#bagForm').elements;
  ['nome', 'tel', 'end'].forEach(k => { if (F[k] && !F[k].value && c[k]) F[k].value = c[k]; });
  const r = $(`input[name=modo][value="${c.modo}"]`); if (r && !F.nome.dataset.filled) { r.checked = true; syncMode(); }
  F.nome.dataset.filled = '1';
};
/* fora do horário, "em 30 minutos" não faz sentido */
const setHoras = st => {
  const o = $('#bagForm').elements.hora.options[0];
  o.textContent = st.open ? 'Assim que possível' : 'Quando a loja abrir';
  const sel = $('#bagForm').elements.hora;
  [...sel.options].slice(1).forEach(x => { x.hidden = x.disabled = !st.open; });
  if (sel.selectedOptions[0]?.disabled) sel.value = '';
};
const syncMode = () => {
  const ent = $('input[name=modo]:checked').value === 'Entrega';
  $('#endW').hidden = !ent; $('#entregaNote').hidden = !ent; $('#pickBox').hidden = ent;
};
$$('input[name=modo]').forEach(r => r.addEventListener('change', syncMode));
$('#bagForm').addEventListener('input', () => { $('#bagErr').hidden = true; });
$('#bagClear').addEventListener('click', () => { bag = []; saveBag(); renderBag(); });
const orderText = f => {
  const L = ['*Pedido pelo site — Eco Café*', ''];
  bag.forEach(l => { const i = byId[l.id]; L.push(`${l.q}x ${i.nome} — ${brl(i.preco * l.q)}`); if (l.obs) L.push(`   Obs.: ${l.obs}`); });
  L.push('', `*Total dos itens: ${brl(bagTotal())}*`);
  if (f.modo === 'Entrega') L.push('', '*Entrega*', `Endereço: ${f.end}`, '_(taxa e prazo a confirmar com a loja)_');
  else L.push('', '*Retirada na loja*', `${C.endereco.rua} — ${C.endereco.complemento}`);
  L.push(`Horário: ${f.hora || (status().open ? 'assim que possível' : 'quando a loja abrir')}`);
  L.push('', `Nome: ${f.nome}`);
  if (f.tel) L.push(`Telefone: ${f.tel}`);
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
  try { localStorage.setItem('eco-cli', JSON.stringify({ nome: f.nome, tel: f.tel || '', end: f.end || '', modo: f.modo })); } catch (e) {}
  window.open(waLink(orderText(f)), '_blank', 'noopener');
  $('#bagDone').hidden = false;
});
renderBag();
fromHash();
$$('dialog').forEach(d => d.addEventListener('click', e => { if (e.target === d) d.close(); }));

/* ---------- galeria + lightbox ---------- */
const GAL = ['waffle-de-frutas', 'toast-caprese', 'berry-matcha-latte', 'quarteco', 'pistache-iced-latte-gelado', 'ricota-eggs',
  'croque-madame', 'smoothie-frutas-vermelhas', 'omelete-e-salada', 'torta-de-morango-com-chocolate-s-acucar-montada-na-hora', 'mocha-gelado-da-eco',
  'banana-toast', 'bolo-pao-de-mel-montado-na-hora', 'capuccino-italiano', 'parfait-de-iogurte', 'panqueca-kids', 'suco-verde', 'dueco']
  .map(f => byFoto[f]).filter(Boolean);
$('#gal').innerHTML = GAL.map((i, k) => `<button class="gi" data-g="${k}" aria-label="Ampliar foto: ${esc(i.nome)}"><img loading="lazy" src="${img(i.foto)}" ${srcset(i.foto)} sizes="(max-width:640px) 50vw, 300px" alt="${esc(i.nome)}"><span>${esc(i.nome)}</span></button>`).join('');
const lb = $('#lb'); let gk = 0;
const showG = k => { gk = (k + GAL.length) % GAL.length; const i = GAL[gk]; $('#lbImg').src = hd(i.foto); $('#lbImg').alt = i.nome; $('#lbCap').textContent = i.nome; };
$('#gal').addEventListener('click', e => { const b = e.target.closest('.gi'); if (!b) return; showG(+b.dataset.g); lb.showModal(); });
$('#lbPrev').onclick = () => showG(gk - 1); $('#lbNext').onclick = () => showG(gk + 1);
lb.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') showG(gk - 1); if (e.key === 'ArrowRight') showG(gk + 1); });
let tx0 = null;
lb.addEventListener('touchstart', e => { tx0 = e.touches[0].clientX; }, { passive: true });
lb.addEventListener('touchend', e => { if (tx0 == null) return; const dx = e.changedTouches[0].clientX - tx0; if (Math.abs(dx) > 50) showG(gk + (dx < 0 ? 1 : -1)); tx0 = null; });

/* ---------- avaliações (somente reais, coladas em config.js) ---------- */
const G = C.google || {};
if (G.nota) {
  $('#gNota').textContent = G.nota.toLocaleString('pt-BR', { minimumFractionDigits: 1 });
  $('#gStars').style.setProperty('--p', (G.nota / 5 * 100) + '%');
  $('#gNumW').hidden = false; $('.rev-lbl').textContent = 'Nota no Google';
}
$('#gVer').href = G.url || mapsSearch; $('#gAvaliar').href = G.url || mapsSearch;
const revs = (C.avaliacoes || []).filter(r => r && r.texto);
const st = n => '★'.repeat(Math.round(n || 5)) + '☆'.repeat(5 - Math.round(n || 5));
$('#revList').innerHTML = revs.map((r, k) => `
  <figure class="rev rv" style="--d:${k * .07}s">
    <p class="rev-st" aria-label="${r.estrelas || 5} de 5 estrelas">${st(r.estrelas)}</p>
    <blockquote>${esc(r.texto).replace(/\n/g, '<br>')}</blockquote>
    ${r.detalhes ? `<p class="rev-det">${esc(r.detalhes)}</p>` : ''}
    <figcaption><span class="rev-av" aria-hidden="true">${esc((r.nome || '?').trim()[0])}</span><span class="rev-who"><b>${esc(r.nome || '')}</b><span>${r.quando ? esc(r.quando) + ' · ' : ''}${esc(r.fonte || 'Google')}</span></span></figcaption>
  </figure>`).join('');
$('#revList').hidden = !revs.length;
observeRv($('#revList'));

/* ---------- instagram ---------- */
$('#igGrid').innerHTML = ['berry-matcha-latte', 'avotoast', 'waffle-eco', 'brownie-belga-cremoso', 'chocolate-quente-cremoso', 'toast-de-bacon-e-ovos']
  .map(f => byFoto[f]).filter(Boolean).map(i => `<img loading="lazy" src="${img(i.foto)}" ${srcset(i.foto)} sizes="(max-width:640px) 33vw, 220px" alt="">`).join('');

/* ---------- contato ---------- */
const cards = [];
if (C.whatsapp) cards.push(['WhatsApp', C.telefoneExibicao + ' · pedidos e dúvidas', waLink('Olá, Eco Café!'), 'Conversar']);
cards.push(['Instagram', '@' + C.instagram + ' · mensagens pelo direct', 'https://ig.me/m/' + C.instagram, 'Enviar mensagem']);
if (C.ifood) cards.push(['iFood', 'Delivery pelo aplicativo', C.ifood, 'Pedir']);
$('#ctCards').innerHTML = cards.map(([t, s, h, a]) => `<a class="ct" href="${h}" target="_blank" rel="noopener"><i>${a}</i><b>${t}</b><span>${esc(s)}</span></a>`).join('');
})();
