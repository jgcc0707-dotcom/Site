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
if (MOTION) { G.registerPlugin(ST); ST.config({ ignoreMobileResize: true }); }

/* ---------- abertura: lenta de propósito, acompanha o carregamento real ---------- */
const T0 = performance.now(), MIN_LOADER = RM ? 0 : 3600;
root.classList.add('loading');
let isReady = false;
const ready = () => {
  if (isReady) return; isReady = true;
  root.classList.remove('loading'); root.classList.add('ready');
  if (lenis) lenis.start();
  setTimeout(() => root.classList.add('go'), RM ? 0 : 450);
  const ld = $('#loader'); if (ld) setTimeout(() => ld.remove(), 1800);
  if (MOTION) setTimeout(() => ST.refresh(), 60);
};
(() => {
  const pct = $('#ldPct'), bar = $('#ldBar');
  if (!pct || RM) return;
  const imgs = $$('.intro img[src]'), total = imgs.length + 1; let done = 0, shown = 0;
  const bump = () => { done++; };
  imgs.forEach(i => { if (i.complete) bump(); else { i.addEventListener('load', bump, { once: true }); i.addEventListener('error', bump, { once: true }); } });
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(bump);
  const tick = () => {
    const tgt = Math.min(done / total, (performance.now() - T0) / MIN_LOADER);
    shown += (tgt - shown) * .07;
    pct.textContent = pad(Math.min(100, Math.round(shown * 100)));
    bar.style.transform = `scaleX(${shown})`;
    if (!isReady) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
})();
const kick = () => setTimeout(ready, Math.max(0, MIN_LOADER - (performance.now() - T0)));
if (document.readyState === 'complete') kick(); else addEventListener('load', kick);
setTimeout(ready, 8000);

/* ---------- rolagem suave no computador ---------- */
let lenis = null;
if (FINE && !RM && window.Lenis) {
  lenis = new window.Lenis({ lerp: .085, wheelMultiplier: .95, smoothWheel: true });
  lenis.stop();
  if (MOTION) { lenis.on('scroll', ST.update); G.ticker.add(t => lenis.raf(t * 1000)); G.ticker.lagSmoothing(0); }
  else { const raf = t => { lenis.raf(t); requestAnimationFrame(raf); }; requestAnimationFrame(raf); }
}
const goTo = (t, off = 0) => {
  if (lenis) lenis.scrollTo(t, { offset: off, duration: 1.6 });
  else scrollTo({ top: typeof t === 'number' ? t : t.getBoundingClientRect().top + scrollY + off, behavior: RM ? 'auto' : 'smooth' });
};
document.addEventListener('click', e => {
  const a = e.target.closest('a[href^="#"]');
  if (!a) return;
  const id = a.getAttribute('href'); if (id === '#' || id === '#conteudo') return;
  const t = id === '#inicio' ? 0 : $(id); if (t === null) return;
  e.preventDefault();
  goTo(t);
  history.replaceState(null, '', id);
});
const lockScroll = on => { if (lenis) on ? lenis.stop() : lenis.start(); else document.body.style.overflow = on ? 'hidden' : ''; };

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
const top = $('#top'), burger = $('#burger'), menu = $('#menu'), intro = $('#inicio');
const setMenu = open => {
  burger.setAttribute('aria-expanded', String(open)); burger.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  menu.hidden = !open; document.body.classList.toggle('menu-open', open); lockScroll(open);
  if (open) top.classList.remove('away');
};
burger.addEventListener('click', () => setMenu(menu.hidden));
menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); burger.focus(); } });
matchMedia('(min-width: 1025px)').addEventListener('change', e => { if (e.matches) setMenu(false); });
let lastY = scrollY;
const onScroll = () => {
  const y = scrollY, vh = innerHeight;
  top.classList.toggle('solid', y > vh * .5);
  if (menu.hidden) top.classList.toggle('away', y > vh * 1.3 && y > lastY + 2);
  if (y < lastY - 2) top.classList.remove('away');
  lastY = y;
};
let ticking = false;
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { ticking = false; onScroll(); }); } }, { passive: true });
onScroll();
const navA = $$('.nav a');
const navIO = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) navA.forEach(a => a.classList.toggle('on', a.hash === '#' + e.target.id));
}), { rootMargin: '-45% 0px -50% 0px' });
$$('main > section[id]').forEach(s => navIO.observe(s));

/* ---------- entrada: drone desce pela fachada, a porta abre e ele entra ---------- */
const IW = 1464, IH = 2048;                      /* tamanho da cena = foto da fachada */
const cam = $('#cam'), scene = $('#scene'), fac = $('#scFac'), intImg = $('#scInt');
const leafL = $('#leafL'), leafR = $('#leafR'), glow = $('#scGlow');
const tour = $('#tour'), rooms = $$('.room'), roomImg = rooms.map(r => r.firstElementChild), caps = $$('#tourCaps .cap'), mapLi = $$('#tourMap li'), tourMap = $('#tourMap'), hudLoc = $('#hudLoc'), hudX = $('.hud-x');
const txA = $('.tx-a'), hud = $('#hud'), hudTc = $('#hudTc'), shade = $('.shade');
const fades = $$('.cue, .intro-addr, .intro-cred');
const syncLeaves = () => { const src = fac.currentSrc || fac.src; $$('.leaf img').forEach(i => { if (i.src !== src) i.src = src; }); };
if (fac.complete) syncLeaves(); fac.addEventListener('load', syncLeaves);
const c01 = v => v < 0 ? 0 : v > 1 ? 1 : v;
const seg = (p, a, b) => c01((p - a) / (b - a));
const lerp = (a, b, t) => a + (b - a) * t;
const eIO = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const eIn = t => t * t * t;
const eS = t => -(Math.cos(Math.PI * t) - 1) / 2;
let KF = null;
const keyframes = () => {
  const vw = intro.clientWidth, vh = intro.clientHeight, s0 = Math.max(vw / IW, vh / IH), mob = vw < 761;
  const door = Math.max(1.06, (.8 * vh / (.415 * IH)) / s0);
  const through = 1.14 * Math.max(vw / (.416 * IW), vh / (.435 * IH)) / s0;
  return { vw, vh, s0,
    A: { cx: mob ? .47 : .5, cy: mob ? .5 : .3, k: 1, r: -2.4 },
    B: { cx: .462, cy: .715, k: door, r: 0 },
    C: { cx: .462, cy: .735, k: through, r: 0 } };
};
let pT = 0, pC = 0, camRaf = 0;
const L1 = 2.8, NR = rooms.length, L2 = (NR - 1) * 1.05 + .7;      /* alturas de rolagem (em vh): drone + tour */
const LOC = ['Externa · Fachada', 'Entrada', ...$$('#tourMap li span').map(x => 'Interna · ' + x.textContent)];
let locNow = '';
const placeRooms = () => { const mob = innerWidth < 761; rooms.forEach((r, i) => { roomImg[i].style.objectPosition = mob ? r.dataset.m : '50% 50%'; roomImg[i].style.transformOrigin = mob ? '50% 50%' : r.dataset.o; }); };
placeRooms(); addEventListener('resize', placeRooms);
const setLoc = t => { if (t !== locNow) { locNow = t; hudLoc.textContent = t; } };
const renderTour = (q, enter0, mob) => {
  const sway = Math.min(1, q * 3);
  tour.style.transform = `translate3d(${(Math.sin(q * 4.2) * 9 * sway).toFixed(2)}px,${(Math.cos(q * 3.1) * 6 * sway).toFixed(2)}px,0) rotate(${(Math.sin(q * 2.6) * .5 * sway).toFixed(3)}deg)`;
  let active = -1;
  for (let i = 0; i < NR; i++) {
    const en = i === 0 ? enter0 : eIO(seg(q, i - .55, i));          /* chegando na sala */
    const lv = i === NR - 1 ? 0 : eIn(seg(q, i + .45, i + 1));     /* andando para a próxima */
    const op = Math.min(en, 1 - seg(lv, .3, .95));
    const r = rooms[i];
    if (op <= 0) { if (r.style.visibility !== 'hidden') { r.style.visibility = 'hidden'; r.style.opacity = 0; } }
    else {
      r.style.visibility = 'visible'; r.style.opacity = op.toFixed(3);
      const drift = c01((q - i + .55) / 1.55);
      const k = (1.22 - .22 * en) * (1 + .045 * drift) * (1 + 1.1 * lv * lv);
      roomImg[i].style.transform = `scale(${k.toFixed(4)})`;
      if (!mob) roomImg[i].style.filter = `brightness(${(.7 + .12 * lv).toFixed(3)}) contrast(1.06) saturate(.9) blur(${(lv * 7 + (1 - en) * 4).toFixed(2)}px)`;
    }
    const c = i === 0 ? seg(enter0, .6, 1) * (1 - seg(q, .45, .7)) : seg(q, i - .25, i) * (i === NR - 1 ? 1 : 1 - seg(q, i + .45, i + .7));
    const cp = caps[i];
    cp.style.opacity = c.toFixed(3); cp.style.visibility = c > 0 ? 'visible' : 'hidden';
    cp.style.transform = `translateY(${(30 * (1 - c)).toFixed(1)}px)`;
    cp.classList.toggle('on', c > .5);
    if (op > .5 && active < i) active = i;
  }
  const mo = enter0;
  tourMap.style.opacity = mo.toFixed(3); tourMap.style.visibility = mo > 0 ? 'visible' : 'hidden';
  const cur = Math.min(NR - 1, Math.floor(q + .5));
  mapLi.forEach((li, i) => { li.classList.toggle('on', i === cur && enter0 > 0); li.classList.toggle('done', i < cur); });
  return active;
};
const render = P => {
  const p = c01(P * (L1 + L2) / L1), q = c01((P * (L1 + L2) - L1) / L2) * (NR - 1 + .5);
  setLoc(p < .5 ? LOC[0] : p < .86 ? LOC[1] : LOC[2 + Math.min(NR - 1, Math.floor(q + .5))]);
  if (!KF) KF = keyframes();
  const { vw, vh, s0, A, B, C } = KF;
  const a = eS(seg(p, 0, .42)), c = eIn(seg(p, .55, .86)), d = eIO(seg(p, .34, .62));
  let cx = lerp(A.cx, B.cx, a), cy = lerp(A.cy, B.cy, a), k = lerp(A.k, B.k, a);
  cx = lerp(cx, C.cx, c); cy = lerp(cy, C.cy, c); k = lerp(k, C.k, c);
  const sc = s0 * k, hx = vw / (2 * IW * sc), hy = vh / (2 * IH * sc);
  cx = Math.min(Math.max(cx, hx), 1 - hx); cy = Math.min(Math.max(cy, hy), 1 - hy);
  /* balanço leve de drone, que some quando ele estabiliza na porta */
  const w = (1 - a * .7) * (1 - c);
  const dx = Math.sin(p * 21 + 1) * 5 * w, dy = Math.cos(p * 16) * 4 * w;
  const roll = lerp(A.r, 0, a) * (1 - c) + Math.sin(p * 12) * .4 * w;
  scene.style.transform = `translate3d(${(vw / 2 - cx * IW * sc + dx).toFixed(2)}px,${(vh / 2 - cy * IH * sc + dy).toFixed(2)}px,0) scale(${sc.toFixed(5)})`;
  cam.style.rotate = `${roll.toFixed(3)}deg`; cam.style.scale = (1 + Math.abs(roll) * .036).toFixed(4);
  /* porta de vidro abrindo para dentro */
  leafL.style.transform = `rotateY(${(-d * 80).toFixed(2)}deg)`;
  leafR.style.transform = `rotateY(${(d * 80).toFixed(2)}deg)`;
  const lb = `brightness(${(.82 - d * .32).toFixed(3)}) contrast(1.06) saturate(.86)`;
  leafL.firstElementChild.style.filter = lb; leafR.firstElementChild.style.filter = lb;
  glow.style.opacity = (d * (1 - c) * .85).toFixed(3);
  intImg.style.transform = `scale(${(1.4 - .4 * c).toFixed(4)})`;
  /* tour pelos ambientes (q: 0 = recepção … N-1 = equipe) */
  const enter0 = seg(p, .8, .9);
  renderTour(q, enter0, vw < 761);
  const ta = seg(p, .03, .17);
  txA.style.opacity = 1 - ta; txA.style.transform = `translateY(${(-60 * ta).toFixed(1)}px)`; txA.style.visibility = ta >= 1 ? 'hidden' : '';
  shade.style.opacity = Math.max(1 - a * .55, seg(p, .86, .95)).toFixed(3);
  const fo = 1 - seg(p, 0, .07); fades.forEach(f => { f.style.opacity = fo; });
  /* o visor some só no vão da porta e volta dentro da clínica */
  hud.style.opacity = (p < 1 ? 1 - seg(p, .74, .82) + seg(p, .9, .98) : 1 - seg(q, NR - 1.1, NR - .8)).toFixed(3);
  hudLoc.style.opacity = seg(p, .05, .12).toFixed(3);
  hudX.style.opacity = (.55 * (1 - seg(p, .8, .88))).toFixed(3);
  const fr = Math.round((p * 14 + q * 6) * 24), ss = Math.floor(fr / 24);
  hudTc.textContent = `00:00:${pad(ss)}:${pad(fr % 24)}`;
};
const camLoop = () => {
  pC += (pT - pC) * (FINE ? .2 : .14);
  if (Math.abs(pT - pC) < .0004) pC = pT;
  render(pC);
  camRaf = pC !== pT ? requestAnimationFrame(camLoop) : 0;
};
addEventListener('resize', () => { KF = null; render(pC); });
render(0);
if (MOTION) {
  ST.create({
    trigger: intro, start: 'top top', end: () => '+=' + Math.round(innerHeight * (L1 + L2)), pin: true, anticipatePin: 1, invalidateOnRefresh: true,
    onUpdate: s => { pT = s.progress; if (!camRaf) camRaf = requestAnimationFrame(camLoop); },
    onRefresh: () => { KF = null; render(pC); }
  });
}

/* ---------- 01 · luz que acende sobre a Dani ---------- */
const spot = $('#spot');
if (MOTION) {
  G.fromTo(spot, { '--r': '0%' }, { '--r': '170%', ease: 'none', scrollTrigger: { trigger: spot, start: 'top 80%', end: 'bottom 45%', scrub: 1.2 } });
  G.fromTo(spot, { clipPath: 'inset(8% 12% 8% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: spot, start: 'top bottom', end: 'top 25%', scrub: 1 } });
  G.fromTo('.pro-ph img', { scale: 1.16 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: spot, start: 'top bottom', end: 'bottom top', scrub: true } });
  G.fromTo('.pro-name', { yPercent: 60, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, ease: 'power2.out', scrollTrigger: { trigger: spot, start: 'top 45%', end: 'top 10%', scrub: 1 } });
  if (FINE) {
    let tx = 68, ty = 40, cx = 68, cy = 40, raf = 0;
    const loop = () => { cx += (tx - cx) * .06; cy += (ty - cy) * .06; spot.style.setProperty('--x', cx.toFixed(2) + '%'); spot.style.setProperty('--y', cy.toFixed(2) + '%'); raf = Math.abs(tx - cx) + Math.abs(ty - cy) > .05 ? requestAnimationFrame(loop) : 0; };
    spot.addEventListener('pointermove', e => { const r = spot.getBoundingClientRect(); tx = 68 + ((e.clientX - r.left) / r.width - .68) * 30; ty = 40 + ((e.clientY - r.top) / r.height - .4) * 24; if (!raf) raf = requestAnimationFrame(loop); });
    spot.addEventListener('pointerleave', () => { tx = 68; ty = 40; if (!raf) raf = requestAnimationFrame(loop); });
  }
}

/* ---------- 02 · procedimentos ---------- */
const P = C.procedimentos, N = P.length;
const pic = (p, sizes) => `<img src="${p.foto}-720.webp" srcset="${p.foto}-720.webp 720w, ${p.foto}.webp ${p.w}w" sizes="${sizes}" width="${p.w}" height="${p.h}" alt="${p.real ? 'Foto real de' : 'Imagem ilustrativa de'} ${esc(p.nome.toLowerCase())}" loading="lazy" style="object-position:${p.pos || '50% 50%'}">`;
const list = $('#procList'), frame = $('#procFrame'), desc = $('#procDesc'), pwa = $('#procWa');
list.innerHTML = P.map((p, i) => `<li><button type="button" data-i="${i}" aria-pressed="false" aria-controls="procFrame"><small>${pad(i + 1)}</small><span>${esc(p.nome)}</span></button></li>`).join('');
frame.innerHTML = P.map((p, i) => `<figure class="pf" data-i="${i}">${pic(p, '(max-width: 1024px) 92vw, 46vw')}<span class="tag${p.real ? ' real' : ''}">${p.real ? 'Foto real' : 'Ilustrativa'}</span><figcaption class="pf-n">${esc(p.nome)}</figcaption></figure>`).join('');
const btns = $$('button', list), figs = $$('.pf', frame);
let cur = -1;
const setProc = i => {
  if (i === cur) return; cur = i;
  btns.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
  figs.forEach((f, k) => f.classList.toggle('on', k === i));
  desc.textContent = P[i].desc;
  pwa.href = wa(msgProc(P[i]));
  pwa.setAttribute('aria-label', `Consultar valores de ${P[i].nome} no WhatsApp`);
};
setProc(0);
let procST = null;
list.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const i = +b.dataset.i;
  if (procST && procST.isActive !== undefined && procST.end > procST.start) {
    goTo(Math.round(procST.start + (procST.end - procST.start) * ((i + .5) / N)));
  }
  setProc(i);
});

/* ---------- 03 · o espaço (galeria horizontal) ---------- */
const route = $('#route'), q = encodeURIComponent(C.mapaBusca);
$('#map').src = `https://www.google.com/maps?q=${q}&z=16&output=embed`;
route.href = `https://www.google.com/maps/dir/?api=1&destination=${q}`;

if (MOTION) {
  const mm = G.matchMedia();
  mm.add('(min-width: 1025px)', () => {
    /* procedimentos: a rolagem passa de um em um */
    procST = ST.create({
      trigger: '.proc-pin', start: 'top top', end: () => '+=' + Math.round(innerHeight * .55 * (N - 1)), pin: true, anticipatePin: 1, invalidateOnRefresh: true,
      onUpdate: s => setProc(Math.min(N - 1, Math.floor(s.progress * N * .999)))
    });
    /* espaço: o corredor de fotos anda para o lado */
    const pinEl = $('.esp-pin'), kids = [...pinEl.children];
    const dist = () => Math.max(0, pinEl.scrollWidth - innerWidth + parseFloat(getComputedStyle(pinEl).paddingLeft));
    const h = G.to(kids, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: pinEl, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, anticipatePin: 1, invalidateOnRefresh: true } });
    $$('.esp-img img').forEach(img => G.fromTo(img, { scale: 1.2, xPercent: -6 }, { scale: 1.04, xPercent: 6, ease: 'none', scrollTrigger: { trigger: img.parentNode, containerAnimation: h, start: 'left right', end: 'right left', scrub: true } }));
    return () => { procST = null; };
  });
  mm.add('(max-width: 1024px)', () => {
    $$('.esp-img img').forEach(img => G.fromTo(img, { scale: 1.12 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: img.parentNode, start: 'top bottom', end: 'bottom 30%', scrub: true } }));
  });
  /* fundo do agendamento com profundidade */
  G.fromTo('.book-bg img', { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.book', start: 'top bottom', end: 'bottom top', scrub: true } });
}

/* ---------- 04 · antes e depois ---------- */
$$('.ba').forEach(ba => {
  const r = $('.ba-r', ba);
  const set = v => { v = Math.max(0, Math.min(100, v)); ba.style.setProperty('--p', v + '%'); r.value = Math.round(v); };
  r.addEventListener('input', () => set(+r.value));
  let down = false, sx = 0, sy = 0, lockX = null;
  const fromX = x => { const b = ba.getBoundingClientRect(); set((x - b.left) / b.width * 100); };
  ba.addEventListener('pointerdown', e => {
    down = true; sx = e.clientX; sy = e.clientY;
    if (e.pointerType === 'mouse') { lockX = true; ba.setPointerCapture(e.pointerId); fromX(e.clientX); e.preventDefault(); } else lockX = null;
  });
  ba.addEventListener('pointermove', e => {
    if (!down) return;
    if (lockX === null) {
      const dx = Math.abs(e.clientX - sx), dy = Math.abs(e.clientY - sy);
      if (dx + dy < 6) return;
      lockX = dx > dy; if (lockX) ba.setPointerCapture(e.pointerId); else { down = false; return; }
    }
    if (lockX) fromX(e.clientX);
  });
  const up = e => { if (down && lockX === null && e.type === 'pointerup') fromX(e.clientX); down = false; lockX = null; };
  ba.addEventListener('pointerup', up); ba.addEventListener('pointercancel', up);
  if (MOTION) {
    const o = { v: 86 };
    G.to(o, { v: 50, duration: 1.8, ease: 'power3.inOut', onStart: () => set(86), onUpdate: () => set(o.v), scrollTrigger: { trigger: ba, start: 'top 72%', once: true } });
  }
});

/* ---------- números ---------- */
const fmt = (v, dec) => v.toLocaleString('pt-BR', { minimumFractionDigits: dec, maximumFractionDigits: dec });
const countUp = el => {
  const to = +el.dataset.num, dec = +el.dataset.dec || 0, suf = el.dataset.suf || '';
  if (RM) { el.textContent = fmt(to, dec) + suf; return; }
  const t0 = performance.now(), D = 2200;
  const f = t => { const p = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - p, 4); el.textContent = fmt(to * e, dec) + suf; if (p < 1) requestAnimationFrame(f); };
  requestAnimationFrame(f);
};
const cIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { countUp(e.target); cIO.unobserve(e.target); } }), { threshold: .6 });
$$('[data-num]').forEach(el => { if (!RM) el.textContent = fmt(0, +el.dataset.dec || 0) + (el.dataset.suf || ''); cIO.observe(el); });

/* ---------- agendamento em 4 passos ---------- */
const DIAS = ['Domingo', 'Segunda-feira', 'Terça-feira', 'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'];
const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
const nowSP = () => {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit' })
    .formatToParts(new Date()).map(x => [x.type, x.value]));
  return { Y: +p.year, M: +p.month - 1, D: +p.day };
};
const SERV = [...P, { id: 'orientacao', nome: 'Ainda não sei · quero orientação' }];
const W = { step: 1, serv: null, date: null, per: '' };
const wiz = $('#wiz'), steps = $$('.wz', wiz);
const bNome = $('#bNome'), bBtn = $('#bBtn');
$('#wzSvc').innerHTML = `<div class="wz-opts">${SERV.map(s => `
  <button type="button" class="wz-o" data-id="${s.id}" aria-pressed="false">${s.foto ? `<img src="${s.foto}-720.webp" alt="" width="46" height="46" loading="lazy" style="object-position:${s.pos || '50% 50%'}">` : '<span class="q" aria-hidden="true">?</span>'}<span>${esc(s.nome)}</span></button>`).join('')}</div>`;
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
  $('#wzLabel').textContent = `Passo ${n} de 4`;
  $('#wzBar').style.transform = `scaleX(${n / 4})`;
  $('#wzBack').hidden = n === 1;
  if (n === 2) renderCal();
  if (n === 3) $('#wzDayHint').textContent = W.date ? `${fmtDate(W.date)} · a Renata confirma o horário exato.` : 'Dia a combinar pelo WhatsApp.';
  if (n === 4) renderSum();
  const c = steps[n - 1];
  c.classList.remove('enter'); void c.offsetWidth; c.classList.add('enter');
  if (touched) { const lg = c.querySelector('legend'); if (lg) { lg.tabIndex = -1; lg.focus({ preventScroll: true }); } }
  touched = true;
  if (MOTION) requestAnimationFrame(() => ST.refresh());
}
wiz.addEventListener('submit', e => e.preventDefault());
setStep(1);

$('#ano').textContent = new Date().getFullYear();

/* ---------- botão flutuante ---------- */
const fab = $('#fab'); let onBook = false, onHero = true, onFoot = false;
const syncFab = () => fab.classList.toggle('hide', onBook || onHero || onFoot);
new IntersectionObserver(es => es.forEach(e => { onBook = e.isIntersecting; syncFab(); }), { threshold: .2 }).observe($('#agendar'));
new IntersectionObserver(es => es.forEach(e => { onHero = e.isIntersecting; syncFab(); }), { threshold: .5 }).observe(intro);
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

/* ---------- revelação ao rolar ---------- */
const rvIO = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in'); rvIO.unobserve(e.target);
}), { rootMargin: '0px 0px -10% 0px' });
$$('.rv, .sp').forEach(el => {
  const sib = el.parentElement ? [...el.parentElement.children].filter(c => c.classList.contains('rv')) : [];
  const k = sib.indexOf(el); if (k > 0 && !el.style.getPropertyValue('--d')) el.style.setProperty('--d', `${k * 90}ms`);
  rvIO.observe(el);
});
/* reserva: nada fica escondido se o observador falhar */
const sweep = () => $$('.rv:not(.in), .sp:not(.in)').forEach(el => { const r = el.getBoundingClientRect(); if (r.top < innerHeight * .95 && r.bottom > 0) el.classList.add('in'); });
let sw = false;
addEventListener('scroll', () => { if (!sw) { sw = true; setTimeout(() => { sw = false; sweep(); }, 220); } }, { passive: true });

addEventListener('load', () => { if (MOTION) ST.refresh(); sweep(); });
})();
