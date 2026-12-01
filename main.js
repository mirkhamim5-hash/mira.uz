/* =====================================================================
   НАСТРОЙКИ САЙТА MIRA — редактируйте здесь.
   Тексты, телефон и адрес на самой странице меняются поиском по файлу
   (значения в [квадратных скобках] — заглушки).
   ===================================================================== */
window.MIRA_CONFIG = {
  phone: "[+7 (000) 000-00-00]",
  phoneHref: "+70000000000",

  /* Куда отправлять заявки (выберите один вариант):
     1) leadEndpoint — адрес серверного обработчика, который пересылает заявку в Telegram.
        Например, развёрнутый Next.js-проект: "https://ваш-домен.ru/api/lead".
        Токен бота НЕЛЬЗЯ вписывать прямо в этот файл — его увидит любой посетитель.
     2) whatsappNumber — если обработчика нет, форма откроет WhatsApp с готовым текстом заявки.
        Формат: "79990000000". */
  leadEndpoint: "",
  whatsappNumber: ""
};

window.MIRA_SERVICES = [
  { id: "polishing", title: "Полировка кузова", price: null,
    image: MIRA_IMG["1617654112368-307921291f42"],
    description: "Многоступенчатая полировка возвращает лаку глубину и зеркальный блеск. Удаляем голограммы, паутинку и мелкие царапины, сохраняя максимум заводского покрытия.",
    includes: ["Диагностика и замер толщины ЛКП", "Подготовка: мойка, деконтаминация, глина", "Абразивная и финишная полировка", "Контроль результата при профессиональном освещении"] },
  { id: "ceramic", title: "Керамическое покрытие", price: null,
    image: MIRA_IMG["1617814076367-b759c7d7e738"],
    description: "Керамика формирует на лаке твёрдый прозрачный слой: усиливает блеск, отталкивает воду и грязь, упрощает уход и защищает от реагентов и ультрафиолета.",
    includes: ["Подготовка и обезжиривание поверхности", "Нанесение состава в контролируемых условиях", "Обработка дисков, стёкол и пластика — по запросу", "Рекомендации по уходу после нанесения"] },
  { id: "interior", title: "Химчистка салона", price: null,
    image: MIRA_IMG["1610647752706-3bb12232b3ab"],
    description: "Глубокая очистка всех поверхностей салона: сидений, потолка, ковров, пластика и труднодоступных мест. Подбираем средства под каждый материал.",
    includes: ["Очистка текстиля, ковров и потолка", "Деликатная обработка пластика и панелей", "Чистка швов, дефлекторов и стыков", "Финальная сушка и защита поверхностей"] },
  { id: "ppf", title: "Оклейка защитной плёнкой", price: null,
    image: MIRA_IMG["1606664515524-ed2f786a0bd6"],
    description: "Прозрачная или матовая полиуретановая плёнка берёт на себя сколы, пескоструй и мелкие царапины, сохраняя заводское покрытие в идеальном состоянии.",
    includes: ["Подбор плёнки и зон оклейки", "Подготовка кузова к нанесению", "Аккуратная оклейка с заворотом кромок", "Контроль качества и рекомендации"] },
  { id: "wash", title: "Детейлинг-мойка", price: null,
    image: MIRA_IMG["1520340356584-f9917d1eea6f"],
    description: "Безопасная многофазная мойка без риска появления царапин: двухведёрный метод, мягкие материалы и очистка мест, которые пропускает обычная мойка.",
    includes: ["Предварительная бесконтактная мойка", "Ручная мойка двухведёрным методом", "Очистка дисков, арок и проёмов", "Бережная сушка и финишная обработка"] },
  { id: "leather", title: "Уход за кожаным салоном", price: null,
    image: MIRA_IMG["1599912027611-484b9fc447af"],
    description: "Деликатно очищаем кожу от загрязнений, восстанавливаем её мягкость и наносим защитный состав, который сохраняет фактуру и предотвращает растрескивание.",
    includes: ["Оценка состояния и типа кожи", "Деликатная очистка и обезжиривание", "Кондиционирование и питание", "Нанесение защитного состава"] }
];

/* Порядок совпадает с карточками в разделе «Наши работы» */
window.MIRA_WORKS = [
  { id: "w1", title: "Спортивное купе", service: "polishing" },
  { id: "w2", title: "Чёрный спорткар", service: "ceramic" },
  { id: "w3", title: "Чёрный седан", service: "wash" },
  { id: "w4", title: "Чёрный универсал", service: "ppf" },
  { id: "w5", title: "Красный суперкар", service: "polishing" },
  { id: "w6", title: "Салон кроссовера", service: "interior" },
  { id: "w7", title: "Кожаный салон", service: "leather" },
  { id: "w8", title: "Серебристое купе", service: "ceramic" }
];

(function () {
  "use strict";
  var CONFIG = window.MIRA_CONFIG;
  var SERVICES = window.MIRA_SERVICES;
  var WORKS = window.MIRA_WORKS;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var ICON = {
    x: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>',
    check: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mt-0.5 h-4 w-4 shrink-0 text-silver"><path d="M20 6 9 17l-5-5"/></svg>',
    left: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5"><path d="m15 18-6-6 6-6"/></svg>',
    right: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5"><path d="m9 18 6-6-6-6"/></svg>',
    ok: '<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" class="h-9 w-9 text-silver-light"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>',
    alert: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mt-0.5 h-4 w-4 shrink-0"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>',
    spin: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4 animate-spin"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>'
  };

  /* ---------------- Появление при прокрутке ---------------- */
  function revealAll(root) {
    if (root.hasAttribute && root.hasAttribute("data-reveal")) root.classList.add("is-in");
    $$("[data-reveal]", root).forEach(function (el) { el.classList.add("is-in"); });
    $$("[data-word]", root).forEach(function (el) { el.classList.add("is-in"); });
  }
  // Задержки для слов в заголовках
  $$("h1, h2").forEach(function (h) {
    $$("[data-word]", h).forEach(function (w, i) { w.style.transitionDelay = (h.tagName === "H1" ? 0.6 : 0) + i * 0.09 + "s"; });
  });
  // Задержки для карточек в сетках
  $$("ul > li[data-reveal], ol > li[data-reveal]").forEach(function (li) {
    var idx = Array.prototype.indexOf.call(li.parentNode.children, li);
    li.style.transitionDelay = (idx % 5) * 0.08 + "s";
  });

  if (reduce || !("IntersectionObserver" in window)) {
    revealAll(document);
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add("is-in");
        if (/^H[12]$/.test(e.target.tagName)) $$("[data-word]", e.target).forEach(function (w) { w.classList.add("is-in"); });
        io.unobserve(e.target);
      });
    }, { rootMargin: "0px 0px -80px 0px" });
    $$("[data-reveal]").forEach(function (el) { if (!el.closest("#home") && !el.closest("header")) io.observe(el); });
    $$("h2").forEach(function (h) { if ($("[data-word]", h)) io.observe(h); });
    // Первый экран — сразу
    requestAnimationFrame(function () {
      revealAll($("header"));
      revealAll($("#home"));
    });
  }

  /* ---------------- Шапка ---------------- */
  var header = $("header");
  var scrolledCls = ["border-b", "border-white/[0.06]", "bg-ink/70", "py-3", "backdrop-blur-xl"];
  var topCls = ["py-5", "md:py-7"];
  function onScrollHeader() {
    var s = window.scrollY > 40;
    scrolledCls.forEach(function (c) { header.classList.toggle(c, s); });
    topCls.forEach(function (c) { header.classList.toggle(c, !s); });
  }

  // Активный пункт меню
  var navLinks = $$("header nav a");
  var pill = $("header nav a span.absolute");
  function setActive(hash) {
    navLinks.forEach(function (a) {
      var on = a.getAttribute("href") === hash;
      a.classList.toggle("text-black", on);
      a.classList.toggle("text-white/70", !on);
      a.classList.toggle("hover:text-white", !on);
      if (on && pill && pill.parentNode !== a) a.insertBefore(pill, a.firstChild);
    });
  }
  if ("IntersectionObserver" in window) {
    var navIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) setActive("#" + e.target.id); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    navLinks.forEach(function (a) { var el = document.getElementById(a.getAttribute("href").slice(1)); if (el) navIo.observe(el); });
  }

  /* ---------------- Параллакс ---------------- */
  var heroBg = $("#home > div");
  var heroContent = $("#home > div.relative.z-10");
  var aboutMain = $$("#about .shine").filter(function (el) { return el.className.indexOf("-inset-y-") > -1; })[0];
  var aboutSecond = $$("#about .silver-border").filter(function (el) { return el.className.indexOf("absolute") > -1; })[0];
  var bookingBg = $("#booking > div");
  var processList = $("section[aria-labelledby='process-title'] ol");
  var processBar = processList && $("div[aria-hidden] > div", processList);

  function progress(el, start, end) {
    // 0 — когда верх элемента у нижнего края окна (start), 1 — когда низ у верхнего (end)
    var r = el.getBoundingClientRect(), vh = window.innerHeight;
    var a = vh * start, b = -r.height + vh * end;
    return Math.min(1, Math.max(0, (a - r.top) / (a - b)));
  }

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      onScrollHeader();
      if (reduce) { if (processBar) processBar.style.transform = "none"; return; }
      var home = $("#home");
      var hp = Math.min(1, Math.max(0, window.scrollY / home.offsetHeight));
      if (heroBg) heroBg.style.transform = "translateY(" + hp * 22 + "%) scale(" + (1.05 + hp * 0.13) + ")";
      if (heroContent) { heroContent.style.transform = "translateY(" + hp * 35 + "%)"; heroContent.style.opacity = String(Math.max(0, 1 - hp / 0.7)); }
      var about = aboutMain && aboutMain.closest(".grid");
      if (about) {
        var ap = progress(about, 1, 0);
        aboutMain.style.transform = "translateY(" + (-8 + ap * 16) + "%)";
        if (aboutSecond) aboutSecond.style.transform = "translateY(" + (18 - ap * 36) + "%)";
      }
      if (bookingBg) bookingBg.style.transform = "translateY(" + (-12 + progress($("#booking"), 1, 0) * 24) + "%)";
      if (processBar) processBar.style.transform = "scaleY(" + progress(processList, 0.75, 0.55) + ")";
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  /* ---------------- Блокировка прокрутки для модальных окон ---------------- */
  function lock(on) { document.body.style.overflow = on ? "hidden" : ""; }
  var escHandlers = [];
  document.addEventListener("keydown", function (e) {
    var h = escHandlers[escHandlers.length - 1];
    if (h) h(e);
  });
  function openLayer(html, onKey) {
    var wrap = document.createElement("div");
    wrap.innerHTML = html;
    var el = wrap.firstElementChild;
    document.body.appendChild(el);
    lock(true);
    requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.add("is-open"); }); });
    var api = {
      el: el,
      close: function () {
        el.classList.remove("is-open");
        escHandlers.splice(escHandlers.indexOf(handler), 1);
        lock(escHandlers.length > 0);
        setTimeout(function () { el.remove(); }, reduce ? 0 : 500);
      }
    };
    var handler = function (e) { if (e.key === "Escape") api.close(); else if (onKey) onKey(e); };
    escHandlers.push(handler);
    return api;
  }

  /* ---------------- Мобильное меню ---------------- */
  var menuBtn = $("[aria-label='Открыть меню']");
  if (menuBtn) menuBtn.addEventListener("click", function () {
    var logo = $("header a[aria-label]").outerHTML;
    var items = navLinks.map(function (a, i) {
      return '<li class="menu-item" style="transition-delay:' + (0.25 + i * 0.06) + 's"><a href="' + a.getAttribute("href") + '" class="flex items-baseline gap-4 border-b border-white/[0.06] py-4 font-display text-2xl uppercase tracking-tight"><span class="text-xs text-muted">0' + (i + 1) + "</span>" + esc(a.textContent) + "</a></li>";
    }).join("");
    var layer = openLayer(
      '<div class="layer-menu fixed inset-0 z-[60] flex flex-col bg-ink px-5 py-5 lg:hidden" role="dialog" aria-modal="true" aria-label="Меню">' +
        '<div class="flex items-center justify-between">' + logo +
        '<button type="button" data-close aria-label="Закрыть меню" class="grid h-11 w-11 place-items-center rounded-full border border-white/15">' + ICON.x + "</button></div>" +
        '<nav class="mt-14 flex-1" aria-label="Мобильная навигация"><ul class="space-y-2">' + items + "</ul></nav>" +
        '<div class="space-y-4 pb-4"><a href="tel:' + esc(CONFIG.phoneHref) + '" class="block text-lg text-white/80">' + esc(CONFIG.phone) + "</a>" +
        '<a href="#booking" class="' + $("#home a[href='#booking']").className.replace(/\s?$/, " w-full") + '">Записаться на детейлинг</a></div></div>'
    );
    menuBtn.setAttribute("aria-expanded", "true");
    $$("a, [data-close]", layer.el).forEach(function (a) {
      a.addEventListener("click", function () { layer.close(); menuBtn.setAttribute("aria-expanded", "false"); });
    });
  });

  /* ---------------- Запись: выбор услуги ---------------- */
  function bookService(id) {
    if (id) {
      var sel = $("#lead-service");
      sel.value = id;
      sel.classList.remove("!text-[#6f6f6f]");
      setError("service", null);
      if (successBox) showForm();
    }
    var b = document.getElementById("booking");
    if (b) b.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  }

  /* ---------------- Услуги ---------------- */
  var cards = $$("#services article");
  cards.forEach(function (card, i) {
    var s = SERVICES[i];
    if (!s) return;
    $$("button", card).forEach(function (btn) {
      if (btn.textContent.trim() === "Записаться") btn.addEventListener("click", function () { bookService(s.id); });
      else btn.addEventListener("click", function () { openService(s); });
    });
  });

  function openService(s) {
    var layer = openLayer(
      '<div class="layer-fade fixed inset-0 z-[70] flex items-end justify-center bg-black/80 backdrop-blur-md md:items-center md:p-6" role="dialog" aria-modal="true" aria-labelledby="service-modal-title">' +
        '<div class="layer-pop silver-border relative grid max-h-[92svh] w-full max-w-4xl overflow-y-auto rounded-t-[28px] bg-graphite md:grid-cols-2 md:rounded-[28px]">' +
          '<div class="relative aspect-[16/10] md:aspect-auto md:min-h-[460px]"><img src="' + s.image + '" alt="' + esc(s.title) + '" class="absolute inset-0 h-full w-full object-cover"/>' +
          '<div class="absolute inset-0 bg-gradient-to-t from-graphite via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-graphite/40"></div></div>' +
          '<div class="flex flex-col p-7 md:p-9"><h3 id="service-modal-title" class="pr-10 font-display text-2xl font-medium uppercase leading-tight">' + esc(s.title) + "</h3>" +
          '<p class="mt-4 text-[15px] leading-relaxed text-muted">' + esc(s.description) + "</p>" +
          '<ul class="mt-6 space-y-3">' + s.includes.map(function (t) { return '<li class="flex gap-3 text-sm text-white/85">' + ICON.check + esc(t) + "</li>"; }).join("") + "</ul>" +
          '<div class="mt-7 text-xs uppercase tracking-[0.2em] text-white/50">' + esc(s.price || "Стоимость — после осмотра автомобиля") + "</div>" +
          '<button type="button" data-book class="' + $("#home a[href='#booking']").className + ' mt-8">Записаться</button></div>' +
          '<button type="button" data-close aria-label="Закрыть" class="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-black/50 backdrop-blur transition-colors hover:border-white/60">' + ICON.x + "</button>" +
        "</div></div>"
    );
    layer.el.addEventListener("click", function (e) { if (e.target === layer.el) layer.close(); });
    $("[data-close]", layer.el).addEventListener("click", layer.close);
    $("[data-book]", layer.el).addEventListener("click", function () { layer.close(); setTimeout(function () { bookService(s.id); }, 150); });
  }

  /* ---------------- До / После ---------------- */
  function initCompare(box) {
    var top = $$("div", box).filter(function (d) { return d.style.clipPath; })[0];
    var line = $$("div.pointer-events-none", box).filter(function (d) { return d.style.left; })[0];
    var handle = $("[role='slider']", box);
    var dragging = false;
    function set(p) {
      p = Math.min(100, Math.max(0, p));
      top.style.clipPath = "inset(0 " + (100 - p) + "% 0 0)";
      line.style.left = p + "%";
      handle.style.left = p + "%";
      handle.setAttribute("aria-valuenow", Math.round(p));
      box._pos = p;
    }
    function fromX(x) { var r = box.getBoundingClientRect(); set(((x - r.left) / r.width) * 100); }
    box._pos = 50;
    box.addEventListener("pointerdown", function (e) { dragging = true; box.setPointerCapture(e.pointerId); fromX(e.clientX); });
    box.addEventListener("pointermove", function (e) { if (dragging) fromX(e.clientX); });
    box.addEventListener("pointerup", function () { dragging = false; });
    box.addEventListener("pointercancel", function () { dragging = false; });
    handle.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") { e.preventDefault(); set(box._pos - 5); }
      if (e.key === "ArrowRight") { e.preventDefault(); set(box._pos + 5); }
    });
  }
  function compareBoxes(root) {
    return $$("div", root).filter(function (d) { return d.className.indexOf("[touch-action:pan-y]") > -1; });
  }
  compareBoxes($("#works")).forEach(initCompare);

  /* ---------------- Портфолио: фильтр ---------------- */
  var figures = $$("#works figure");
  var tabs = $$("#works [role='tab']");
  var filterPill = $("#works [role='tab'] span.absolute");
  var filterIds = ["all"].concat(SERVICES.filter(function (s) { return WORKS.some(function (w) { return w.service === s.id; }); }).map(function (s) { return s.id; }));

  function layoutWorks(filter) {
    var visible = figures.filter(function (f, i) { return filter === "all" || WORKS[i].service === filter; });
    figures.forEach(function (f) { f.hidden = visible.indexOf(f) === -1; });
    visible.forEach(function (f, i) {
      var wide = visible.length > 2 && (i === 0 || (i === visible.length - 1 && (visible.length - 1) % 2 === 1));
      f.classList.toggle("md:col-span-2", wide);
      var box = compareBoxes(f)[0];
      box.classList.toggle("md:aspect-[21/9]", wide);
      if (!reduce) {
        f.classList.remove("is-in", "work-in");
        void f.offsetWidth;
        f.style.transitionDelay = i * 0.05 + "s";
        f.classList.add("is-in", "work-in");
      }
    });
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.classList.toggle("text-black", on);
        ["border", "border-white/12", "text-white/65", "hover:border-white/35", "hover:text-white"].forEach(function (c) { t.classList.toggle(c, !on); });
      });
      if (filterPill) tab.insertBefore(filterPill, tab.firstChild);
      layoutWorks(filterIds[i]);
    });
  });

  /* ---------------- Портфолио: лайтбокс ---------------- */
  var serviceTitle = function (id) { var s = SERVICES.filter(function (x) { return x.id === id; })[0]; return s ? s.title : ""; };
  figures.forEach(function (f, i) {
    var btn = $("figcaption button", f);
    if (btn) btn.addEventListener("click", function () { openLightbox(i); });
  });

  function openLightbox(index) {
    var current = index;
    var layer;
    function render() {
      var w = WORKS[current];
      var srcBox = compareBoxes(figures[current])[0].cloneNode(true);
      srcBox.className = srcBox.className.replace(/aspect-\[[^\]]+\]|md:aspect-\[[^\]]+\]/g, "") + " aspect-[4/3] w-full rounded-2xl md:aspect-[16/9]";
      $$("img", srcBox).forEach(function (img) { img.loading = "eager"; img.sizes = "100vw"; });
      var stage = $("[data-stage]", layer.el);
      stage.innerHTML = "";
      stage.appendChild(srcBox);
      initCompare(srcBox);
      $("[data-title]", layer.el).textContent = w.title;
      $("[data-meta]", layer.el).textContent = serviceTitle(w.service) + " · " + (current + 1) + " / " + WORKS.length;
      stage.classList.remove("stage-in"); void stage.offsetWidth; stage.classList.add("stage-in");
    }
    function go(d) { current = (current + d + WORKS.length) % WORKS.length; render(); }
    layer = openLayer(
      '<div class="layer-fade fixed inset-0 z-[80] flex flex-col bg-black/95 backdrop-blur-lg" role="dialog" aria-modal="true" aria-label="Просмотр работы">' +
        '<div class="flex items-center justify-between px-5 py-4 md:px-8"><div><p data-title class="font-display text-sm uppercase"></p><p data-meta class="text-xs uppercase tracking-[0.2em] text-muted"></p></div>' +
        '<button type="button" data-close aria-label="Закрыть" class="grid h-11 w-11 place-items-center rounded-full border border-white/20 transition-colors hover:border-white/60">' + ICON.x + "</button></div>" +
        '<div class="relative flex flex-1 items-center justify-center px-4 pb-6 md:px-20"><div data-stage class="w-full max-w-6xl"></div>' +
        '<button type="button" data-prev aria-label="Предыдущая работа" class="absolute bottom-0 left-5 grid h-12 w-12 place-items-center rounded-full border border-white/20 bg-black/50 transition-colors hover:border-white/60 md:bottom-auto md:left-6">' + ICON.left + "</button>" +
        '<button type="button" data-next aria-label="Следующая работа" class="absolute bottom-0 right-5 grid h-12 w-12 place-items-center rounded-full border border-white/20 bg-black/50 transition-colors hover:border-white/60 md:bottom-auto md:right-6">' + ICON.right + "</button></div>" +
        '<div class="h-16 md:h-6"></div></div>',
      function (e) {
        if (e.target && e.target.getAttribute && e.target.getAttribute("role") === "slider") return;
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }
    );
    $("[data-close]", layer.el).addEventListener("click", layer.close);
    $("[data-prev]", layer.el).addEventListener("click", function () { go(-1); });
    $("[data-next]", layer.el).addEventListener("click", function () { go(1); });
    render();
  }

  /* ---------------- Форма записи ---------------- */
  var form = $("#booking form");
  var card = form && form.parentNode;
  var submitBtn = form && $("button[type='submit']", form);
  var submitHtml = submitBtn && submitBtn.innerHTML;
  var successBox = null;
  var touched = {};
  var allowed = SERVICES.map(function (s) { return s.id; }).concat(["consult"]);

  function data() {
    return {
      name: $("#lead-name").value,
      phone: $("#lead-phone").value,
      car: $("#lead-car").value,
      service: $("#lead-service").value,
      comment: $("#lead-comment").value,
      consent: $("#lead-consent").checked,
      website: (form.elements.website || {}).value || ""
    };
  }
  function validate(d) {
    var e = {};
    var name = d.name.trim(), digits = d.phone.replace(/\D/g, ""), car = d.car.trim();
    if (name.length < 2) e.name = "Введите имя — минимум 2 символа";
    else if (name.length > 60) e.name = "Имя слишком длинное";
    else if (!/^[\p{L}\s'’.-]+$/u.test(name)) e.name = "Имя может содержать только буквы";
    if (digits.length < 10 || digits.length > 15) e.phone = "Введите корректный номер телефона";
    if (car.length < 2) e.car = "Укажите марку и модель автомобиля";
    else if (car.length > 80) e.car = "Слишком длинное значение";
    if (allowed.indexOf(d.service) === -1) e.service = "Выберите интересующую услугу";
    if (d.comment.length > 1000) e.comment = "Комментарий — не более 1000 символов";
    if (!d.consent) e.consent = "Необходимо согласие на обработку данных";
    return e;
  }
  function setError(key, msg) {
    var input = document.getElementById("lead-" + key);
    if (!input) return;
    var id = "lead-" + key + "-error";
    var p = document.getElementById(id);
    if (msg) {
      input.setAttribute("aria-invalid", "true");
      input.setAttribute("aria-describedby", id);
      if (!p) {
        p = document.createElement("p");
        p.id = id;
        p.className = "mt-2 text-xs text-red-300 err-in";
        if (key === "consent") input.closest("label").parentNode.appendChild(p);
        else input.parentNode.appendChild(p);
      }
      p.textContent = msg;
    } else {
      input.removeAttribute("aria-invalid");
      input.removeAttribute("aria-describedby");
      if (p) p.remove();
    }
  }
  function formatPhone(value) {
    var raw = value.replace(/[^\d+]/g, "");
    var digits = raw.replace(/\D/g, "");
    if (!digits) return raw.charAt(0) === "+" ? "+" : "";
    if (digits[0] === "8") digits = "7" + digits.slice(1);
    if (digits[0] !== "7") return "+" + digits.slice(0, 15);
    var d = digits.slice(1, 11), out = "+7";
    if (d.length > 0) out += " (" + d.slice(0, 3);
    if (d.length >= 3) out += ")";
    if (d.length > 3) out += " " + d.slice(3, 6);
    if (d.length > 6) out += "-" + d.slice(6, 8);
    if (d.length > 8) out += "-" + d.slice(8, 10);
    return out;
  }
  function serviceLabel(v) { return v === "consult" ? "Нужна консультация" : serviceTitle(v) || v; }

  function showError(msg) {
    var box = $("[data-form-error]", form);
    if (!box) {
      box = document.createElement("div");
      box.setAttribute("data-form-error", "");
      box.setAttribute("role", "alert");
      box.className = "mb-5 flex gap-3 rounded-2xl border border-red-400/30 bg-red-500/10 p-4 text-sm text-red-100 err-in";
      submitBtn.parentNode.insertBefore(box, submitBtn);
    }
    box.innerHTML = ICON.alert + "<span>" + esc(msg) + "</span>";
  }
  function clearError() { var b = $("[data-form-error]", form); if (b) b.remove(); }

  function showSuccess() {
    form.hidden = true;
    successBox = document.createElement("div");
    successBox.className = "flex min-h-[420px] flex-col items-center justify-center text-center err-in";
    successBox.setAttribute("role", "status");
    successBox.innerHTML =
      '<span class="grid h-20 w-20 place-items-center rounded-full border border-white/20 bg-white/[0.05] shadow-[0_0_60px_rgba(255,255,255,0.15)]">' + ICON.ok + "</span>" +
      '<h3 class="mt-8 font-display text-2xl uppercase">Заявка отправлена</h3>' +
      '<p class="mt-4 max-w-sm text-muted">Спасибо! Мы свяжемся с вами в ближайшее время, чтобы уточнить детали.</p>' +
      '<button type="button" class="' + $("#home a[href='#works']").className + ' mt-10">Отправить ещё одну заявку</button>';
    card.appendChild(successBox);
    $("button", successBox).addEventListener("click", showForm);
  }
  function showForm() {
    if (successBox) { successBox.remove(); successBox = null; }
    form.hidden = false;
  }

  if (form) {
    ["name", "phone", "car", "service", "comment", "consent"].forEach(function (key) {
      var input = document.getElementById("lead-" + key);
      input.addEventListener("blur", function () { touched[key] = true; setError(key, validate(data())[key]); });
      input.addEventListener(key === "consent" || key === "service" ? "change" : "input", function () {
        if (key === "phone") input.value = formatPhone(input.value);
        if (key === "service") input.classList.toggle("!text-[#6f6f6f]", !input.value);
        if (touched[key] || input.getAttribute("aria-invalid")) setError(key, validate(data())[key]);
      });
    });

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      clearError();
      var d = data();
      var errs = validate(d);
      ["name", "phone", "car", "service", "comment", "consent"].forEach(function (k) { touched[k] = true; setError(k, errs[k]); });
      var keys = Object.keys(errs);
      if (keys.length) { document.getElementById("lead-" + keys[0]).focus(); return; }
      if (d.website) { showSuccess(); return; }

      var text = [
        "Новая заявка с сайта MIRA", "",
        "Имя: " + d.name.trim(),
        "Телефон: " + d.phone.trim(),
        "Автомобиль: " + d.car.trim(),
        "Услуга: " + serviceLabel(d.service),
        d.comment.trim() ? "Комментарий: " + d.comment.trim() : ""
      ].filter(Boolean).join("\n");

      // 1) Серверный обработчик (рекомендуется)
      if (CONFIG.leadEndpoint) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = ICON.spin + "Отправляем…";
        fetch(CONFIG.leadEndpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(d) })
          .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok || !j.ok) throw new Error(j.error || "Не удалось отправить заявку"); }); })
          .then(function () { form.reset(); $("#lead-service").classList.add("!text-[#6f6f6f]"); touched = {}; showSuccess(); })
          .catch(function (e) { showError((e.message || "Ошибка отправки") + ". Попробуйте ещё раз или позвоните нам: " + CONFIG.phone); })
          .then(function () { submitBtn.disabled = false; submitBtn.innerHTML = submitHtml; });
        return;
      }
      // 2) Резерв: открыть WhatsApp с готовым текстом заявки
      if (CONFIG.whatsappNumber) {
        var wa = document.createElement("a");
        wa.href = "https://wa.me/" + CONFIG.whatsappNumber.replace(/\D/g, "") + "?text=" + encodeURIComponent(text);
        wa.target = "_blank";
        wa.rel = "noopener noreferrer";
        document.body.appendChild(wa); wa.click(); wa.remove();
        form.reset(); touched = {}; showSuccess();
        return;
      }
      showError("Онлайн-запись пока не подключена. Позвоните нам: " + CONFIG.phone);
    });
  }

  /* ---------------- Год в подвале ---------------- */
  var copy = $$("footer p").filter(function (p) { return /©/.test(p.textContent); })[0];
  if (copy) copy.textContent = copy.textContent.replace(/\d{4}/, new Date().getFullYear());
})();
