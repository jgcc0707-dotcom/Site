(() => {
'use strict';
const C = window.LC;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const brl = v => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('js');

/* ---------- WhatsApp ---------- */
const wa = txt => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(txt)}`;
const msgServ = list => list.length
  ? `${C.mensagemPadrao}\n\nTenho interesse em: ${list.map(s => `${s.nome} (${brl(s.preco)})`).join(', ')}.`
  : C.mensagemPadrao;
$$('.wa-link[data-msg="padrao"]').forEach(a => { a.href = wa(C.mensagemPadrao); });
$('#fab').href = wa(C.mensagemPadrao);

/* ---------- header, menu, navegação ---------- */
const top = $('#top');
const onScroll = () => top.classList.toggle('scrolled', scrollY > 10);
addEventListener('scroll', onScroll, { passive: true }); onScroll();
const burger = $('#burger'), drawer = $('#drawer');
const setDrawer = open => { burger.setAttribute('aria-expanded', String(open)); burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu'); drawer.hidden = !open; };
burger.addEventListener('click', () => setDrawer(drawer.hidden));
drawer.addEventListener('click', e => { if (e.target.closest('a')) setDrawer(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && !drawer.hidden) { setDrawer(false); burger.focus(); } });
const navA = $$('.nav a');
const navIO = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) navA.forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
$$('main > section[id]').forEach(s => navIO.observe(s));

/* ---------- mapeamento do hero: etiquetas presas aos pontos da foto ---------- */
const ph = $('.hero-ph'), IW = 1200, IH = 1746;
const placeTags = () => {
  const W = ph.clientWidth, H = ph.clientHeight, s = Math.max(W / IW, H / IH);
  const ox = (W - IW * s) / 2, oy = (H - IH * s) / 2;
  $$('.map-tags li').forEach(li => {
    const [x, y] = li.dataset.p.split(',').map(Number), px = ox + x * s, py = oy + y * s;
    const r = li.getBoundingClientRect(), side = li.dataset.s;
    let lx = side === 'r' ? px + 16 : side === 'l' ? px - r.width - 16 : px - r.width / 2;
    let ly = side === 't' ? py - r.height - 16 : py - r.height / 2;
    lx = Math.max(8, Math.min(W - r.width - 8, lx)); ly = Math.max(8, Math.min(H - r.height - 8, ly));
    li.style.transform = `translate(${lx.toFixed(1)}px, ${ly.toFixed(1)}px)`;
    li.hidden = px < 0 || px > W || py < 0 || py > H;
  });
};
const phRO = new ResizeObserver(placeTags); phRO.observe(ph);
document.fonts?.ready.then(placeTags);

/* ---------- serviços ---------- */
const ICONS = {
  brow: '<path d="M8 34c8-13 20-19 34-17 6 .8 10 3 14 6"/><path d="M8 34c10-6 24-9 48-11"/><path d="M14 46h36" stroke-dasharray="2 5"/>',
  pen: '<path d="M44 8l12 12-28 28-14 2 2-14z"/><path d="M38 14l12 12"/><path d="M16 46l-6 8"/>',
  drop: '<path d="M32 8c10 13 16 22 16 30a16 16 0 0 1-32 0c0-8 6-17 16-30z"/><path d="M25 40a8 8 0 0 0 7 7"/>',
  tone: '<circle cx="22" cy="32" r="12"/><circle cx="42" cy="32" r="12"/><path d="M32 24.5a12 12 0 0 1 0 15"/>',
  nose: '<path d="M30 10c-2 14-8 22-8 30 0 5 4 8 10 8s10-3 10-8"/><path d="M24 44c2 2 4 2 6 0M34 44c2 2 4 2 6 0"/>',
  lip: '<path d="M10 34c8-8 14-10 22-4 8-6 14-4 22 4-8 9-15 12-22 12S18 43 10 34z"/><path d="M10 34h44"/><path d="M20 20h24" stroke-dasharray="2 5"/>',
  face: '<path d="M32 8c-11 0-18 9-18 21 0 14 8 27 18 27s18-13 18-27C50 17 43 8 32 8z"/><path d="M24 30h4M36 30h4M28 44c3 2 5 2 8 0"/>',
  nape: '<path d="M20 8c-6 10-6 24 0 32l4 16"/><path d="M44 8c6 10 6 24 0 32l-4 16"/><path d="M26 30c4 4 8 4 12 0" stroke-dasharray="2 4"/>'
};
const card = (s, big) => `
  <article class="svc rv${big ? ' big' : ''}${s.id === 'micro' ? ' dark' : ''}" id="svc-${s.id}">
    ${s.id === 'design' ? '<span class="tag">Especialidade</span>' : ''}
    <svg class="svc-ic" viewBox="0 0 64 64" aria-hidden="true">${ICONS[s.icone] || ''}</svg>
    <h3>${esc(s.nome)}</h3>
    <p>${esc(s.desc)}</p>
    <div class="svc-f">
      <span class="price">${brl(s.preco)}</span>
      <a class="svc-a" href="${wa(msgServ([s]))}" target="_blank" rel="noopener" aria-label="Agendar ${esc(s.nome)} pelo WhatsApp"><svg class="ic" aria-hidden="true"><use href="#i-wa"/></svg>Agendar</a>
    </div>
  </article>`;
const grupos = [...new Set(C.servicos.map(s => s.grupo))];
$('#groups').innerHTML = grupos.map(g => {
  const its = C.servicos.filter(s => s.grupo === g);
  const big = its.filter(s => s.destaque), rest = its.filter(s => !s.destaque);
  const cls = n => n % 4 === 0 ? 'grid4' : 'grid2';
  return `<div class="grp">
    <div class="grp-h"><h3>${esc(g)}</h3><span></span><small>${its.length} serviços</small></div>
    ${big.length ? `<div class="grid2">${big.map(s => card(s, true)).join('')}</div>` : ''}
    ${rest.length ? `<div class="${cls(rest.length)}"${big.length ? ' style="margin-top:20px"' : ''}>${rest.map(s => card(s, false)).join('')}</div>` : ''}
  </div>`;
}).join('');

/* ---------- galeria + lightbox ---------- */
const G = C.galeria;
$('#gal').innerHTML = G.map((g, k) => `
  <button class="gi rv" data-g="${k}" aria-label="Ampliar foto: ${esc(g.alt)}">
    <img src="${esc(g.src)}" alt="${esc(g.alt)}" width="${g.w}" height="${g.h}" loading="lazy">
    <span class="cap">${esc(g.legenda)}</span>
  </button>`).join('') + `
  <a class="gi-more rv" href="https://www.instagram.com/${C.instagram}/" target="_blank" rel="noopener">
    <svg class="ic" aria-hidden="true"><use href="#i-ig"/></svg>
    <span><b>Mais trabalhos no Instagram</b><span>${esc(C.instagramNumeros.posts)} publicações em @${esc(C.instagram)}</span></span>
    <u>Ver perfil →</u>
  </a>`;
const lb = $('#lb'); let gk = 0;
const showG = k => { gk = (k + G.length) % G.length; const g = G[gk]; $('#lbImg').src = g.src; $('#lbImg').alt = g.alt; $('#lbCap').textContent = `${g.legenda} · @${C.instagram}`; };
$('#gal').addEventListener('click', e => { const b = e.target.closest('.gi'); if (!b) return; showG(+b.dataset.g); lb.showModal(); });
$('#lbPrev').onclick = () => showG(gk - 1); $('#lbNext').onclick = () => showG(gk + 1);
$('#lbPrev').hidden = $('#lbNext').hidden = G.length < 2;
lb.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') showG(gk - 1); if (e.key === 'ArrowRight') showG(gk + 1); });
lb.addEventListener('click', e => { if (e.target === lb || e.target.closest('[data-close]')) lb.close(); });
let tx0 = null;
lb.addEventListener('touchstart', e => { tx0 = e.touches[0].clientX; }, { passive: true });
lb.addEventListener('touchend', e => { if (tx0 == null) return; const dx = e.changedTouches[0].clientX - tx0; if (Math.abs(dx) > 50) showG(gk + (dx < 0 ? 1 : -1)); tx0 = null; });

/* ---------- avaliações (reais, do Google) ---------- */
const GG = C.google || {}, RV = (C.avaliacoes || []).filter(r => r && r.texto);
const nota = (GG.nota || 0).toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
['gNota', 'gNota0'].forEach(id => { $('#' + id).textContent = nota; });
['gTot', 'gTot0'].forEach(id => { $('#' + id).textContent = GG.total; });
['gScore', 'gVer'].forEach(id => { $('#' + id).href = GG.url; });
if (!GG.nota) { $('.hero-rate').hidden = true; $('#gScore').hidden = true; }
const ini = n => n.trim().split(/\s+/).filter(Boolean).map(w => w[0]).slice(0, 2).join('').toUpperCase();
$('#revs').innerHTML = RV.map((r, k) => `
  <figure class="rev${k === 0 ? ' first' : ''}">
    <p class="stars" aria-label="${r.estrelas} de 5 estrelas">${'★'.repeat(r.estrelas)}${'☆'.repeat(5 - r.estrelas)}</p>
    <blockquote>${esc(r.texto).replace(/\n/g, '<br>')}</blockquote>
    <figcaption><span class="av" aria-hidden="true">${esc(ini(r.nome))}</span><span><b>${esc(r.nome)}</b><small>${esc(r.quando)} · Google</small></span></figcaption>
  </figure>`).join('');
$('#avaliacoes').hidden = !RV.length && !GG.nota;
const revs = $('#revs');
const revStep = dir => { const c = $('.rev', revs); revs.scrollBy({ left: dir * ((c?.offsetWidth || 320) + 20), behavior: RM ? 'auto' : 'smooth' }); };
$('#rvPrev').onclick = () => revStep(-1); $('#rvNext').onclick = () => revStep(1);
revs.tabIndex = 0; revs.setAttribute('aria-label', 'Avaliações de clientes');
revs.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); revStep(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); revStep(-1); } });
const syncRevNav = () => { $('#rvPrev').disabled = revs.scrollLeft < 8; $('#rvNext').disabled = revs.scrollLeft + revs.clientWidth > revs.scrollWidth - 8; };
revs.addEventListener('scroll', syncRevNav, { passive: true }); new ResizeObserver(syncRevNav).observe(revs);

/* ---------- agendamento ---------- */
$('#pick').innerHTML = C.servicos.map(s => `<label><input type="checkbox" value="${s.id}" id="pk-${s.id}"><span>${esc(s.nome)}</span></label>`).join('');
const syncAg = () => {
  const sel = $$('#pick input:checked').map(i => C.servicos.find(s => s.id === i.value));
  $('#agBtn').href = wa(msgServ(sel));
  const sum = $('#agSum');
  sum.hidden = !sel.length;
  if (sel.length) sum.innerHTML = `<span>${sel.length} ${sel.length > 1 ? 'serviços escolhidos' : 'serviço escolhido'} · valores da tabela</span><b>${brl(sel.reduce((t, s) => t + s.preco, 0))}</b>`;
};
$('#pick').addEventListener('change', syncAg); syncAg();
$('#agForm').addEventListener('submit', e => e.preventDefault());

/* ---------- horários ---------- */
const DIAS = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'];
const fmtH = s => s.replace(':00', 'h').replace(':', 'h');
const toMin = s => { const [h, m] = s.split(':'); return +h * 60 + +m; };
const nowSP = () => {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Sao_Paulo', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
    .formatToParts(new Date()).map(x => [x.type, x.value]));
  return { d: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), m: +p.hour * 60 + +p.minute };
};
const H = C.horarios;
const status = () => {
  const { d, m } = nowSP(), h = H[d];
  if (h === 'nao-informado') return { open: false, txt: `Horário de ${DIAS[d].toLowerCase()} não informado · consulte pelo WhatsApp` };
  if (Array.isArray(h) && m >= toMin(h[0]) && m < toMin(h[1])) return { open: true, txt: `Aberto agora · até ${fmtH(h[1])}` };
  for (let k = 0; k < 8; k++) {
    const dd = (d + k) % 7, hh = H[dd];
    if (!Array.isArray(hh)) continue;
    if (k === 0 && m >= toMin(hh[0])) continue;
    const q = k === 0 ? 'hoje' : k === 1 ? 'amanhã' : DIAS[dd].toLowerCase().replace('-feira', '');
    return { open: false, txt: `Fechado agora · abre ${q} às ${fmtH(hh[0])}` };
  }
  return { open: false, txt: '' };
};
const renderHours = () => {
  const { d } = nowSP(), st = status();
  $('#hours').innerHTML = '<caption class="sr">Horário de atendimento</caption><tbody>' + [1, 2, 3, 4, 5, 6, 0].map(k => {
    const h = H[k];
    const v = Array.isArray(h) ? `${fmtH(h[0])} às ${fmtH(h[1])}` : h === 'nao-informado' ? '<span class="na">Não informado</span>' : '<span class="na">Fechado</span>';
    return `<tr class="${k === d ? 'today' : ''}"><td>${DIAS[k]}${k === d ? '<span class="hj">hoje</span>' : ''}</td><td>${v}</td></tr>`;
  }).join('') + '</tbody>';
  $('#now').innerHTML = `<span class="dot${st.open ? ' open' : ''}"></span><span></span>`;
  $('#now span:last-child').textContent = st.txt;
  $('#stDot').className = 'dot' + (st.open ? ' open' : '');
  $('#stTxt').textContent = st.txt || 'Atendimento com hora marcada';
};
renderHours(); setInterval(renderHours, 60000);
$('#footHours').innerHTML = [
  ['Seg', H[1] === 'nao-informado' ? 'não informado' : ''],
  ['Ter a Sex', Array.isArray(H[2]) ? `${fmtH(H[2][0])} às ${fmtH(H[2][1])}` : ''],
  ['Sáb', Array.isArray(H[6]) ? `${fmtH(H[6][0])} às ${fmtH(H[6][1])}` : 'fechado'],
  ['Dom', H[0] ? '' : 'fechado']
].filter(([, v]) => v).map(([d, v]) => `<li><span class="d">${d}</span>${v}</li>`).join('');

/* ---------- textos ---------- */
['igPosts', 'igPosts1'].forEach(id => { $('#' + id).textContent = C.instagramNumeros.posts; });
['igFol', 'igFol1'].forEach(id => { $('#' + id).textContent = C.instagramNumeros.seguidores; });
if (C.facebookUrl) $('#fbItem').innerHTML = `<a href="${esc(C.facebookUrl)}" target="_blank" rel="noopener">Facebook · ${esc(C.facebookNome)}</a>`;
$('#ano').textContent = new Date().getFullYear();

/* ---------- botão flutuante some na seção de agendamento ---------- */
const fab = $('#fab');
const fabIO = new IntersectionObserver(es => es.forEach(e => fab.classList.toggle('hide', e.isIntersecting)), { threshold: .25 });
fabIO.observe($('#agendar'));

/* ---------- entrada suave ---------- */
const revIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); revIO.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' });
$$('.rv').forEach(el => revIO.observe(el));
if (RM) $$('.rv').forEach(el => el.classList.add('in'));
})();
