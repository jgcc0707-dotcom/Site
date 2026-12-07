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

/* ---------- abertura: o número acompanha o carregamento de verdade ---------- */
let seen = false;
try { seen = !!sessionStorage.getItem('dp-seen'); sessionStorage.setItem('dp-seen', '1'); } catch (e) {}
const T0 = performance.now(), MIN_LOADER = RM || seen ? 0 : 1500;
let isReady = false;
const ready = () => {
  if (isReady) return; isReady = true;
  root.classList.add('ready');
  const ld = $('#loader'); if (ld) setTimeout(() => ld.remove(), 1000);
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
    shown += (tgt - shown) * .16; pct.textContent = pad(Math.round(shown));
    if (!isReady) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
})();
const kick = () => setTimeout(ready, Math.max(0, MIN_LOADER - (performance.now() - T0)));
if (document.readyState === 'complete') kick(); else addEventListener('load', kick);
setTimeout(ready, 3800);

/* ---------- rolagem suave no computador ---------- */
let lenis = null;
if (FINE && !RM && window.Lenis) {
  lenis = new window.Lenis({ lerp: .09, wheelMultiplier: .95, smoothWheel: true });
  const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
}
const headerH = () => ($('#top')?.offsetHeight || 70);
const goTo = t => { if (lenis) lenis.scrollTo(t, { offset: -headerH() + 1, duration: 1.4 }); else t.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' }); };
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const id = a.getAttribute('href'); if (id === '#') return;
  const t = id === '#inicio' ? document.body : $(id); if (!t) return;
  e.preventDefault();
  if (id === '#inicio') lenis ? lenis.scrollTo(0, { duration: 1.6 }) : scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' });
  else goTo(t);
  history.replaceState(null, '', id);
});
const lockScroll = on => { if (lenis) on ? lenis.stop() : lenis.start(); };

/* ---------- WhatsApp ---------- */
const wa = txt => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(txt)}`;
const MSG = {
  padrao: C.mensagemPadrao,
  valores: 'Olá, Renata! Vim pelo site da Dani Pontello. Poderia me passar os valores dos procedimentos?',
  remocao: 'Olá, Renata! Vim pelo site da Dani Pontello. Tenho uma micropigmentação antiga e gostaria de avaliar a remoção a laser. Posso enviar uma foto?'
};
const msgProc = p => `Olá, Renata! Vim pelo site da Dani Pontello e tenho interesse em ${p.nome.toLowerCase()}. Pode me passar mais informações e valores?`;
$$('.wa-link[data-msg]').forEach(a => { a.href = wa(MSG[a.dataset.msg] || C.mensagemPadrao); });
$('#fab').href = wa(C.mensagemPadrao);

/* ---------- topo e menu ---------- */
const top = $('#top'), prog = $('#progress'), burger = $('#burger'), drawer = $('#drawer');
const setDrawer = open => {
  burger.setAttribute('aria-expanded', String(open)); burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  if (open) root.style.setProperty('--dt', Math.max(0, top.getBoundingClientRect().bottom) + 'px');
  drawer.hidden = !open; document.body.classList.toggle('menu-open', open); lockScroll(open);
};
burger.addEventListener('click', () => setDrawer(drawer.hidden));
drawer.addEventListener('click', e => { if (e.target.closest('a')) setDrawer(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && !drawer.hidden) { setDrawer(false); burger.focus(); } });
matchMedia('(min-width: 961px)').addEventListener('change', e => { if (e.matches) setDrawer(false); });
const navA = $$('.nav a');
const navMap = { dani: 'dani', procedimentos: 'procedimentos', trabalho: 'procedimentos', duvidas: 'duvidas', espaco: 'espaco' };
const navIO = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) navA.forEach(a => a.classList.toggle('on', a.hash === '#' + (navMap[e.target.id] || '-')));
}), { rootMargin: '-45% 0px -50% 0px' });
$$('main > section[id]').forEach(s => navIO.observe(s));

/* ---------- status do dia (sem inventar horário) ---------- */
const DIAS = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'];
const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const nowSP = () => {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit', weekday: 'short' })
    .formatToParts(new Date()).map(x => [x.type, x.value]));
  return { d: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), Y: +p.year, M: +p.month - 1, D: +p.day };
};
const renderStatus = () => {
  const { d } = nowSP(), on = !!C.dias[d];
  $('#tbStatus').innerHTML = `<span class="dot${on ? ' open' : ''}"></span><span></span>`;
  $('#tbStatus').lastChild.textContent = on
    ? `Hoje, ${DIAS[d].toLowerCase().replace('-feira', '')}: atendimento com hora marcada`
    : 'Domingo fechado · agende para segunda pelo WhatsApp';
};
renderStatus(); setInterval(renderStatus, 300000);

/* ---------- faixa ---------- */
const mqItems = C.procedimentos.map(p => `<span>${esc(p.nome)}</span><i></i>`).join('');
$('#mq').innerHTML = `<div class="mq-set">${mqItems}</div><div class="mq-set">${mqItems}</div>`;

/* ---------- procedimentos + mapa do rosto ---------- */
const chart = $('#chart'), cap = $('#chartCap'), plist = $('#plist');
plist.innerHTML = C.procedimentos.map((p, k) => `
  <li class="p-it rv" style="--d:${k * 70}ms" data-a="${p.area}">
    <button type="button" class="p-h" aria-expanded="${k === 0}" aria-controls="pb-${p.id}" id="ph-${p.id}">
      <span class="p-n">${pad(k + 1)}</span><span class="p-name">${esc(p.nome)}</span><span class="p-pm" aria-hidden="true"></span>
    </button>
    <div class="p-b" id="pb-${p.id}" role="region" aria-labelledby="ph-${p.id}"${k === 0 ? '' : ' hidden'}>
      <p>${esc(p.desc)}</p>
      <a class="p-wa" href="${wa(msgProc(p))}" target="_blank" rel="noopener" data-cursor="WhatsApp">Consultar valores <svg aria-hidden="true"><use href="#i-ar"/></svg></a>
    </div>
  </li>`).join('');
const setArea = (li, fromHover) => {
  const a = li.dataset.a, k = $$('.p-it', plist).indexOf(li);
  chart.dataset.on = a;
  cap.textContent = `${pad(k + 1)} · ${C.procedimentos[k].nome}`;
  if (fromHover) return;
  $$('.p-it', plist).forEach(o => {
    const open = o === li;
    o.classList.toggle('open', open);
    $('.p-h', o).setAttribute('aria-expanded', String(open));
    $('.p-b', o).hidden = !open;
  });
};
let curLi = $('.p-it', plist);
setArea(curLi);
plist.addEventListener('click', e => { const b = e.target.closest('.p-h'); if (!b) return; curLi = b.parentElement; setArea(curLi); });
if (FINE) {
  plist.addEventListener('pointerover', e => { const li = e.target.closest('.p-it'); if (li) setArea(li, true); });
  plist.addEventListener('pointerleave', () => setArea(curLi, true));
}
$$('.pin', chart).forEach(pin => { pin.style.cursor = 'pointer'; pin.addEventListener('click', () => { const li = $(`.p-it[data-a="${pin.dataset.a}"]`, plist); if (li) { curLi = li; setArea(li); } }); });

/* ---------- destaques e perguntas do Instagram ---------- */
const IG = `https://www.instagram.com/${C.instagram}/`;
$('#hl').innerHTML = C.destaques.map((d, k) => `
  <li style="--d:${k * 90}ms" class="rv"><a class="mag" href="${IG}" target="_blank" rel="noopener" data-cursor="Ver" aria-label="Destaque ${esc(d)} no Instagram">
    <span class="hl-c"><svg aria-hidden="true"><use href="#hl-${d.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')}"/></svg></span><span class="hl-t">${esc(d)}</span>
  </a></li>`).join('');
$('#askIG').innerHTML = C.perguntasIG.map(q => `
  <li><a href="${IG}" target="_blank" rel="noopener" data-cursor="Ver"><svg aria-hidden="true"><use href="#i-play"/></svg><span>${esc(q)}</span><u>Ver no Instagram</u></a></li>`).join('');

/* ---------- mapa sem chave de API ---------- */
const q = encodeURIComponent(C.mapaBusca);
$('#map').src = `https://www.google.com/maps?q=${q}&z=16&output=embed`;
$('#route').href = `https://www.google.com/maps/dir/?api=1&destination=${q}`;

/* ---------- agendamento ---------- */
const SERV = [...C.procedimentos, { id: 'orientacao', nome: 'Ainda não sei · quero orientação' }];
const W = { step: 1, serv: null, date: null, per: '' };
const wiz = $('#wiz'), steps = $$('.wz', wiz), dots = $$('.wiz-dots li', wiz);
const bNome = $('#bNome'), bBtn = $('#bBtn');
$('#wzSvc').innerHTML = `<div class="wz-opts">${SERV.map((s, k) => `
  <button type="button" class="wz-o" data-id="${s.id}" aria-pressed="false"><small>${s.id === 'orientacao' ? '?' : pad(k + 1)}</small><span>${esc(s.nome)}</span></button>`).join('')}</div>`;
const today = nowSP(), T = new Date(today.Y, today.M, today.D);
let calY = today.Y, calM = today.M;
const MAX_MONTHS = 3;
const dayInfo = dt => dt < T ? { k: 'past', txt: 'data passada' } : !C.dias[dt.getDay()] ? { k: 'off', txt: 'fechado' } : { k: 'ok', txt: 'atendimento com hora marcada' };
const sameDay = (a, b) => !!a && !!b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const renderCal = () => {
  $('#calM').textContent = `${MESES[calM][0].toUpperCase() + MESES[calM].slice(1)} de ${calY}`;
  const first = new Date(calY, calM, 1), n = new Date(calY, calM + 1, 0).getDate();
  let html = '<span class="cal-e"></span>'.repeat(first.getDay());
  for (let d = 1; d <= n; d++) {
    const dt = new Date(calY, calM, d), inf = dayInfo(dt), dis = inf.k !== 'ok', sel = sameDay(dt, W.date);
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
  const b = e.target.closest('button'); if (!b) return;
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
  if (W.serv) L.push(`Procedimento: ${W.serv.id === 'orientacao' ? 'ainda não sei, quero orientação' : W.serv.nome}`);
  if (W.date) L.push(`Data de preferência: ${fmtDate(W.date)}`);
  if (W.per) L.push(`Período: ${W.per.toLowerCase()}`);
  return L.length > 2 ? L.join('\n') : C.mensagemPadrao;
};
const renderSum = () => {
  const rows = [['Procedimento', W.serv ? W.serv.nome : 'A combinar', 1], ['Data', W.date ? fmtDate(W.date) : 'A combinar', 2], ['Período', W.per || 'A combinar', 3]];
  $('#wzSum').innerHTML = rows.map(([k, v, s]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd><button type="button" class="wz-edit" data-go="${s}" aria-label="Alterar ${k.toLowerCase()}">alterar</button></div>`).join('');
  bBtn.href = wa(buildMsg());
};
$('#wzSum').addEventListener('click', e => { const b = e.target.closest('.wz-edit'); if (b) setStep(+b.dataset.go); });
bNome.addEventListener('input', () => { bBtn.href = wa(buildMsg()); });
let touched = false;
function setStep(n) {
  W.step = n;
  steps.forEach(f => { f.hidden = +f.dataset.step !== n; });
  dots.forEach((d, i) => { d.classList.toggle('on', i < n); d.classList.toggle('now', i === n - 1); });
  $('#wzLabel').textContent = `Passo ${n} de 4`;
  $('#wzBar').style.transform = `scaleX(${n / 4})`;
  $('#wzBack').hidden = n === 1;
  if (n === 2) renderCal();
  if (n === 3) $('#wzDayHint').textContent = W.date ? `${fmtDate(W.date)} · a Renata confirma o horário exato.` : 'Dia a combinar pelo WhatsApp.';
  if (n === 4) renderSum();
  const cur = steps[n - 1];
  cur.classList.remove('enter'); void cur.offsetWidth; cur.classList.add('enter');
  if (touched) { const lg = cur.querySelector('legend'); if (lg) { lg.tabIndex = -1; lg.focus({ preventScroll: true }); } }
  touched = true;
}
wiz.addEventListener('submit', e => e.preventDefault());
setStep(1);

$('#ano').textContent = new Date().getFullYear();

/* ---------- contadores ---------- */
const countUp = el => {
  const to = +el.dataset.count;
  if (RM || !to) { el.textContent = to; return; }
  const t0 = performance.now(), D = 1500;
  const f = t => { const p = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - p, 4); el.textContent = Math.round(to * e); if (p < 1) requestAnimationFrame(f); };
  requestAnimationFrame(f);
};
const cIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { countUp(e.target); cIO.unobserve(e.target); } }), { threshold: .6 });
$$('[data-count]').forEach(el => { el.textContent = '0'; cIO.observe(el); });

/* ---------- botão flutuante e barra do celular ---------- */
const fab = $('#fab'), dock = $('#dock'); let onBook = false, onHero = true, onFoot = false;
const syncFab = () => { fab.classList.toggle('hide', onBook || onHero || onFoot); dock.classList.toggle('hide', onHero || onFoot || onBook); };
new IntersectionObserver(es => es.forEach(e => { onBook = e.isIntersecting; syncFab(); }), { threshold: .25 }).observe($('#agendar'));
new IntersectionObserver(es => es.forEach(e => { onHero = e.isIntersecting; syncFab(); }), { threshold: .35 }).observe($('#inicio'));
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
  el.classList.add('split', 'rv');
};
if (!RM) $$('main h2').forEach(splitWords);

/* ---------- efeitos de rolagem num laço só ---------- */
const heroTx = $('.hero-tx'), heroSec = $('#inicio'), heroImg = $('.hero-frame img');
const par = $$('.work-ph img, .space-ph img');
const heroFx = () => {
  if (RM || !isReady) return;
  const y = scrollY, hH = heroSec.offsetHeight;
  if (y < hH * 1.1) {
    const p = clamp(y / hH, 0, 1);
    heroTx.style.transform = `translate3d(0,${(p * 70).toFixed(1)}px,0)`;
    heroTx.style.opacity = (1 - p * 1.05).toFixed(3);
    heroImg.style.transform = `scale(${(1.02 + p * .1).toFixed(4)})`;
  }
};
const parFx = () => {
  if (RM) return;
  par.forEach(img => {
    const r = img.parentElement.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
    img.style.transform = `translate3d(0,${(p * -26).toFixed(1)}px,0) scale(1.1)`;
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

/* ---------- faixa que acelera com a rolagem ---------- */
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
      x -= (0.04 + Math.min(1.1, Math.abs(vel) * .02)) * dt * (vel < -0.5 ? -1 : 1);
      if (x <= -setW) x += setW; if (x > 0) x -= setW;
      mq.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
})();

/* ---------- mouse: cursor, ímã e profundidade do topo ---------- */
if (FINE && !RM) {
  const cur = $('#cur'), curT = $('#curT');
  let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my, shown = false;
  addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; if (!shown) { shown = true; cx = mx; cy = my; cur.classList.add('on'); } }, { passive: true });
  document.addEventListener('pointerleave', () => { cur.classList.remove('on'); shown = false; });
  const loop = () => { cx += (mx - cx) * .2; cy += (my - cy) * .2; cur.style.transform = `translate3d(${cx.toFixed(1)}px,${cy.toFixed(1)}px,0)`; requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
  document.addEventListener('pointerover', e => {
    const lab = e.target.closest('[data-cursor]'), hot = e.target.closest('a, button, input, label, summary, .pin');
    cur.classList.toggle('lab', !!lab); cur.classList.toggle('hot', !lab && !!hot);
    curT.textContent = lab ? lab.dataset.cursor : '';
    cur.classList.toggle('light', !!e.target.closest('.cta, .book, .foot, .topbar'));
  });
  $$('.mag').forEach(el => {
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      el.style.translate = `${(dx * .2).toFixed(1)}px ${(dy * .28).toFixed(1)}px`;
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

/* ---------- entrada suave, com varredura de reserva ---------- */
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
