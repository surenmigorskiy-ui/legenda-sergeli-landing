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
  "meta.title": "Test-drayv 299 000 soʻm — Legenda® Sergeli",
  "meta.description":
    "Legenda® Fitness Sergeli — Golden Life savdo markazi, Tursunzoda koʻchasi, 14. Test-drayv 299 000 soʻm, hammasi kiradi.",
  "menu.label": "Menyu",
  "lang.label": "Til",
  "nav.why": "Nega biz",
  "nav.activities": "Yoʻnalishlar",
  "nav.plans": "Obuna",
  "nav.about": "Klub haqida",
  "nav.contact": "Kontaktlar",
  "nav.call": "Qoʻngʻiroq: +998 78 555 75 55",
  "hero.alt": "Legenda®dagi mashgʻulotlar",
  "hero.title": "Oʻzingni<br />oʻzing <span class=\"accent\">qil</span>",
  "hero.lead":
    "Legenda<span class=\"tm\">®</span> Fitness Sergeli — kuch va xarakter tarbiyalanadigan joy",
  "hero.try": "Test-drayvni sinab koʻrish",
  "cta.try": "Test-drayv 299 000 soʻm — hammasi kiradi",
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
  "scheme.sub": "Klubning ikki qavati. Maydonlar — Legenda Sergeli sxemasidan.",
  "scheme.alt": "Legenda Sergeli klubining ikki qavatli sxemasi",
  "plans.title": "Obuna",
  "plan.kicker": "Yangi mehmonlar uchun",
  "plan.name": "Test-drayv",
  "plan.desc": "Klub formati — obuna. Hammasi kiradi.",
  "plans.shared": "Test-drayvga kiradi",
  "feat.1": "Umumiy va ayollar trenajyor zallari",
  "feat.2": "Guruh dasturlari",
  "feat.3": "Kardiozona va choʻzilish zonasi",
  "feat.4": "Yakka kurashlar zonasi",
  "feat.5": "Fin saunasi",
  "feat.6": "Turk hammomi",
  "feat.7": "Bolalar guruh dasturlari zali",
  "plan.later": "Test-drayvdan keyingi obuna narxi: aniqlanadi",
  "sub.kicker": "Toʻlov qanday ishlaydi",
  "sub.title": "Obuna,<br />klub kartasi emas",
  "sub.lead":
    "Klub kartasi — uzoq muddatga bir martalik xarid. Obuna boshqacha: kirish bir oyga, davom etishni oʻzingiz hal qilasiz.",
  "sub.give": "Nima beradi",
  "sub.b1": "Kirish oylik. Uzoq muddatni birdaniga toʻlash shart emas.",
  "sub.b2": "Standart tarifni toʻlovdan oldin aytishadi.",
  "sub.b3": "Bir martalik kirish badali — faqat sinovdan keyin qolsangiz.",
  "sub.b4": "Obunani toʻxtatsangiz, keyingi yechim oʻzi boshlanmaydi.",
  "sub.stop": "Qanday toʻxtatiladi",
  "sub.s1": "Keyingi yechimdan oldin klubga yozing: Telegram-botga yoki menejerga.",
  "sub.s2": "Obunani toʻxtatish kerakligini ayting.",
  "sub.s3": "Yangilanmaydi. Yangi yechim boʻlmaydi.",
  "sub.calm":
    "Ortiqcha pul yechilmaydi. Keyingi oy faqat obuna davom etsa toʻlanadi. Summalarni toʻlovdan oldin aytishadi.",
  "sub.gap": "Standart tarif va bir martalik kirish badali: aniqlanmoqda",
  "try.kicker": "Oddiy qilib",
  "try.title": "Avval<br />klubni sinang",
  "try.lead":
    "Test-drayv — bu mashq turi emas. Bu klubni kichik narxda sinab, u sizga mosmi, shuni tushunish.",
  "try.offer": "Test-drayv 299\u00A0000 soʻm — hammasi kiradi",
  "try.b1": "299\u00A0000 soʻm toʻlaysiz va klubdan foydalanasiz. Hammasi kiradi.",
  "try.b2": "Obunani darhol rasmiylashtirish shart emas.",
  "try.b3": "Klub mos kelsa, standart obunada qolasiz.",
  "try.b4": "Shu payt bir martalik kirish badalini toʻlaysiz.",
  "try.gap": "Standart tarif va kirish badali summasi: aniqlanmoqda",
  "help.title": "Test-drayvdan boshlang",
  "help.sub": "Telegramga yozing yoki qoʻngʻiroq qiling — Sergeli klubiga yozamiz",
  "promo.title": "Boshlang<br /><span class=\"accent\">test-drayv</span>dan",
  "promo.1": "Test-drayv 299 000 soʻm — hammasi kiradi",
  "promo.2": "Klubning ikki qavati: zallar, guruh mashgʻulotlari va bugʻxonalar",
  "about.alt": "Legenda® Sergeli klubiga kirish",
  "about.eyebrow": "Ertaga emas. Hozir.",
  "about.ctaTitle": "Legenda<span class=\"tm\">®</span> Sergeliga qoʻshiling",
  "about.ctaLead":
    "Test-drayv 299 000 soʻm — hammasi kiradi. Telegramda ariza qoldiring — klubga yozamiz.",
  "footer.title": "Kontaktlar",
  "footer.addr": "Toshkent, Tursunzoda koʻchasi, 14<br />TRC Golden Life",
  "footer.floor": "TRC qavati: aniqlanadi. Klub ichkarida ikki qavatni egallaydi.",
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
    ["#subscription", [".explain__kicker", ".section-title", ".explain__lead", ".explain__card", ".explain__calm", ".fact-gap"]],
    ["#testdrive", [".explain__kicker", ".section-title", ".explain__lead", ".explain__offer", ".features", ".fact-gap"]],
    [".plans", [".section-title", ".plan", ".plans__shared"]],
    [".help", [".help__title", ".help__sub", ".mini-card", ".help .cta-stack .btn"]],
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
