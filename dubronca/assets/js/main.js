/* Du Bronca Bar e Barbearia — interações do site (sem dependências) */
(function () {
  "use strict";

  var CFG = window.DUBRONCA || {};
  var DIAS = ["domingo", "segunda-feira", "terça-feira", "quarta-feira", "quinta-feira", "sexta-feira", "sábado"];
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var esc = function (t) { var d = document.createElement("div"); d.textContent = t == null ? "" : String(t); return d.innerHTML; };
  var waLink = function (msg) { return "https://wa.me/" + CFG.whatsapp + (msg ? "?text=" + encodeURIComponent(msg) : ""); };
  var MAPS_QUERY = "Du Bronca Bar e Barbearia, " + (CFG.endereco ? CFG.endereco.rua + ", " + CFG.endereco.bairro + ", " + CFG.endereco.cidade + " - " + CFG.endereco.uf : "");
  var MAPS_URL = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(MAPS_QUERY);
  var IG_URL = "https://www.instagram.com/" + (CFG.instagram || "") + "/";

  /* ---------- Links de WhatsApp com mensagem pronta ---------- */
  $$("[data-wa]").forEach(function (a) { a.href = waLink(a.getAttribute("data-wa")); });

  /* ---------- Cabeçalho ---------- */
  var header = $(".site-header");
  var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 40); };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Menu mobile ---------- */
  var toggle = $(".menu-toggle");
  var setMenu = function (open) {
    document.body.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
  };
  toggle.addEventListener("click", function () { setMenu(toggle.getAttribute("aria-expanded") !== "true"); });
  $$("#menu a").forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && document.body.classList.contains("menu-open")) { setMenu(false); toggle.focus(); } });

  /* ---------- Link ativo no menu ---------- */
  var navLinks = $$(".nav ul a");
  if ("IntersectionObserver" in window) {
    var secObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        navLinks.forEach(function (l) { l.classList.toggle("is-active", l.getAttribute("href") === "#" + en.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id]").forEach(function (s) { secObs.observe(s); });
  }

  /* ---------- Animações de entrada ---------- */
  var reveal = function (root) {
    var items = $$(".reveal:not(.is-visible)", root);
    if (!("IntersectionObserver" in window)) { items.forEach(function (el) { el.classList.add("is-visible"); }); return; }
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add("is-visible");
        obs.unobserve(en.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach(function (el) {
      var sibs = el.parentElement ? $$(":scope > .reveal", el.parentElement) : [el];
      el.style.setProperty("--d", (Math.min(sibs.indexOf(el), 6) * 0.08) + "s");
      obs.observe(el);
    });
  };

  /* ---------- Preços ---------- */
  var servicos = CFG.servicos || [];
  var porId = {};
  servicos.forEach(function (s) { porId[s.id] = s; });
  $$("[data-price]").forEach(function (el) {
    var s = porId[el.getAttribute("data-price")];
    if (s && s.preco) { el.textContent = s.preco; el.classList.remove("is-empty"); }
    else { el.textContent = "Consulte"; el.classList.add("is-empty"); }
  });

  /* ---------- Profissionais ---------- */
  var equipe = $("#equipe-lista");
  var profs = CFG.profissionais || [];
  if (profs.length) {
    equipe.innerHTML = profs.map(function (p) {
      return '<article class="member reveal">' +
        '<div class="member__photo">' + (p.foto ? '<img src="' + esc(p.foto) + '" alt="' + esc(p.nome) + ', barbeiro da Du Bronca" loading="lazy">' : "") + "</div>" +
        '<div class="member__body"><h3>' + esc(p.nome) + "</h3>" +
        (p.especialidades && p.especialidades.length ? '<ul class="member__tags">' + p.especialidades.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>" : "") +
        (p.bio ? "<p>" + esc(p.bio) + "</p>" : "") + "</div></article>";
    }).join("");
  } else {
    equipe.innerHTML =
      '<div class="team__invite reveal">' +
        '<div class="team__invite-icons" aria-hidden="true"><span><svg class="ic ic--lg"><use href="#i-scissors"/></svg></span><span><svg class="ic ic--lg"><use href="#i-razor"/></svg></span><span><svg class="ic ic--lg"><use href="#i-comb"/></svg></span></div>' +
        "<div><h3>Conheça nossa equipe</h3><p>Veja os profissionais da Du Bronca no destaque “Profissionais” do nosso Instagram e escolha quem vai cuidar do seu visual.</p></div>" +
        '<a class="btn btn--outline" href="' + IG_URL + '" target="_blank" rel="noopener"><svg class="ic"><use href="#i-instagram"/></svg> Ver profissionais</a>' +
      "</div>";
  }

  /* ---------- Depoimentos ---------- */
  var dep = $("#depoimentos");
  var lista = CFG.depoimentos || [];
  var estrelas = function (n) {
    var out = "";
    for (var i = 0; i < Math.max(0, Math.min(5, n || 0)); i++) out += '<svg class="ic"><use href="#i-star"/></svg>';
    return out;
  };
  var fontes =
    '<div class="reviews__cta">' +
      '<a class="review-source reveal" href="' + MAPS_URL + '" target="_blank" rel="noopener">' +
        '<span class="badge"><svg class="ic ic--lg"><use href="#i-star"/></svg></span>' +
        "<h3>Avaliações no Google</h3><p>Leia o que os clientes contam sobre a experiência na Du Bronca e deixe também a sua opinião.</p>" +
        '<span class="link">Ver avaliações <svg class="ic"><use href="#i-arrow"/></svg></span></a>' +
      '<a class="review-source reveal" href="' + IG_URL + '" target="_blank" rel="noopener">' +
        '<span class="badge"><svg class="ic ic--lg"><use href="#i-instagram"/></svg></span>' +
        "<h3>Clientes no Instagram</h3><p>Cortes e momentos reais de quem passou pela cadeira, no destaque “Clientes” do nosso perfil.</p>" +
        '<span class="link">Ver no Instagram <svg class="ic"><use href="#i-arrow"/></svg></span></a>' +
    "</div>";
  if (lista.length) {
    dep.innerHTML = '<div class="reviews__grid">' + lista.map(function (d) {
      return '<article class="review reveal">' +
        (d.nota ? '<div class="stars" role="img" aria-label="Nota ' + esc(d.nota) + ' de 5">' + estrelas(d.nota) + "</div>" : "") +
        "<blockquote>" + esc(d.texto) + "</blockquote>" +
        "<footer><strong>" + esc(d.nome) + "</strong>" + (d.origem ? "<span>" + esc(d.origem) + "</span>" : "") + "</footer></article>";
    }).join("") + "</div>" + '<div style="margin-top:2.5rem">' + fontes + "</div>";
  } else {
    dep.innerHTML = fontes;
  }

  /* ---------- Agendamento ---------- */
  var form = $("#form-agendamento");
  var picker = $("#servico-opcoes");
  var inData = $("#ag-data");
  var selHora = $("#ag-hora");
  var inNome = $("#ag-nome");
  var inObs = $("#ag-obs");
  var preview = $("#ag-preview");

  picker.innerHTML = servicos.map(function (s, i) {
    return '<label><input type="radio" name="servico" value="' + esc(s.id) + '"' + (i === 0 ? ' aria-describedby="erro-servico"' : "") + ">" +
      "<span>" + esc(s.nome) + "<small>" + (s.preco ? esc(s.preco) : "Valor a consultar") + "</small></span></label>";
  }).join("");

  var pad = function (n) { return (n < 10 ? "0" : "") + n; };
  var hoje = new Date();
  var isoHoje = hoje.getFullYear() + "-" + pad(hoje.getMonth() + 1) + "-" + pad(hoje.getDate());
  inData.min = isoHoje;
  var limite = new Date(hoje.getTime() + 90 * 864e5);
  inData.max = limite.getFullYear() + "-" + pad(limite.getMonth() + 1) + "-" + pad(limite.getDate());

  var parseData = function (v) { if (!v) return null; var p = v.split("-"); return new Date(+p[0], +p[1] - 1, +p[2]); };
  var fmtData = function (d) { return pad(d.getDate()) + "/" + pad(d.getMonth() + 1) + "/" + d.getFullYear(); };
  var toMin = function (h) { var p = h.split(":"); return +p[0] * 60 + +p[1]; };
  var toHora = function (m) { return pad(Math.floor(m / 60)) + ":" + pad(m % 60); };

  var setErro = function (id, msg) {
    var el = $("#erro-" + id);
    el.textContent = msg || "";
    var field = el.closest(".field");
    if (field) field.classList.toggle("has-error", !!msg);
  };

  var preencherHorarios = function () {
    var d = parseData(inData.value);
    selHora.innerHTML = "";
    setErro("data", "");
    if (!d) { selHora.disabled = true; selHora.innerHTML = '<option value="">Escolha o dia primeiro</option>'; return; }
    var faixa = (CFG.horarios || {})[d.getDay()];
    if (!faixa) {
      selHora.disabled = true;
      selHora.innerHTML = '<option value="">Fechado neste dia</option>';
      setErro("data", "Não abrimos aos " + DIAS[d.getDay()] + "s. Escolha outro dia.");
      return;
    }
    var passo = CFG.intervaloAgendamentoMin || 30;
    var ini = toMin(faixa[0]), fim = toMin(faixa[1]) - passo;
    var agora = new Date();
    var ehHoje = inData.value === isoHoje;
    var minAgora = agora.getHours() * 60 + agora.getMinutes() + 30;
    var opts = ['<option value="">Selecione</option>'];
    for (var m = ini; m <= fim; m += passo) {
      if (ehHoje && m < minAgora) continue;
      opts.push('<option value="' + toHora(m) + '">' + toHora(m) + "</option>");
    }
    if (opts.length === 1) {
      selHora.disabled = true;
      selHora.innerHTML = '<option value="">Sem horários hoje</option>';
      setErro("data", "O expediente de hoje está terminando. Escolha outro dia.");
      return;
    }
    selHora.disabled = false;
    selHora.innerHTML = opts.join("");
  };

  var servicoEscolhido = function () { var r = $("input[name=servico]:checked", picker); return r ? porId[r.value] : null; };

  var montarMensagem = function () {
    var s = servicoEscolhido();
    var d = parseData(inData.value);
    var linhas = [
      "Olá, Du Bronca! Gostaria de solicitar um agendamento:",
      "",
      "• Serviço: " + (s ? s.nome : "—"),
      "• Dia: " + (d ? fmtData(d) + " (" + DIAS[d.getDay()] + ")" : "—"),
      "• Horário desejado: " + (selHora.value || "—"),
      "• Nome: " + (inNome.value.trim() || "—")
    ];
    if (inObs.value.trim()) linhas.push("• Observação: " + inObs.value.trim());
    linhas.push("", "Aguardo a confirmação da disponibilidade. Obrigado!");
    return linhas.join("\n");
  };
  var atualizarPreview = function () { preview.textContent = montarMensagem(); };

  inData.addEventListener("change", function () { preencherHorarios(); atualizarPreview(); });
  form.addEventListener("input", atualizarPreview);
  form.addEventListener("change", function (e) {
    if (e.target.name === "servico") setErro("servico", "");
    if (e.target === selHora && selHora.value) setErro("hora", "");
    atualizarPreview();
  });
  inNome.addEventListener("input", function () { if (inNome.value.trim().length >= 2) setErro("nome", ""); });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var ok = true, primeiro = null;
    var falha = function (id, msg, el) { setErro(id, msg); ok = false; if (!primeiro) primeiro = el; };
    if (!servicoEscolhido()) falha("servico", "Escolha um serviço.", $("input[name=servico]", picker));
    var d = parseData(inData.value);
    if (!d) falha("data", "Informe o dia pretendido.", inData);
    else if (inData.value < isoHoje) falha("data", "Escolha uma data a partir de hoje.", inData);
    else if (!(CFG.horarios || {})[d.getDay()]) falha("data", "Não abrimos aos " + DIAS[d.getDay()] + "s. Escolha outro dia.", inData);
    if (d && !selHora.disabled && !selHora.value) falha("hora", "Escolha um horário.", selHora);
    if (inNome.value.trim().length < 2) falha("nome", "Informe seu nome.", inNome);
    if (!ok) { if (primeiro) primeiro.focus(); return; }
    var url = waLink(montarMensagem());
    var w = window.open(url, "_blank", "noopener");
    if (!w) window.location.href = url;
  });

  // "Agendar" dos cards de serviço já seleciona o serviço no formulário
  $$("[data-agendar]").forEach(function (a) {
    a.addEventListener("click", function () {
      var r = $('input[name=servico][value="' + a.getAttribute("data-agendar") + '"]', picker);
      if (r) { r.checked = true; setErro("servico", ""); atualizarPreview(); }
    });
  });
  atualizarPreview();

  /* ---------- Galeria: filtros ---------- */
  var tiles = $$("#galeria-grid .tile");
  $$(".chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      var f = chip.getAttribute("data-filter");
      $$(".chip").forEach(function (c) { var on = c === chip; c.classList.toggle("is-active", on); c.setAttribute("aria-pressed", String(on)); });
      tiles.forEach(function (t) { t.classList.toggle("is-hidden", f !== "todos" && t.getAttribute("data-cat") !== f); });
    });
  });

  /* ---------- Galeria: lightbox ---------- */
  var lb = $("#lightbox"), lbImg = $("img", lb), lbCap = $("figcaption", lb);
  var atual = 0, origem = null;
  var visiveis = function () { return tiles.filter(function (t) { return !t.classList.contains("is-hidden"); }); };
  var mostrar = function (i) {
    var vs = visiveis(); if (!vs.length) return;
    atual = (i + vs.length) % vs.length;
    var img = $("img", vs[atual]);
    lbImg.src = img.currentSrc || img.src; lbImg.alt = img.alt;
    lbCap.textContent = img.alt;
  };
  var abrir = function (tile) { origem = document.activeElement; lb.hidden = false; document.body.style.overflow = "hidden"; mostrar(visiveis().indexOf(tile)); $(".lightbox__close", lb).focus(); };
  var fechar = function () { lb.hidden = true; document.body.style.overflow = ""; if (origem) origem.focus(); };
  tiles.forEach(function (t) { $(".tile__btn", t).addEventListener("click", function () { abrir(t); }); });
  $(".lightbox__close", lb).addEventListener("click", fechar);
  $(".lightbox__prev", lb).addEventListener("click", function () { mostrar(atual - 1); });
  $(".lightbox__next", lb).addEventListener("click", function () { mostrar(atual + 1); });
  lb.addEventListener("click", function (e) { if (e.target === lb) fechar(); });
  document.addEventListener("keydown", function (e) {
    if (lb.hidden) return;
    if (e.key === "Escape") fechar();
    else if (e.key === "ArrowLeft") mostrar(atual - 1);
    else if (e.key === "ArrowRight") mostrar(atual + 1);
    else if (e.key === "Tab") { // mantém o foco dentro do lightbox
      var f = $$("button", lb), first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  var toqueX = null;
  lb.addEventListener("touchstart", function (e) { toqueX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", function (e) {
    if (toqueX === null) return;
    var dx = e.changedTouches[0].clientX - toqueX;
    if (Math.abs(dx) > 50) mostrar(atual + (dx < 0 ? 1 : -1));
    toqueX = null;
  });

  /* ---------- Mapa (carregado só quando o visitante pede) ---------- */
  var btnMapa = $("#carregar-mapa");
  btnMapa.addEventListener("click", function () {
    var f = document.createElement("iframe");
    f.title = "Mapa: Du Bronca Bar e Barbearia, Rua Figueiredo de Magalhães, 581, Copacabana";
    f.loading = "lazy";
    f.referrerPolicy = "no-referrer-when-downgrade";
    f.src = "https://maps.google.com/maps?q=" + encodeURIComponent(MAPS_QUERY) + "&z=17&output=embed";
    $("#mapa").appendChild(f);
    btnMapa.remove();
  });

  /* ---------- Diversos ---------- */
  $("#ano").textContent = new Date().getFullYear();
  reveal(document);
})();
