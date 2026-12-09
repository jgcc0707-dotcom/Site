/* Du Bronca Bar e Barbearia — interações (sem dependências) */
(function () {
  "use strict";

  var WHATSAPP = "5521981547391";
  // Horário de funcionamento por dia da semana (0 = domingo). null = fechado.
  // Os horários listados no agendamento vão do início até 30 min antes do fechamento.
  var HOURS = { 0: null, 1: [9, 21], 2: [9, 21], 3: [9, 21], 4: [9, 21], 5: [9, 21], 6: [9, 20] };
  var STEP_MIN = 30;
  var WEEKDAYS = ["domingo", "segunda-feira", "terça-feira", "quarta-feira", "quinta-feira", "sexta-feira", "sábado"];

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var pad = function (n) { return (n < 10 ? "0" : "") + n; };

  /* ---------- cabeçalho ---------- */
  var header = $(".header");
  var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 24); };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- menu mobile ---------- */
  var burger = $(".burger");
  var nav = $("#menu");
  var setMenu = function (open) {
    nav.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    document.body.style.overflow = open ? "hidden" : "";
    document.body.classList.toggle("menu-open", open);
  };
  burger.addEventListener("click", function () { setMenu(!nav.classList.contains("is-open")); });
  $$("a", nav).forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && nav.classList.contains("is-open")) { setMenu(false); burger.focus(); } });

  /* ---------- link ativo no menu ---------- */
  var links = $$(".nav ul a");
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (l) { l.classList.toggle("is-active", l.getAttribute("href") === "#" + en.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    links.forEach(function (l) { var t = $(l.getAttribute("href")); if (t) spy.observe(t); });

    /* ---------- revelar ao rolar ---------- */
    var rev = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-visible"); rev.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    $$(".reveal").forEach(function (el) { rev.observe(el); });
  } else {
    $$(".reveal").forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- galeria: filtros ---------- */
  var items = $$(".gallery__grid li");
  $$(".chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      var f = chip.dataset.filter;
      $$(".chip").forEach(function (c) { var on = c === chip; c.classList.toggle("is-active", on); c.setAttribute("aria-pressed", String(on)); });
      items.forEach(function (li) { li.classList.toggle("is-hidden", f !== "todos" && li.dataset.cat.split(" ").indexOf(f) < 0); });
    });
  });

  /* ---------- galeria: lightbox ---------- */
  var box = $("#lightbox");
  var boxImg = $("img", box);
  var current = 0;
  var visibleShots = function () { return items.filter(function (li) { return !li.classList.contains("is-hidden"); }).map(function (li) { return $(".shot", li); }); };
  var show = function (shot) {
    var img = $("img", shot);
    boxImg.src = shot.dataset.full;
    boxImg.alt = img.alt;
  };
  var openBox = function (shot) {
    current = visibleShots().indexOf(shot);
    show(shot);
    if (typeof box.showModal === "function") box.showModal(); else window.open(shot.dataset.full, "_blank");
  };
  var step = function (d) {
    var list = visibleShots();
    current = (current + d + list.length) % list.length;
    show(list[current]);
  };
  $$(".shot").forEach(function (s) { s.addEventListener("click", function () { openBox(s); }); });
  $(".lightbox__close").addEventListener("click", function () { box.close(); });
  $(".lightbox__prev").addEventListener("click", function () { step(-1); });
  $(".lightbox__next").addEventListener("click", function () { step(1); });
  box.addEventListener("click", function (e) { if (e.target === box) box.close(); });
  box.addEventListener("keydown", function (e) { if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowRight") step(1); });

  /* ---------- agendamento ---------- */
  var form = $("#booking-form");
  var fNome = $("#f-nome"), fServ = $("#f-servico"), fData = $("#f-data"), fHora = $("#f-hora"), fObs = $("#f-obs");
  var err = $("#form-error");

  // Serviços lidos dos cards da seção "Serviços"
  $$("[data-service]").forEach(function (card) {
    var o = document.createElement("option");
    o.value = o.textContent = card.dataset.service;
    fServ.appendChild(o);
  });
  // Clicar num card de serviço já seleciona no formulário
  $$("[data-service]").forEach(function (card) {
    card.style.cursor = "pointer";
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "link");
    card.setAttribute("aria-label", "Agendar " + card.dataset.service);
    var pick = function () {
      fServ.value = card.dataset.service;
      $("#agendar").scrollIntoView({ behavior: "smooth" });
      setTimeout(function () { fNome.focus({ preventScroll: true }); }, 600);
    };
    card.addEventListener("click", pick);
    card.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } });
  });

  var toISO = function (d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); };
  var parseISO = function (s) { var p = s.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); };
  var today = new Date(); today.setHours(0, 0, 0, 0);
  var max = new Date(today); max.setDate(max.getDate() + 60);
  fData.min = toISO(today);
  fData.max = toISO(max);

  var fillTimes = function () {
    fHora.innerHTML = "";
    var add = function (v, t, dis) { var o = document.createElement("option"); o.value = v; o.textContent = t; if (dis) { o.disabled = true; o.selected = true; } fHora.appendChild(o); };
    if (!fData.value) { add("", "Escolha o dia", true); fHora.disabled = true; return; }
    var d = parseISO(fData.value);
    var h = HOURS[d.getDay()];
    if (!h) { add("", "Fechado aos domingos", true); fHora.disabled = true; return; }
    var now = new Date();
    var isToday = d.getTime() === today.getTime();
    var count = 0;
    add("", "Selecione", true);
    for (var m = h[0] * 60; m <= h[1] * 60 - STEP_MIN; m += STEP_MIN) {
      if (isToday && m <= now.getHours() * 60 + now.getMinutes() + 30) continue;
      add(pad(Math.floor(m / 60)) + ":" + pad(m % 60), pad(Math.floor(m / 60)) + ":" + pad(m % 60));
      count++;
    }
    if (!count) { fHora.innerHTML = ""; add("", "Sem horários hoje", true); fHora.disabled = true; return; }
    fHora.disabled = false;
  };
  fData.addEventListener("change", function () { fillTimes(); clearErr(fData); });
  fillTimes();

  var clearErr = function (el) { el.classList.remove("is-invalid"); el.removeAttribute("aria-invalid"); err.textContent = ""; };
  [fNome, fServ, fHora].forEach(function (el) { el.addEventListener("input", function () { clearErr(el); }); el.addEventListener("change", function () { clearErr(el); }); });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var problems = [];
    var mark = function (el, msg) { el.classList.add("is-invalid"); el.setAttribute("aria-invalid", "true"); problems.push({ el: el, msg: msg }); };
    if (fNome.value.trim().length < 2) mark(fNome, "Informe seu nome.");
    if (!fServ.value) mark(fServ, "Selecione o serviço.");
    if (!fData.value) mark(fData, "Escolha o dia.");
    else {
      var d = parseISO(fData.value);
      if (d < today || d > max) mark(fData, "Escolha uma data entre hoje e os próximos 60 dias.");
      else if (!HOURS[d.getDay()]) mark(fData, "Não abrimos aos domingos. Escolha outro dia.");
    }
    if (!problems.length && !fHora.value) mark(fHora, "Escolha o horário.");
    if (problems.length) { err.textContent = problems[0].msg; problems[0].el.focus(); return; }

    var dt = parseISO(fData.value);
    var dataTxt = pad(dt.getDate()) + "/" + pad(dt.getMonth() + 1) + "/" + dt.getFullYear() + " (" + WEEKDAYS[dt.getDay()] + ")";
    var lines = [
      "Olá, Du Bronca! Gostaria de solicitar um agendamento:",
      "",
      "*Nome:* " + fNome.value.trim(),
      "*Serviço:* " + fServ.value,
      "*Data:* " + dataTxt,
      "*Horário:* " + fHora.value
    ];
    if (fObs.value.trim()) lines.push("*Observações:* " + fObs.value.trim());
    lines.push("", "Aguardo a confirmação. Obrigado!");
    window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
  });

  /* ---------- mapa sob demanda (não pesa no carregamento) ---------- */
  $("#load-map").addEventListener("click", function () {
    var map = $("#map");
    var f = document.createElement("iframe");
    f.src = "https://www.google.com/maps?q=Du+Bronca+Bar+e+Barbearia,+Rua+Figueiredo+de+Magalh%C3%A3es,+581,+Copacabana,+Rio+de+Janeiro&z=17&output=embed";
    f.title = "Mapa: Du Bronca Bar e Barbearia, Rua Figueiredo de Magalhães, 581, Copacabana";
    f.loading = "lazy";
    f.referrerPolicy = "no-referrer-when-downgrade";
    f.allowFullscreen = true;
    map.innerHTML = "";
    map.appendChild(f);
  });

  /* ---------- ano no rodapé ---------- */
  $("#year").textContent = new Date().getFullYear();
})();
