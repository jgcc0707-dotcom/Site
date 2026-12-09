/* =========================================================
   Du Bronca Bar e Barbearia — Interações
   Sem dependências. Carregado com `defer`.
   ========================================================= */
(() => {
  "use strict";

  const CONFIG = {
    whatsapp: "5521981547391",
    timezone: "America/Sao_Paulo",
    // Horário de funcionamento (0 = domingo … 6 = sábado). Ajuste aqui se mudar.
    hours: { 1: [9, 21], 2: [9, 21], 3: [9, 21], 4: [9, 21], 5: [9, 21], 6: [9, 20] },
    slotMinutes: 30,
  };

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.documentElement.classList.add("js");

  /* ---------- Hora atual em São Paulo ---------- */
  function nowSP() {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: CONFIG.timezone, weekday: "short", hour: "numeric", minute: "numeric",
      year: "numeric", month: "2-digit", day: "2-digit", hourCycle: "h23",
    }).formatToParts(new Date());
    const get = (t) => parts.find((p) => p.type === t)?.value;
    const dayIdx = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
    return {
      day: dayIdx,
      minutes: +get("hour") * 60 + +get("minute"),
      iso: `${get("year")}-${get("month")}-${get("day")}`,
    };
  }

  /* ---------- Header ao rolar ---------- */
  const header = $(".header");
  const onScroll = () => header.classList.toggle("is-scrolled", scrollY > 30);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Menu mobile ---------- */
  const burger = $(".burger");
  const nav = $("#menu");
  const setMenu = (open) => {
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
    if (open) $("a", nav)?.focus({ preventScroll: true });
  };
  burger.addEventListener("click", () => setMenu(burger.getAttribute("aria-expanded") !== "true"));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("is-open")) { setMenu(false); burger.focus(); }
  });
  matchMedia("(min-width: 901px)").addEventListener("change", (e) => { if (e.matches) setMenu(false); });

  /* ---------- Link ativo no menu ---------- */
  const navLinks = $$(".nav ul a");
  const sections = navLinks.map((a) => $(a.getAttribute("href"))).filter(Boolean);
  if ("IntersectionObserver" in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + en.target.id));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach((s) => spy.observe(s));
  }

  /* ---------- Animações de entrada ---------- */
  const reveals = $$(".reveal");
  if (!reduceMotion && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-in"));
  }

  /* ---------- Preços (editáveis via data-price) ---------- */
  $$(".price").forEach((el) => {
    const v = (el.dataset.price || "").trim();
    if (v) el.textContent = v;
    else el.classList.add("is-consult");
  });

  /* ---------- Status aberto/fechado ---------- */
  (function openStatus() {
    const { day, minutes } = nowSP();
    const h = CONFIG.hours[day];
    const open = !!h && minutes >= h[0] * 60 && minutes < h[1] * 60;
    const label = open ? `Aberto agora · até ${h[1]}h` : "Fechado agora";
    $$("[data-open-status]").forEach((el) => (el.textContent = label));
    $$("[data-open-badge]").forEach((el) => {
      el.hidden = false;
      el.textContent = open ? "Aberto agora" : "Fechado agora";
      el.classList.add(open ? "is-open" : "is-closed");
    });
    $$(".hours tr[data-days]").forEach((tr) => {
      if (tr.dataset.days.split(",").map(Number).includes(day)) tr.classList.add("is-today");
    });
  })();

  /* ---------- Ano no rodapé ---------- */
  $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));

  /* ---------- Galeria: filtros ---------- */
  const gItems = $$(".g-item");
  $$(".filters .chip").forEach((chip, _, all) => {
    chip.addEventListener("click", () => {
      const f = chip.dataset.filter;
      all.forEach((c) => {
        const on = c === chip;
        c.classList.toggle("is-active", on);
        c.setAttribute("aria-pressed", String(on));
      });
      gItems.forEach((it) => {
        const show = f === "all" || it.dataset.cat === f;
        it.classList.toggle("is-hidden", !show);
        it.classList.remove("is-entering");
        if (show && !reduceMotion) { void it.offsetWidth; it.classList.add("is-entering"); }
      });
    });
  });

  /* ---------- Galeria: lightbox ---------- */
  const lb = $("#lightbox");
  const lbImg = $("#lb-img");
  const lbCap = $("#lb-cap");
  let lbList = [];
  let lbIdx = 0;
  const showLb = (i) => {
    lbIdx = (i + lbList.length) % lbList.length;
    const btn = lbList[lbIdx];
    const alt = $("img", btn).alt;
    lbImg.src = btn.dataset.full;
    lbImg.alt = alt;
    lbCap.textContent = `${alt} — ${lbIdx + 1}/${lbList.length}`;
  };
  if (lb && typeof lb.showModal === "function") {
    $$(".g-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        lbList = $$(".g-item:not(.is-hidden) .g-btn");
        showLb(lbList.indexOf(btn));
        lb.showModal();
      });
    });
    $(".lb-close", lb).addEventListener("click", () => lb.close());
    $(".lb-prev", lb).addEventListener("click", () => showLb(lbIdx - 1));
    $(".lb-next", lb).addEventListener("click", () => showLb(lbIdx + 1));
    lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });
    lb.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") showLb(lbIdx - 1);
      if (e.key === "ArrowRight") showLb(lbIdx + 1);
    });
    let x0 = null;
    lb.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
    lb.addEventListener("touchend", (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 45) showLb(lbIdx + (dx < 0 ? 1 : -1));
      x0 = null;
    });
    lb.addEventListener("close", () => { lbImg.removeAttribute("src"); });
  } else {
    // Navegadores sem <dialog>: abre a imagem em nova aba
    $$(".g-btn").forEach((btn) => btn.addEventListener("click", () => open(btn.dataset.full, "_blank", "noopener")));
  }

  /* ---------- Agendamento ---------- */
  const form = $("#booking");
  if (!form) return;

  const chipsBox = $("#svc-chips");
  const dateEl = $("#f-date");
  const timeEl = $("#f-time");
  const nameEl = $("#f-name");
  const obsEl = $("#f-obs");
  const summary = $("#summary");

  // Serviços gerados a partir dos cards (fonte única de verdade)
  const services = $$(".svc").map((card) => ({
    name: $(".svc__title", card).textContent.trim(),
    price: ($(".price", card).dataset.price || "").trim(),
  }));
  services.forEach((s, i) => {
    const id = `svc-${i}`;
    const wrap = document.createElement("div");
    wrap.className = "svc-chip";
    wrap.innerHTML = `<input type="checkbox" id="${id}" name="services" value=""><label for="${id}"></label>`;
    $("input", wrap).value = s.name;
    $("label", wrap).textContent = s.price ? `${s.name} · ${s.price}` : s.name;
    chipsBox.appendChild(wrap);
  });

  // "Agendar" nos cards pré-seleciona o serviço
  $$(".svc__book").forEach((a) => {
    a.addEventListener("click", () => {
      const cb = $$('input[name="services"]', chipsBox).find((i) => i.value === a.dataset.service);
      if (cb) { cb.checked = true; cb.dispatchEvent(new Event("change", { bubbles: true })); }
    });
  });

  // Datas: hoje até 60 dias
  const today = nowSP();
  const addDays = (iso, n) => {
    const d = new Date(iso + "T12:00:00Z");
    d.setUTCDate(d.getUTCDate() + n);
    return d.toISOString().slice(0, 10);
  };
  dateEl.min = today.iso;
  dateEl.max = addDays(today.iso, 60);

  const weekday = (iso) => new Date(iso + "T12:00:00Z").getUTCDay();
  const fmtDate = (iso) => new Intl.DateTimeFormat("pt-BR", {
    weekday: "long", day: "2-digit", month: "2-digit", year: "numeric", timeZone: "UTC",
  }).format(new Date(iso + "T12:00:00Z"));
  const pad = (n) => String(n).padStart(2, "0");

  function fillTimes() {
    const iso = dateEl.value;
    const prev = timeEl.value;
    timeEl.innerHTML = "";
    const add = (v, t) => { const o = document.createElement("option"); o.value = v; o.textContent = t; timeEl.appendChild(o); };

    if (!iso) { add("", "Escolha a data primeiro"); timeEl.disabled = true; return; }
    const h = CONFIG.hours[weekday(iso)];
    if (!h) {
      add("", "Sem atendimento divulgado neste dia");
      timeEl.disabled = true;
      showErr(dateEl, "err-date", "Nosso horário divulgado é de segunda a sábado. Escolha outra data.");
      return;
    }
    hideErr(dateEl, "err-date");
    timeEl.disabled = false;
    add("", "Selecione um horário");
    // Último início: 30 min antes do fechamento
    const start = h[0] * 60;
    const end = h[1] * 60 - CONFIG.slotMinutes;
    const minNow = iso === today.iso ? nowSP().minutes + 30 : -1;
    let count = 0;
    for (let m = start; m <= end; m += CONFIG.slotMinutes) {
      if (m < minNow) continue;
      add(`${pad(m / 60 | 0)}:${pad(m % 60)}`, `${pad(m / 60 | 0)}:${pad(m % 60)}`);
      count++;
    }
    add("Qualquer horário", "Qualquer horário disponível");
    if (!count && iso === today.iso) {
      timeEl.options[0].textContent = "Horários de hoje encerrados";
    }
    if ([...timeEl.options].some((o) => o.value === prev)) timeEl.value = prev;
  }

  function showErr(input, id, msg) {
    const p = $("#" + id);
    if (msg) p.textContent = msg;
    p.hidden = false;
    (input.closest(".field") || input).classList.add("is-invalid");
    input.setAttribute?.("aria-invalid", "true");
    input.setAttribute?.("aria-describedby", id);
  }
  function hideErr(input, id) {
    $("#" + id).hidden = true;
    (input.closest(".field") || input).classList.remove("is-invalid");
    input.removeAttribute?.("aria-invalid");
  }

  const selected = () => $$('input[name="services"]:checked', chipsBox).map((i) => i.value);

  function renderSummary() {
    const s = selected();
    const parts = [];
    if (s.length) parts.push(["Serviços", s.join(", ")]);
    if (dateEl.value && CONFIG.hours[weekday(dateEl.value)]) parts.push(["Data", fmtDate(dateEl.value)]);
    if (timeEl.value) parts.push(["Horário", timeEl.value]);
    if (nameEl.value.trim()) parts.push(["Nome", nameEl.value.trim()]);
    if (!parts.length) { summary.hidden = true; return; }
    summary.hidden = false;
    const dl = document.createElement("dl");
    parts.forEach(([k, v]) => {
      const dt = document.createElement("dt"); dt.textContent = k;
      const dd = document.createElement("dd"); dd.textContent = v;
      dl.append(dt, dd);
    });
    summary.innerHTML = "<strong>Resumo do pedido</strong>";
    summary.appendChild(dl);
  }

  dateEl.addEventListener("change", () => { fillTimes(); renderSummary(); });
  chipsBox.addEventListener("change", () => { if (selected().length) hideErr(chipsBox, "err-svc"); renderSummary(); });
  timeEl.addEventListener("change", () => { if (timeEl.value) hideErr(timeEl, "err-time"); renderSummary(); });
  nameEl.addEventListener("input", () => { if (nameEl.value.trim()) hideErr(nameEl, "err-name"); renderSummary(); });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const s = selected();
    const name = nameEl.value.trim().replace(/\s+/g, " ");
    let firstBad = null;
    const bad = (el) => { firstBad = firstBad || el; };

    if (!s.length) { showErr(chipsBox, "err-svc"); bad($("input", chipsBox)); }
    if (!dateEl.value) { showErr(dateEl, "err-date", "Escolha uma data."); bad(dateEl); }
    else if (!CONFIG.hours[weekday(dateEl.value)]) { bad(dateEl); }
    else if (dateEl.value < dateEl.min || dateEl.value > dateEl.max) {
      showErr(dateEl, "err-date", "Escolha uma data entre hoje e os próximos 60 dias."); bad(dateEl);
    }
    if (!timeEl.value) { showErr(timeEl, "err-time"); bad(timeEl.disabled ? dateEl : timeEl); }
    if (name.length < 2) { showErr(nameEl, "err-name"); bad(nameEl); }
    if (firstBad) { firstBad.focus(); return; }

    const obs = obsEl.value.trim();
    const lines = [
      "Olá, Du Bronca! Gostaria de solicitar um agendamento:",
      "",
      `*Nome:* ${name}`,
      `*Serviço(s):* ${s.join(", ")}`,
      `*Data:* ${fmtDate(dateEl.value)}`,
      `*Horário de preferência:* ${timeEl.value}`,
    ];
    if (obs) lines.push(`*Observações:* ${obs}`);
    lines.push("", "Aguardo a confirmação da disponibilidade. Obrigado!");

    const url = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
    const w = window.open(url, "_blank");
    if (w) w.opener = null;
    else location.href = url; // bloqueador de pop-up
  });
})();
