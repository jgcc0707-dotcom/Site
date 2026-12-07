(() => {
'use strict';
const C = window.LC;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const brl = v => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const root = document.documentElement;
root.classList.add('js');

/* ---------- abertura (só na primeira visita da sessão) ---------- */
let seen = false;
try { seen = !!sessionStorage.getItem('lc-seen'); sessionStorage.setItem('lc-seen', '1'); } catch (e) {}
const T0 = performance.now(), MIN_LOADER = RM || seen ? 0 : 1500;
let isReady = false;
const ready = () => {
  if (isReady) return; isReady = true;
  root.classList.add('ready');
  const ld = $('#loader'); if (ld) setTimeout(() => ld.remove(), 900);
};
const kick = () => setTimeout(ready, Math.max(0, MIN_LOADER - (performance.now() - T0)));
if (document.readyState === 'complete') kick(); else addEventListener('load', kick);
setTimeout(ready, 3500); /* nunca prende a página se algo demorar a carregar */

/* ---------- WhatsApp ---------- */
const wa = txt => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(txt)}`;
const msgServ = s => `${C.mensagemPadrao}\n\nTenho interesse em: ${s.nome} (${brl(s.preco)}).`;
$$('.wa-link[data-msg="padrao"]').forEach(a => { a.href = wa(C.mensagemPadrao); });
$('#fab').href = wa(C.mensagemPadrao);

/* ---------- header, progresso, menu ---------- */
const top = $('#top'), prog = $('#progress');
const onScroll = () => {
  top.classList.toggle('scrolled', scrollY > 10);
  const h = document.documentElement.scrollHeight - innerHeight;
  prog.style.transform = `scaleX(${h > 0 ? Math.min(1, scrollY / h) : 0})`;
};
addEventListener('scroll', onScroll, { passive: true }); onScroll();
const burger = $('#burger'), drawer = $('#drawer');
const setDrawer = open => { burger.setAttribute('aria-expanded', String(open)); burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu'); drawer.hidden = !open; document.body.classList.toggle('menu-open', open); };
burger.addEventListener('click', () => setDrawer(drawer.hidden));
drawer.addEventListener('click', e => { if (e.target.closest('a')) setDrawer(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && !drawer.hidden) { setDrawer(false); burger.focus(); } });
matchMedia('(min-width: 901px)').addEventListener('change', e => { if (e.matches) setDrawer(false); });
const navA = $$('.nav a');
const navMap = { inicio: '', sobre: 'sobre', servicos: 'servicos', trabalhos: 'trabalhos', espaco: 'trabalhos', avaliacoes: 'avaliacoes', agendar: 'avaliacoes', localizacao: 'localizacao', contato: 'localizacao' };
const navIO = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) navA.forEach(a => a.classList.toggle('on', a.hash === '#' + navMap[e.target.id]));
}), { rootMargin: '-45% 0px -50% 0px' });
$$('main > section[id]').forEach(s => navIO.observe(s));

/* ---------- selo do Google e faixa de serviços ---------- */
const GG = C.google || {};
const nota = (GG.nota || 0).toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
$('#sealTx').textContent = `NOTA ${nota} NO GOOGLE · ${GG.total} AVALIAÇÕES · `;
$('#sealN').textContent = nota;
$('#seal').setAttribute('aria-label', `Nota ${nota} no Google com ${GG.total} avaliações`);
const mqItems = C.servicos.map(s => `<span>${esc(s.nome)}</span><i></i>`).join('');
$('#mq').innerHTML = `<div class="mq-set">${mqItems}</div><div class="mq-set">${mqItems}</div>`;

/* ---------- serviços: destaques com foto + tabela de valores ---------- */
const go = '<span class="go" aria-hidden="true"><svg><use href="#i-ar"/></svg></span>';
$('#featGrid').innerHTML = C.servicos.filter(s => s.destaque).map((s, k) => `
  <a class="feat rv" style="--d:${k * 120}ms" href="${wa(msgServ(s))}" target="_blank" rel="noopener" aria-label="${esc(s.nome)}, ${brl(s.preco)}. Agendar pelo WhatsApp">
    <span class="feat-ph">${s.foto ? `<img src="${esc(s.foto)}" alt="" loading="lazy">` : ''}<span class="grp">${esc(s.grupo)}</span></span>
    <span class="feat-b">
      <span class="feat-n">0${k + 1}</span>
      <h3>${esc(s.nome)}</h3>
      <span class="feat-d">${esc(s.desc)}</span>
      <span class="feat-f"><span class="price">${brl(s.preco)}</span><span class="feat-cta">Agendar ${go}</span></span>
    </span>
  </a>`).join('');
const grupos = [...new Set(C.servicos.map(s => s.grupo))];
$('#menuCols').innerHTML = grupos.map(g => `
  <div class="menu-col">
    <h4>${esc(g)}</h4>
    <ul>${C.servicos.filter(s => s.grupo === g).map(s => `
      <li><a href="${wa(msgServ(s))}" target="_blank" rel="noopener" aria-label="${esc(s.nome)}, ${brl(s.preco)}. Agendar pelo WhatsApp">
        <span class="mi-t"><b>${esc(s.nome)}</b><small>${esc(s.desc)}</small></span><span class="mi-p">${brl(s.preco)}</span>${go}
      </a></li>`).join('')}
    </ul>
  </div>`).join('');

/* ---------- galerias + lightbox (trabalhos e espaço) ---------- */
const G = [...C.galeria, ...(C.espaco || [])], nTrab = C.galeria.length;
const tile = (g, k, cls = '') => `
  <button class="gi rv ${cls}" data-g="${k}" aria-label="Ampliar foto: ${esc(g.alt)}">
    <img src="${esc(g.src)}" alt="${esc(g.alt)}" width="${g.w}" height="${g.h}" loading="lazy">
    <span class="cap">${esc(g.legenda)}</span><span class="zoom" aria-hidden="true"><svg><use href="#i-zoom"/></svg></span>
  </button>`;
$('#gal').innerHTML = C.galeria.map((g, k) => tile(g, k, 'g' + k)).join('') + `
  <a class="gi-more rv" href="https://www.instagram.com/${C.instagram}/" target="_blank" rel="noopener">
    <svg class="ic" aria-hidden="true"><use href="#i-ig"/></svg>
    <span><b>Mais trabalhos no Instagram</b><span>${esc(C.instagramNumeros.posts)} publicações em @${esc(C.instagram)}</span></span>
    <u>Ver perfil <svg aria-hidden="true"><use href="#i-ar"/></svg></u>
  </a>`;
$('#galEsp').innerHTML = (C.espaco || []).map((g, k) => tile(g, nTrab + k, 'e' + k)).join('');
const lb = $('#lb'); let gk = 0;
const showG = k => { gk = (k + G.length) % G.length; const g = G[gk]; $('#lbImg').src = g.src; $('#lbImg').alt = g.alt; $('#lbCap').textContent = `${g.legenda} · ${gk + 1}/${G.length} · @${C.instagram}`; };
const openG = e => { const b = e.target.closest('.gi'); if (!b) return; showG(+b.dataset.g); lb.showModal(); };
$('#gal').addEventListener('click', openG); $('#galEsp').addEventListener('click', openG);
$('#lbPrev').onclick = () => showG(gk - 1); $('#lbNext').onclick = () => showG(gk + 1);
lb.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') showG(gk - 1); if (e.key === 'ArrowRight') showG(gk + 1); });
lb.addEventListener('click', e => { if (e.target === lb || e.target.closest('[data-close]')) lb.close(); });
let tx0 = null;
lb.addEventListener('touchstart', e => { tx0 = e.touches[0].clientX; }, { passive: true });
lb.addEventListener('touchend', e => { if (tx0 == null) return; const dx = e.changedTouches[0].clientX - tx0; if (Math.abs(dx) > 50) showG(gk + (dx < 0 ? 1 : -1)); tx0 = null; });

/* ---------- avaliações (reais, do Google) ---------- */
const RV = (C.avaliacoes || []).filter(r => r && r.texto);
$('#gNota').textContent = nota; $('#gTot').textContent = GG.total;
$('#gScore').href = GG.url;
const ini = n => n.trim().split(/\s+/).filter(Boolean).map(w => w[0]).slice(0, 2).join('').toUpperCase();
/* a primeira frase de cada comentário fica em destaque */
const lead = t => { const s = esc(t).replace(/\n/g, '<br>'); const m = s.match(/^(.+?[!.?])(\s|<br>)([\s\S]*)$/); return m ? `<b>${m[1]}</b>${m[2]}${m[3]}` : s; };
$('#revs').innerHTML = RV.map(r => `
  <figure class="rev">
    <span class="stars" aria-label="${r.estrelas} de 5 estrelas">${'★'.repeat(r.estrelas)}</span>
    <blockquote>${lead(r.texto)}</blockquote>
    <figcaption><span class="av" aria-hidden="true">${esc(ini(r.nome))}</span><span><b>${esc(r.nome)}</b><small>${esc(r.quando)} · Google</small></span></figcaption>
  </figure>`).join('');
const revs = $('#revs');
const revStep = dir => { const c = $('.rev', revs); revs.scrollBy({ left: dir * ((c?.offsetWidth || 320) + 18), behavior: RM ? 'auto' : 'smooth' }); };
$('#rvPrev').onclick = () => revStep(-1); $('#rvNext').onclick = () => revStep(1);
revs.tabIndex = 0; revs.setAttribute('aria-label', 'Avaliações de clientes');
revs.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); revStep(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); revStep(-1); } });
const syncRevNav = () => { $('#rvPrev').disabled = revs.scrollLeft < 8; $('#rvNext').disabled = revs.scrollLeft + revs.clientWidth > revs.scrollWidth - 8; };
revs.addEventListener('scroll', syncRevNav, { passive: true }); new ResizeObserver(syncRevNav).observe(revs);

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
const setNow = (el, st) => { el.innerHTML = `<span class="dot${st.open ? ' open' : ''}"></span><span></span>`; el.lastChild.textContent = st.txt; };
const renderHours = () => {
  const { d } = nowSP(), st = status();
  $('#hours').innerHTML = '<caption class="sr">Horário de atendimento</caption><tbody>' + [1, 2, 3, 4, 5, 6, 0].map(k => {
    const h = H[k];
    const v = Array.isArray(h) ? `${fmtH(h[0])} às ${fmtH(h[1])}` : h === 'nao-informado' ? '<span class="na">Não informado</span>' : '<span class="na">Fechado</span>';
    return `<tr class="${k === d ? 'today' : ''}"><td>${DIAS[k]}${k === d ? '<span class="hj">hoje</span>' : ''}</td><td>${v}</td></tr>`;
  }).join('') + '</tbody>';
  setNow($('#now'), st); setNow($('#nowLoc'), st);
  $('.hero .eyebrow .dot').classList.toggle('open', st.open);
};
renderHours(); setInterval(renderHours, 60000);
$('#footHours').innerHTML = [
  ['Seg', H[1] === 'nao-informado' ? 'não informado' : Array.isArray(H[1]) ? `${fmtH(H[1][0])} às ${fmtH(H[1][1])}` : 'fechado'],
  ['Ter a Sex', Array.isArray(H[2]) ? `${fmtH(H[2][0])} às ${fmtH(H[2][1])}` : 'fechado'],
  ['Sáb', Array.isArray(H[6]) ? `${fmtH(H[6][0])} às ${fmtH(H[6][1])}` : 'fechado'],
  ['Dom', Array.isArray(H[0]) ? `${fmtH(H[0][0])} às ${fmtH(H[0][1])}` : 'fechado']
].map(([d, v]) => `<li><span class="d">${d}</span>${v}</li>`).join('');

/* ---------- agendamento: monta a mensagem do WhatsApp ---------- */
const bServ = $('#bServ'), bData = $('#bData'), bNome = $('#bNome'), bPer = $('#bPer'), bHint = $('#bHint'), bBtn = $('#bBtn'), bSum = $('#bSum');
bServ.insertAdjacentHTML('beforeend', grupos.map(g => `<optgroup label="${esc(g)}">${C.servicos.filter(s => s.grupo === g).map(s => `<option value="${s.id}">${esc(s.nome)} · ${brl(s.preco)}</option>`).join('')}</optgroup>`).join(''));
const today = new Date(); const pad = n => String(n).padStart(2, '0');
bData.min = `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`;
const parseDate = v => { const [y, m, d] = v.split('-').map(Number); return new Date(y, m - 1, d); };
const syncBook = () => {
  const s = C.servicos.find(x => x.id === bServ.value);
  const L = [C.mensagemPadrao, ''], sum = [];
  if (bNome.value.trim()) L.push(`Nome: ${bNome.value.trim()}`);
  if (s) { L.push(`Serviço: ${s.nome} (${brl(s.preco)})`); sum.push(['Serviço', s.nome], ['Valor', brl(s.preco)]); }
  let hint = '';
  if (bData.value) {
    const dt = parseDate(bData.value), wd = dt.getDay(), h = H[wd];
    const dtxt = `${pad(dt.getDate())}/${pad(dt.getMonth() + 1)}/${dt.getFullYear()} (${DIAS[wd].toLowerCase()})`;
    L.push(`Data de preferência: ${dtxt}`); sum.push(['Data', dtxt]);
    if (h === null) hint = 'Aos domingos não há atendimento. Escolha outro dia ou envie assim mesmo para combinar.';
    else if (h === 'nao-informado') hint = `O horário de ${DIAS[wd].toLowerCase()} não foi informado. A Alessandra confirma pelo WhatsApp.`;
    else if (Array.isArray(h)) hint = `${DIAS[wd]}: atendimento das ${fmtH(h[0])} às ${fmtH(h[1])}.`;
  }
  if (bPer.value) { L.push(`Período: ${bPer.value.toLowerCase()}`); sum.push(['Período', bPer.value]); }
  bHint.textContent = hint; bHint.hidden = !hint;
  bSum.innerHTML = sum.map(([k, v]) => `<span><small>${esc(k)}</small>${esc(v)}</span>`).join(''); bSum.hidden = !sum.length;
  bBtn.href = wa(L.length > 2 ? L.join('\n') : C.mensagemPadrao);
};
$('#book').addEventListener('input', syncBook); $('#book').addEventListener('change', syncBook);
$('#book').addEventListener('submit', e => e.preventDefault());
syncBook();

/* ---------- copiar endereço ---------- */
const toast = $('#toast'); let tT;
const say = t => { toast.textContent = t; toast.classList.add('on'); clearTimeout(tT); tT = setTimeout(() => toast.classList.remove('on'), 2600); };
const E = C.endereco, addr = `${E.rua} (${E.complemento}) · ${E.bairro}, ${E.cidade} – ${E.uf}, ${E.cep}`;
$('#copyAddr').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(addr); say('Endereço copiado'); }
  catch (e) { say(addr); }
});

/* ---------- textos ---------- */
$('#igPosts').textContent = C.instagramNumeros.posts;
$('#igFol').textContent = C.instagramNumeros.seguidores;
$('#sNota').textContent = nota; $('#sTot').textContent = GG.total; $('#sFol').textContent = C.instagramNumeros.seguidores;
$('#sNota').dataset.count = GG.nota; $('#sTot').dataset.count = GG.total;
$('#sFol').dataset.count = String(C.instagramNumeros.seguidores).replace(/\D/g, '');
if (C.facebookUrl) $('#fbItem').innerHTML = `<a href="${esc(C.facebookUrl)}" target="_blank" rel="noopener">Facebook · ${esc(C.facebookNome)}</a>`;
$('#ano').textContent = new Date().getFullYear();

/* ---------- contadores ---------- */
const countUp = el => {
  const to = +el.dataset.count, dec = +(el.dataset.dec || 0), fmt = v => v.toLocaleString('pt-BR', { minimumFractionDigits: dec, maximumFractionDigits: dec });
  if (RM || !to) { el.textContent = fmt(to); return; }
  const t0 = performance.now(), D = 1400;
  const f = t => { const p = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - p, 3); el.textContent = fmt(dec ? +(to * e).toFixed(dec) : Math.round(to * e)); if (p < 1) requestAnimationFrame(f); };
  requestAnimationFrame(f);
};
const cIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { countUp(e.target); cIO.unobserve(e.target); } }), { threshold: .6 });
$$('[data-count]').forEach(el => cIO.observe(el));

/* ---------- botão flutuante some sobre o formulário e no topo ---------- */
const fab = $('#fab'); let onBook = false, onHero = true;
const syncFab = () => fab.classList.toggle('hide', onBook || onHero);
new IntersectionObserver(es => es.forEach(e => { onBook = e.isIntersecting; syncFab(); }), { threshold: .3 }).observe($('#agendar'));
new IntersectionObserver(es => es.forEach(e => { onHero = e.isIntersecting; syncFab(); }), { threshold: .35 }).observe($('#inicio'));

/* ---------- parallax suave nas fotos ---------- */
if (!RM) {
  const par = $$('.feat-ph img, .esp-ph img');
  let tick = false;
  const run = () => {
    tick = false;
    par.forEach(img => {
      const r = img.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      img.style.transform = `translateY(${(p * -24).toFixed(1)}px) scale(1.08)`;
    });
  };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(run); } }, { passive: true });
  run();
}

/* ---------- entrada suave (com reserva: nada fica invisível) ---------- */
const pending = new Set($$('.rv'));
const show = el => { el.classList.add('in'); pending.delete(el); revIO.unobserve(el); };
const revIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) show(e.target); }), { rootMargin: '0px 0px -6% 0px' });
pending.forEach(el => revIO.observe(el));
const sweep = () => { pending.forEach(el => { if (el.getBoundingClientRect().top < innerHeight) show(el); }); };
let sw = false;
addEventListener('scroll', () => { if (!sw) { sw = true; setTimeout(() => { sw = false; sweep(); }, 200); } }, { passive: true });
addEventListener('hashchange', () => setTimeout(sweep, 400));
if (RM) [...pending].forEach(show);
})();
