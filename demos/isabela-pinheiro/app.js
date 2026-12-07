(() => {
'use strict';
const C = window.SITE;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = n => String(n).padStart(2, '0');
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
const root = document.documentElement;
root.classList.add('js');
if (FINE) root.classList.add('fine');

/* ======================= abertura com progresso real ======================= */
let seen = false;
try { seen = !!sessionStorage.getItem('ip-seen'); sessionStorage.setItem('ip-seen', '1'); } catch (e) {}
const T0 = performance.now(), MIN_LOADER = RM || seen ? 0 : 1600;
let isReady = false;
const ready = () => {
  if (isReady) return; isReady = true;
  root.classList.add('ready');
  const ld = $('#loader'); if (ld) setTimeout(() => ld.remove(), 900);
  onScroll();
};
(() => {
  const pct = $('#ldPct');
  if (!pct || seen || RM) return;
  const imgs = $$('.hero img'), total = imgs.length + 1; let done = 0, shown = 0;
  const bump = () => { done++; };
  imgs.forEach(i => { if (i.complete) bump(); else { i.addEventListener('load', bump, { once: true }); i.addEventListener('error', bump, { once: true }); } });
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(bump);
  const tick = () => {
    const tgt = Math.min(done / total, (performance.now() - T0) / MIN_LOADER) * 100;
    shown += (tgt - shown) * .18; pct.textContent = Math.round(shown);
    if (!isReady) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
})();
const kick = () => setTimeout(ready, Math.max(0, MIN_LOADER - (performance.now() - T0)));
if (document.readyState === 'complete') kick(); else addEventListener('load', kick);
setTimeout(ready, 3800); /* nunca prende a página */

/* ======================= rolagem suave (computador) ======================= */
let lenis = null;
if (FINE && !RM && window.Lenis) {
  lenis = new window.Lenis({ lerp: .095, wheelMultiplier: .95, smoothWheel: true });
  const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
}
const headerH = () => ($('#top')?.offsetHeight || 70);
const goTo = target => {
  if (lenis) lenis.scrollTo(target, { offset: -headerH() + 1, duration: 1.4 });
  else target.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' });
};
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a || a.target === '_blank') return;
  const id = a.getAttribute('href');
  if (id === '#') return;
  const t = id === '#inicio' ? document.body : $(id);
  if (!t) return;
  e.preventDefault();
  if (id === '#inicio') { lenis ? lenis.scrollTo(0, { duration: 1.6 }) : scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' }); }
  else goTo(t);
  history.replaceState(null, '', id);
});
const lockScroll = on => { if (lenis) on ? lenis.stop() : lenis.start(); };

/* ======================= WhatsApp ======================= */
const wa = txt => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(txt)}`;
const MSG = {
  padrao: C.mensagemPadrao,
  catalogo: 'Olá, Isabela! Conheci seu site e gostaria de receber o catálogo com os procedimentos e valores.',
  endereco: 'Olá, Isabela! Conheci seu site. Poderia me enviar o endereço completo do espaço em Sousas?'
};
const msgServ = s => `${C.mensagemPadrao}\n\nTenho interesse em: ${s.nome}.`;
$$('.wa-link[data-msg]').forEach(a => { a.href = wa(MSG[a.dataset.msg] || C.mensagemPadrao); });
$('#fab').href = wa(C.mensagemPadrao);

/* ======================= header, menu ======================= */
const top = $('#top'), prog = $('#progress');
const burger = $('#burger'), drawer = $('#drawer');
const setDrawer = open => { burger.setAttribute('aria-expanded', String(open)); burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu'); drawer.hidden = !open; document.body.classList.toggle('menu-open', open); lockScroll(open); };
burger.addEventListener('click', () => setDrawer(drawer.hidden));
drawer.addEventListener('click', e => { if (e.target.closest('a')) setDrawer(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && !drawer.hidden) { setDrawer(false); burger.focus(); } });
matchMedia('(min-width: 901px)').addEventListener('change', e => { if (e.matches) setDrawer(false); });
const navA = $$('.nav a');
const navMap = { inicio: '', sobre: 'sobre', tratamentos: 'tratamentos', metodo: 'tratamentos', resultados: 'resultados', depoimentos: 'resultados', agendar: 'agendar', local: 'horarios', horarios: 'horarios' };
const navIO = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) navA.forEach(a => a.classList.toggle('on', a.hash === '#' + navMap[e.target.id]));
}), { rootMargin: '-45% 0px -50% 0px' });
$$('main > section[id]').forEach(s => navIO.observe(s));

/* ======================= faixa ======================= */
const mqItems = ['Estética facial', 'Estética corporal', 'PEIM · secagem de vasinhos', 'Protocolos personalizados', 'Técnica e resultado', 'Sousas · Campinas']
  .map(t => `<span>${esc(t)}</span><i></i>`).join('');
$('#mq').innerHTML = `<div class="mq-set">${mqItems}</div><div class="mq-set">${mqItems}</div>`;

/* ======================= tratamentos ======================= */
const go = '<span class="go" aria-hidden="true"><svg><use href="#i-ar"/></svg></span>';
$('#tratGrid').innerHTML = C.servicos.map((s, k) => `
  <a class="trat rv" style="--d:${k * 120}ms" data-cursor="Agendar" href="${wa(msgServ(s))}" target="_blank" rel="noopener" aria-label="${esc(s.nome)}: conversar pelo WhatsApp">
    <span class="trat-top"><span class="trat-n">0${k + 1}</span><svg class="trat-ic" aria-hidden="true"><use href="#i-${s.icone}"/></svg></span>
    <h3>${esc(s.nome)}</h3>
    <span class="trat-d">${esc(s.desc)}</span>
    <span class="trat-f"><span>Quero saber mais</span>${go}</span>
  </a>`).join('');

/* ======================= resultados + lightbox ======================= */
const G = C.resultados;
const srcset = (big, small, w) => small ? ` srcset="${esc(small)} 720w, ${esc(big)} ${w}w"` : '';
$('#resGrid').innerHTML = G.map((g, k) => `
  <figure class="res-it r${k} rv" style="--d:${k * 120}ms">
    <button class="gi" data-g="${k}" data-cursor="Ampliar" aria-label="Ampliar imagem: ${esc(g.alt)}">
      <img src="${esc(g.src)}"${srcset(g.src, g.m, g.w)} sizes="(max-width: 640px) 92vw, 34vw" alt="${esc(g.alt)}" width="${g.w}" height="${g.h}" loading="lazy">
      <span class="zoom" aria-hidden="true"><svg><use href="#i-zoom"/></svg></span>
    </button>
    <figcaption><b>${pad(k + 1)}</b>${esc(g.legenda)}</figcaption>
  </figure>`).join('') + `
  <a class="res-ig rv" style="--d:240ms" data-cursor="Abrir" href="https://www.instagram.com/${C.instagram}/" target="_blank" rel="noopener">
    <svg class="ic" aria-hidden="true"><use href="#i-ig"/></svg>
    <span><b>Mais resultados no Instagram</b><span>${esc(C.instagramNumeros.posts)} publicações em @${esc(C.instagram)}</span></span>
    <u>Ver perfil <svg aria-hidden="true"><use href="#i-ar"/></svg></u>
  </a>`;
const lb = $('#lb'); let gk = 0;
const showG = k => { gk = (k + G.length) % G.length; const g = G[gk]; $('#lbImg').src = g.src; $('#lbImg').alt = g.alt; $('#lbCap').textContent = `${g.legenda} · ${gk + 1}/${G.length} · @${C.instagram}`; };
$('#resGrid').addEventListener('click', e => { const b = e.target.closest('.gi'); if (!b) return; showG(+b.dataset.g); lb.showModal(); lockScroll(true); });
lb.addEventListener('close', () => lockScroll(false));
$('#lbPrev').onclick = () => showG(gk - 1); $('#lbNext').onclick = () => showG(gk + 1);
lb.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') showG(gk - 1); if (e.key === 'ArrowRight') showG(gk + 1); });
lb.addEventListener('click', e => { if (e.target === lb || e.target.closest('[data-close]')) lb.close(); });
let tx0 = null;
lb.addEventListener('touchstart', e => { tx0 = e.touches[0].clientX; }, { passive: true });
lb.addEventListener('touchend', e => { if (tx0 == null) return; const dx = e.changedTouches[0].clientX - tx0; if (Math.abs(dx) > 50) showG(gk + (dx < 0 ? 1 : -1)); tx0 = null; });

/* ======================= destaques do Instagram ======================= */
const HL_IC = { 'Pós Graduação': 'i-hl-cap', 'Depoimentos': 'i-hl-chat', 'Catálogo': 'i-hl-face', 'Beauty Fair': 'i-hl-ticket' };
$('#hl').innerHTML = (C.destaques || []).map((d, k) => `
  <li style="--d:${k * 90}ms"><a class="mag" href="https://www.instagram.com/${C.instagram}/" target="_blank" rel="noopener" data-cursor="Ver" aria-label="Destaque ${esc(d)} no Instagram">
    <span class="hl-c h${k}"><svg aria-hidden="true"><use href="#${HL_IC[d] || 'i-hl-face'}"/></svg></span><span class="hl-t">${esc(d)}</span>
  </a></li>`).join('');

/* ======================= horários ======================= */
const DIAS = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'];
const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const fmtH = s => s.replace(':00', 'h').replace(':', 'h');
const toMin = s => { const [h, m] = s.split(':'); return +h * 60 + +m; };
const nowSP = () => {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
    .formatToParts(new Date()).map(x => [x.type, x.value]));
  return { d: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), m: +p.hour * 60 + +p.minute, Y: +p.year, M: +p.month - 1, D: +p.day };
};
const H = C.horarios;
const status = () => {
  const { d, m } = nowSP(), h = H[d];
  if (Array.isArray(h) && m >= toMin(h[0]) && m < toMin(h[1])) return { open: true, txt: `Aberto agora · até ${fmtH(h[1])}`, short: `Aberto agora · até ${fmtH(h[1])}` };
  for (let k = 0; k < 8; k++) {
    const dd = (d + k) % 7, hh = H[dd];
    if (!Array.isArray(hh)) continue;
    if (k === 0 && m >= toMin(hh[0])) continue;
    const q = k === 0 ? 'hoje' : k === 1 ? 'amanhã' : DIAS[dd].toLowerCase().replace('-feira', '');
    return { open: false, txt: `Fechado agora · abre ${q} às ${fmtH(hh[0])}`, short: `Fechado · abre ${q} às ${fmtH(hh[0])}` };
  }
  return { open: false, txt: '', short: '' };
};
const setNow = (el, st, short) => { if (!el) return; el.innerHTML = `<span class="dot${st.open ? ' open' : ''}"></span><span></span>`; el.lastChild.textContent = short ? st.short : st.txt; };
const renderHours = () => {
  const { d } = nowSP(), st = status();
  $('#hours').innerHTML = '<caption class="sr">Horário de atendimento</caption><tbody>' + [1, 2, 3, 4, 5, 6, 0].map(k => {
    const h = H[k];
    const v = Array.isArray(h) ? `${fmtH(h[0])} às ${fmtH(h[1])}` : '<span class="na">Fechado</span>';
    return `<tr class="${k === d ? 'today' : ''}"><td>${DIAS[k]}${k === d ? '<span class="hj">hoje</span>' : ''}</td><td>${v}</td></tr>`;
  }).join('') + '</tbody>';
  setNow($('#now'), st); setNow($('#nowLoc'), st); setNow($('#tbStatus'), st, true);
  $('.hero .eyebrow .dot').classList.toggle('open', st.open);
};
renderHours(); setInterval(renderHours, 60000);
const hTxt = h => Array.isArray(h) ? `${fmtH(h[0])} às ${fmtH(h[1])}` : 'fechado';
$('#footHours').innerHTML = [['Seg a Sex', hTxt(H[1])], ['Sáb', hTxt(H[6])], ['Dom', hTxt(H[0])]]
  .map(([d, v]) => `<li><span class="d">${d}</span>${v}</li>`).join('');

/* ======================= agendamento em etapas ======================= */
const SERV = [...C.servicos, { id: 'orientacao', nome: 'Ainda não sei · quero orientação', icone: 'chat' }];
const W = { step: 1, serv: null, date: null, per: '' };
const wiz = $('#wiz'), steps = $$('.wz', wiz), dots = $$('.wiz-dots li', wiz);
const bNome = $('#bNome'), bBtn = $('#bBtn');
$('#wzSvc').innerHTML = `<div class="wz-opts">${SERV.map(s => `
  <button type="button" class="wz-o" data-id="${s.id}" aria-pressed="false"><svg aria-hidden="true"><use href="#i-${s.icone}"/></svg><span>${esc(s.nome)}</span></button>`).join('')}</div>`;
const today = nowSP();
const T = new Date(today.Y, today.M, today.D);
let calY = today.Y, calM = today.M;
const MAX_MONTHS = 3;
const onlyMorning = h => Array.isArray(h) && toMin(h[1]) <= 12 * 60;
const dayInfo = dt => {
  const h = H[dt.getDay()];
  if (dt < T) return { k: 'past', txt: 'data passada' };
  if (!Array.isArray(h)) return { k: 'off', txt: 'fechado' };
  if (onlyMorning(h)) return { k: 'ok half', txt: `atendimento das ${fmtH(h[0])} às ${fmtH(h[1])}, só de manhã` };
  return { k: 'ok', txt: `atendimento das ${fmtH(h[0])} às ${fmtH(h[1])}` };
};
const sameDay = (a, b) => !!a && !!b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const renderCal = () => {
  $('#calM').textContent = `${MESES[calM][0].toUpperCase() + MESES[calM].slice(1)} de ${calY}`;
  const first = new Date(calY, calM, 1), n = new Date(calY, calM + 1, 0).getDate();
  let html = '<span class="cal-e"></span>'.repeat(first.getDay());
  for (let d = 1; d <= n; d++) {
    const dt = new Date(calY, calM, d), inf = dayInfo(dt), dis = inf.k === 'past' || inf.k === 'off', sel = sameDay(dt, W.date);
    html += `<button type="button" class="cal-d ${inf.k}${sameDay(dt, T) ? ' today' : ''}${sel ? ' sel' : ''}" data-d="${d}" ${dis ? 'disabled' : ''} aria-label="${DIAS[dt.getDay()]}, ${d} de ${MESES[calM]}: ${inf.txt}" aria-pressed="${sel}">${d}</button>`;
  }
  $('#calG').innerHTML = html;
  const mi = (calY - today.Y) * 12 + (calM - today.M);
  $('#calPrev').disabled = mi <= 0; $('#calNext').disabled = mi >= MAX_MONTHS - 1;
};
$('#calPrev').onclick = () => { if (--calM < 0) { calM = 11; calY--; } renderCal(); };
$('#calNext').onclick = () => { if (++calM > 11) { calM = 0; calY++; } renderCal(); };
$('#calG').addEventListener('click', e => {
  const b = e.target.closest('.cal-d'); if (!b || b.disabled) return;
  W.date = new Date(calY, calM, +b.dataset.d); renderCal(); setTimeout(() => setStep(3), 240);
});
$('#wzSvc').addEventListener('click', e => {
  const b = e.target.closest('.wz-o'); if (!b) return;
  W.serv = SERV.find(s => s.id === b.dataset.id);
  $$('.wz-o', wiz).forEach(o => o.setAttribute('aria-pressed', String(o === b)));
  setTimeout(() => setStep(2), 240);
});
$('#wzPer').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || b.disabled) return;
  W.per = b.dataset.per;
  $$('#wzPer button').forEach(o => o.setAttribute('aria-pressed', String(o === b)));
  setTimeout(() => setStep(4), 240);
});
$('.wz-skip', wiz).addEventListener('click', () => { W.date = null; renderCal(); setStep(3); });
$('#wzBack').onclick = () => setStep(Math.max(1, W.step - 1));
const fmtDate = dt => `${pad(dt.getDate())}/${pad(dt.getMonth() + 1)}/${dt.getFullYear()} (${DIAS[dt.getDay()].toLowerCase()})`;
const buildMsg = () => {
  const L = [C.mensagemPadrao, ''];
  if (bNome.value.trim()) L.push(`Nome: ${bNome.value.trim()}`);
  if (W.serv) L.push(`Tratamento: ${W.serv.id === 'orientacao' ? 'ainda não sei, quero orientação' : W.serv.nome}`);
  if (W.date) L.push(`Data de preferência: ${fmtDate(W.date)}`);
  if (W.per) L.push(`Período: ${W.per.toLowerCase()}`);
  return L.length > 2 ? L.join('\n') : C.mensagemPadrao;
};
const renderSum = () => {
  const rows = [
    ['Tratamento', W.serv ? W.serv.nome : 'A combinar', 1],
    ['Data', W.date ? fmtDate(W.date) : 'A combinar', 2],
    ['Período', W.per || 'A combinar', 3]
  ];
  $('#wzSum').innerHTML = rows.map(([k, v, s]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd><button type="button" class="wz-edit" data-go="${s}" aria-label="Alterar ${k.toLowerCase()}">alterar</button></div>`).join('');
  bBtn.href = wa(buildMsg());
};
$('#wzSum').addEventListener('click', e => { const b = e.target.closest('.wz-edit'); if (b) setStep(+b.dataset.go); });
bNome.addEventListener('input', () => { bBtn.href = wa(buildMsg()); });
let touched = false;
function setStep(n) {
  W.step = n;
  steps.forEach(f => { f.hidden = +f.dataset.step !== n; });
  dots.forEach((d, i) => { d.classList.toggle('on', i < n); d.classList.toggle('cur', i === n - 1); });
  $('#wzLabel').textContent = `Passo ${n} de 4`;
  $('#wzBar').style.transform = `scaleX(${n / 4})`;
  $('#wzBack').hidden = n === 1;
  if (n === 2) renderCal();
  if (n === 3) {
    const hint = $('#wzDayHint'), tarde = $('#wzPer [data-per="Tarde"]');
    const morning = !!W.date && onlyMorning(H[W.date.getDay()]);
    tarde.disabled = morning;
    if (morning && W.per === 'Tarde') { W.per = ''; tarde.setAttribute('aria-pressed', 'false'); }
    if (W.date) {
      const h = H[W.date.getDay()];
      hint.textContent = `${fmtDate(W.date)} · atendimento das ${fmtH(h[0])} às ${fmtH(h[1])}.${morning ? ' Aos sábados, só de manhã.' : ''}`;
    } else hint.textContent = 'Dia a combinar pelo WhatsApp.';
  }
  if (n === 4) renderSum();
  const cur = steps[n - 1];
  cur.classList.remove('enter'); void cur.offsetWidth; cur.classList.add('enter');
  if (touched) { const lg = cur.querySelector('legend'); if (lg) { lg.tabIndex = -1; lg.focus({ preventScroll: true }); } }
  touched = true;
}
wiz.addEventListener('submit', e => e.preventDefault());
setStep(1);

/* ======================= textos ======================= */
$('#igPosts').textContent = C.instagramNumeros.posts;
$('#igFol').textContent = C.instagramNumeros.seguidores;
$('#sPosts').dataset.count = String(C.instagramNumeros.posts).replace(/\D/g, '');
$('#sFol').dataset.count = String(C.instagramNumeros.seguidores).replace(/\D/g, '');
$('#ano').textContent = new Date().getFullYear();

/* ======================= contadores ======================= */
const countUp = el => {
  const to = +el.dataset.count, fmt = v => v.toLocaleString('pt-BR');
  if (RM || !to) { el.textContent = fmt(to); return; }
  const t0 = performance.now(), D = 1600;
  const f = t => { const p = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - p, 4); el.textContent = fmt(Math.round(to * e)); if (p < 1) requestAnimationFrame(f); };
  requestAnimationFrame(f);
};
const cIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { countUp(e.target); cIO.unobserve(e.target); } }), { threshold: .6 });
$$('[data-count]').forEach(el => cIO.observe(el));

/* ======================= botão flutuante / barra do celular ======================= */
const fab = $('#fab'), dock = $('#dock'); let onBook = false, onHero = true, onFoot = false;
const syncFab = () => { fab.classList.toggle('hide', onBook || onHero); dock.classList.toggle('hide', onHero || onFoot); };
new IntersectionObserver(es => es.forEach(e => { onBook = e.isIntersecting; syncFab(); }), { threshold: .3 }).observe($('#agendar'));
new IntersectionObserver(es => es.forEach(e => { onHero = e.isIntersecting; syncFab(); }), { threshold: .35 }).observe($('#inicio'));
new IntersectionObserver(es => es.forEach(e => { onFoot = e.isIntersecting; syncFab(); }), { threshold: 0 }).observe($('.foot-b'));

/* ======================= títulos palavra por palavra ======================= */
const splitWords = el => {
  const label = el.textContent.replace(/\s+/g, ' ').trim();
  let i = 0;
  const walk = node => {
    [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(p => {
          if (!p) return;
          if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(' ')); return; }
          const m = document.createElement('span'); m.className = 'wm'; m.setAttribute('aria-hidden', 'true');
          const w = document.createElement('span'); w.className = 'wi'; w.style.setProperty('--i', i++); w.textContent = p;
          m.appendChild(w); frag.appendChild(m);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1) walk(n);
    });
  };
  walk(el);
  const sr = document.createElement('span'); sr.className = 'sr'; sr.textContent = label; el.prepend(sr);
  el.classList.add('split');
};
if (!RM) $$('main h2').forEach(splitWords);

/* ======================= efeitos de rolagem (um único laço) ======================= */
const heroTx = $('.hero-tx'), heroSec = $('#inicio'), archImg = $('.arch img');
const par = $$('.res-it.r1 .gi img, .pro-ph img');
const heroFx = () => {
  if (RM || !isReady) return;
  const y = scrollY, hH = heroSec.offsetHeight;
  if (y < hH * 1.1) {
    const p = clamp(y / hH, 0, 1);
    heroTx.style.transform = `translate3d(0,${(p * 90).toFixed(1)}px,0)`;
    heroTx.style.opacity = (1 - p * 1.1).toFixed(3);
    archImg.style.transform = `scale(${(1 + p * .12).toFixed(4)})`;
  }
};
const parFx = () => {
  if (RM) return;
  par.forEach(img => {
    const r = img.parentElement.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
    img.style.transform = `translate3d(0,${(p * -24).toFixed(1)}px,0) scale(1.1)`;
  });
};
let ticking = false;
function onScroll() {
  top.classList.toggle('scrolled', scrollY > 40);
  const hh = root.scrollHeight - innerHeight;
  prog.style.transform = `scaleX(${hh > 0 ? Math.min(1, scrollY / hh) : 0})`;
  heroFx(); parFx();
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; onScroll(); }); } }, { passive: true });
onScroll();

/* ======================= faixa com velocidade da rolagem ======================= */
(() => {
  const mq = $('#mq'), band = $('.marquee'); if (!mq || RM) return;
  root.classList.add('mq-js');
  let x = 0, last = scrollY, vel = 0, vis = true, setW = 0, lt = performance.now();
  new IntersectionObserver(es => { vis = es[0].isIntersecting; }).observe(band);
  const measure = () => { setW = mq.firstElementChild.offsetWidth; };
  measure(); addEventListener('resize', measure); document.fonts?.ready.then(measure);
  const loop = t => {
    const dt = Math.min(64, t - lt); lt = t;
    const d = scrollY - last; last = scrollY;
    vel += (d - vel) * .12;
    if (vis && setW) {
      x -= (0.045 + Math.min(1.2, Math.abs(vel) * .02)) * dt * (vel < -0.5 ? -1 : 1);
      if (x <= -setW) x += setW; if (x > 0) x -= setW;
      mq.style.transform = `translate3d(${x.toFixed(2)}px,0,0) skewX(${clamp(-vel * .25, -8, 8).toFixed(2)}deg)`;
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
})();

/* ======================= mouse: cursor, ímã, parallax do hero ======================= */
if (FINE && !RM) {
  const cur = $('#cur'), curT = $('#curT');
  let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my, shown = false;
  addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; if (!shown) { shown = true; cx = mx; cy = my; cur.classList.add('on'); } }, { passive: true });
  document.addEventListener('pointerleave', () => { cur.classList.remove('on'); shown = false; });
  const loop = () => {
    cx += (mx - cx) * .2; cy += (my - cy) * .2;
    cur.style.transform = `translate3d(${cx.toFixed(1)}px,${cy.toFixed(1)}px,0)`;
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
  document.addEventListener('pointerover', e => {
    const lab = e.target.closest('[data-cursor]');
    const hot = e.target.closest('a, button, select, input, label');
    cur.classList.toggle('lab', !!lab); cur.classList.toggle('hot', !lab && !!hot);
    curT.textContent = lab ? lab.dataset.cursor : '';
    cur.classList.toggle('dark', !!e.target.closest('.lt, .wiz'));
  });
  $$('.mag, .ring, .seal').forEach(el => {
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      el.style.translate = `${(dx * .22).toFixed(1)}px ${(dy * .3).toFixed(1)}px`;
    });
    el.addEventListener('pointerleave', () => { el.style.translate = ''; });
  });
  const layers = $$('.hero [data-depth]'); let hx = 0, hy = 0, tx = 0, ty = 0;
  heroSec.addEventListener('pointermove', e => { tx = (e.clientX / innerWidth - .5) * 2; ty = (e.clientY / innerHeight - .5) * 2; }, { passive: true });
  heroSec.addEventListener('pointerleave', () => { tx = ty = 0; });
  const hl = () => {
    hx += (tx - hx) * .06; hy += (ty - hy) * .06;
    if (scrollY < heroSec.offsetHeight) layers.forEach(l => { const d = +l.dataset.depth; l.style.translate = `${(-hx * d).toFixed(2)}px ${(-hy * d).toFixed(2)}px`; });
    requestAnimationFrame(hl);
  };
  requestAnimationFrame(hl);
}

/* ======================= entrada suave (com reserva) ======================= */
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
