/* ТЕХНОФЬЮЖН, site v3. Vanilla JS, без зависимостей.
   Общие оверлеи (мегаменю, мобильное меню, карточка услуги, заявка, тосты)
   собираются здесь из одного источника данных, правка в одном месте. */
(() => {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const html = document.documentElement;
  const body = document.body;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mqMobile = matchMedia("(max-width: 760px)");
  const mqDesktop = matchMedia("(min-width: 1025px)");
  const isHome = body.classList.contains("page-home");
  const H = (id) => (isHome ? "" : "index.html") + "#" + id;
  const PHONE = "+7 965 003-63-05";
  const PHONE_HREF = "tel:+79650036305";
  const EMAIL = "info@technofusion.ru";

  html.classList.remove("no-js");
  html.classList.add("js");

  /* ------------------------------------------------------------------ icons */
  const svg = (d, cls = "") =>
    `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const I = {
    arrow: svg('<path d="M5 12h14M13 6l6 6-6 6"/>', "i-arrow"),
    arrowLeft: svg('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
    arrowUp: svg('<path d="M12 19V5M6 11l6-6 6 6"/>'),
    arrowUR: svg('<path d="M7 17L17 7M8 7h9v9"/>'),
    chev: svg('<path d="M6 9l6 6 6-6"/>', "i-chev"),
    close: svg('<path d="M6 6l12 12M18 6L6 18"/>'),
    check: svg('<path d="M5 12l5 5L20 7"/>'),
    phone: svg('<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.81.36 1.6.68 2.35a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.75.32 1.54.55 2.35.68A2 2 0 0 1 22 16.92z"/>'),
    mail: svg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'),
    pin: svg('<path d="M12 21s7-4.5 7-11a7 7 0 1 0-14 0c0 6.5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>'),
    audit: svg('<path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="1"/><path d="M9 12h6M9 16h4"/>'),
    analysis: svg('<circle cx="6" cy="6" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="12" cy="18" r="2.5"/><path d="M8.2 7.4l2.7 8.2M15.8 7.4l-2.7 8.2M8.5 6h7"/>'),
    arch: svg('<path d="M12 2.5l9 5-9 5-9-5 9-5z"/><path d="M3 12.5l9 5 9-5"/><path d="M3 17l9 5 9-5" opacity=".5"/>'),
    systems: svg('<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M9 9h6v6H9z"/><path d="M9 4v3M15 4v3M9 17v3M15 17v3M4 9h3M4 15h3M17 9h3M17 15h3"/>'),
    help: svg('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17h.01"/>'),
    users: svg('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/>'),
    route: svg('<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5"/>'),
    box: svg('<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/>'),
    clock: svg('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
    doc: svg('<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>'),
    copy: svg('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M4 16V6a2 2 0 0 1 2-2h10"/>'),
    target: svg('<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".6"/>'),
  };

  /* ------------------------------------------------------------------ data */
  const SERVICES = {
    audit: {
      n: "01", tag: "Аудит", title: "Бизнес-аудит ATLAS", icon: "audit",
      g: "var(--g-audit)", c: "var(--c-audit)",
      short: "Где автоматизация даст эффект и с чего начинать",
      lead: "Определяем, где автоматизация даст эффект и с чего начинать. Оцениваем оборудование, процессы и информационные системы в одной работе.",
      term: "от 4 недель", result: "Карта потерь и приоритеты",
      scope: [
        ["Технологии", "Оборудование, датчики, АСУ ТП и доступность данных с производства"],
        ["Процессы", "Потери, узкие места, простои, ручные операции"],
        ["Информационные системы", "ERP, MES, учёт, Excel и передача данных между ними"],
      ],
      gets: [
        ["Карта потерь", "Потери и узкие места всех подразделений в одном документе"],
        ["Приоритеты", "Каждая инициатива с оценкой эффекта и сложности внедрения"],
        ["Дорожная карта", "Этапы, сроки и ожидаемый результат"],
      ],
      link: ["atlas.html", "Подробнее о методологии ATLAS"],
    },
    analysis: {
      n: "02", tag: "Анализ", title: "Системный анализ", icon: "analysis",
      g: "var(--g-analysis)", c: "var(--c-analysis)",
      short: "Связать подразделения, данные и системы",
      lead: "Описываем, как связаны подразделения, данные, ИТ и оборудование. Находим, где теряются время и данные при передаче между ними.",
      term: "от 3 недель", result: "Модель предприятия",
      scope: [
        ["Подразделения", "Какие данные создаёт каждый отдел и кому их передаёт"],
        ["Данные", "Где они хранятся, где дублируются и где переносятся вручную"],
        ["ИТ и оборудование", "Какие системы и устройства участвуют в каждом процессе"],
      ],
      gets: [
        ["Потери между отделами", "Где теряются время и данные, когда работа переходит из отдела в отдел"],
        ["Слепые зоны", "Проблемы, которые не видны изнутри одного подразделения"],
        ["Единая модель", "Основа для проектирования архитектуры"],
      ],
    },
    architecture: {
      n: "03", tag: "Архитектура", title: "Проектирование архитектуры", icon: "arch",
      g: "var(--g-arch)", c: "var(--c-arch)",
      short: "Целевая схема систем и план внедрения",
      lead: "Проектируем целевую схему систем и интеграций и план внедрения. Подбираем решения под задачу, без лишних систем и лицензий.",
      term: "от 4 недель", result: "Целевая схема и дорожная карта",
      scope: [
        ["Целевая архитектура", "Какие системы нужны и как они связаны"],
        ["Интеграции", "Схема обмена данными между уровнями"],
        ["План внедрения", "Этапы, риски и порядок работ"],
      ],
      gets: [
        ["Защита бюджета", "В план не попадает то, что не окупится"],
        ["Понятный план", "Этапы, риски и следующий шаг"],
        ["Независимость от вендора", "Развитие текущих систем или новое решение, в зависимости от задачи"],
      ],
    },
    systems: {
      n: "04", tag: "Внедрение", title: "Промышленные системы", icon: "systems",
      g: "var(--g-systems)", c: "var(--c-systems)",
      short: "IoT, SCADA и MES под ваш объект",
      lead: "Разрабатываем и запускаем IoT, SCADA и MES на объекте. Ведём проект от пилота до промышленной эксплуатации.",
      term: "по дорожной карте", result: "Система в эксплуатации",
      scope: [
        ["IoT", "Сбор данных с оборудования и датчиков"],
        ["SCADA", "Диспетчеризация и мониторинг в реальном времени"],
        ["MES", "Управление производством и учёт на уровне цеха"],
      ],
      gets: [
        ["Пилот на объекте", "Проверяем решение на реальном оборудовании"],
        ["Промышленная эксплуатация", "Доводим систему до работы в штатном режиме"],
        ["Под ваш стек", "Развиваем существующие системы или строим новые"],
      ],
    },
  };
  const ORDER = ["audit", "analysis", "architecture", "systems"];
  const STAGES = { audit: "Аудит", analysis: "Анализ", architecture: "Архитектура", systems: "Внедрение" };
  const TOPICS = [
    ...ORDER.map((id) => ({ id, title: SERVICES[id].title, sub: SERVICES[id].short, icon: SERVICES[id].icon, g: SERVICES[id].g })),
    { id: "consult", title: "Нужна консультация", sub: "Пока не ясно, с чего начать", icon: "help" },
  ];
  const topicTitle = (id) => (TOPICS.find((t) => t.id === id) || {}).title || id;

  /* ------------------------------------------------------------------ utils */
  const lock = {
    n: 0,
    on() {
      if (this.n++ === 0) {
        html.style.setProperty("--sbw", `${innerWidth - html.clientWidth}px`);
        html.classList.add("is-locked");
      }
    },
    off() {
      if (this.n > 0 && --this.n === 0) html.classList.remove("is-locked");
    },
  };
  const focusables = (root) =>
    $$('a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), textarea, select, [tabindex]:not([tabindex="-1"])', root)
      .filter((el) => el.offsetParent !== null || el === document.activeElement);
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const rafThrottle = (fn) => {
    let q = false;
    return (...a) => {
      if (q) return;
      q = true;
      requestAnimationFrame(() => { q = false; fn(...a); });
    };
  };
  const el = (tag, attrs = {}, inner = "") => {
    const n = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v));
    n.innerHTML = inner;
    return n;
  };
  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const t = el("textarea");
      t.value = text;
      t.style.cssText = "position:fixed;opacity:0";
      body.append(t);
      t.select();
      const ok = document.execCommand("copy");
      t.remove();
      return ok;
    }
  }

  /* ------------------------------------------------------------------ toasts */
  const toasts = el("div", { class: "toasts", "aria-live": "polite", role: "status" });
  body.append(toasts);
  function toast(text, icon = I.check) {
    const t = el("div", { class: "toast" }, `<i>${icon}</i><span>${text}</span>`);
    toasts.append(t);
    setTimeout(() => {
      t.classList.add("is-out");
      t.addEventListener("animationend", () => t.remove(), { once: true });
    }, 3200);
  }

  /* ------------------------------------------------------------------ overlays */
  const stack = [];
  function openOverlay(o, { focus, onClose } = {}) {
    if (stack.some((s) => s.el === o)) return;
    closeMega();
    stack.push({ el: o, onClose, prev: document.activeElement });
    void o.offsetWidth;
    o.classList.add("is-open");
    o.setAttribute("aria-hidden", "false");
    lock.on();
    setTimeout(() => (focus || focusables(o)[0])?.focus({ preventScroll: true }), 80);
  }
  function closeOverlay(o) {
    const i = stack.findIndex((s) => s.el === o);
    if (i < 0) return;
    const [s] = stack.splice(i, 1);
    o.classList.remove("is-open");
    o.setAttribute("aria-hidden", "true");
    lock.off();
    s.onClose?.();
    if (s.prev && document.contains(s.prev)) s.prev.focus({ preventScroll: true });
  }
  function trapTab(root, e) {
    const f = focusables(root);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
  function swipeToClose(o, panel, handleSel) {
    let y0 = null, dy = 0;
    panel.addEventListener("pointerdown", (e) => {
      if (!mqMobile.matches || !e.target.closest(handleSel) || e.target.closest("button, a, input, label")) return;
      y0 = e.clientY; dy = 0;
      o.classList.add("is-dragging");
      panel.setPointerCapture(e.pointerId);
    });
    panel.addEventListener("pointermove", (e) => {
      if (y0 === null) return;
      dy = Math.max(0, e.clientY - y0);
      o.style.setProperty("--drag", `${dy}px`);
    });
    const end = () => {
      if (y0 === null) return;
      o.classList.remove("is-dragging");
      if (dy > 110) closeOverlay(o);
      o.style.removeProperty("--drag");
      y0 = null;
    };
    panel.addEventListener("pointerup", end);
    panel.addEventListener("pointercancel", end);
  }

  /* ------------------------------------------------------------------ header */
  const header = $("[data-header]");
  const darkHero = $("[data-hero-dark]");
  const progressBar = $(".hdr-progress span");
  let megaOpen = null;
  let mnavOpen = false;
  let lastY = scrollY;

  const syncHeader = () => {
    if (!header) return;
    const y = scrollY;
    const hh = header.offsetHeight;
    const onDark = !!darkHero && y < darkHero.offsetHeight - hh && !megaOpen && !mnavOpen;
    header.classList.toggle("is-on-dark", onDark);
    const down = y > lastY + 2;
    const up = y < lastY - 2;
    if (down && y > 640 && !megaOpen && !mnavOpen && !stack.length) header.classList.add("is-hidden");
    else if (up || y < 640) header.classList.remove("is-hidden");
    lastY = y;
    const max = document.documentElement.scrollHeight - innerHeight;
    progressBar?.style.setProperty("--progress", max > 0 ? (y / max).toFixed(4) : 0);
  };

  /* ------------------------------------------------------------------ mega menu */
  const megaServices = `
    <div class="mega" id="mega-services" data-mega-panel="services">
      <div class="mega-card">
        <div class="mega-links">
          ${ORDER.map((id, i) => {
            const s = SERVICES[id];
            return `<button class="mega-link" type="button" data-service="${id}" style="--i:${i}">
              <span class="mega-ico" style="--g:${s.g}">${I[s.icon]}</span>
              <span><b>${s.title}</b><span>${s.short}. ${s.term[0].toUpperCase() + s.term.slice(1)}.</span></span>
            </button>`;
          }).join("")}
        </div>
        <div class="mega-feature">
          <div class="orbit-mini" aria-hidden="true">${orbitSVG("om")}</div>
          <div>
            <span class="chip chip--dark">Методология</span>
            <h4>ATLAS©</h4>
            <p>Аудит оборудования, процессов и информационных систем в одной работе. Срок от 4 недель.</p>
          </div>
          <a class="btn btn--light btn--sm" href="atlas.html">О методологии ${I.arrow}</a>
        </div>
      </div>
    </div>`;
  const megaCompany = `
    <div class="mega" id="mega-company" data-mega-panel="company">
      <div class="mega-card">
        <div class="mega-links">
          ${[
            [H("about"), "users", "О компании", "Кто мы и как ведём проекты"],
            [H("process"), "route", "Как идёт проект", "Три этапа и результат каждого"],
            [H("partners"), "box", "Клиенты и партнёры", "С кем работали"],
            [H("faq"), "help", "Вопросы и ответы", "Сроки, формат, результат"],
          ].map(([href, ic, t, d], i) => `<a class="mega-link" href="${href}" style="--i:${i}">
              <span class="mega-ico mega-ico--plain">${I[ic]}</span>
              <span><b>${t}</b><span>${d}</span></span></a>`).join("")}
        </div>
        <div class="mega-feature">
          <div>
            <span class="chip chip--dark">Связаться</span>
            <h4>Обсудим задачу</h4>
            <div class="mega-contact">
              <a href="${PHONE_HREF}">${I.phone}${PHONE}</a>
              <a href="mailto:${EMAIL}">${I.mail}${EMAIL}</a>
            </div>
          </div>
          <button class="btn btn--light btn--sm" type="button" data-lead>Оставить заявку ${I.arrow}</button>
        </div>
      </div>
    </div>`;

  const scrim = el("div", { class: "mega-scrim", "aria-hidden": "true" });
  let megaTimer;
  if (header) {
    header.insertAdjacentHTML("beforeend", megaServices + megaCompany);
    body.append(scrim);
  }
  function openMega(name) {
    if (megaOpen === name) return;
    closeMega(false);
    const btn = $(`[data-mega="${name}"]`);
    const panel = $(`[data-mega-panel="${name}"]`);
    if (!btn || !panel) return;
    megaOpen = name;
    btn.setAttribute("aria-expanded", "true");
    panel.classList.add("is-open");
    scrim.classList.add("is-on");
    syncHeader();
  }
  function closeMega(restoreFocus = false) {
    if (!megaOpen) return;
    const btn = $(`[data-mega="${megaOpen}"]`);
    btn?.setAttribute("aria-expanded", "false");
    $(`[data-mega-panel="${megaOpen}"]`)?.classList.remove("is-open");
    scrim.classList.remove("is-on");
    megaOpen = null;
    if (restoreFocus) btn?.focus();
    syncHeader();
  }
  $$("[data-mega]").forEach((btn) => {
    const name = btn.dataset.mega;
    const panel = $(`[data-mega-panel="${name}"]`);
    btn.addEventListener("click", () => (megaOpen === name ? closeMega() : openMega(name)));
    btn.addEventListener("pointerenter", (e) => {
      if (e.pointerType !== "mouse") return;
      clearTimeout(megaTimer);
      megaTimer = setTimeout(() => openMega(name), megaOpen ? 0 : 110);
    });
    btn.addEventListener("pointerleave", (e) => {
      if (e.pointerType !== "mouse") return;
      clearTimeout(megaTimer);
      megaTimer = setTimeout(() => megaOpen === name && closeMega(), 220);
    });
    panel?.addEventListener("pointerenter", () => clearTimeout(megaTimer));
    panel?.addEventListener("pointerleave", (e) => {
      if (e.pointerType !== "mouse") return;
      megaTimer = setTimeout(() => closeMega(), 220);
    });
    btn.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        openMega(name);
        setTimeout(() => focusables(panel)[0]?.focus(), 30);
      }
    });
    panel?.addEventListener("focusout", (e) => {
      if (!panel.contains(e.relatedTarget) && e.relatedTarget !== btn) closeMega();
    });
  });
  scrim.addEventListener("click", () => closeMega());
  $$(".mega a").forEach((a) => a.addEventListener("click", () => closeMega()));

  /* ------------------------------------------------------------------ mobile nav */
  const burger = $("[data-burger]");
  const mnav = el("nav", { class: "mnav", id: "mnav", "aria-label": "Меню", "aria-hidden": "true" }, `
    <ul class="mnav-list">
      <li class="mnav-item" style="--i:0">
        <button class="mnav-link" type="button" aria-expanded="false" data-mnav-acc>Услуги ${I.chev}</button>
        <div class="mnav-sub" hidden>
          ${ORDER.map((id) => `<button type="button" data-service="${id}"><span class="mega-ico" style="--g:${SERVICES[id].g}">${I[SERVICES[id].icon]}</span>${SERVICES[id].title}</button>`).join("")}
        </div>
      </li>
      <li class="mnav-item" style="--i:1"><a class="mnav-link" href="atlas.html">ATLAS ${I.arrowUR}</a></li>
      <li class="mnav-item" style="--i:2"><a class="mnav-link" href="${H("process")}">Как работаем ${I.arrowUR}</a></li>
      <li class="mnav-item" style="--i:3"><a class="mnav-link" href="${H("about")}">Компания ${I.arrowUR}</a></li>
      <li class="mnav-item" style="--i:4"><a class="mnav-link" href="${H("faq")}">Вопросы ${I.arrowUR}</a></li>
      <li class="mnav-item" style="--i:5"><a class="mnav-link" href="contacts.html">Контакты ${I.arrowUR}</a></li>
    </ul>
    <div class="mnav-foot mnav-item" style="--i:6">
      <button class="btn btn--primary btn--lg btn--block" type="button" data-lead>Обсудить проект ${I.arrow}</button>
      <a class="btn btn--soft btn--lg btn--block" href="${PHONE_HREF}">${I.phone} ${PHONE}</a>
    </div>`);
  body.append(mnav);
  $$(".mnav-sub button", mnav).forEach((b) => b.classList.add("mnav-sub-btn"));
  function setMnav(open) {
    if (open === mnavOpen) return;
    mnavOpen = open;
    mnav.classList.toggle("is-open", open);
    mnav.setAttribute("aria-hidden", String(!open));
    burger?.setAttribute("aria-expanded", String(open));
    header?.classList.toggle("is-menu", open);
    open ? lock.on() : lock.off();
    syncHeader();
  }
  burger?.addEventListener("click", () => setMnav(!mnavOpen));
  $("[data-mnav-acc]", mnav).addEventListener("click", (e) => {
    const b = e.currentTarget;
    const sub = b.nextElementSibling;
    const open = b.getAttribute("aria-expanded") !== "true";
    b.setAttribute("aria-expanded", String(open));
    sub.hidden = !open;
  });
  $$("a", mnav).forEach((a) => a.addEventListener("click", () => setMnav(false)));
  mqDesktop.addEventListener("change", (e) => e.matches && setMnav(false));

  /* ------------------------------------------------------------------ service drawer */
  const drawer = el("div", { class: "overlay drawer", role: "dialog", "aria-modal": "true", "aria-labelledby": "drawer-title", "aria-hidden": "true" },
    `<div class="overlay-scrim" data-close></div><div class="drawer-panel" data-drawer-panel></div>`);
  body.append(drawer);
  const drawerPanel = $("[data-drawer-panel]", drawer);
  swipeToClose(drawer, drawerPanel, ".drawer-grab, .drawer-hero-top");

  function renderService(id) {
    const s = SERVICES[id];
    const li = (rows, ic) => rows.map(([b, t]) => `<li><i style="--c:${s.c}">${ic}</i><div><b>${b}</b><span>${t}</span></div></li>`).join("");
    const steps = ORDER.map((k) => `<span class="${k === id ? "is-here" : ""}">${STAGES[k]}</span>`).join(I.arrow.replace("i-arrow", ""));
    return `
      <div class="drawer-grab" aria-hidden="true"></div>
      <div class="drawer-scroll">
        <header class="drawer-hero" style="--g:${s.g}">
          <div class="drawer-hero-top" style="--i:0">
            <span class="chip chip--glass">${s.n} · ${s.tag}</span>
            <button class="icon-btn drawer-close" type="button" data-close aria-label="Закрыть">${I.close}</button>
          </div>
          <h2 id="drawer-title" style="--i:1">${s.title}</h2>
          <p style="--i:2">${s.lead}</p>
          <div class="tile-meta" style="--i:3">
            <span class="chip chip--glass">${I.clock.replace("<svg", '<svg width="14" height="14"')} ${s.term}</span>
            <span class="chip chip--glass">Результат: ${s.result.toLowerCase()}</span>
          </div>
        </header>
        <div class="drawer-body">
          <section class="drawer-block" style="--i:1"><h4>Что делаем</h4><ul class="drawer-list">${li(s.scope, I.target)}</ul></section>
          <section class="drawer-block" style="--i:2"><h4>Что вы получаете</h4><ul class="drawer-list">${li(s.gets, I.check)}</ul></section>
          <section class="drawer-block" style="--i:3"><h4>Место в проекте</h4><div class="drawer-steps">${steps}</div></section>
          ${s.link ? `<div style="--i:4"><a class="link-arrow" href="${s.link[0]}">${s.link[1]} ${I.arrow}</a></div>` : ""}
        </div>
      </div>
      <footer class="drawer-foot">
        <button class="btn btn--primary" type="button" data-lead="${id}">Обсудить задачу ${I.arrow}</button>
        <a class="btn btn--soft" href="${PHONE_HREF}">${I.phone} Позвонить</a>
      </footer>`;
  }
  function openService(id) {
    if (!SERVICES[id]) return;
    setMnav(false);
    closeMega();
    drawerPanel.innerHTML = renderService(id);
    $(".drawer-scroll", drawerPanel).scrollTop = 0;
    history.replaceState(null, "", `#service-${id}`);
    openOverlay(drawer, {
      focus: $(".drawer-close", drawerPanel),
      onClose: () => {
        if (location.hash.startsWith("#service-")) history.replaceState(null, "", location.pathname + location.search);
      },
    });
  }

  /* ------------------------------------------------------------------ lead form */
  const choiceHTML = (p, t) => `
    <label class="choice">
      <input type="checkbox" name="topic" value="${t.id}" />
      <span class="choice-box">
        <span class="mega-ico ${t.g ? "" : "mega-ico--plain"}" ${t.g ? `style="--g:${t.g}"` : ""}>${I[t.icon]}</span>
        <span><b>${t.title}</b><small>${t.sub}</small></span>
        <span class="choice-check">${I.check}</span>
      </span>
    </label>`;
  const pillsHTML = (name, opts) => opts.map((o) => `<label class="pill-opt"><input type="radio" name="${name}" value="${o}" /><span>${o}</span></label>`).join("");
  const fieldHTML = (p, name, label, attrs = "", full = false) => `
    <div class="field ${full ? "field--full" : ""}" data-field="${name}">
      <input id="${p}-${name}" name="${name}" placeholder=" " ${attrs} />
      <label for="${p}-${name}">${label}</label>
      <span class="field-err" data-err></span>
    </div>`;
  const leadFormHTML = (p) => `
    <form class="leadf" data-lead-form novalidate>
      <div class="lead-top">
        <button type="button" class="lead-back" data-lead-back aria-label="Назад" hidden>${I.arrowLeft}</button>
        <div class="lead-progress" aria-hidden="true"><span></span></div>
        <span class="lead-count" data-lead-count>1 / 3</span>
      </div>
      <div class="lead-scroll">
        <div class="lead-viewport">
          <div class="lead-step is-active" role="group" aria-labelledby="${p}-t0">
            <h3 class="lead-title" id="${p}-t0">Какая задача?</h3>
            <p class="lead-hint">Можно выбрать несколько вариантов.</p>
            <div class="choice-grid">${TOPICS.map((t) => choiceHTML(p, t)).join("")}</div>
            <p class="lead-error" data-step-error role="alert"></p>
          </div>
          <div class="lead-step" role="group" aria-labelledby="${p}-t1">
            <h3 class="lead-title" id="${p}-t1">О предприятии</h3>
            <p class="lead-hint">Поможет подготовиться к разговору. Шаг можно пропустить.</p>
            <div><span class="lead-label">Отрасль</span><div class="pills">${pillsHTML("industry", ["Производство", "Энергетика", "Логистика", "Инфраструктура", "Другое"])}</div></div>
            <div><span class="lead-label">Количество площадок</span><div class="pills">${pillsHTML("sites", ["Одна", "От 2 до 5", "Больше 5"])}</div></div>
            <div class="field" data-field="message">
              <textarea id="${p}-message" name="message" placeholder=" " rows="3"></textarea>
              <label for="${p}-message">Что хотите улучшить</label>
            </div>
          </div>
          <div class="lead-step" role="group" aria-labelledby="${p}-t2">
            <h3 class="lead-title" id="${p}-t2">Как с вами связаться</h3>
            <div class="fields">
              ${fieldHTML(p, "name", "Имя*", 'autocomplete="name" required')}
              ${fieldHTML(p, "phone", "Телефон*", 'type="tel" inputmode="tel" autocomplete="tel" required')}
              ${fieldHTML(p, "company", "Компания*", 'autocomplete="organization" required')}
              ${fieldHTML(p, "email", "E-mail", 'type="email" inputmode="email" autocomplete="email"')}
            </div>
            <label class="consent" data-consent><input type="checkbox" name="consent" /><i>${I.check}</i><span>Согласен на обработку персональных данных для ответа на заявку</span></label>
            <p class="lead-error" data-step-error role="alert"></p>
          </div>
          <div class="lead-step lead-done" tabindex="-1">
            <div class="done-check"><svg viewBox="0 0 88 88" aria-hidden="true"><circle cx="44" cy="44" r="40"/><path d="M28 45l11 11 21-23"/></svg></div>
            <h3 class="lead-title">Заявка сформирована</h3>
            <p class="lead-hint" style="margin:0;max-width:40ch">Письмо открылось в вашем почтовом клиенте. Отправьте его, и специалист свяжется с вами.</p>
            <div class="done-actions">
              <a class="btn btn--soft btn--sm" data-done-mailto href="mailto:${EMAIL}">${I.mail} Открыть письмо ещё раз</a>
              <button class="btn btn--soft btn--sm" type="button" data-done-copy>${I.copy} Скопировать текст</button>
            </div>
            <ol class="done-steps">
              <li><b>1</b>Специалист свяжется с вами и уточнит задачу</li>
              <li><b>2</b>Проведём короткий разбор без обязательств</li>
              <li><b>3</b>Предложим формат работы и сроки</li>
            </ol>
            <button class="btn btn--ghost btn--sm" type="button" data-done-reset>Новая заявка</button>
          </div>
        </div>
      </div>
      <div class="lead-foot">
        <button type="submit" class="btn btn--primary btn--lg btn--block" data-lead-next>Продолжить ${I.arrow}</button>
      </div>
    </form>`;

  const formatPhone = (v) => {
    let d = v.replace(/\D/g, "");
    if (!d) return "";
    if (d[0] === "8") d = "7" + d.slice(1);
    if (d[0] !== "7") d = "7" + d;
    d = d.slice(0, 11);
    const a = d.slice(1, 4), b = d.slice(4, 7), c = d.slice(7, 9), e = d.slice(9, 11);
    let out = "+7";
    if (a) out += ` (${a}${a.length === 3 ? ")" : ""}`;
    if (b) out += ` ${b}`;
    if (c) out += `-${c}`;
    if (e) out += `-${e}`;
    return out;
  };

  class LeadForm {
    constructor(form, { inline = false } = {}) {
      this.form = form;
      this.inline = inline;
      this.steps = $$(".lead-step", form);
      this.vp = $(".lead-viewport", form);
      this.next = $("[data-lead-next]", form);
      this.back = $("[data-lead-back]", form);
      this.count = $("[data-lead-count]", form);
      this.prog = $(".lead-progress", form);
      this.foot = $(".lead-foot", form);
      this.i = 0;
      this.mailto = "";
      this.text = "";

      form.addEventListener("submit", (e) => { e.preventDefault(); this.advance(); });
      this.back.addEventListener("click", () => this.go(this.i - 1, -1));
      form.addEventListener("change", (e) => {
        if (e.target.name === "topic") this.setError(0, "");
        if (e.target.name === "consent") $("[data-consent]", form).classList.remove("is-invalid");
      });
      const phone = form.elements.phone;
      phone.addEventListener("input", () => {
        const pos = phone.value.length;
        phone.value = formatPhone(phone.value);
        if (phone.value === "+7") phone.value = "";
        if (pos >= phone.value.length) phone.setSelectionRange(phone.value.length, phone.value.length);
      });
      ["name", "phone", "company", "email"].forEach((n) => {
        const input = form.elements[n];
        input.addEventListener("blur", () => input.value && this.checkField(n));
        input.addEventListener("input", () => {
          const f = input.closest(".field");
          if (f.classList.contains("is-invalid")) this.checkField(n);
        });
      });
      $("[data-done-copy]", form).addEventListener("click", async () => {
        (await copyText(this.text)) && toast(`Текст скопирован. Отправьте его на ${EMAIL}`);
      });
      $("[data-done-reset]", form).addEventListener("click", () => this.reset());
      this.update();
    }
    setError(step, msg) {
      const e = $("[data-step-error]", this.steps[step]);
      if (e) e.textContent = msg;
    }
    checkField(n) {
      const input = this.form.elements[n];
      const f = input.closest(".field");
      const v = input.value.trim();
      let err = "";
      if (n === "name" && v.length < 2) err = "Укажите имя";
      if (n === "company" && v.length < 2) err = "Укажите компанию";
      if (n === "phone" && v.replace(/\D/g, "").length < 11) err = "Номер в формате +7 (900) 000-00-00";
      if (n === "email" && v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) err = "Проверьте адрес почты";
      f.classList.toggle("is-invalid", !!err);
      f.classList.toggle("is-valid", !err && !!v);
      $("[data-err]", f).textContent = err;
      return !err;
    }
    validate() {
      if (this.i === 0) {
        const ok = $$('input[name="topic"]:checked', this.form).length > 0;
        this.setError(0, ok ? "" : "Выберите хотя бы один вариант");
        return ok;
      }
      if (this.i === 2) {
        const okFields = ["name", "phone", "company", "email"].map((n) => this.checkField(n)).every(Boolean);
        const consent = this.form.elements.consent.checked;
        $("[data-consent]", this.form).classList.toggle("is-invalid", !consent);
        this.setError(2, okFields && !consent ? "Нужно согласие на обработку данных" : "");
        if (!okFields) $(".field.is-invalid input", this.form)?.focus();
        return okFields && consent;
      }
      return true;
    }
    shake() {
      const s = this.steps[this.i];
      s.classList.remove("shake");
      void s.offsetWidth;
      s.classList.add("shake");
    }
    advance() {
      if (this.i >= 3) return;
      if (!this.validate()) return this.shake();
      if (this.i < 2) return this.go(this.i + 1, 1);
      this.submit();
    }
    go(n, dir = 1, animate = true) {
      if (n < 0 || n === this.i || n >= this.steps.length) return;
      const from = this.steps[this.i];
      const to = this.steps[n];
      const h0 = this.vp.offsetHeight;
      from.className = "lead-step" + (from.classList.contains("lead-done") ? " lead-done" : "");
      to.classList.add("is-active");
      if (animate && !reduceMotion) {
        from.classList.add(dir > 0 ? "is-leave" : "is-leave-back");
        to.classList.add(dir > 0 ? "is-enter" : "is-enter-back");
        const h1 = to.offsetHeight;
        this.vp.style.height = `${h0}px`;
        void this.vp.offsetHeight;
        this.vp.style.height = `${h1}px`;
        clearTimeout(this.t);
        this.t = setTimeout(() => {
          from.classList.remove("is-leave", "is-leave-back");
          to.classList.remove("is-enter", "is-enter-back");
          this.vp.style.height = "";
        }, 560);
      }
      this.i = n;
      this.update();
      const target = n === 3 ? to : $("input:not([type=checkbox]):not([type=radio]), textarea", to) || to;
      if (n !== 0 || animate) setTimeout(() => target.focus?.({ preventScroll: true }), animate ? 360 : 0);
    }
    update() {
      const done = this.i === 3;
      this.prog.style.setProperty("--p", done ? 1 : (this.i + 1) / 3);
      $("span", this.prog).style.setProperty("--p", done ? 1 : (this.i + 1) / 3);
      this.count.textContent = done ? "Готово" : `${this.i + 1} / 3`;
      this.back.hidden = this.i === 0 || done;
      this.foot.hidden = done;
      this.next.innerHTML = this.i === 2 ? `Отправить заявку ${I.arrow}` : this.i === 1 ? `Продолжить ${I.arrow}` : `Продолжить ${I.arrow}`;
      if (this.i === 1) {
        const hasAny = this.form.elements.industry.value || this.form.elements.sites.value || this.form.elements.message.value.trim();
        if (!hasAny) this.next.innerHTML = `Пропустить ${I.arrow}`;
      }
    }
    collect() {
      const f = this.form.elements;
      const topics = $$('input[name="topic"]:checked', this.form).map((i) => topicTitle(i.value));
      const rows = [
        ["Задача", topics.join(", ")],
        ["Отрасль", f.industry.value],
        ["Площадок", f.sites.value],
        ["Комментарий", f.message.value.trim()],
        ["Имя", f.name.value.trim()],
        ["Телефон", f.phone.value.trim()],
        ["Компания", f.company.value.trim()],
        ["E-mail", f.email.value.trim()],
      ].filter(([, v]) => v);
      const subject = `Заявка с сайта: ${f.company.value.trim()}, ${topics[0] || "консультация"}`;
      const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");
      return { subject, text };
    }
    submit() {
      const { subject, text } = this.collect();
      this.text = `${subject}\n\n${text}`;
      this.mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
      $("[data-done-mailto]", this.form).href = this.mailto;
      this.next.classList.add("is-loading");
      setTimeout(() => {
        this.next.classList.remove("is-loading");
        window.location.href = this.mailto;
        this.go(3, 1);
      }, 650);
    }
    prefill({ topic, message } = {}) {
      if (topic) {
        const box = $(`input[name="topic"][value="${topic}"]`, this.form);
        if (box) box.checked = true;
      }
      if (message) this.form.elements.message.value = message;
      this.update();
    }
    reset() {
      this.form.reset();
      $$(".field", this.form).forEach((f) => f.classList.remove("is-invalid", "is-valid"));
      $$("[data-err], [data-step-error]", this.form).forEach((e) => (e.textContent = ""));
      this.go(0, -1, this.i !== 3 ? false : true);
      this.update();
    }
  }
  // Re-evaluate "Пропустить / Продолжить" label on step 2
  document.addEventListener("input", (e) => {
    const form = e.target.closest?.("[data-lead-form]");
    if (form?.__lead && form.__lead.i === 1) form.__lead.update();
  });
  document.addEventListener("change", (e) => {
    const form = e.target.closest?.("[data-lead-form]");
    if (form?.__lead && form.__lead.i === 1) form.__lead.update();
  });

  const inlineHost = $("[data-lead-inline]");
  let inlineLead = null;
  if (inlineHost) {
    inlineHost.innerHTML = leadFormHTML("c");
    const f = $("[data-lead-form]", inlineHost);
    inlineLead = new LeadForm(f, { inline: true });
    f.__lead = inlineLead;
  }

  const modal = el("div", { class: "overlay modal", role: "dialog", "aria-modal": "true", "aria-label": "Заявка на консультацию", "aria-hidden": "true" },
    `<div class="overlay-scrim" data-close></div>
     <div class="modal-card" data-modal-card>
       <button class="icon-btn modal-x" type="button" data-close aria-label="Закрыть">${I.close}</button>
       ${leadFormHTML("m")}
     </div>`);
  body.append(modal);
  const modalForm = $("[data-lead-form]", modal);
  const modalLead = new LeadForm(modalForm);
  modalForm.__lead = modalLead;
  swipeToClose(modal, $("[data-modal-card]", modal), ".lead-top");

  function openLead({ topic, message } = {}) {
    setMnav(false);
    closeMega();
    if (stack.some((s) => s.el === drawer)) closeOverlay(drawer);
    if (inlineLead) {
      if (inlineLead.i === 3) inlineLead.reset();
      inlineLead.prefill({ topic, message });
      inlineHost.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      return;
    }
    if (modalLead.i === 3) modalLead.reset();
    modalLead.prefill({ topic, message });
    openOverlay(modal, {
      focus: topic ? modalLead.next : $('input[name="topic"]', modalForm),
      onClose: () => { if (modalLead.i === 3) setTimeout(() => modalLead.reset(), 500); },
    });
  }

  /* ------------------------------------------------------------------ global delegation */
  document.addEventListener("click", (e) => {
    const svc = e.target.closest("[data-service]");
    if (svc && !e.target.closest("[data-lead]")) {
      if (e.metaKey || e.ctrlKey) return;
      e.preventDefault();
      openService(svc.dataset.service);
      return;
    }
    const lead = e.target.closest("[data-lead]");
    if (lead) {
      e.preventDefault();
      const ctx = lead.closest("[data-check]");
      openLead({ topic: lead.dataset.lead || undefined, message: ctx ? ctx.__message : undefined });
      return;
    }
    const closer = e.target.closest("[data-close]");
    if (closer) {
      const o = closer.closest(".overlay");
      if (o) closeOverlay(o);
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (stack.length) return closeOverlay(stack[stack.length - 1].el);
      if (megaOpen) return closeMega(true);
      if (mnavOpen) { setMnav(false); burger?.focus(); }
    }
    if (e.key === "Tab") {
      if (stack.length) trapTab(stack[stack.length - 1].el, e);
      else if (mnavOpen) trapTab(mnav, e);
    }
  });

  /* ------------------------------------------------------------------ copy buttons */
  $$("[data-copy]").forEach((b) =>
    b.addEventListener("click", async (e) => {
      e.preventDefault();
      if (await copyText(b.dataset.copy)) toast(`Скопировано: ${b.dataset.copy}`);
    })
  );

  /* ------------------------------------------------------------------ reveal */
  $$("[data-stagger]").forEach((g) => $$(":scope > [data-reveal]", g).forEach((c, i) => c.style.setProperty("--i", i)));
  const revealIO = new IntersectionObserver(
    (entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("is-in"); revealIO.unobserve(en.target); }
    }),
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );
  $$("[data-reveal]").forEach((n) => revealIO.observe(n));

  /* ------------------------------------------------------------------ counters */
  const countIO = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (!en.isIntersecting) return;
    countIO.unobserve(en.target);
    const n = en.target;
    const to = +n.dataset.count;
    if (reduceMotion) return void (n.textContent = to);
    const t0 = performance.now();
    const dur = 1400;
    const tick = (t) => {
      const p = clamp((t - t0) / dur, 0, 1);
      n.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }), { threshold: 0.6 });
  $$("[data-count]").forEach((n) => { n.textContent = "0"; countIO.observe(n); });

  /* ------------------------------------------------------------------ hero: photo parallax */
  const hero = $("[data-hero-dark]");
  const heroImg = $(".hero-media img");
  const heroScroll = () => {
    if (!heroImg || reduceMotion) return;
    const y = scrollY;
    const h = hero.offsetHeight;
    if (y > h) return;
    heroImg.style.setProperty("--py", `${(y * 0.28).toFixed(1)}px`);
    heroImg.style.setProperty("--ps", (1 + (y / h) * 0.06).toFixed(4));
  };

  /* ------------------------------------------------------------------ manifest: words fill on scroll */
  const wordsHosts = $$("[data-words]").map((host) => {
    const words = [];
    [...host.childNodes].forEach((node) => {
      if (node.nodeType === 3) {
        const frag = document.createDocumentFragment();
        node.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) return frag.append(part);
          const s = el("span", { class: "w" });
          s.textContent = part;
          frag.append(s);
          words.push(s);
        });
        node.replaceWith(frag);
      } else if (node.nodeType === 1 && node.tagName !== "BR") {
        node.classList.add("w");
        words.push(node);
      }
    });
    return { host, words };
  });
  const wordsScroll = () => {
    wordsHosts.forEach(({ host, words }) => {
      const r = host.getBoundingClientRect();
      const p = clamp((innerHeight * 0.82 - r.top) / (r.height + innerHeight * 0.3), 0, 1);
      const on = reduceMotion ? words.length : Math.ceil(p * words.length);
      words.forEach((w, i) => w.classList.toggle("is-on", i < on));
    });
  };

  /* ------------------------------------------------------------------ story (sticky process) */
  const story = $("[data-story]");
  if (story) {
    const steps = $$(".story-step", story);
    const panels = $$(".panel", story);
    const stage = $(".story-stage", story);
    const dots = $$(".story-dots i", story);
    const setStep = (i) => {
      steps.forEach((s, k) => s.classList.toggle("is-active", k === i));
      panels.forEach((p, k) => p.classList.toggle("is-active", k === i));
      dots.forEach((d, k) => d.classList.toggle("is-on", k === i));
      stage.dataset.active = i;
    };
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) setStep(steps.indexOf(en.target));
    }), { rootMargin: mqDesktop.matches ? "-45% 0px -45% 0px" : "-60% 0px -30% 0px" });
    steps.forEach((s) => io.observe(s));
    setStep(0);
  }

  /* ------------------------------------------------------------------ orbit (T / L / S) */
  const ORBIT_DIMS = ["t", "l", "s"];
  function orbitSVG(p) {
    const ring = (k, rot, grad, dur, delay) => `
      <g class="orbit-g orbit-g--${k}" transform="rotate(${rot} 280 280)">
        <ellipse class="orbit-ring-glow" cx="280" cy="280" rx="236" ry="92"/>
        <ellipse class="orbit-ring" cx="280" cy="280" rx="236" ry="92" stroke="url(#${p}${grad})"/>
        <circle r="6.5" fill="#fff" opacity=".95"><animateMotion dur="${dur}s" begin="${delay}s" repeatCount="indefinite" path="M44,280 a236,92 0 1,0 472,0 a236,92 0 1,0 -472,0"/></circle>
      </g>`;
    return `<svg viewBox="0 0 560 560" aria-hidden="true">
      <defs>
        <radialGradient id="${p}core" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#9be3fb"/><stop offset="1" stop-color="#1ea8d8"/></radialGradient>
        <radialGradient id="${p}halo" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#2eb5e8" stop-opacity=".55"/><stop offset="1" stop-color="#2eb5e8" stop-opacity="0"/></radialGradient>
        <linearGradient id="${p}a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#dfe6ee"/><stop offset=".5" stop-color="#5d6978"/><stop offset="1" stop-color="#b9c3ce"/></linearGradient>
        <linearGradient id="${p}b" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c3ccd6"/><stop offset=".5" stop-color="#3f4a57"/><stop offset="1" stop-color="#9aa6b3"/></linearGradient>
        <linearGradient id="${p}c" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#1289b5"/><stop offset=".5" stop-color="#2eb5e8"/><stop offset="1" stop-color="#9be3fb"/></linearGradient>
      </defs>
      <circle cx="280" cy="280" r="170" fill="url(#${p}halo)"/>
      ${ring("t", -38, "a", 11, 0)}
      ${ring("l", 48, "b", 13, -4)}
      ${ring("s", 12, "c", 9, -2)}
      <circle class="orbit-core" cx="280" cy="280" r="46" fill="url(#${p}core)"/>
    </svg>`;
  }
  $$("[data-orbit]").forEach((o, k) => o.insertAdjacentHTML("afterbegin", orbitSVG(`o${k}`)));

  $$("[data-orbit-auto]").forEach((o) => {
    const labels = $$("[data-dim-label]", o);
    let i = 0;
    const tick = () => {
      const k = ORBIT_DIMS[i++ % 3];
      o.dataset.active = k;
      labels.forEach((l) => l.classList.toggle("is-active", l.dataset.dimLabel === k));
    };
    tick();
    if (!reduceMotion) setInterval(tick, 2800);
  });

  const atlasCtl = $("[data-atlas]");
  if (atlasCtl) {
    const orbit = $("[data-orbit]", atlasCtl);
    const btns = $$("[data-dim]", atlasCtl);
    const labels = $$("[data-dim-label]", atlasCtl);
    let idx = 0, auto = !reduceMotion, timer;
    const DUR = 6000;
    const set = (i, fromUser) => {
      idx = i;
      const k = ORBIT_DIMS[i];
      orbit.dataset.active = k;
      btns.forEach((b, j) => {
        const on = j === i;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", String(on));
        const t = $(".dim-timer", b);
        t.classList.remove("is-running");
        if (on && auto) { void t.offsetWidth; t.style.setProperty("--dur", `${DUR}ms`); t.classList.add("is-running"); }
      });
      labels.forEach((l) => l.classList.toggle("is-active", l.dataset.dimLabel === k));
      if (fromUser) { auto = false; clearInterval(timer); $$(".dim-timer", atlasCtl).forEach((t) => t.classList.remove("is-running")); }
    };
    btns.forEach((b, i) => b.addEventListener("click", () => set(i, true)));
    labels.forEach((l) => l.addEventListener("click", () => set(ORBIT_DIMS.indexOf(l.dataset.dimLabel), true)));
    set(0);
    if (auto) {
      new IntersectionObserver((entries) => entries.forEach((en) => {
        clearInterval(timer);
        if (en.isIntersecting && auto) {
          set(idx);
          timer = setInterval(() => auto && set((idx + 1) % 3), DUR);
        }
      }), { threshold: 0.35 }).observe(atlasCtl);
    }
  }

  /* ------------------------------------------------------------------ segmented tabs */
  function placeThumb(seg) {
    const thumb = $(".seg-thumb", seg);
    const active = $('[aria-selected="true"], .is-active', seg);
    if (!thumb || !active) return;
    thumb.style.setProperty("--w", `${active.offsetWidth}px`);
    thumb.style.setProperty("--x", `${active.offsetLeft - 4}px`);
  }
  $$("[data-tabs]").forEach((root) => {
    const seg = $(".seg", root);
    const tabs = $$('[role="tab"]', seg);
    const panels = tabs.map((t) => document.getElementById(t.getAttribute("aria-controls")));
    let cur = Math.max(0, tabs.findIndex((t) => t.getAttribute("aria-selected") === "true"));
    const select = (i, focus) => {
      const dir = i >= cur ? 1 : -1;
      tabs.forEach((t, k) => {
        const on = k === i;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        panels[k].style.setProperty("--dir", k === i ? dir : -dir);
        panels[k].classList.toggle("is-active", on);
        panels[k].setAttribute("aria-hidden", String(!on));
      });
      cur = i;
      placeThumb(seg);
      if (focus) tabs[i].focus({ preventScroll: true });
      if (seg.scrollWidth > seg.clientWidth) {
        seg.scrollTo({ left: tabs[i].offsetLeft - seg.clientWidth / 2 + tabs[i].offsetWidth / 2, behavior: "smooth" });
      }
    };
    tabs.forEach((t, i) => {
      t.addEventListener("click", () => select(i));
      t.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") { e.preventDefault(); select((cur + 1) % tabs.length, true); }
        if (e.key === "ArrowLeft") { e.preventDefault(); select((cur - 1 + tabs.length) % tabs.length, true); }
      });
    });
    select(cur);
  });
  const placeAllThumbs = () => $$(".seg").forEach(placeThumb);
  addEventListener("resize", rafThrottle(placeAllThumbs));
  document.fonts?.ready.then(placeAllThumbs);

  /* ------------------------------------------------------------------ maturity check */
  const check = $("[data-check]");
  if (check) {
    const Q = {
      q1: ["Не собираем", "Вручную, по журналам", "С отдельных станков", "Онлайн по ключевым линиям", "Онлайн по всему производству"],
      q2: ["Потери не измеряем", "Знаем о них, но не считаем", "Считаем эпизодически", "Регулярно анализируем", "Стандартизированы и под контролем"],
      q3: ["Бумага и Excel", "Учёт без связи с цехом", "ERP и разрозненные системы", "ERP и MES частично связаны", "Единый контур данных"],
      q4: ["По опыту и ощущениям", "По отчётам за прошлый месяц", "По еженедельным сводкам", "По ежедневным данным", "По данным в реальном времени"],
    };
    const WEAK = { q1: "сбор данных с оборудования", q2: "процессы и потери", q3: "информационные системы", q4: "скорость управленческих решений" };
    const LEVELS = [
      [40, "Начальный", "rgba(255,106,43,.35)"],
      [65, "Фрагментарный", "rgba(245,165,36,.32)"],
      [85, "Связанный", "rgba(46,181,232,.35)"],
      [101, "Управляемый", "rgba(20,179,125,.35)"],
    ];
    const RECS = [
      [40, "audit", "Сначала нужны карта потерь и приоритеты. Без них сложно понять, какие вложения в автоматизацию окупятся."],
      [65, "analysis", "Базовая автоматизация есть, но данные и процессы разрознены. Основные потери, скорее всего, на передаче данных между отделами и системами."],
      [85, "architecture", "Системы работают. Следующий шаг: целевая схема интеграций и план развития без лишних систем и лицензий."],
      [101, "systems", "Высокий уровень зрелости. Можно подключать новые линии и развивать MES на существующей основе."],
    ];
    const ranges = $$("input[type=range]", check);
    const gauge = $("[data-gauge]", check);
    const scoreEl = $("[data-score]", check);
    const levelEl = $("[data-level]", check);
    const recTitle = $("[data-rec-title]", check);
    const recText = $("[data-rec-text]", check);
    const weakEl = $("[data-weak]", check);
    const result = $(".check-result", check);
    const ctaMore = $("[data-rec-more]", check);
    const ctaLead = $("[data-rec-lead]", check);
    let shown = 0, raf, lastRec = "", lastLevel = "";
    const swap = (node, text) => {
      if (node.textContent === text) return;
      node.textContent = text;
      node.classList.remove("swap");
      void node.offsetWidth;
      node.classList.add("swap");
    };
    const calc = () => {
      let sum = 0, weakKey = null, weakVal = 9;
      ranges.forEach((r) => {
        const v = +r.value;
        sum += v;
        if (v < weakVal) { weakVal = v; weakKey = r.name; }
        r.style.setProperty("--p", `${(v / 4) * 100}%`);
        const out = $(`[data-out="${r.name}"]`, check);
        out.textContent = Q[r.name][v];
        r.setAttribute("aria-valuetext", Q[r.name][v]);
      });
      const score = Math.round((sum / (ranges.length * 4)) * 100);
      gauge.style.setProperty("--v", score);
      cancelAnimationFrame(raf);
      const from = shown, t0 = performance.now();
      const step = (t) => {
        const p = clamp((t - t0) / 600, 0, 1);
        shown = Math.round(from + (score - from) * (1 - Math.pow(1 - p, 3)));
        scoreEl.textContent = shown;
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
      const lvl = LEVELS.find(([max]) => score < max);
      if (lvl[1] !== lastLevel) { swap(levelEl, `Уровень: ${lvl[1].toLowerCase()}`); lastLevel = lvl[1]; }
      result.style.setProperty("--glow", lvl[2]);
      const rec = RECS.find(([max]) => score < max);
      if (rec[1] !== lastRec) {
        swap(recTitle, SERVICES[rec[1]].title);
        swap(recText, rec[2]);
        lastRec = rec[1];
      }
      ctaMore.dataset.service = rec[1];
      ctaLead.dataset.lead = rec[1];
      const weakText = weakVal >= 4 ? "слабых мест не отмечено" : WEAK[weakKey];
      weakEl.textContent = weakText;
      check.__message = `Экспресс-оценка на сайте: ${score} из 100 (${lvl[1].toLowerCase()} уровень). Слабое место: ${weakText}.`;
    };
    ranges.forEach((r) => r.addEventListener("input", calc));
    calc();
  }

  /* ------------------------------------------------------------------ carousel */
  $$("[data-carousel]").forEach((root) => {
    const track = $(".carousel-track", root);
    const prev = $(`[data-car-prev="${root.id}"]`);
    const next = $(`[data-car-next="${root.id}"]`);
    const bar = $(".carousel-progress span", root);
    const stepSize = () => {
      const c = track.children[0];
      return c ? c.getBoundingClientRect().width + 16 : 300;
    };
    const sync = () => {
      const max = track.scrollWidth - track.clientWidth;
      const ratio = max > 0 ? track.scrollLeft / max : 0;
      const w = clamp(track.clientWidth / track.scrollWidth, 0.08, 1);
      bar?.style.setProperty("--w", `${w * 100}%`);
      bar?.style.setProperty("--x", `${ratio * (1 / w - 1) * 100}%`);
      if (prev) prev.disabled = track.scrollLeft < 4;
      if (next) next.disabled = track.scrollLeft > max - 4;
    };
    prev?.addEventListener("click", () => track.scrollBy({ left: -stepSize(), behavior: "smooth" }));
    next?.addEventListener("click", () => track.scrollBy({ left: stepSize(), behavior: "smooth" }));
    track.addEventListener("scroll", rafThrottle(sync), { passive: true });
    addEventListener("resize", rafThrottle(sync));
    sync();
    // drag to scroll (mouse)
    let down = false, x0 = 0, s0 = 0, moved = false;
    track.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse") return;
      down = true; moved = false; x0 = e.clientX; s0 = track.scrollLeft;
    });
    addEventListener("pointermove", (e) => {
      if (!down) return;
      const dx = e.clientX - x0;
      if (Math.abs(dx) > 4 && !moved) { moved = true; track.classList.add("is-dragging"); }
      if (moved) track.scrollLeft = s0 - dx;
    });
    addEventListener("pointerup", () => {
      if (!down) return;
      down = false;
      if (moved) {
        track.classList.remove("is-dragging");
        const sz = stepSize();
        track.scrollTo({ left: Math.round(track.scrollLeft / sz) * sz, behavior: "smooth" });
      }
    });
    track.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); next?.click(); }
      if (e.key === "ArrowLeft") { e.preventDefault(); prev?.click(); }
    });
  });

  /* ------------------------------------------------------------------ accordion */
  $$(".acc-item").forEach((d) => {
    const sum = $("summary", d);
    const bodyEl = $(".acc-body", d);
    sum.addEventListener("click", (e) => {
      e.preventDefault();
      if (d.__anim) return;
      const opening = !d.open;
      if (opening) {
        $$(".acc-item[open]", d.parentElement).forEach((o) => o !== d && $("summary", o).click());
        d.open = true;
      }
      if (reduceMotion) { d.open = opening; return; }
      const h = bodyEl.scrollHeight;
      d.__anim = bodyEl.animate(
        { height: opening ? ["0px", `${h}px`] : [`${h}px`, "0px"], opacity: opening ? [0, 1] : [1, 0] },
        { duration: opening ? 480 : 360, easing: "cubic-bezier(.22,1,.36,1)" }
      );
      d.__anim.onfinish = () => { if (!opening) d.open = false; d.__anim = null; };
    });
  });

  /* ------------------------------------------------------------------ marquee */
  $$("[data-marquee]").forEach((m) => {
    const track = $(".marquee-track", m);
    const group = $(".marquee-group", track);
    const items = [...group.children];
    let guard = 0;
    while (group.scrollWidth < m.clientWidth + 240 && guard++ < 6) {
      items.forEach((it) => { const c = it.cloneNode(true); c.setAttribute("aria-hidden", "true"); group.append(c); });
    }
    const clone = group.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    $$("img", clone).forEach((i) => (i.alt = ""));
    track.append(clone);
  });

  /* ------------------------------------------------------------------ spotlight on tiles */
  $$(".tile").forEach((t) => {
    t.addEventListener("pointermove", rafThrottle((e) => {
      const r = t.getBoundingClientRect();
      t.style.setProperty("--sx", `${e.clientX - r.left}px`);
      t.style.setProperty("--sy", `${e.clientY - r.top}px`);
    }));
  });

  /* ------------------------------------------------------------------ ATLAS page: subnav scrollspy */
  const subnav = $("[data-subnav]");
  if (subnav) {
    const links = $$("a", subnav);
    const secs = links.map((a) => document.getElementById(a.getAttribute("href").slice(1)));
    const setActive = (i) => {
      links.forEach((a, k) => {
        a.classList.toggle("is-active", k === i);
        a.setAttribute("aria-selected", String(k === i));
      });
      placeThumb(subnav);
      const a = links[i];
      if (a) subnav.scrollTo({ left: a.offsetLeft - subnav.clientWidth / 2 + a.offsetWidth / 2, behavior: "smooth" });
    };
    const spy = () => {
      const mark = innerHeight * 0.35;
      let cur = 0;
      secs.forEach((s, i) => { if (s && s.getBoundingClientRect().top < mark) cur = i; });
      if (cur !== spy.cur) { spy.cur = cur; setActive(cur); }
    };
    addEventListener("scroll", rafThrottle(spy), { passive: true });
    spy();
  }

  /* ------------------------------------------------------------------ ATLAS page: venn sync */
  const venn = $("[data-venn]");
  if (venn) {
    const cards = $$("[data-venn-key]");
    const set = (k) => {
      venn.dataset.on = k || "";
      cards.forEach((c) => c.classList.toggle("is-on", c.dataset.vennKey === k));
    };
    cards.forEach((c) => {
      c.addEventListener("pointerenter", () => set(c.dataset.vennKey));
      c.addEventListener("focusin", () => set(c.dataset.vennKey));
    });
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) set(en.target.dataset.vennKey);
    }), { rootMargin: "-45% 0px -45% 0px" });
    cards.forEach((c) => io.observe(c));
  }

  /* ------------------------------------------------------------------ ATLAS page: document stack */
  const docs = $("[data-docs]");
  if (docs) {
    const items = $$(".doc", docs);
    const btns = $$("[data-doc]");
    let cur = 0, auto = !reduceMotion, timer;
    const layout = (a) => {
      cur = a;
      items.forEach((d, i) => {
        const k = i - a;
        const step = clamp(docs.clientWidth * 0.06, 10, 30);
        d.style.setProperty("--r", `${k * 5}deg`);
        d.style.setProperty("--tx", `${(k * step).toFixed(1)}px`);
        d.style.setProperty("--ty", `${Math.abs(k) * 14}px`);
        d.style.setProperty("--s", (1 - Math.abs(k) * 0.045).toFixed(3));
        d.style.zIndex = 10 - Math.abs(k);
        d.classList.toggle("is-active", i === a);
      });
      btns.forEach((b, i) => { b.classList.toggle("is-active", i === a); b.setAttribute("aria-pressed", String(i === a)); });
    };
    const stop = () => { auto = false; clearInterval(timer); };
    btns.forEach((b, i) => {
      b.addEventListener("click", () => { stop(); layout(i); });
      b.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") { stop(); layout(i); } });
    });
    items.forEach((d, i) => d.addEventListener("click", () => { stop(); layout(i); }));
    layout(0);
    new IntersectionObserver((entries) => entries.forEach((en) => {
      clearInterval(timer);
      if (en.isIntersecting && auto) timer = setInterval(() => auto && layout((cur + 1) % items.length), 3200);
    }), { threshold: 0.4 }).observe(docs);
  }

  /* ------------------------------------------------------------------ to top */
  const toTop = el("button", { class: "to-top", type: "button", "aria-label": "Наверх" }, I.arrowUp);
  body.append(toTop);
  toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));

  /* ------------------------------------------------------------------ scroll loop */
  const onScroll = rafThrottle(() => {
    syncHeader();
    heroScroll();
    wordsScroll();
    toTop.classList.toggle("is-on", scrollY > innerHeight * 1.6);
  });
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  onScroll();

  /* ------------------------------------------------------------------ page transitions fallback */
  const hasCrossDocVT = "onpagereveal" in window && CSS.supports?.("view-transition-name: a");
  if (!hasCrossDocVT && !reduceMotion) {
    html.classList.add("no-vt");
    document.addEventListener("click", (e) => {
      const a = e.target.closest("a[href]");
      if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.protocol.indexOf("http") !== 0) return;
      if (url.pathname === location.pathname && url.hash) return;
      e.preventDefault();
      html.classList.add("is-leaving");
      setTimeout(() => (location.href = url.href), 230);
    });
    addEventListener("pageshow", (e) => e.persisted && html.classList.remove("is-leaving"));
  }

  /* ------------------------------------------------------------------ deep links */
  const openFromHash = () => {
    const m = location.hash.match(/^#service-(\w+)$/);
    if (m && SERVICES[m[1]]) setTimeout(() => openService(m[1]), 350);
    if (location.hash === "#lead") setTimeout(() => openLead(), 350);
  };
  openFromHash();
  addEventListener("hashchange", () => {
    if (/^#(service-|lead$)/.test(location.hash) && !stack.length) openFromHash();
  });

  $$("[data-year]").forEach((n) => (n.textContent = new Date().getFullYear()));
})();
