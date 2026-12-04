{
const D = window.N1, C = D.config;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const brl = v => v == null ? '' : Number(v).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const ILUSTR = new Set(['hero', 'ambiente', 'amigos', 'mesa', 'fatia', 'drinks-bar', 'drink-1', 'drink-2', 'drink-3', 'drink-4', 'pizza-1', 'pizza-2', 'pizza-3', 'pizza-4', 'pizza-5']);
const num = String(C.whatsapp || '').replace(/\D/g, '');
const waUrl = txt => (num ? `https://wa.me/${num}` : 'https://wa.me/') + '?text=' + encodeURIComponent(txt);
const enderecoCompleto = [C.endereco, C.cidade].filter(Boolean).join(' – ');
const mapsQ = ['Pizzaria Nº 1', C.endereco.replace('3.711', '3711'), C.cidade].filter(Boolean).join(', ');
const rotaUrl = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(mapsQ);
const igUser = C.instagram.replace('@', '');
const igUrl = `https://www.instagram.com/${igUser}/`;
document.documentElement.classList.add('js');

const ic = {
  pin: '<svg viewBox="0 0 24 24"><path d="M12 21s-7-6.1-7-11.5A7 7 0 0 1 19 9.5C19 14.9 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  pizza: '<svg viewBox="0 0 24 24"><path d="M12 3c4 0 7.3 1.4 9 3.2L12 21 3 6.2C4.7 4.4 8 3 12 3z"/><circle cx="10" cy="9" r="1.2"/><circle cx="14" cy="12" r="1.2"/><circle cx="11.5" cy="15" r="1"/></svg>',
  menu: '<svg viewBox="0 0 24 24"><path d="M6 3h12v18H6z"/><path d="M9 8h6M9 12h6M9 16h4"/></svg>',
  ig: '<svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6"/></svg>',
  clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',
  phone: '<svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>',
  plus: '<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  wa: '<svg viewBox="0 0 24 24"><use href="#i-wa"/></svg>'
};

/* ---------- dados derivados ---------- */
const itens = [];
D.categorias.forEach((c, ci) => c.grupos.forEach((g, gi) => g.itens.forEach((it, ii) => {
  itens.push({ ...it, id: `${ci}-${gi}-${ii}`, cat: c.nome, grupo: g.titulo, catId: c.id });
})));
const byId = Object.fromEntries(itens.map(i => [i.id, i]));
const conta = id => itens.filter(i => i.catId === id).length;

/* ---------- textos simples ---------- */
$$('[data-f]').forEach(el => { el.textContent = el.dataset.f === 'enderecoCompleto' ? enderecoCompleto : C[el.dataset.f] || ''; });
$('#ano').textContent = new Date().getFullYear();
$$('[data-wa]').forEach(a => { a.href = waUrl(a.dataset.msg || C.mensagemWhatsapp); a.target = '_blank'; a.rel = 'noopener'; });
$('#rota').href = rotaUrl;

/* ---------- faixa ---------- */
const fx = [
  { href: rotaUrl, ext: 1, i: ic.pin, b: C.endereco, s: C.cidade || 'Ver no mapa' },
  { href: '#rodizio', i: ic.pizza, b: 'Rodízio de pizzas', s: `${D.rodizio.salgadas.length} salgadas e ${D.rodizio.doces.length} doces` },
  { href: '#cardapio', i: ic.menu, b: 'Cardápio completo', s: `${itens.length} itens, de pizzas a coquetéis` },
  C.horarios.length
    ? { href: '#onde', i: ic.clock, b: C.horarios[0][0], s: C.horarios[0][1] }
    : { href: igUrl, ext: 1, i: ic.ig, b: C.instagram, s: 'Siga no Instagram' }
];
$('#faixaIn').innerHTML = fx.map(f => `<a class="fx" href="${esc(f.href)}"${f.ext ? ' target="_blank" rel="noopener"' : ''}>${f.i}<span><b>${esc(f.b)}</b><small>${esc(f.s)}</small></span></a>`).join('');

/* ---------- foto ---------- */
const foto = (f, alt) => f
  ? `<img src="img/${esc(f)}.webp" alt="${esc(alt)}" loading="lazy">${ILUSTR.has(f) ? '<span class="tag">Imagem ilustrativa</span>' : ''}`
  : `<div class="mono" aria-hidden="true"><span>${esc(alt.replace(/^(Nº 1)$/, 'Nº1').split(/\s+/).filter(w => w.length > 2 || /\d/.test(w)).slice(0, 2).map(w => w[0]).join('') || alt[0])}</span></div>`;
const preco = it => it.preco != null ? `<span class="price">${brl(it.preco)}</span>` : `<span class="price vazio"></span>`;
const botoes = it => `<button class="add" data-add="${it.id}" aria-label="Adicionar ${esc(it.nome)} ao pedido">${ic.plus}<span>Adicionar</span></button><a class="wa1" data-wa1="${it.id}" href="${esc(waUrl(`${C.mensagemWhatsapp}\n\n1x ${it.nome} (${it.cat})`))}" target="_blank" rel="noopener" aria-label="Pedir ${esc(it.nome)} pelo WhatsApp">${ic.wa}</a>`;

/* ---------- destaques ---------- */
const dest = (C.destaques || []).map(f => itens.find(i => i.foto === f)).filter(Boolean);
$('#destGrid').innerHTML = dest.map(it => `<article class="dcard rv"><div class="ph">${foto(it.foto, it.nome)}</div><div class="bd"><span class="cat">${esc(it.cat)}</span><h3>${esc(it.nome)}</h3><p>${esc(it.desc)}</p><div class="ft">${preco(it)}${botoes(it)}</div></div></article>`).join('');
if ((C.promocoes || []).length) {
  $('#promoBox').hidden = false;
  $('#promoGrid').innerHTML = C.promocoes.map(p => `<article class="pcard rv"><h4>${esc(p.titulo)}</h4><p>${esc(p.texto)}</p><a class="btn btn-gold" href="${esc(waUrl(`Olá, Nº 1! Vi a promoção "${p.titulo}" no site.`))}" target="_blank" rel="noopener">Quero essa</a></article>`).join('');
}

/* ---------- rodízio ---------- */
$('#nSal').textContent = D.rodizio.salgadas.length;
$('#nDoc').textContent = D.rodizio.doces.length;
$('#rodSal').innerHTML = D.rodizio.salgadas.map(s => `<li>${esc(s)}</li>`).join('');
$('#rodDoc').innerHTML = D.rodizio.doces.map(s => `<li>${esc(s)}</li>`).join('');
if (C.precoRodizio) { $('#rodPreco').hidden = false; $('#rodPreco').textContent = C.precoRodizio; }
if (C.precosDemo) $$('.demo-aviso').forEach(el => { el.hidden = false; });

/* ---------- cardápio ---------- */
$('#tabs').innerHTML = D.categorias.map((c, i) => `<button class="tab${i ? '' : ' on'}" role="tab" data-tab="${c.id}">${esc(c.nome)}</button>`).join('');
const chave = it => esc((it.nome + ' ' + it.desc + ' ' + it.grupo).toLowerCase());
const cardHTML = it => `<article class="mc" data-k="${chave(it)}"><div class="ph">${foto(it.foto, it.nome)}</div><div class="bd"><h4>${esc(it.nome)}</h4><p>${esc(it.desc)}</p><div class="ft">${preco(it)}${botoes(it)}</div></div></article>`;
const linhaHTML = it => `<div class="li" data-k="${chave(it)}"><div class="tx"><h4>${esc(it.nome)}</h4>${it.desc ? `<p>${esc(it.desc)}</p>` : ''}</div>${it.preco != null ? preco(it) : ''}${botoes(it)}</div>`;
function blocos(c, ci, g, gi) {
  const its = g.itens.map((_, ii) => byId[`${ci}-${gi}-${ii}`]);
  if (c.layout !== 'cards') return `<div class="list">${its.map(linhaHTML).join('')}</div>`;
  const com = its.filter(i => i.foto), sem = its.filter(i => !i.foto);
  return (com.length ? `<div class="cards">${com.map(cardHTML).join('')}</div>` : '') + (sem.length ? `<div class="list">${sem.map(linhaHTML).join('')}</div>` : '');
}
$('#menu').innerHTML = D.categorias.map((c, ci) => `<section class="msec" id="m-${c.id}" data-sec="${c.id}">
  <h3>${esc(c.nome)} <small>${conta(c.id)} itens</small></h3>${c.nota ? `<p class="nota">${esc(c.nota)}</p>` : ''}
  ${c.grupos.map((g, gi) => `<div class="grp">${g.titulo ? `<h4 class="grp-t">${esc(g.titulo)}</h4>` : ''}${blocos(c, ci, g, gi)}</div>`).join('')}
</section>`).join('');

$('#tabs').addEventListener('click', e => {
  const b = e.target.closest('[data-tab]'); if (!b) return;
  $('#m-' + b.dataset.tab).scrollIntoView({ behavior: 'smooth', block: 'start' });
  setTab(b.dataset.tab);
});
const setTab = id => {
  $$('.tab').forEach(t => t.classList.toggle('on', t.dataset.tab === id));
  const on = $(`.tab[data-tab="${id}"]`);
  if (on) { const bar = $('#tabs'); bar.scrollTo({ left: on.offsetLeft - bar.clientWidth / 2 + on.clientWidth / 2, behavior: 'smooth' }); }
};

const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
$('#busca').addEventListener('input', e => {
  const q = norm(e.target.value.trim()); let total = 0;
  $$('.msec').forEach(sec => {
    let n = 0;
    $$('[data-k]', sec).forEach(el => { const ok = !q || norm(el.dataset.k).includes(q); el.hidden = !ok; if (ok) n++; });
    $$('.grp, .cards, .list', sec).forEach(g => { g.hidden = !$$('[data-k]', g).some(el => !el.hidden); });
    sec.hidden = !n; total += n;
  });
  $('#semRes').hidden = total > 0;
});

/* ---------- casa ---------- */
$('#historia').textContent = C.historia || `Pizzas assadas na hora, rodízio, pratos executivos, filés, porções, chopp gelado e coquetéis. Tudo no mesmo endereço${C.endereco ? ', na ' + C.endereco : ''}.`;
const difs = [
  [conta('pizzas'), 'sabores de pizza salgada'],
  [conta('pizzas-doces'), 'sabores de pizza doce'],
  [D.rodizio.salgadas.length + D.rodizio.doces.length, 'sabores no rodízio'],
  [conta('bebidas') + conta('coqueteis'), 'opções de chopp, vinhos e drinks']
];
$('#difs').innerHTML = difs.map(([n, t]) => `<li><b>${n}</b><span>${esc(t)}</span></li>`).join('');

/* ---------- galeria ---------- */
$('#gal').innerHTML = D.galeria.map(g => `<figure class="rv ${esc(g.classe || '')}"><img src="img/${esc(g.foto)}.webp" alt="${esc(g.legenda)}" loading="lazy"><figcaption>${esc(g.legenda)}</figcaption>${ILUSTR.has(g.foto) ? '<span class="tag">Imagem ilustrativa</span>' : ''}</figure>`).join('');

/* ---------- onde ---------- */
const info = [[ic.pin, 'Endereço', `<a href="${esc(rotaUrl)}" target="_blank" rel="noopener">${esc(enderecoCompleto)}</a>`]];
if (C.horarios.length) info.push([ic.clock, 'Horários', C.horarios.map(([d, h]) => `<span class="hr"><span>${esc(d)}</span><span>${esc(h)}</span></span>`).join('')]);
if (num) info.push([ic.wa, 'WhatsApp', `<a href="${esc(waUrl(C.mensagemWhatsapp))}" target="_blank" rel="noopener">${esc(C.whatsapp)}</a>`]);
if (C.telefone) info.push([ic.phone, 'Telefone', `<a href="tel:${esc(C.telefone.replace(/\D/g, ''))}">${esc(C.telefone)}</a>`]);
info.push([ic.ig, 'Instagram', `<a href="${igUrl}" target="_blank" rel="noopener">${esc(C.instagram)}</a>`]);
$('#info').innerHTML = info.map(([i, t, v]) => `<div>${i}<span><dt>${t}</dt><dd>${v}</dd></span></div>`).join('');
const sandbox = !/^https?:$/.test(location.protocol) || /claude|anthropic/.test(location.hostname);
$('#mapa').innerHTML = sandbox
  ? `<a class="mapcard" href="${esc(rotaUrl)}" target="_blank" rel="noopener"><svg class="pin" viewBox="0 0 24 24"><path d="M12 22s-8-7-8-13a8 8 0 0 1 16 0c0 6-8 13-8 13zm0-10a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"/></svg><b>${esc(enderecoCompleto)}</b><span>Abrir no Google Maps →</span></a>`
  : `<iframe title="Mapa: ${esc(enderecoCompleto)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${encodeURIComponent(mapsQ)}&output=embed"></iframe>`;
$('#footContato').innerHTML = [
  `<a href="${esc(rotaUrl)}" target="_blank" rel="noopener">${esc(enderecoCompleto)}</a>`,
  num ? `<a href="${esc(waUrl(C.mensagemWhatsapp))}" target="_blank" rel="noopener">WhatsApp ${esc(C.whatsapp)}</a>` : `<a href="${esc(waUrl(C.mensagemWhatsapp))}" target="_blank" rel="noopener">Pedir pelo WhatsApp</a>`,
  C.telefone ? `<a href="tel:${esc(C.telefone.replace(/\D/g, ''))}">${esc(C.telefone)}</a>` : '',
  `<a href="${igUrl}" target="_blank" rel="noopener">Instagram ${esc(C.instagram)}</a>`
].join('');
$('#footHoras').innerHTML = C.horarios.length
  ? C.horarios.map(([d, h]) => `<div class="hr"><span>${esc(d)}</span><span>${esc(h)}</span></div>`).join('')
  : `<a href="${igUrl}" target="_blank" rel="noopener">Confira no Instagram</a>`;

/* ---------- pedido ---------- */
let bag = {};
try { bag = JSON.parse(localStorage.getItem('n1:bag') || '{}') || {}; } catch (e) { bag = {}; }
Object.keys(bag).forEach(k => { if (!byId[k]) delete bag[k]; });
const save = () => { try { localStorage.setItem('n1:bag', JSON.stringify(bag)); } catch (e) {} };
const qtd = () => Object.values(bag).reduce((a, b) => a + b, 0);
const toast = (t => m => { const el = $('#toast'); el.textContent = m; el.classList.add('on'); clearTimeout(t); t = setTimeout(() => el.classList.remove('on'), 2200); })();

function renderBag() {
  const n = qtd();
  $('#bagFab').hidden = !n;
  $('#bagN').textContent = n;
  const ids = Object.keys(bag);
  $('#bagList').innerHTML = ids.length ? ids.map(id => { const it = byId[id]; return `<li><span class="tx"><b>${esc(it.nome)}</b><small>${esc(it.cat)}${it.preco != null ? ' · ' + brl(it.preco) : ''}</small></span><span class="qty"><button type="button" data-q="${id}" data-d="-1" aria-label="Diminuir">−</button><span>${bag[id]}</span><button type="button" data-q="${id}" data-d="1" aria-label="Aumentar">+</button></span></li>`; }).join('')
    : '<li class="falta">Seu pedido está vazio.</li>';
  const todos = ids.length && ids.every(id => byId[id].preco != null);
  const total = ids.reduce((s, id) => s + (byId[id].preco || 0) * bag[id], 0);
  $('#precoNota').textContent = todos ? `Total estimado: ${brl(total)}. A pizzaria confirma o valor final no WhatsApp.` : 'Os valores são confirmados pela pizzaria no WhatsApp.';
  save();
}
document.addEventListener('click', e => {
  const a = e.target.closest('[data-add]');
  if (a) {
    bag[a.dataset.add] = (bag[a.dataset.add] || 0) + 1; renderBag();
    a.classList.remove('pop'); void a.offsetWidth; a.classList.add('pop');
    const f = $('#bagFab'); f.classList.remove('bump'); void f.offsetWidth; f.classList.add('bump');
    toast(`${byId[a.dataset.add].nome} adicionado ao pedido`);
    return;
  }
  const q = e.target.closest('[data-q]');
  if (q) { const id = q.dataset.q; bag[id] = (bag[id] || 0) + Number(q.dataset.d); if (bag[id] <= 0) delete bag[id]; renderBag(); if (!qtd()) fecharSheet(); return; }
  if (e.target.closest('[data-close]')) fecharSheet();
});
const abrirSheet = () => { $('#sheet').hidden = false; document.body.style.overflow = 'hidden'; setTimeout(() => $('#sheet .x').focus(), 50); };
const fecharSheet = () => { $('#sheet').hidden = true; document.body.style.overflow = ''; };
$('#bagFab').addEventListener('click', abrirSheet);
$('#limpar').addEventListener('click', () => { bag = {}; renderBag(); fecharSheet(); toast('Pedido limpo'); });
$$('[name=tipo]').forEach(r => r.addEventListener('change', () => { $('#endBox').hidden = $('[name=tipo]:checked').value !== 'Entrega'; }));
$('#pedidoForm').addEventListener('submit', e => {
  e.preventDefault();
  const ids = Object.keys(bag); if (!ids.length) return;
  const tipo = $('[name=tipo]:checked').value, nome = $('#pNome').value.trim(), end = $('#pEnd').value.trim(), obs = $('#pObs').value.trim();
  if (tipo === 'Entrega' && !end) { $('#pEnd').focus(); toast('Informe o endereço de entrega'); return; }
  const linhas = ids.map(id => `• ${bag[id]}x ${byId[id].nome} (${byId[id].cat})${byId[id].preco != null ? ' ' + brl(byId[id].preco * bag[id]) : ''}`);
  const msg = [C.mensagemWhatsapp, '', ...linhas, '', nome ? `Nome: ${nome}` : null, `Forma: ${tipo}`, tipo === 'Entrega' ? `Endereço: ${end}` : null, obs ? `Obs.: ${obs}` : null].filter(x => x !== null).join('\n');
  const a = document.createElement('a'); a.href = waUrl(msg); a.target = '_blank'; a.rel = 'noopener'; document.body.appendChild(a); a.click(); a.remove();
  toast('Abrindo o WhatsApp com seu pedido');
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') { if (!$('#sheet').hidden) fecharSheet(); if (!$('#drawer').hidden) menu(false); } });
renderBag();

/* ---------- vídeo de cinema (pepperoni) ---------- */
{
  const box = $('#cineItem'), v = $('#cineVideo'), bt = $('#cinePlay'), it = itens.find(i => i.catId === 'pizzas' && norm(i.nome) === 'pepperoni');
  if (box && it) box.innerHTML = `<div><h3>${esc(it.nome)}</h3><p>${esc(it.desc)}</p></div><div class="ft">${preco(it)}${botoes(it)}</div>`;
  if (v && 'IntersectionObserver' in window) {
    let pausado = false;
    const tocar = () => { const p = v.play(); if (p) p.catch(() => {}); };
    new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting && !pausado) tocar(); else v.pause(); }), { threshold: .2 }).observe(v);
    bt.addEventListener('click', () => { pausado = !pausado; pausado ? v.pause() : tocar(); bt.classList.toggle('parado', pausado); bt.setAttribute('aria-label', pausado ? 'Reproduzir vídeo' : 'Pausar vídeo'); });
    /* efeito 3D: a tela inclinada se endireita com a rolagem; camadas acompanham o mouse */
    const sec = $('#cinema'), card = $('#cineCard'), stage = $('#cineStage');
    const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fino = matchMedia('(hover: hover) and (pointer: fine)').matches;
    let mx = 0, my = 0, sx = 0, sy = 0, prog = 0, ps = 0, ativo = false;
    const ease = t => 1 - Math.pow(1 - t, 3);
    const medir = () => { const r = sec.getBoundingClientRect(), tot = r.height - innerHeight; prog = tot > 0 ? Math.max(0, Math.min(1, -r.top / tot)) : 1; };
    if (fino) {
      stage.addEventListener('pointermove', e => { const r = stage.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width * 2 - 1; my = (e.clientY - r.top) / r.height * 2 - 1; });
      stage.addEventListener('pointerleave', () => { mx = 0; my = 0; });
    }
    const quadro = () => {
      if (!ativo) return;
      requestAnimationFrame(quadro);
      ps += (prog - ps) * .12; sx += (mx - sx) * .08; sy += (my - sy) * .08;
      const e = ease(Math.min(1, ps / .55));
      const rx = 26 * (1 - e) - sy * 5, ry = sx * 7, sc = .72 + .28 * e, ty = 70 * (1 - e);
      card.style.transform = `translateY(${ty.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(${sc.toFixed(4)})`;
      card.style.setProperty('--r', (26 * (1 - e)).toFixed(1) + 'px');
      card.style.setProperty('--gx', (50 + sx * 30).toFixed(1) + '%');
      card.style.setProperty('--gy', (30 + sy * 30).toFixed(1) + '%');
      card.style.setProperty('--z', (1 - e * .35).toFixed(3));
    };
    if (!reduz) {
      sec.classList.add('cine-3d');
      addEventListener('scroll', medir, { passive: true }); addEventListener('resize', medir); medir(); ps = prog;
      new IntersectionObserver(es => { const vis = es[0].isIntersecting; if (vis && !ativo) { ativo = true; requestAnimationFrame(quadro); } else if (!vis) ativo = false; }).observe(sec);
    }
  } else if (v) v.autoplay = true;
}

/* ---------- vídeos de mussarela e pepperoni ---------- */
$$('.vd').forEach(card => {
  const it = itens.find(i => i.catId === 'pizzas' && norm(i.nome) === card.dataset.item);
  if (it) card.querySelector('.vd-info').innerHTML = `<h3>${esc(it.nome)}</h3><p>${esc(it.desc)}</p><div class="ft">${preco(it)}${botoes(it)}</div>`;
  const v = card.querySelector('video');
  if ('IntersectionObserver' in window) new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { const p = v.play(); if (p) p.catch(() => {}); } else v.pause(); }), { threshold: .25 }).observe(card);
  else v.autoplay = true;
});

/* ---------- topo, menu móvel, scroll ---------- */
const top = $('#top'), burger = $('#burger'), drawer = $('#drawer');
const menu = open => { drawer.hidden = !open; burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu'); document.body.style.overflow = open ? 'hidden' : ''; onScroll(); };
burger.addEventListener('click', () => menu(drawer.hidden));
drawer.addEventListener('click', e => { if (e.target.closest('a')) menu(false); });
const secs = ['cardapio', 'rodizio', 'destaques', 'casa', 'onde'].map(id => document.getElementById(id));
function onScroll() {
  top.classList.toggle('solid', scrollY > 40 || !drawer.hidden);
  const y = scrollY + innerHeight * .35; let cur = '';
  secs.forEach(s => { if (s.offsetTop <= y) cur = s.id; });
  $$('.nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + cur));
  const msecs = $$('.msec:not([hidden])'); let m = '';
  msecs.forEach(s => { if (s.getBoundingClientRect().top < 180) m = s.dataset.sec; });
  if (m && !$(`.tab.on[data-tab="${m}"]`)) setTab(m);
}
addEventListener('scroll', onScroll, { passive: true }); onScroll();

/* ---------- revelação ---------- */
const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
if ('IntersectionObserver' in window && !reduz) {
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('.rv').forEach((el, i) => { el.style.transitionDelay = (i % 3) * 70 + 'ms'; io.observe(el); });
  setTimeout(() => $$('.rv').forEach(el => { if (el.getBoundingClientRect().top < innerHeight) el.classList.add('in'); }), 60);
} else $$('.rv').forEach(el => el.classList.add('in'));

/* ---------- vídeo e loader ---------- */
const v = $('#heroVideo');
const tocar = () => { const p = v.play(); if (p) p.catch(() => {}); };
tocar(); document.addEventListener('visibilitychange', () => { if (!document.hidden) tocar(); });
let saiu = false; const t0 = performance.now();
const sair = () => { if (saiu) return; saiu = true; setTimeout(() => { $('#loader').classList.add('out'); $$('.hero-in > *').forEach((el, i) => { el.classList.add('rise'); el.style.animationDelay = i * 90 + 'ms'; }); }, Math.max(0, 450 - (performance.now() - t0))); };
if (v.readyState >= 2) sair(); else { v.addEventListener('loadeddata', sair, { once: true }); addEventListener('load', sair, { once: true }); }
setTimeout(sair, 1600);
}
