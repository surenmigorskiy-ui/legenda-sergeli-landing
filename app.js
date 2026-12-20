const menuBtn = document.getElementById("menuBtn");
const drawer = document.getElementById("drawer");
const desktopQuery = window.matchMedia("(min-width: 768px)");

if (menuBtn && drawer) {
  const setExpanded = (open) => {
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  };

  menuBtn.addEventListener("click", () => {
    if (desktopQuery.matches) return;
    const open = drawer.classList.toggle("is-open");
    setExpanded(open);
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (desktopQuery.matches) return;
      drawer.classList.remove("is-open");
      setExpanded(false);
    });
  });

  desktopQuery.addEventListener("change", () => {
    if (desktopQuery.matches) {
      drawer.classList.remove("is-open");
      setExpanded(false);
    }
  });
}

// Uzbek copy only. Russian is the HTML source and is restored unchanged.
const UZ = {
  "footer.data": "Tashriflar statistikasi",
  "sub.fee": "199 000 soʻm",
  "sub.once": "Kirish badali",
  "sub.rate": "430 000 soʻm",
  "sub.monthly": "Oylik toʻlov",
  "plan.deadline": "2027-yil 31-yanvargacha rasmiylashtiring. 31-yanvar ham kiradi.",
  "hero.terms": "2027-yil 31-yanvargacha · Shartlar",
  "cta.rates": "Telegramda soʻrash",
  "sub.stopText": "Keyingi toʻlov yechilishidan oldin menejerga yoki klubning Telegram-botiga yozib, obunani uzaytirmaslikni soʻrang.",
  "sub.stop": "Obunani qanday bekor qilish mumkin?",
  "plan.price": "299 000 soʻm",
  "meta.title": "Sinov oyi 299 000 soʻm — Legenda® Sergeli",
  "meta.description": "Legenda® Sergelida sinov oyi 299 000 soʻm. 2027-yil 31-yanvar kuni ham rasmiylashtirish mumkin. Golden Life savdo markazi, 5-qavat.",
  "menu.label": "Menyu",
  "lang.label": "Til",
  "nav.why": "Nega biz",
  "nav.activities": "Yoʻnalishlar",
  "nav.plans": "Sinov oyi",
  "nav.about": "Klub haqida",
  "nav.contact": "Kontaktlar",
  "nav.call": "Qoʻngʻiroq: +998 78 555 75 55",
  "hero.alt": "Legenda®dagi mashgʻulotlar",
  "hero.title": "Oʻzingni<br />oʻzing <span class=\"accent\">qil</span>",
  "hero.lead":
    "Legenda<span class=\"tm\">®</span> Fitness Sergeli — kuch va xarakter tarbiyalanadigan joy",
  "hero.try": "Sinov oyi 299 000 soʻm",
  "cta.try": "Telegram orqali yozilish",
  "cta.call": "Qoʻngʻiroq qilish",
  "cta.write": "Telegramga yozish",
  "why.title": "Nega<br /><em>tanlashadi</em><br />Legenda<span class=\"tm\">®</span>",
  "why.l1": "1\u00A0700\u00A0m²",
  "why.d1": "Golden Life savdo markazidagi klub maydoni",
  "why.l2": "650\u00A0m²",
  "why.d2": "Umumiy trenajyor zali",
  "why.l3": "200\u00A0m²",
  "why.d3": "Ayollar trenajyor zali",
  "why.l4": "Bugʻxonalar",
  "why.d4": "Fin saunasi va turk hammomi kiyinish xonalarida",
  "why.l5": "Trenerlar",
  "why.d5": "Tajribali instruktorlar bilan shaxsiy mashgʻulotlar",
  "why.l6": "Komfort",
  "why.d6": "Shkafchalar, dush, suv va ventilyatsiya",
  "act.title": "Yoʻnalishlar va zonalar",
  "act.sub": "Legenda<span class=\"tm\">®</span> Sergeli fitnes-klubi — bu:",
  "act.1.alt": "Umumiy trenajyor zali",
  "act.1": "Umumiy trenajyor zali: kuch, funksional va kardio trenajyorlar",
  "act.2.alt": "Kardiozona",
  "act.2": "Klubning ikkinchi qavatidagi kardiozona",
  "act.3.alt": "Guruh dasturlari zali",
  "act.3": "Guruh dasturlari: aerobika, kuch, raqs, body and mind",
  "act.4.alt": "Yakka kurashlar zonasi",
  "act.4": "Yakka kurashlar zonasi — 150 m²",
  "act.5.alt": "Funksional trening anjomlari",
  "act.5": "Ogʻirlik va funksional trening uchun anjomlar",
  "act.6.label": "200 m²",
  "act.6": "Ayollar trenajyor zali — alohida makon",
  "act.7.label": "Choʻzilish",
  "act.7.alt": "Choʻzilish zonasi",
  "act.7": "Ikkinchi qavatda choʻzilish uchun alohida zona",
  "act.8.label": "Bolalar",
  "act.8": "Bolalar guruh dasturlari zali va bolalar kiyinish xonasi",
  "act.9.label": "Trener",
  "act.9": "Shaxsiy trening: tajribali instruktorlar bilan individual mashgʻulotlar",
  "recovery.title": "Tiklanish zonalari",
  "act.10.label": "Sauna",
  "act.10": "Fin saunasi — erkaklar va ayollar kiyinish xonalaridagi quruq bugʻxona",
  "act.11.label": "Hammom",
  "act.11": "Turk hammomi — erkaklar va ayollar kiyinish xonalaridagi nam bugʻxona",
  "scheme.title": "Klub sxemasi",
  "scheme.sub": "Klubning ikki qavatida zallar, kiyinish xonalari va bugʻxonalar qayerda joylashganini koʻring.",
  "scheme.alt": "Legenda Sergeli klubining ikki qavatli sxemasi",
  "plans.title": "Sinov oyi",
  "plan.kicker": "Yangi mehmonlar uchun",
  "plan.name": "Hammasi narxga kiradi",
  "plan.desc": "Bir oy davomida kirish badalisiz mashq qiling. Keyin obunani rasmiylashtirishni oʻzingiz hal qilasiz.",
  "plans.shared": "Narxga nimalar kiradi?",
  "feat.1": "Umumiy va ayollar trenajyor zallari",
  "feat.2": "Guruh dasturlari",
  "feat.3": "Kardiozona va choʻzilish zonasi",
  "feat.4": "Yakka kurashlar zonasi",
  "feat.5": "Fin saunasi",
  "feat.6": "Turk hammomi",
  "feat.7": "Bolalar guruh dasturlari zali",
  "help.title": "Sinov oyidan keyin",
  "help.sub": "Davom etmoqchi boʻlsangiz, obunani rasmiylashtiring. Kirish badalini faqat bir marta toʻlaysiz. Keyin faqat oylik toʻlov qoladi.",
  "promo.title": "Klub <span class=\"accent\">ichida</span>",
  "promo.1": "Klub sxemasini koʻrish",
  "promo.2": "Mashgʻulot turini tanlash",
  "about.alt": "Legenda® Sergeli klubiga kirish",
  "about.eyebrow": "Ertaga emas. Hozir.",
  "about.ctaTitle": "Sizni Legenda<span class=\"tm\">®</span> Sergelida kutamiz",
  "about.ctaLead": "Birinchi tashrif vaqtini tanlash uchun Telegram orqali yozing yoki qoʻngʻiroq qiling.",
  "footer.title": "Kontaktlar",
  "footer.addr": "Toshkent, Tursunzoda koʻchasi, 14<br />Golden Life savdo markazi, 5-qavat",
  "footer.hours": "Dush–Juma 07:00–00:00<br />Shan–Yak 09:00–22:00",
  "map.title": "Legenda® Sergeli xaritada",
  "map.open": "Yandex Xaritalarda ochish",
  "social.channel": "Telegram kanal",
  "social.maps": "Yandex Xaritalar",
};

const LANG_KEY = "legenda-sergeli-lang";
const originalText = new WeakMap();
const originalHtml = new WeakMap();
const originalAttr = new WeakMap();

function translated(key) {
  const value = UZ[key];
  return typeof value === "string" ? value : null;
}

function rememberText(el) {
  if (!originalText.has(el)) originalText.set(el, el.textContent);
  return originalText.get(el);
}

function rememberHtml(el) {
  if (!originalHtml.has(el)) originalHtml.set(el, el.innerHTML);
  return originalHtml.get(el);
}

function rememberAttr(el, name) {
  let stored = originalAttr.get(el);
  if (!stored) {
    stored = new Map();
    originalAttr.set(el, stored);
  }
  if (!stored.has(name)) stored.set(name, el.getAttribute(name));
  return stored.get(name);
}

const COUNT_FIGURES = [
  { key: "why.l1", to: 1700 },
  { key: "why.l2", to: 650 },
  { key: "why.l3", to: 200 },
];

let countPhase = "hold";

function figuresStayPut() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
    || !("IntersectionObserver" in window);
}

function groupedFigure(n) {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00A0");
}

function figureText(key, value) {
  const uz = document.documentElement.lang === "uz";
  return groupedFigure(value) + "\u00A0" + (uz ? "m²" : "м²");
}

function writeFigures(valueFor) {
  COUNT_FIGURES.forEach((item) => {
    const el = document.querySelector('[data-i18n="' + item.key + '"]');
    if (!el) return;
    el.textContent = figureText(item.key, valueFor(item));
  });
}

function paintCounts() {
  if (figuresStayPut() || countPhase === "run") return;
  writeFigures(countPhase === "done" ? (item) => item.to : () => 0);
}

function startCounts() {
  if (countPhase !== "hold" || figuresStayPut()) return;
  countPhase = "run";
  const t0 = performance.now();
  const dur = 1600;
  function frame(now) {
    const t = Math.min(1, (now - t0) / dur);
    const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    writeFigures((item) => Math.round(item.to * eased));
    if (t < 1) requestAnimationFrame(frame);
    else countPhase = "done";
  }
  requestAnimationFrame(frame);
}

function updateTrialStatus(uz) {
  if (Date.now() < Date.parse("2027-02-01T00:00:00+05:00")) return;
  const expired = {
    "meta.title": ["Legenda® Сергели — фитнес-клуб в ТРЦ Golden Life", "Legenda® Sergeli — Golden Life savdo markazidagi fitnes klub"],
    "nav.plans": ["Условия", "Shartlar"],
    "hero.terms": ["Условия посещения", "Tashrif shartlari"],
    "hero.try": ["Узнать тарифы", "Tariflarni bilish"],
    "plans.title": ["Знакомство с клубом", "Klub bilan tanishing"],
    "plan.price": ["Предложение завершено", "Taklif muddati tugadi"],
    "plan.name": ["", ""],
    "plan.desc": ["Узнайте в Telegram, какие предложения действуют сейчас.", "Amaldagi takliflar haqida Telegram orqali bilib oling."],
    "plan.deadline": ["", ""],
    "plans.shared": ["В клубе", "Klubda"],
    "help.title": ["Подписка", "Obuna"]
  };
  for (const [key, pair] of Object.entries(expired)) {
    document.querySelectorAll('[data-i18n="' + key + '"]').forEach(node => {
      node.textContent = pair[uz ? 1 : 0];
      node.hidden = !node.textContent;
    });
  }
  document.querySelectorAll('[data-i18n-content="meta.description"]').forEach(el =>
    el.setAttribute("content", expired["meta.title"][uz ? 1 : 0]));
}
function applyLang(lang) {
  const uz = lang === "uz";
  document.documentElement.lang = uz ? "uz" : "ru";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const original = rememberText(el);
    const next = uz ? translated(el.getAttribute("data-i18n")) : null;
    el.textContent = next == null ? original : next;
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const original = rememberHtml(el);
    const next = uz ? translated(el.getAttribute("data-i18n-html")) : null;
    el.innerHTML = next == null ? original : next;
  });

  [
    ["data-i18n-aria", "aria-label"],
    ["data-i18n-alt", "alt"],
    ["data-i18n-title", "title"],
    ["data-i18n-content", "content"],
  ].forEach(([dataName, attrName]) => {
    document.querySelectorAll("[" + dataName + "]").forEach((el) => {
      const original = rememberAttr(el, attrName);
      const next = uz ? translated(el.getAttribute(dataName)) : null;
      if (next == null) {
        if (original == null) el.removeAttribute(attrName);
        else el.setAttribute(attrName, original);
      } else {
        el.setAttribute(attrName, next);
      }
    });
  });

  document.querySelectorAll("[data-set-lang]").forEach((btn) => {
    const on = btn.getAttribute("data-set-lang") === (uz ? "uz" : "ru");
    btn.classList.toggle("is-active", on);
    btn.setAttribute("aria-pressed", on ? "true" : "false");
  });

  updateTrialStatus(uz);
  paintCounts();

  try {
    localStorage.setItem(LANG_KEY, uz ? "uz" : "ru");
  } catch (err) {
    /* private mode: keep the choice for this view only */
  }
}

document.querySelectorAll("[data-set-lang]").forEach((btn) => {
  btn.addEventListener("click", () => {
    applyLang(btn.getAttribute("data-set-lang"));
  });
});

let initialLang = "ru";
try {
  if (localStorage.getItem(LANG_KEY) === "uz") initialLang = "uz";
} catch (err) {
  initialLang = "ru";
}
applyLang(initialLang);

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const phoneMotion = window.matchMedia("(max-width: 767px)").matches;

if (!reduceMotion && "IntersectionObserver" in window) {
  const STAGGER = phoneMotion ? 0.14 : 0.08;

  function arm(section, selectors) {
    let i = 0;
    selectors.forEach((sel) => {
      section.querySelectorAll(sel).forEach((el) => {
        el.classList.add("m");
        el.style.setProperty("--m-delay", (i * STAGGER).toFixed(2) + "s");
        i += 1;
      });
    });
  }

  const sections = [
    [".hero", [".hero__title", ".hero__lead", ".hero__cta .btn"]],
    [".why", [".why-cell"]],
    [".activities", [".section-title", ".section-sub", ".slide"]],
    [".recovery", [".section-title", ".zone"]],
    [".scheme", [".section-title", ".section-sub", ".scheme__figure"]],
    [".plans", [".section-title", ".plan", ".plans__shared"]],
    [".help", [".help__title", ".help__sub", ".renewal", ".cta-stack .btn"]],
    [".promos", [".promo-heading", ".promo-card"]],
    [".about", [".about__eyebrow", ".about__cta-title", ".about__cta-lead", ".about .cta-stack .btn"]],
  ];

  const nodes = [];
  sections.forEach(([secSel, childSels]) => {
    const section = document.querySelector(secSel);
    if (!section) return;
    arm(section, childSels);
    nodes.push(section);
  });

  function watch(node) {
    const vh = window.innerHeight || 800;
    const tall = node.getBoundingClientRect().height > vh * 0.9;
    const options = phoneMotion
      ? tall
        ? { threshold: 0, rootMargin: "0px 0px -40% 0px" }
        : { threshold: 0.2, rootMargin: "0px 0px -8% 0px" }
      : { threshold: 0.2, rootMargin: "0px 0px -10% 0px" };
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        if (entry.target.classList.contains("why")) startCounts();
        io.unobserve(entry.target);
      });
    }, options);
    io.observe(node);
  }

  requestAnimationFrame(() => {
    document.documentElement.classList.add("motion-on");
    document.documentElement.classList.add("motion-ready");
    requestAnimationFrame(() => {
      nodes.forEach(watch);
    });
  });
}

// First-party aggregate counters. Keep source labels categorical and never send the URL.
function campaignSource(location, referrer) {
  const params = new URLSearchParams(location.search);
  const tag = (params.get("utm_source") || "").trim().toLowerCase();
  const aliases = { ig: "instagram", insta: "instagram", instagram: "instagram", fb: "facebook",
    facebook: "facebook", meta: "meta", tg: "telegram", telegram: "telegram", google: "google",
    yandex: "yandex", ya: "yandex", qr: "qr" };
  if (tag) return Object.hasOwn(aliases, tag) ? aliases[tag] : "other";
  let host = "";
  try { host = new URL(referrer).hostname; } catch {}
  if (/(^|\.)instagram\.com$/.test(host)) return "instagram";
  if (/(^|\.)facebook\.com$/.test(host)) return "facebook";
  if (/(^|\.)(t\.me|telegram\.org)$/.test(host)) return "telegram";
  if (/(^|\.)google\.(com|ru|uz)$/.test(host) || params.has("gclid")) return "google";
  if (/(^|\.)yandex\.(com|ru|uz)$/.test(host) || params.has("yclid")) return "yandex";
  if (params.has("fbclid")) return "meta";
  return host && host !== location.hostname ? "other" : "direct";
}

function setupCounts() {
  if (location.origin !== "https://surenmigorskiy-ui.github.io" ||
      !location.pathname.startsWith("/legenda-sergeli-landing/")) return;
  const source = campaignSource(location, document.referrer);
  function count(event, placement) {
    const action = {event, source, placement, language: document.documentElement.lang};
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({...action, club:"sergeli"});
    fetch("https://legenda-sergeli-metrics.justlaugh8192.chatgpt.site/v1/collect", {
      method:"POST", body: JSON.stringify(action), keepalive:true,
      credentials:"omit", referrerPolicy:"strict-origin", redirect:"error",
      headers:{"Content-Type":"text/plain;charset=UTF-8"}
    }).catch(() => {});
  }
  count("page_view","page");
  const card = document.getElementById("trial-month");
  if (card && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting && e.intersectionRatio >= 0.4)) {
        observer.disconnect();
        count("offer_view","trial-month");
      }
    },{threshold:0.4});
    observer.observe(card);
  }
  document.querySelectorAll("[data-set-lang]").forEach(btn => {
    btn.addEventListener("click", () => count("language_change","header"));
  });
  document.addEventListener("click", e => {
    const a = e.target.closest("a[href]");
    if (!a) return;
    const place = a.closest("[id]")?.id;
    if (a.protocol === "tel:") count("phone_click",place);
    else if (a.hostname === "t.me" && a.pathname === "/LegendaUZ_01_bot") count("telegram_click",place);
    else if (a.hostname === "www.instagram.com") count("instagram_click","contact");
    else if (a.hostname === "yandex.uz") count("map_click","contact");
  });
}
if (typeof location !== "undefined") setupCounts();
if (typeof window.addEventListener === "function") {
  window.addEventListener("pageshow", () => updateTrialStatus(document.documentElement.lang === "uz"));
  const checkDeadline = () => {
    const left = Date.parse("2027-02-01T00:00:00+05:00") - Date.now();
    if (left > 0) setTimeout(checkDeadline, Math.min(left, 86400000));
    else updateTrialStatus(document.documentElement.lang === "uz");
  };
  checkDeadline();
}
