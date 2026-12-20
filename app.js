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
  "faq.map": "Xaritada koʻrish",
  "faq.whereA": "Tursunzoda koʻchasi, 14-uydagi Golden Life savdo markazining 5-qavatiga koʻtariling. Ish kunlari 07:00 dan 00:00 gacha, dam olish kunlari 09:00 dan 22:00 gacha ishlaymiz.",
  "faq.where": "Klub qayerda va qachon ochiq?",
  "faq.womenA": "Ha, ayollar uchun 200 m² maydonga ega alohida trenajyor zali bor. Undan foydalanish narxga kiradi.",
  "faq.women": "Ayollar uchun alohida zal bormi?",
  "faq.costA": "Odatiy tarif boʻyicha birinchi toʻlov 629 000 soʻm. Bu summaga oylik toʻlov 430 000 soʻm va bir martalik kirish badali 199 000 soʻm kiradi. Keyingi oylar uchun toʻlov 430 000 soʻm.",
  "faq.cost": "Obunaga oʻtish qancha turadi?",
  "faq.trialA": "Sinov oyi uchun 299 000 soʻm toʻlaysiz. Bu oyda kirish badali olinmaydi.",
  "faq.trial": "Birinchi oy uchun qancha toʻlayman?",
  "faq.title": "Koʻp beriladigan savollar",
  "close": "Yopish",
  "map.in": "Kattalashtirish",
  "map.out": "Kichraytirish",
  "map.enlarge": "Sxemani kattalashtirish",
  "gallery.next": "Keyingi",
  "gallery.back": "Oldingi",
  "nav.faq": "Savollar",
  "hero.price": "Sinov oyi 299 000 so‘m",
  "hero.location": "Sergeli · Golden Life · 5-qavat",
  "footer.data": "Tashriflar statistikasi",
  "sub.fee": "199 000 soʻm",
  "sub.once": "Kirish badali",
  "sub.rate": "430 000 soʻm",
  "sub.monthly": "Oylik toʻlov",
  "plan.deadline": "Oxirgi rasmiylashtirish kuni — 2027-yil 31-yanvar.",
  "hero.terms": "2027-yil 31-yanvargacha · Shartlar",
  "cta.rates": "Telegramda soʻrash",
  "sub.stopText": "Keyingi toʻlov yechilishidan oldin Telegram orqali menejerga yozib, obunani uzaytirmaslikni soʻrang.",
  "sub.stop": "Obunani qanday bekor qilish mumkin?",
  "plan.price": "299 000 soʻm",
  "meta.title": "Sinov oyi 299 000 soʻm — Legenda® Sergeli",
  "meta.description": "Legenda® Sergelida sinov oyi 299 000 soʻm. 2027-yil 31-yanvar kuni ham rasmiylashtirish mumkin. Golden Life savdo markazi, 5-qavat.",
  "menu.label": "Menyu",
  "lang.label": "Til",
  "nav.why": "Nega biz",
  "nav.activities": "Yoʻnalishlar",
  "nav.plans": "Narxlar",
  "nav.about": "Klub haqida",
  "nav.contact": "Kontaktlar",
  "nav.call": "Qoʻngʻiroq: +998 78 555 75 55",
  "hero.alt": "Legenda®dagi mashgʻulotlar",
  "hero.title": "O‘zingni<br />o‘zing <span class=\"accent\">yarat</span>",
  "hero.lead": "Trenajyor zallari, guruh mashgʻulotlari, sauna va hammom.",
  "hero.try": "Telegram orqali yozilish",
  "cta.try": "Telegram orqali yozilish",
  "cta.call": "Qo‘ng‘iroq qilish",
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
  "gallery.more": "Yandex Xaritalarda koʻproq rasmlar",
  "act.title": "Yoʻnalishlar va zonalar",
  "act.sub": "Legenda<span class=\"tm\">®</span> Sergeli fitnes-klubi — bu:",
  "act.1.alt": "Umumiy trenajyor zali",
  "act.1": "Kuch va kardio trenajyorlari bilan jihozlangan 650 m² umumiy zal",
  "act.2.alt": "Kardiozona",
  "act.2": "Klubning ikkinchi qavatidagi kardiozona",
  "act.3.alt": "Guruh dasturlari zali",
  "act.3": "Raqs va aerobikadan tortib kuch mashqlarigacha boʻlgan guruh mashgʻulotlari",
  "act.4.alt": "Yakka kurashlar zonasi",
  "act.4": "Yakka kurashlar zonasi — 150 m²",
  "act.5.alt": "Funksional trening anjomlari",
  "act.5": "Ogʻirlik va funksional trening uchun anjomlar",
  "act.6.alt": "Legenda Sergeli klubidagi gantellar",
  "act.6": "Ayollar uchun alohida trenajyor zali — 200 m²",
  "act.7.label": "Choʻzilish",
  "act.7.alt": "Choʻzilish zonasi",
  "act.7": "Ikkinchi qavatda choʻzilish uchun alohida zona",
  "act.8.alt": "Koʻzgu va balet dastgohi bilan jihozlangan studiya",
  "act.8": "Bolalar guruh dasturlari zali va bolalar kiyinish xonasi",
  "act.9.alt": "Trenajyorda yuklamani sozlash",
  "act.9": "Trener bilan individual mashgʻulotlar. Narxini alohida soʻrang.",
  "recovery.title": "Kiyinish va dam olish xonalari",
  "act.10.alt": "Klub kiyinish xonasidagi shkaflar",
  "act.10": "Erkaklar va ayollar kiyinish xonalarida shaxsiy shkaflar va fin saunasi bor.",
  "act.11.alt": "Kiyinish xonasidan dushga kirish",
  "act.11": "Mashgʻulotdan keyin dush qabul qilib, turk hammomida dam olishingiz mumkin.",
  "scheme.title": "Klub sxemasi",
  "scheme.sub": "Klub ikki qavatni egallaydi. Kirish Golden Life savdo markazining 5-qavatida.",
  "scheme.alt": "Legenda Sergeli klubining ikki qavatli sxemasi",
  "plans.title": "Sinov oyi",
  "plan.kicker": "Yangi mehmonlar uchun",
  "plan.name": "Kirish badalisiz",
  "plan.desc": "Klubda mashq qilib koʻring. Bir oydan keyin davom ettirishni oʻzingiz hal qilasiz.",
  "plans.shared": "Narxga nimalar kiradi?",
  "feat.1": "Umumiy va ayollar trenajyor zallari",
  "feat.2": "Guruh dasturlari",
  "feat.3": "Kardiozona va choʻzilish zonasi",
  "feat.4": "Yakka kurashlar zonasi",
  "feat.5": "Fin saunasi",
  "feat.6": "Turk hammomi",
  "feat.7": "Bolalar guruh dasturlari zali",
  "help.title": "Sinov oyidan keyin",
  "help.sub": "Davom etmoqchimisiz? Obunani rasmiylashtirganda bir marta kirish badalini toʻlaysiz. Keyingi oylarda faqat oylik toʻlov qoladi.",
  "about.alt": "Legenda® Sergeli klubiga kirish",
  "about.eyebrow": "Golden Life · 5-qavat",
  "about.ctaTitle": "Sizni Legenda<span class=\"tm\">®</span> Sergelida kutamiz",
  "about.ctaLead": "Birinchi tashrif vaqtini Telegram yoki telefon orqali tanlang.",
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
  document.querySelectorAll("[data-trial-only]").forEach(node => node.hidden = true);
  const expired = {
    "hero.price": ["", ""],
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

  const managerUrl = uz ? "https://t.me/legendafitness_sergeli_mng" : "https://t.me/m/AUF3nBioNTk6";
  document.querySelectorAll("[data-manager]").forEach(link => link.setAttribute("href", managerUrl));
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
// Open in the language of the ad, with manual switching still available.
const adLang = new URLSearchParams(location.search).get("lang");
applyLang(adLang === "uz" || adLang === "ru" ? adLang : initialLang);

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
    [".why", [".why-cell"]],
    [".activities", [".section-title", ".section-sub", ".slide"]],
    [".recovery", [".section-title", ".zone"]],
    [".scheme", [".section-title", ".section-sub", ".scheme__figure"]],
    [".plans", [".section-title", ".plan", ".plans__shared"]],
    [".help", [".help__title", ".help__sub", ".renewal", ".cta-stack .btn"]],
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
  let lastLanguage = document.documentElement.lang;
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
    btn.addEventListener("click", () => {
      if (lastLanguage !== document.documentElement.lang) {
        lastLanguage = document.documentElement.lang;
        count("language_change","header");
      }
    });
  });
  document.addEventListener("click", e => {
    const a = e.target.closest("a[href]");
    if (!a) return;
    const place = a.closest("[id]")?.id;
    if (a.protocol === "tel:") count("phone_click",place);
    else if (a.hostname === "t.me" && ["/legendafitness_sergeli_mng", "/m/AUF3nBioNTk6"].includes(a.pathname)) count("telegram_click",place);
    else if (a.hostname === "www.instagram.com") count("instagram_click","contact");
    else if (a.hostname === "yandex.uz" && !a.pathname.endsWith("/gallery/")) count("map_click","contact");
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

// Keep contact actions reachable while browsing long sections on a phone.
function enhanceLanding() {
  document.documentElement.classList.remove("no-js");
  const header = document.querySelector(".header");
  const bar = document.querySelector(".mobile-contact");
  const intro = document.querySelector(".hero__cta");
  const end = document.querySelector("#about");
  const inlineActions = Array.from(document.querySelectorAll("#trial-month .cta-stack, #subscription .cta-stack"));
  const slider = document.querySelector("#activitySlider");
  const nav = document.querySelector(".gallery-nav");
  const overlay = document.querySelector("#floorplan");
  const planLink = document.querySelector(".scheme-link");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const closeMenu = () => {
    drawer.classList.remove("is-open");
    menuBtn.setAttribute("aria-expanded", "false");
  };
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && drawer.classList.contains("is-open")) {
      closeMenu();
      menuBtn.focus();
    }
  });
  document.addEventListener("click", e => {
    if (drawer.classList.contains("is-open") && !drawer.contains(e.target) && !menuBtn.contains(e.target)) closeMenu();
  });
  header.addEventListener("focusout", e => {
    if (e.relatedTarget && !header.contains(e.relatedTarget)) closeMenu();
  });
  const updateBar = () => {
    const scrolled = window.scrollY > 44;
    header.classList.toggle("scrolled", scrolled);
    bar.hidden = desktopQuery.matches || intro.getBoundingClientRect().bottom > 72 ||
      end.getBoundingClientRect().top < window.innerHeight * .7 ||
      inlineActions.some(actions => {
        const bounds = actions.getBoundingClientRect();
        return bounds.top < window.innerHeight - 50 && bounds.bottom > 68;
      });
  };
  let queued = false;
  const onScroll = () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(() => { updateBar(); queued = false; });
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  window.addEventListener("pageshow", onScroll);
  updateBar();

  const items = Array.from(slider.children);
  const prev = nav.querySelector('[data-step="-1"]');
  const next = nav.querySelector('[data-step="1"]');
  const position = nav.querySelector(".gallery-index");
  const offset = i => items[i].offsetLeft - items[0].offsetLeft;
  function selectedIndex() {
    if (slider.scrollLeft > 1 && slider.scrollLeft + slider.clientWidth >= slider.scrollWidth - 2) return items.length - 1;
    return items.reduce((best, _, i) =>
      Math.abs(offset(i) - slider.scrollLeft) < Math.abs(offset(best) - slider.scrollLeft) ? i : best, 0);
  }
  function refreshGallery() {
    nav.hidden = desktopQuery.matches || slider.scrollWidth <= slider.clientWidth + 1;
    if (nav.hidden) return;
    const current = selectedIndex();
    prev.disabled = current === 0;
    next.disabled = current === items.length - 1;
    const text = (current + 1) + " / " + items.length;
    if (position.textContent !== text) position.textContent = text;
  }
  function move(step) {
    const target = Math.max(0, Math.min(items.length - 1, selectedIndex() + step));
    slider.scrollTo({left:offset(target), behavior:reduce.matches ? "instant" : "smooth"});
  }
  prev.addEventListener("click", () => move(-1));
  next.addEventListener("click", () => move(1));
  slider.addEventListener("keydown", e => {
    if (nav.hidden || !["ArrowLeft","ArrowRight"].includes(e.key)) return;
    e.preventDefault();
    move(e.key === "ArrowRight" ? 1 : -1);
  });
  slider.addEventListener("scroll", refreshGallery, {passive:true});
  window.addEventListener("resize", refreshGallery);
  refreshGallery();

  if (typeof overlay.showModal === "function") {
    const frame = overlay.querySelector(".floorplan-scroll");
    const image = frame.querySelector("img");
    const smaller = overlay.querySelector('[data-zoom="out"]');
    const larger = overlay.querySelector('[data-zoom="in"]');
    function resizePlan(requested) {
      const width = Math.min(2400, Math.max(frame.clientWidth, requested));
      const centerX = (frame.scrollLeft + frame.clientWidth / 2) / Math.max(1,image.offsetWidth);
      const centerY = (frame.scrollTop + frame.clientHeight / 2) / Math.max(1,image.offsetHeight);
      image.style.width = width + "px";
      frame.scrollLeft = centerX * width - frame.clientWidth / 2;
      frame.scrollTop = centerY * image.offsetHeight - frame.clientHeight / 2;
      smaller.disabled = width <= frame.clientWidth;
      larger.disabled = width >= 2400;
    }
    planLink.addEventListener("click", e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      overlay.showModal();
      resizePlan(frame.clientWidth);
      frame.scrollTo(0,0);
    });
    smaller.addEventListener("click", () => resizePlan(image.offsetWidth / 1.5));
    larger.addEventListener("click", () => resizePlan(image.offsetWidth * 1.5));
    overlay.querySelector("[data-close]").addEventListener("click", () => overlay.close());
    overlay.addEventListener("click", e => { if (e.target === overlay) overlay.close(); });
  }
}
if (typeof window.addEventListener === "function") enhanceLanding();
