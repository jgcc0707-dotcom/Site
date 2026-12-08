(() => {
'use strict';
const C = window.SITE;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = n => String(n).padStart(2, '0');
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
const root = document.documentElement;
const G = window.gsap, ST = window.ScrollTrigger;
const MOTION = !RM && !!G && !!ST;
root.classList.add('js');
if (MOTION) root.classList.add('motion');
if (MOTION) { G.registerPlugin(ST); ST.config({ ignoreMobileResize: true }); }

/* ---------- abertura: a mandala se desenha enquanto a página carrega ---------- */
const T0 = performance.now(), MIN_LOADER = RM ? 0 : 2600;
let isReady = false, lenis = null;
const ready = () => {
  if (isReady) return; isReady = true;
  root.classList.add('ready');
  if (lenis) lenis.start();
  setTimeout(() => root.classList.add('go'), RM ? 0 : 350);
  const ld = $('#loader'); if (ld) setTimeout(() => ld.remove(), 1600);
  if (MOTION) setTimeout(() => ST.refresh(), 80);
};
(() => {
  const bar = $('#ldBar'); if (!bar || RM) return;
  const imgs = $$('.hero img'), total = imgs.length + 1; let done = 0, shown = 0;
  const bump = () => { done++; };
  imgs.forEach(i => { if (i.complete) bump(); else { i.addEventListener('load', bump, { once: true }); i.addEventListener('error', bump, { once: true }); } });
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(bump);
  const tick = () => {
    const tgt = Math.min(done / total, (performance.now() - T0) / MIN_LOADER);
    shown += (tgt - shown) * .08;
    bar.style.transform = `scaleX(${shown.toFixed(4)})`;
    if (!isReady) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
})();
const kick = () => setTimeout(ready, Math.max(0, MIN_LOADER - (performance.now() - T0)));
if (document.readyState === 'complete') kick(); else addEventListener('load', kick);
setTimeout(ready, 7000);

/* ---------- rolagem suave no computador ---------- */
if (FINE && !RM && window.Lenis) {
  lenis = new window.Lenis({ lerp: .09, wheelMultiplier: .95, smoothWheel: true });
  lenis.stop();
  if (MOTION) { lenis.on('scroll', ST.update); G.ticker.add(t => lenis.raf(t * 1000)); G.ticker.lagSmoothing(0); }
  else { const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
}
const goTo = t => {
  if (lenis) lenis.scrollTo(t, { offset: t === 0 ? 0 : -70, duration: 1.5 });
  else scrollTo({ top: typeof t === 'number' ? t : t.getBoundingClientRect().top + scrollY - 70, behavior: RM ? 'auto' : 'smooth' });
};
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a || a.classList.contains('wa-link')) return;
  const id = a.getAttribute('href'); if (id === '#' || id === '#conteudo') return;
  const t = id === '#inicio' ? 0 : $(id); if (t === null) return;
  e.preventDefault(); goTo(t); history.replaceState(null, '', id);
});
const lockScroll = on => { if (lenis) on ? lenis.stop() : lenis.start(); else document.body.style.overflow = on ? 'hidden' : ''; };

/* ---------- WhatsApp ---------- */
const wa = txt => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(txt)}`;
const MSG = {
  padrao: C.mensagemPadrao,
  duvida: 'Olá, Dra. Sonia! Vim pelo site e tenho uma dúvida antes de agendar.'
};
const msgTrat = t => `Olá, Dra. Sonia! Vim pelo site e tenho interesse em ${t.nome}. Pode me passar mais informações?`;
$$('.wa-link[data-msg]').forEach(a => { a.href = wa(MSG[a.dataset.msg] || C.mensagemPadrao); });
$('#vipLink').href = C.clubeVip;
$('#route').href = C.rota; $('#mbRoute').href = C.rota; $('#waze').href = C.waze; $('#uber').href = C.uber;

/* ---------- topo e menu ---------- */
const top = $('#top'), burger = $('#burger'), menu = $('#menu'), hero = $('#inicio');
const setMenu = open => {
  burger.setAttribute('aria-expanded', String(open)); burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  menu.hidden = !open; document.body.classList.toggle('menu-open', open); lockScroll(open);
  if (open) top.classList.remove('away');
  syncFab();
};
burger.addEventListener('click', () => setMenu(menu.hidden));
menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); burger.focus(); } });
matchMedia('(min-width: 1181px)').addEventListener('change', e => { if (e.matches) setMenu(false); });
let lastY = scrollY, ticking = false;
const prog = $('#prog');
const onScroll = () => {
  const y = scrollY;
  prog.style.transform = `scaleX(${Math.min(1, y / Math.max(1, document.documentElement.scrollHeight - innerHeight)).toFixed(4)})`;
  top.classList.toggle('solid', y > 40);
  if (menu.hidden) top.classList.toggle('away', y > innerHeight * 1.1 && y > lastY + 2);
  if (y < lastY - 2) top.classList.remove('away');
  lastY = y;
};
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; onScroll(); }); } }, { passive: true });
onScroll();
const navA = $$('.nav a');
const navIO = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) navA.forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
$$('main > section[id]').forEach(s => navIO.observe(s));

/* ---------- horário de funcionamento (hora do Rio) ---------- */
const DIAS = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'];
const CURTO = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const nowRio = () => {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23', weekday: 'short' })
    .formatToParts(new Date()).map(x => [x.type, x.value]));
  const wd = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday);
  return { Y: +p.year, M: +p.month - 1, D: +p.day, h: +p.hour + +p.minute / 60, wd };
};
const H = C.horarios;
const hTxt = h => h ? `${h[0]}h às ${h[1]}h` : 'Fechado';
const renderHours = () => {
  const n = nowRio(), t = H[n.wd], open = !!t && n.h >= t[0] && n.h < t[1];
  $('#hours').innerHTML = [1, 2, 3, 4, 5, 6, 0].map(d => `<dt class="${d === n.wd ? 'today' : ''}">${CURTO[d]}</dt><dd class="${d === n.wd ? 'today' : ''}">${hTxt(H[d])}</dd>`).join('');
  const b = $('#openBadge'); b.textContent = open ? 'Aberto agora' : 'Fechado agora'; b.className = 'open ' + (open ? 'yes' : 'no');
  /* próximo horário de abertura */
  const NOME = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
  let nxt = '';
  if (!open) for (let k = 0; k < 8; k++) {
    const d = (n.wd + k) % 7, h = H[d];
    if (h && (k > 0 || n.h < h[0])) { nxt = `${k === 0 ? 'hoje' : k === 1 ? 'amanhã' : NOME[d]} às ${h[0]}h`; break; }
  }
  $('#utilOpen').innerHTML = `<i class="dot${open ? ' on' : ''}"></i>${open ? `Aberto agora · até ${t[1]}h` : `Fechado agora · abre ${nxt}`}<span class="util-h">&nbsp;&nbsp;·&nbsp;&nbsp;Seg a sex 9h–18h · Sáb 9h–14h</span>`;
  $('#hcDot').className = 'hc-dot' + (open ? ' on' : '');
  $('#hcT').textContent = open ? 'Aberto agora' : 'Fechado agora';
  $('#hcS').textContent = open ? `Hoje até ${t[1]}h · Barra da Tijuca` : `Abre ${nxt}`;
};
renderHours(); setInterval(renderHours, 60000);

/* ---------- tratamentos ---------- */
const TR = C.tratamentos;
const list = $('#tratList'), card = $('#tratCard');
list.innerHTML = TR.map((t, i) => `<li><button type="button" data-i="${i}" aria-pressed="false" aria-controls="tratCard"><small>${pad(i + 1)}</small><span class="tn">${esc(t.nome)}</span><span class="tt">${esc(t.tag)}</span></button></li>`).join('');
let cur = -1;
const setTrat = i => {
  if (i === cur) return; cur = i;
  const t = TR[i];
  $$('button', list).forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
  $('#tcNum').textContent = pad(i + 1);
  $('#tcFig use').setAttribute('href', /corpo/i.test(t.tag) && !/rosto/i.test(t.tag) ? '#art-corpo' : '#art-rosto'); $('#tcTag').textContent = t.tag; $('#tcName').textContent = t.nome; $('#tcDesc').textContent = t.desc;
  $('#tcWa').href = wa(msgTrat(t));
  card.classList.remove('swap'); void card.offsetWidth; card.classList.add('swap');
};
list.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  setTrat(+b.dataset.i);
  if (innerWidth <= 900) goTo(card);
});
if (FINE) list.addEventListener('pointerover', e => { const b = e.target.closest('button'); if (b) setTrat(+b.dataset.i); });
$('.tc-num').lastChild.textContent = '/ ' + pad(TR.length);
$('#tcPrev').onclick = () => setTrat((cur + TR.length - 1) % TR.length);
$('#tcNext').onclick = () => setTrat((cur + 1) % TR.length);
setTrat(0);

/* ---------- mapa (só carrega quando pedem ou quando chega perto) ---------- */
const mapBox = $('#map');
const loadMap = () => {
  if (mapBox.dataset.on) return; mapBox.dataset.on = '1';
  mapBox.innerHTML = `<iframe src="${C.mapa}" title="Vista de satélite da Rua Victor Civita, 66, Barra da Tijuca" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>`;
};
$('#mapLoad').addEventListener('click', loadMap);
new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { loadMap(); o.disconnect(); } }), { rootMargin: '300px 0px' }).observe(mapBox);

/* ---------- números ---------- */
const fmt = v => Math.round(v).toLocaleString('pt-BR');
const countUp = el => {
  const to = +el.dataset.num;
  if (RM) { el.textContent = fmt(to); return; }
  const t0 = performance.now(), D = 2000;
  const f = t => { const p = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - p, 4); el.textContent = fmt(to * e); if (p < 1) requestAnimationFrame(f); };
  requestAnimationFrame(f);
};
const cIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { countUp(e.target); cIO.unobserve(e.target); } }), { threshold: .6 });
$$('[data-num]').forEach(el => { if (!RM) el.textContent = '0'; cIO.observe(el); });

/* ---------- linha do "como funciona" desenhada pela rolagem ---------- */
if (MOTION) {
  G.to('#stepsPath', { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '.steps-g', start: 'top 80%', end: 'bottom 55%', scrub: .8 } });
  /* fotos com profundidade leve */
  G.fromTo('.arch-big img', { yPercent: -2, scale: 1.06 }, { yPercent: 3, scale: 1.06, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  G.fromTo('.arch-sm img', { yPercent: 0, scale: 1.08 }, { yPercent: -4, scale: 1.08, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  G.fromTo('.arch-dra img', { yPercent: -4, scale: 1.1 }, { yPercent: 4, scale: 1.1, ease: 'none', scrollTrigger: { trigger: '.dra', start: 'top bottom', end: 'bottom top', scrub: true } });
  G.fromTo('.mani-m', { rotate: -30 }, { rotate: 30, ease: 'none', scrollTrigger: { trigger: '.mani', start: 'top bottom', end: 'bottom top', scrub: true } });
  G.fromTo('.vip-m', { rotate: -40 }, { rotate: 40, ease: 'none', scrollTrigger: { trigger: '.vip', start: 'top bottom', end: 'bottom top', scrub: true } });
}

/* ---------- agendamento em 4 passos ---------- */
const SERV = [...TR, { id: 'orientacao', nome: 'Ainda não sei · quero uma avaliação' }];
const W = { step: 1, serv: null, date: null, per: '' };
const wiz = $('#wiz'), steps = $$('.wz', wiz), bNome = $('#bNome'), bBtn = $('#bBtn');
$('#wzSvc').innerHTML = `<div class="wz-opts">${SERV.map((s, i) => `<button type="button" class="wz-o" data-id="${s.id}" aria-pressed="false"><i aria-hidden="true">${i < TR.length ? pad(i + 1) : '?'}</i><span>${esc(s.nome)}</span></button>`).join('')}</div>`;
const n0 = nowRio(), T = new Date(n0.Y, n0.M, n0.D);
let calY = n0.Y, calM = n0.M;
const MAX_MONTHS = 3;
const sameDay = (a, b) => !!a && !!b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const dayInfo = dt => {
  if (dt < T) return { k: 'past', txt: 'data passada' };
  const h = H[dt.getDay()];
  if (!h) return { k: 'off', txt: 'fechado' };
  if (sameDay(dt, T) && n0.h >= h[1] - 1) return { k: 'off', txt: 'horário de hoje já encerrado' };
  return { k: 'ok', txt: `atendimento das ${hTxt(h)}` };
};
const renderCal = () => {
  $('#calM').textContent = `${MESES[calM][0].toUpperCase() + MESES[calM].slice(1)} de ${calY}`;
  const first = new Date(calY, calM, 1), n = new Date(calY, calM + 1, 0).getDate();
  let html = '<span></span>'.repeat(first.getDay());
  for (let d = 1; d <= n; d++) {
    const dt = new Date(calY, calM, d), inf = dayInfo(dt), dis = inf.k !== 'ok', sel = sameDay(dt, W.date);
    html += `<button type="button" class="cal-d ${inf.k}${sameDay(dt, T) ? ' today' : ''}${sel ? ' sel' : ''}" data-d="${d}" ${dis ? 'disabled' : ''} aria-label="${DIAS[dt.getDay()]}, ${d} de ${MESES[calM]}: ${inf.txt}" aria-pressed="${sel}">${d}</button>`;
  }
  $('#calG').innerHTML = html;
  const mi = (calY - n0.Y) * 12 + (calM - n0.M);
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
/* sábado fecha às 14h: a tarde vira "12h às 14h" */
const syncPer = () => {
  const sat = W.date && W.date.getDay() === 6;
  $('#perTarde').textContent = sat ? '12h às 14h' : '12h às 18h';
};
const buildMsg = () => {
  const L = [C.mensagemPadrao, ''];
  if (bNome.value.trim()) L.push(`Nome: ${bNome.value.trim()}`);
  if (W.serv) L.push(`Tratamento: ${W.serv.id === 'orientacao' ? 'ainda não sei, quero uma avaliação' : W.serv.nome}`);
  if (W.date) L.push(`Data de preferência: ${fmtDate(W.date)}`);
  if (W.per) L.push(`Período: ${W.per.toLowerCase()}`);
  return L.length > 2 ? L.join('\n') : C.mensagemPadrao;
};
const renderSum = () => {
  const rows = [['Tratamento', W.serv ? W.serv.nome : 'A combinar', 1], ['Data', W.date ? fmtDate(W.date) : 'A combinar', 2], ['Período', W.per || 'A combinar', 3]];
  $('#wzSum').innerHTML = rows.map(([k, v, s]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd><button type="button" class="wz-edit" data-go="${s}" aria-label="Alterar ${k.toLowerCase()}">alterar</button></div>`).join('');
  bBtn.href = wa(buildMsg());
};
$('#wzSum').addEventListener('click', e => { const b = e.target.closest('.wz-edit'); if (b) setStep(+b.dataset.go); });
bNome.addEventListener('input', () => { bBtn.href = wa(buildMsg()); });
let touched = false;
function setStep(n) {
  W.step = n;
  steps.forEach(f => { f.hidden = +f.dataset.step !== n; });
  $('#wzLabel').textContent = `Passo ${n} de 4`;
  $('#wzBar').style.transform = `scaleX(${n / 4})`;
  $('#wzBack').hidden = n === 1;
  if (n === 2) renderCal();
  if (n === 3) { syncPer(); $('#wzDayHint').textContent = W.date ? `${fmtDate(W.date)} · a Dra. confirma o horário exato.` : 'Dia a combinar pelo WhatsApp.'; }
  if (n === 4) renderSum();
  const c = steps[n - 1];
  c.classList.remove('enter'); void c.offsetWidth; c.classList.add('enter');
  if (touched) { const lg = c.querySelector('legend'); if (lg) { lg.tabIndex = -1; lg.focus({ preventScroll: true }); } }
  touched = true;
  if (MOTION) requestAnimationFrame(() => ST.refresh());
}
wiz.addEventListener('submit', e => e.preventDefault());
setStep(1);

$('#ano').textContent = n0.Y;

/* ---------- botão flutuante ---------- */
const fab = $('#fab'); let onBook = false, onHero = true, onFoot = false;
const mbar = $('#mbar');
const syncFab = () => { const h = onBook || onHero || onFoot; fab.classList.toggle('hide', h); mbar.classList.toggle('hide', h || !menu.hidden); };
new IntersectionObserver(es => es.forEach(e => { onBook = e.isIntersecting; syncFab(); }), { threshold: .2 }).observe($('#agendar'));
new IntersectionObserver(es => es.forEach(e => { onHero = e.isIntersecting; syncFab(); }), { threshold: .4 }).observe(hero);
new IntersectionObserver(es => es.forEach(e => { onFoot = e.isIntersecting; syncFab(); }), { threshold: 0 }).observe($('.foot'));

/* ---------- títulos palavra por palavra ---------- */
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
          const w = document.createElement('span'); w.className = 'w';
          const s = document.createElement('span'); s.textContent = p; s.style.setProperty('--i', i++);
          w.appendChild(s); frag.appendChild(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1) walk(n);
    });
  };
  walk(el);
  el.setAttribute('aria-label', label);
  $$('.w', el).forEach(w => w.setAttribute('aria-hidden', 'true'));
};
$$('.sp').forEach(splitWords);

/* ---------- manifesto: as palavras acendem com a rolagem ---------- */
(() => {
  const el = $('#maniT'); if (!el) return;
  const label = el.textContent.replace(/\s+/g, ' ').trim();
  const wrap = node => [...node.childNodes].forEach(n => {
    if (n.nodeType === 3) {
      const f = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(p => {
        if (!p) return;
        if (/^\s+$/.test(p)) { f.appendChild(document.createTextNode(' ')); return; }
        const w = document.createElement('span'); w.className = 'mw'; w.textContent = p; w.setAttribute('aria-hidden', 'true'); f.appendChild(w);
      });
      n.replaceWith(f);
    } else if (n.nodeType === 1) wrap(n);
  });
  wrap(el); el.setAttribute('aria-label', label);
  if (MOTION) G.to($$('.mw', el), { opacity: 1, stagger: .08, ease: 'none', scrollTrigger: { trigger: el, start: 'top 78%', end: 'bottom 45%', scrub: .5 } });
})();

/* ---------- celular inclina com o mouse; botões magnéticos ---------- */
if (FINE && !RM) {
  const ph = $('#phone'), ra = $('.res-art');
  ra.addEventListener('pointermove', e => {
    const r = ra.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    ph.style.setProperty('--ry', `${(x * 16).toFixed(2)}deg`); ph.style.setProperty('--rx', `${(-y * 10).toFixed(2)}deg`);
  });
  ra.addEventListener('pointerleave', () => { ph.style.removeProperty('--ry'); ph.style.removeProperty('--rx'); });
  $$('.hero .btn, .book-tx .btn, .vip .btn, .trat-card .btn').forEach(b => {
    b.addEventListener('pointermove', e => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${((e.clientX - r.left - r.width / 2) * .18).toFixed(1)}px, ${((e.clientY - r.top - r.height / 2) * .3).toFixed(1)}px)`;
    });
    b.addEventListener('pointerleave', () => { b.style.transform = ''; });
  });
}

/* ---------- revelação ao rolar ---------- */
const rvIO = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in'); rvIO.unobserve(e.target);
}), { rootMargin: '0px 0px -10% 0px' });
$$('.rv, .sp, .clip').forEach(el => {
  const sib = el.parentElement ? [...el.parentElement.children].filter(c => c.classList.contains('rv')) : [];
  const k = sib.indexOf(el); if (k > 0 && !el.style.getPropertyValue('--d')) el.style.setProperty('--d', `${Math.min(k, 6) * 90}ms`);
  rvIO.observe(el);
});
/* reserva: nada fica escondido se o observador falhar */
const sweep = () => $$('.rv:not(.in), .sp:not(.in), .clip:not(.in)').forEach(el => { const r = el.getBoundingClientRect(); if (r.top < innerHeight * .95 && r.bottom > 0) el.classList.add('in'); });
let sw = false;
addEventListener('scroll', () => { if (!sw) { sw = true; setTimeout(() => { sw = false; sweep(); }, 220); } }, { passive: true });
addEventListener('load', () => { if (MOTION) ST.refresh(); sweep(); });
})();
