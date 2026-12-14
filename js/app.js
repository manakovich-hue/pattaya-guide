/* Pattaya Guide — app */
(function () {
  "use strict";

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var T = {
    tab: {
      home: { ru: "Главная", en: "Home" },
      events: { ru: "События", en: "Events" },
      places: { ru: "Места", en: "Places" },
      transport: { ru: "Транспорт", en: "Getting around" },
      more: { ru: "Ещё", en: "More" }
    },
    search: { ru: "Поиск", en: "Search" },
    cancel: { ru: "Отмена", en: "Cancel" },
    saved: { ru: "Избранное", en: "Saved" },
    save: { ru: "В избранное", en: "Save" },
    apply: { ru: "Открыть в Apple Maps", en: "Open in Apple Maps" },
    google: { ru: "Google Maps", en: "Google Maps" },
    share: { ru: "Поделиться", en: "Share" },
    updated: { ru: "Обновлено", en: "Updated" },
    noresults: { ru: "Ничего не найдено", en: "Nothing found" },
    back: { ru: "Назад", en: "Back" }
  };

  var CATS = [
    { id: "beaches", key: "beaches", icon: "🏖", title: { ru: "Пляжи", en: "Beaches" }, sub: { ru: "Город, Джомтьен, Пратамнак", en: "Town, Jomtien, Pratamnak" } },
    { id: "islands", key: "islands", icon: "🏝", title: { ru: "Острова", en: "Islands" }, sub: { ru: "Ко Лан, Ко Сак, Ко Си Чанг", en: "Koh Larn, Koh Sak, Koh Si Chang" } },
    { id: "markets", key: "markets", icon: "🛒", title: { ru: "Рынки", en: "Markets" }, sub: { ru: "Ночные, рыбные, плавучий", en: "Night, fish, floating" } },
    { id: "food", key: "food", icon: "🍜", title: { ru: "Еда", en: "Food" }, sub: { ru: "Рестораны и забегаловки", en: "Restaurants & street food" } },
    { id: "malls", key: "malls", icon: "🛍", title: { ru: "Торговые центры", en: "Shopping malls" }, sub: { ru: "Central, Terminal 21, outlet", en: "Central, Terminal 21, outlet" } },
    { id: "sights", key: "sights", icon: "🏛", title: { ru: "Достопримечательности", en: "Sights" }, sub: { ru: "Храмы, парки, шоу", en: "Temples, parks, shows" } }
  ];

  var MONTHS = [
    { id: "jan", ru: "Январь", en: "January" },
    { id: "feb", ru: "Февраль", en: "February" },
    { id: "mar", ru: "Март", en: "March" },
    { id: "apr", ru: "Апрель", en: "April" },
    { id: "may", ru: "Май", en: "May" },
    { id: "jun", ru: "Июнь", en: "June" },
    { id: "jul", ru: "Июль", en: "July" },
    { id: "aug", ru: "Август", en: "August" },
    { id: "sep", ru: "Сентябрь", en: "September" },
    { id: "oct", ru: "Октябрь", en: "October" },
    { id: "nov", ru: "Ноябрь", en: "November" },
    { id: "dec", ru: "Декабрь", en: "December" }
  ];

  function bangkokMonth() {
    try {
      var s = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Bangkok", month: "numeric" }).format(new Date());
      return Number(s) - 1;
    } catch (e) { return new Date().getMonth(); }
  }

  function seasonNow() {
    var m = bangkokMonth();
    if (m === 10 || m === 11 || m === 0 || m === 1) return "high";
    if (m >= 2 && m <= 4) return "hot";
    return "low";
  }

  var DEFAULT_RATES = {
    base: "THB", RUB: 2.438, USD: 0.02945, EUR: 0.02729, GBP: 0.02278,
    CNY: 0.197, ILS: 0.0978, AUD: 0.04513, JPY: 4.753, KRW: 39.05
  };

  /* Popular currencies for the home-page calculator (order = priority). */
  var CURRENCIES = [
    { code: "RUB", sym: "₽", dec: 0, name: { ru: "Российский рубль", en: "Russian ruble" } },
    { code: "USD", sym: "$", dec: 1, name: { ru: "Доллар США", en: "US dollar" } },
    { code: "EUR", sym: "€", dec: 1, name: { ru: "Евро", en: "Euro" } },
    { code: "GBP", sym: "£", dec: 1, name: { ru: "Фунт стерлингов", en: "British pound" } },
    { code: "CNY", sym: "¥", dec: 1, name: { ru: "Китайский юань", en: "Chinese yuan" } },
    { code: "ILS", sym: "₪", dec: 1, name: { ru: "Израильский шекель", en: "Israeli shekel" } },
    { code: "AUD", sym: "A$", dec: 1, name: { ru: "Австралийский доллар", en: "Australian dollar" } },
    { code: "JPY", sym: "¥", dec: 0, name: { ru: "Японская иена", en: "Japanese yen" } },
    { code: "KRW", sym: "₩", dec: 0, name: { ru: "Вона Южной Кореи", en: "South Korean won" } }
  ];

  function curByCode(code) {
    for (var i = 0; i < CURRENCIES.length; i++) if (CURRENCIES[i].code === code) return CURRENCIES[i];
    return CURRENCIES[0];
  }

  var DEFAULT_PRICES = [
    { id: "bahtbus", name: { ru: "Бас (сонгтэу) по городу", en: "Baht bus in town" }, value: { ru: "10–20 THB", en: "10–20 THB" }, asOf: "2026-12" },
    { id: "moto", name: { ru: "Мотобайк-такси, короткая поездка", en: "Motorbike taxi, short hop" }, value: { ru: "20–50 THB", en: "20–50 THB" }, asOf: "2026-12" },
    { id: "grab", name: { ru: "Grab/Bolt по городу", en: "Grab/Bolt across town" }, value: { ru: "60–150 THB", en: "60–150 THB" }, asOf: "2026-12" },
    { id: "ferry", name: { ru: "Паром до Ко Лан", en: "Ferry to Koh Larn" }, value: { ru: "30 THB", en: "30 THB" }, asOf: "2026-12" },
    { id: "speedboat", name: { ru: "Скоростная лодка до Ко Лан", en: "Speedboat to Koh Larn" }, value: { ru: "150–300 THB", en: "150–300 THB" }, asOf: "2026-12" },
    { id: "airport-bus", name: { ru: "Автобус Суварнабхуми → Паттайя", en: "Suvarnabhumi → Pattaya bus" }, value: { ru: "135–158 THB", en: "135–158 THB" }, asOf: "2026-12" },
    { id: "sunbed", name: { ru: "Лежак на пляже", en: "Beach sunbed" }, value: { ru: "100 THB/день", en: "100 THB/day" }, asOf: "2026-12" },
    { id: "massage", name: { ru: "Тайский массаж, 1 час", en: "Thai massage, 1 hour" }, value: { ru: "300–400 THB", en: "300–400 THB" }, asOf: "2026-12" },
    { id: "padthai", name: { ru: "Пад Тай на улице", en: "Street pad Thai" }, value: { ru: "50–80 THB", en: "50–80 THB" }, asOf: "2026-12" },
    { id: "beer", name: { ru: "Пиво Chang 0,62 л в 7-Eleven", en: "Chang beer 620 ml at 7-Eleven" }, value: { ru: "75–85 THB", en: "75–85 THB" }, asOf: "2026-12" },
    { id: "atm", name: { ru: "Комиссия банкомата", en: "ATM fee" }, value: { ru: "220 THB", en: "220 THB" }, asOf: "2026-12" },
    { id: "bike", name: { ru: "Аренда байка", en: "Motorbike rental" }, value: { ru: "250–350 THB/день", en: "250–350 THB/day" }, asOf: "2026-12" },
    { id: "truth", name: { ru: "Sanctuary of Truth", en: "Sanctuary of Truth" }, value: { ru: "500 THB", en: "500 THB" }, asOf: "2026-12" },
    { id: "nongnooch", name: { ru: "Nong Nooch Garden", en: "Nong Nooch Garden" }, value: { ru: "600–800 THB", en: "600–800 THB" }, asOf: "2026-12" },
    { id: "cabaret", name: { ru: "Шоу Tiffany's / Alcazar", en: "Tiffany's / Alcazar show" }, value: { ru: "800–1 200 THB", en: "800–1,200 THB" }, asOf: "2026-12" }
  ];

  var state = {
    lang: (localStorage.getItem("pg.lang") || "ru"),
    route: { name: "home", cat: null, id: null },
    fav: [],
    live: null,
    liveStatus: "idle",
    placesCat: "beaches",
    eventMonth: "all",
    airHub: "bkk",
    phraseCat: "all",
    calcCur: (localStorage.getItem("pg.calcCur") || "RUB"),
    news: null,
    newsStatus: "idle",
    newsFilter: "all"
  };

  try { state.fav = JSON.parse(localStorage.getItem("pg.fav") || "[]"); } catch (e) { state.fav = []; }
  try { state.live = JSON.parse(localStorage.getItem("pg.live") || "null"); } catch (e) { state.live = null; }
  try { state.news = JSON.parse(localStorage.getItem("pg.news") || "null"); } catch (e) { state.news = null; }

  function L(o) {
    if (o == null) return "";
    if (typeof o === "string") return o;
    return o[state.lang] || o.ru || o.en || "";
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function store() {
    localStorage.setItem("pg.lang", state.lang);
    localStorage.setItem("pg.fav", JSON.stringify(state.fav));
  }

  /* ---------- data ---------- */
  function D() {
    var g1 = window.GUIDE || {};
    var g2 = window.GUIDE2 || {};
    var g5 = window.GUIDE5 || {};
    var live = state.live;
    var events = (live && Array.isArray(live.events) && live.events.length) ? live.events : (g1.events || []);
    return {
      events: events,
      beaches: g1.beaches || [],
      islands: g1.islands || [],
      markets: g2.markets || [],
      food: (window.GUIDE4 && window.GUIDE4.food) || [],
      dishes: (window.GUIDE4 && window.GUIDE4.dishes) || [],
      malls: g2.malls || [],
      sights: g2.sights || [],
      transport: g2.transport || [],
      info: g2.info || [],
      phrases: (g5.phrases && g5.phrases.length) ? g5.phrases : (g2.phrases || []),
      phraseGroups: g5.phraseGroups || [],
      itineraries: g2.itineraries || [],
      budget: g2.budget || [],
      weather: g1.weather || [],
      climate: g1.climate || [],
      prices: (live && Array.isArray(live.prices) && live.prices.length) ? live.prices : DEFAULT_PRICES
    };
  }

  function rates() {
    var r = (state.live && state.live.rates) || {};
    var out = {};
    CURRENCIES.forEach(function (c) {
      var v = Number(r[c.code]);
      out[c.code] = v > 0 ? v : DEFAULT_RATES[c.code];
    });
    return out;
  }

  function thbPer(code) {
    var r = rates();
    var v = Number(r[code]);
    return v > 0 ? 1 / v : 0;
  }

  function fmtNum(n, dec) {
    dec = dec == null ? 0 : dec;
    return Number(n).toLocaleString(state.lang === "ru" ? "ru-RU" : "en-GB", {
      minimumFractionDigits: dec,
      maximumFractionDigits: dec
    });
  }

  /** 1000 THB → "2 438 ₽" for the chosen currency. */
  function calcAmount(code, thb) {
    var c = curByCode(code);
    var r = rates();
    return fmtNum(thb * (r[code] || 0), c.dec) + " " + c.sym;
  }

  function catById(id) {
    for (var i = 0; i < CATS.length; i++) if (CATS[i].id === id) return CATS[i];
    var extra = {
      events: { id: "events", icon: "🎉", title: { ru: "События", en: "Events" } },
      transport: { id: "transport", icon: "🚐", title: { ru: "Транспорт", en: "Getting around" } },
      info: { id: "info", icon: "ℹ️", title: { ru: "Полезное", en: "Practical info" } },
      faq: { id: "faq", icon: "❓", title: { ru: "Вопросы", en: "FAQ" } }
    };
    return extra[id] || null;
  }

  /* ---------- photos ---------- */
  var PHOTO_CAT = {
    beaches: "images/jomtien.jpg",
    islands: "images/koh-larn.jpg",
    markets: "images/market.jpg",
    food: "images/food.jpg",
    malls: "images/mall.jpg",
    sights: "images/skyline.jpg",
    events: "images/walking.jpg",
    transport: "images/transport.jpg",
    info: "images/walking.jpg",
    faq: "images/skyline.jpg",
    budget: "images/skyline.jpg",
    climate: "images/jomtien.jpg",
    news: "images/news.svg",
    tdac: "images/tdac.svg",
    itinerary: "images/hero.jpg",
    airport: "images/airport.svg",
    money: "images/money.svg"
  };
  var PHOTO_RULES = [
    [/larn|tawaen|samae|koh-sak|island/, "images/koh-larn.jpg"],
    [/floating/, "images/floating.jpg"],
    [/walking/, "images/walking.jpg"],
    [/sanctuary|truth|wat/i, "images/temple.jpg"],
    [/terminal|central|festival|mall|outlet|mike|harbor/i, "images/mall.jpg"],
    [/jomtien|beach/, "images/jomtien.jpg"],
    [/market|thepprasit|buakhao|night-?bazaar/, "images/market.jpg"],
    [/seafood|sky-gallery|mermaid|glass-house|rimpa|pier21|pad-?thai|dish/, "images/food.jpg"],
    [/songthaew|baht|bus|taxi|grab|ferry|boat|speedboat|airport/, "images/transport.jpg"],
    [/firework|countdown|new-year|nye|songkran|festival|concert/, "images/events.jpg"]
  ];

  function photoFor(catId, itemId) {
    var id = String(itemId || "");
    for (var i = 0; i < PHOTO_RULES.length; i++) if (PHOTO_RULES[i][0].test(id)) return PHOTO_RULES[i][1];
    return PHOTO_CAT[catId] || "images/skyline.jpg";
  }

  function findItem(catId, itemId) {
    if (catId === "faq") {
      var f = (window.GUIDE3 && window.GUIDE3.faq) || [];
      for (var j = 0; j < f.length; j++) if (String(j) === String(itemId)) return f[j];
      return null;
    }
    var list = D()[catId] || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === itemId) return list[i];
    return null;
  }

  function allItems() {
    var d = D(), out = [];
    CATS.forEach(function (c) {
      (d[c.key] || []).forEach(function (it) { out.push({ cat: c, item: it }); });
    });
    return out;
  }

  function isFav(key) { return state.fav.indexOf(key) !== -1; }
  function toggleFav(key) {
    var i = state.fav.indexOf(key);
    if (i === -1) state.fav.push(key); else state.fav.splice(i, 1);
    store();
  }

  /* ---------- formatting ---------- */
  var WD = { ru: ["вс", "пн", "вт", "ср", "чт", "пт", "сб"], en: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] };
  var MON = { ru: ["янв", "фев", "мар", "апр", "мая", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"], en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] };

  function fmtDate(iso) {
    var d = new Date(iso + "T00:00:00+07:00");
    return WD[state.lang][d.getUTCDay() === 0 ? 0 : d.getUTCDay()] + ", " + d.getUTCDate() + " " + MON[state.lang][d.getUTCMonth()];
  }

  function fmtIso(iso) {
    if (!iso) return "—";
    var d = new Date(iso);
    if (isNaN(d)) return iso;
    var dd = String(d.getDate()).padStart(2, "0");
    var mm = String(d.getMonth() + 1).padStart(2, "0");
    return dd + "." + mm + "." + d.getFullYear();
  }

  function plural(n, one, few, many) {
    var n10 = n % 10, n100 = n % 100;
    if (n10 === 1 && n100 !== 11) return one;
    if (n10 >= 2 && n10 <= 4 && (n100 < 10 || n100 >= 20)) return few;
    return many;
  }

  function weatherEmoji(code) {
    code = Number(code);
    if (code === 0) return "☀️";
    if (code <= 2) return "🌤";
    if (code === 3) return "☁️";
    if (code === 45 || code === 48) return "🌫";
    if (code >= 51 && code <= 57) return "🌦";
    if (code >= 61 && code <= 67) return "🌧";
    if (code >= 80 && code <= 82) return "🌦";
    if (code >= 95) return "⛈";
    return "🌤";
  }

  function toast(msg, label, onClick) {
    var t = $("#toast");
    if (!t) return;
    t.innerHTML = "<span>" + esc(msg) + "</span>" + (label
      ? ' <button class="toast-act" id="toastAct">' + esc(label) + "</button>"
      : "");
    var act = $("#toastAct");
    if (act && onClick) act.addEventListener("click", function () {
      t.classList.remove("show");
      onClick();
    });
    t.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { t.classList.remove("show"); }, onClick ? 9000 : 2600);
  }

  /* ---------- live data ---------- */
  function applyLive(j) {
    if (!j || typeof j !== "object") return false;
    state.live = j;
    localStorage.setItem("pg.live", JSON.stringify(j));
    return true;
  }

  function fetchJson(url) {
    var opts = { cache: "no-store" };
    if (typeof AbortSignal !== "undefined" && AbortSignal.timeout) opts.signal = AbortSignal.timeout(14000);
    return fetch(url, opts).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    });
  }

  function mergeRates(j) {
    var table = j && j.rates;
    if (!table || typeof table !== "object") return false;
    var codes = CURRENCIES.map(function (c) { return c.code; }), next = {}, any = false;
    codes.forEach(function (code) {
      var v = Number(table[code]);
      if (Number.isFinite(v) && v > 0) { next[code] = v; any = true; }
    });
    if (!any) return false;
    state.live = state.live || {};
    state.live.rates = Object.assign({}, state.live.rates || {}, next, {
      base: "THB",
      updatedAt: new Date().toISOString()
    });
    state.live.updatedAt = new Date().toISOString();
    localStorage.setItem("pg.live", JSON.stringify(state.live));
    localStorage.setItem("pg.ratesAt", String(Date.now()));
    return true;
  }

  function mergeWeather(j) {
    var daily = j && j.daily;
    if (!daily || !Array.isArray(daily.time) || !daily.time.length) return false;
    var days = [];
    for (var i = 0; i < daily.time.length; i++) {
      var date = String(daily.time[i] || "").slice(0, 10);
      var tmax = Number(daily.temperature_2m_max && daily.temperature_2m_max[i]);
      var tmin = Number(daily.temperature_2m_min && daily.temperature_2m_min[i]);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(tmax) || !Number.isFinite(tmin)) continue;
      days.push({
        date: date,
        code: Number(daily.weather_code && daily.weather_code[i]) || 0,
        tmax: Math.round(tmax),
        tmin: Math.round(tmin),
        rain: Math.max(0, Math.round(Number(daily.precipitation_sum && daily.precipitation_sum[i]) || 0))
      });
    }
    if (!days.length) return false;
    state.live = state.live || {};
    state.live.weather = { lat: 12.9236, lon: 100.8825, daily: days };
    state.live.updatedAt = new Date().toISOString();
    localStorage.setItem("pg.live", JSON.stringify(state.live));
    localStorage.setItem("pg.wxAt", String(Date.now()));
    return true;
  }

  function directRefresh(force) {
    var jobs = [];
    var now = Date.now();
    var ratesAt = Number(localStorage.getItem("pg.ratesAt") || 0);
    var wxAt = Number(localStorage.getItem("pg.wxAt") || 0);

    jobs.push(
      fetchJson("https://open.er-api.com/v6/latest/THB")
        .then(mergeRates)
        .catch(function () { return false; })
    );
    if (force || now - wxAt > 3 * 3600 * 1000) {
      jobs.push(
        fetchJson("https://api.open-meteo.com/v1/forecast?latitude=12.9236&longitude=100.8825" +
          "&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum&timezone=Asia%2FBangkok")
          .then(mergeWeather)
          .catch(function () { return false; })
      );
    }
    return Promise.all(jobs);
  }

  function loadLive(manual) {
    if (manual) toast(state.lang === "ru" ? "Обновляю…" : "Refreshing…");
    var url = "data/live.json?ts=" + Date.now();
    fetchJson(url)
      .then(function (j) { applyLive(j); return true; })
      .catch(function () { return false; })
      .then(function (baseOk) {
        return directRefresh(manual).then(function (results) {
          var any = baseOk || results.some(function (x) { return x; });
          state.liveStatus = any ? "ok" : "offline";
          localStorage.setItem("pg.liveAt", String(Date.now()));
          if (manual) {
            toast(any
              ? (state.lang === "ru" ? "Курс и погода обновлены" : "Rates and weather updated")
              : (state.lang === "ru" ? "Нет связи — показываю сохранённые данные" : "Offline — showing saved data"));
          }
          var y = window.scrollY || 0;
          render(true);
          requestAnimationFrame(function () { window.scrollTo(0, y); });
        });
      });
  }

  /* ---------- news ---------- */
  var NEWS_FILTERS = [
    { id: "all", label: { ru: "Всё", en: "All" } },
    { id: "pattaya", label: { ru: "Паттайя", en: "Pattaya" } },
    { id: "official", label: { ru: "Официально", en: "Official" } },
    { id: "tourism", label: { ru: "Туризм", en: "Tourism" } },
    { id: "event", label: { ru: "События", en: "Events" } },
    { id: "visa", label: { ru: "Визы", en: "Visas" } },
    { id: "transport", label: { ru: "Транспорт", en: "Transport" } }
  ];

  function newsItems() {
    var n = state.news;
    if (!n || !Array.isArray(n.items)) return [];
    return n.items.filter(function (i) {
      return i && i.title && (i.title[state.lang] || i.title.ru || i.title.en);
    });
  }

  function newsSource(id) {
    var list = (state.news && state.news.sources) || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return null;
  }

  function newsSourceLabel(item) {
    var src = newsSource(item.source);
    if (!src) return state.lang === "ru" ? "Источник" : "Source";
    return L(src.short || src.name || {});
  }

  function applyNews(json) {
    if (!json || !Array.isArray(json.items)) return false;
    state.news = json;
    try {
      localStorage.setItem("pg.news", JSON.stringify(json));
      localStorage.setItem("pg.newsAt", String(Date.now()));
    } catch (e) {}
    return true;
  }

  function loadNews() {
    return fetchJson("data/news.json?ts=" + Date.now())
      .then(function (json) {
        var ok = applyNews(json);
        state.newsStatus = ok ? "ok" : "offline";
        return ok;
      })
      .catch(function () {
        state.newsStatus = "offline";
        return false;
      })
      .then(function (ok) {
        if (state.route.name === "home" || state.route.name === "news") {
          var y = window.scrollY || 0;
          render(true);
          requestAnimationFrame(function () { window.scrollTo(0, y); });
        }
        return ok;
      });
  }

  function newsTime(iso) {
    var t = Date.parse(iso);
    if (!isFinite(t)) return "";
    var ru = state.lang === "ru";
    var diff = Math.max(0, Date.now() - t);
    var min = Math.round(diff / 60000);
    if (min < 2) return ru ? "только что" : "just now";
    if (min < 60) return ru ? min + " мин назад" : min + " min ago";
    var h = Math.round(min / 60);
    if (h < 24) return ru ? h + " ч назад" : h + " h ago";
    var d = Math.round(h / 24);
    if (d === 1) return ru ? "вчера" : "yesterday";
    if (d < 7) return ru ? d + " " + plural(d, "день", "дня", "дней") + " назад" : d + " days ago";
    var dt = new Date(t);
    return dt.getDate() + " " + MON[state.lang][dt.getMonth()];
  }

  function newsTags(item) {
    var out = "";
    if (item.official) out += '<span class="ntag off">✓ ' + (state.lang === "ru" ? "официально" : "official") + "</span>";
    if ((item.tags || []).indexOf("pattaya") !== -1 && item.source !== "pattaya-city") {
      out += '<span class="ntag">' + (state.lang === "ru" ? "Паттайя" : "Pattaya") + "</span>";
    }
    return out;
  }

  function newsCard(item, i) {
    var img = item.image
      ? '<div class="nc-img" style="background-image:url(' + esc(item.image) + ')" aria-hidden="true"></div>'
      : "";
    var sum = L(item.summary);
    var html = '<article class="news-card' + (img ? " has-img" : "") + '" style="--i:' + i + '">' + img;
    html += '<div class="nc-body">';
    html += '<div class="nc-top"><span class="nc-src">' + esc(newsSourceLabel(item)) + "</span>" + newsTags(item) +
      '<span class="nc-time">' + esc(newsTime(item.date)) + "</span></div>";
    html += "<h3>" + esc(L(item.title)) + "</h3>";
    if (sum) html += '<p class="nc-sum">' + esc(sum) + "</p>";
    html += '<a class="nc-link" href="' + esc(item.link) + '" target="_blank" rel="noopener">' +
      (state.lang === "ru" ? "Читать в источнике" : "Read at source") + " ↗</a>";
    html += "</div></article>";
    return html;
  }

  function viewNews() {
    var items = newsItems();
    var html = bannerHtml("news", "📰",
      state.lang === "ru" ? "Новости Таиланда" : "Thailand news",
      state.lang === "ru" ? "официальные источники · перевод RU/EN" : "official sources · RU/EN translation");

    var flt = state.newsFilter;
    var list = items.filter(function (it) {
      if (flt === "all") return true;
      if (flt === "official") return !!it.official;
      return (it.tags || []).indexOf(flt) !== -1;
    });

    var upd = state.news && state.news.updatedAt
      ? (state.lang === "ru" ? "обновлено " : "updated ") + newsTime(state.news.updatedAt)
      : (state.lang === "ru" ? "загрузка…" : "loading…");
    html += '<div class="news-meta"><span class="live-pill"><i></i>' + esc(upd) + "</span>" +
      '<span class="news-count">' + items.length + " " + (state.lang === "ru" ? plural(items.length, "новость", "новости", "новостей") : (items.length === 1 ? "story" : "stories")) + "</span></div>";

    html += '<div class="chips">';
    NEWS_FILTERS.forEach(function (f) {
      var count = f.id === "all" ? items.length : items.filter(function (it) {
        return f.id === "official" ? !!it.official : (it.tags || []).indexOf(f.id) !== -1;
      }).length;
      if (f.id !== "all" && !count) return;
      html += '<button class="chip' + (flt === f.id ? " on" : "") + '" data-news="' + f.id + '">' +
        esc(L(f.label)) + ' <b class="chipn">' + count + "</b></button>";
    });
    html += "</div>";

    if (!items.length) {
      html += '<div class="empty">' + (state.lang === "ru"
        ? "Лента загружается. Если связи нет — покажем последние сохранённые новости."
        : "The feed is loading. Offline, the last saved stories are shown.") + "</div>";
    } else if (!list.length) {
      html += '<div class="empty">' + (state.lang === "ru" ? "В этой рубрике пока пусто." : "Nothing in this category yet.") + "</div>";
    } else {
      html += '<div class="news-list">';
      list.forEach(function (item, i) { html += newsCard(item, i); });
      html += "</div>";
    }

    html += '<p class="notice" style="margin-top:14px">' + (state.lang === "ru"
      ? "Заголовки переведены автоматически, поэтому возможны неточности — оригинал всегда по ссылке в источнике. Лента обновляется раз в сутки из официальных каналов: мэрия Паттайи (pattaya.go.th), Туристическое управление Таиланда (TAT), а также Khaosod English, The Thaiger и Bangkok Post."
      : "Headlines are machine-translated, so small inaccuracies are possible — the original is always one tap away. The feed updates daily from official channels: Pattaya City Hall (pattaya.go.th), the Tourism Authority of Thailand (TAT), plus Khaosod English, The Thaiger and Bangkok Post.") + "</p>";
    return html;
  }

  function homeNews() {
    var items = newsItems();
    var html = '<section class="section news-home">';
    html += '<div class="section-head"><h2>' + (state.lang === "ru" ? "Новости Таиланда" : "Thailand news") +
      '</h2><a class="seeall" href="#/news">' + (state.lang === "ru" ? "Все" : "All") + " →</a></div>";
    if (!items.length) {
      html += '<div class="news-skel"><i></i><i></i><i></i></div>';
      return html + "</section>";
    }
    html += '<div class="nrows">';
    items.slice(0, 3).forEach(function (it) {
      html += '<a class="nrow" href="' + esc(it.link) + '" target="_blank" rel="noopener">' +
        '<span class="nrow-top"><span class="nc-src">' + esc(newsSourceLabel(it)) + "</span>" +
        (it.official ? '<span class="ntag off">✓</span>' : "") +
        '<span class="nc-time">' + esc(newsTime(it.date)) + "</span></span>" +
        '<span class="nrow-t">' + esc(L(it.title)) + "</span>" +
        '<span class="nrow-a">↗</span></a>';
    });
    html += "</div></section>";
    return html;
  }

  function fmtAsOf(s) {
    if (!s) return "";
    var m = /^(\d{4})-(\d{2})$/.exec(String(s));
    if (!m) return String(s);
    var arr = state.lang === "ru"
      ? ["янв", "фев", "мар", "апр", "мая", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"]
      : ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return arr[Number(m[2]) - 1] + " " + m[1];
  }

  function metaRow(l, v) {
    var phone = /^[+()\d\s-]{6,}$/.test(String(v).trim());
    var val = phone
      ? '<a href="tel:' + v.replace(/[^\d+]/g, "") + '">' + esc(v) + "</a>"
      : esc(v);
    return '<div class="row"><span class="l">' + esc(l) + '</span><span class="v">' + val + "</span></div>";
  }

  function itemCard(item, catId, opts) {
    opts = opts || {};
    var key = catId + ":" + item.id;
    var fav = isFav(key);
    var html = '<article class="card' + (opts.photo ? " has-photo" : "") + '" data-key="' + esc(key) + '">';
    if (opts.photo) {
      html += '<div class="card-photo" style="background-image:url(' + photoFor(catId, item.id) + ')"></div>';
    }
    html += '<div class="card-head"><div style="flex:1;min-width:0">';
    if (item.date) html += '<div class="date">' + esc(L(item.date)) + "</div>";
    html += "<h3>" + esc(L(item.name)) + "</h3>";
    if (item.badge) html += '<span class="badge">' + esc(L(item.badge)) + "</span>";
    html += "</div>";
    html += '<button class="favbtn' + (fav ? " on" : "") + '" data-fav="' + esc(key) + '" aria-label="' + esc(L(T.save)) + '">' + (fav ? "★" : "☆") + "</button>";
    html += "</div>";
    if (item.desc) html += '<p class="desc">' + esc(L(item.desc)) + "</p>";
    if (item.meta && item.meta.length) {
      html += '<div class="meta">';
      item.meta.forEach(function (m) { html += metaRow(L(m.l), L(m.v)); });
      html += "</div>";
    }
    if (item.tip) html += '<div class="tip">💡 ' + esc(L(item.tip)) + "</div>";
    if (item.map) {
      html += '<div class="actions">';
      html += '<a class="btn" target="_blank" rel="noopener" href="https://maps.apple.com/?q=' + encodeURIComponent(item.map) + '">🗺 ' + esc(L(T.apply)) + "</a>";
      html += '<a class="btn ghost" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(item.map) + '">' + esc(L(T.google)) + "</a>";
      html += "</div>";
    }
    html += "</article>";
    return html;
  }

  function compactCard(item, catId) {
    var key = catId + ":" + item.id;
    var fav = isFav(key);
    return '<article class="card" data-key="' + esc(key) + '">' +
      '<div class="card-head"><div style="flex:1;min-width:0"><h3>' + esc(L(item.name)) + "</h3>" +
      (item.badge ? '<span class="badge">' + esc(L(item.badge)) + "</span>" : "") +
      '</div><button class="favbtn' + (fav ? " on" : "") + '" data-fav="' + esc(key) + '">' + (fav ? "★" : "☆") + "</button></div>" +
      (item.desc ? '<p class="desc">' + esc(L(item.desc)) + "</p>" : "") +
      "</article>";
  }

  /* ---------- views ---------- */
  function viewHome() {
    var d = D();
    var r = rates();
    var now = new Date();
    var locale = state.lang === "ru" ? "ru-RU" : "en-GB";
    var timeStr = new Intl.DateTimeFormat(locale, {
      timeZone: "Asia/Bangkok", hour: "2-digit", minute: "2-digit"
    }).format(now);
    var dateStr = new Intl.DateTimeFormat(locale, {
      timeZone: "Asia/Bangkok", weekday: "short", day: "numeric", month: "short"
    }).format(now);

    var musts = d.events.filter(function (e) { return e.tag === "must"; }).slice(0, 2);
    var picks = [];
    ["islands", "beaches", "sights"].forEach(function (k) {
      (d[k] || []).forEach(function (i) { if (i.tag === "must") picks.push({ cat: k, item: i }); });
    });
    picks = picks.slice(0, 4);

    var html = "";

    var slides = ["images/hero.jpg", "images/koh-larn.jpg", "images/walking.jpg", "images/skyline.jpg"];
    var curMonth = bangkokMonth();
    var cl = (d.climate && d.climate[curMonth]) || null;
    var sn = seasonNow();
    var seasonLabel = sn === "high"
      ? (state.lang === "ru" ? "высокий сезон" : "high season")
      : sn === "hot"
        ? (state.lang === "ru" ? "жаркий сезон" : "hot season")
        : (state.lang === "ru" ? "сезон дождей" : "rainy season");
    var seasonIcon = sn === "high" ? "☀️" : sn === "hot" ? "🔥" : "🌧";
    html += '<section class="hero">';
    html += '<div class="hero-bg">';
    slides.forEach(function (src, i) {
      html += '<div class="hero-slide" style="background-image:url(' + src + ');--d:' + (i * 9) + 's"></div>';
    });
    html += "</div>";
    html += '<div class="hero-scrim"></div>';
    html += '<div class="hero-inner">';
    html += '<div class="kicker">🌴 ' + (state.lang === "ru" ? "Паттайя · Таиланд" : "Pattaya · Thailand") + "</div>";
    html += "<h2>" + (state.lang === "ru" ? "Паттайя круглый год" : "Pattaya all year") + "</h2>";
    html += '<p class="sub">' + (state.lang === "ru"
      ? "Когда ехать, что происходит по месяцам и сколько всё стоит: пляжи, острова, рынки, еда и транспорт."
      : "When to go, what happens month by month and what it costs: beaches, islands, markets, food and transport.") + "</p>";
    html += '<div class="hero-chips">';
    html += '<span class="hchip">' + seasonIcon + " " + seasonLabel + "</span>";
    html += '<span class="hchip">🌊 ' + (state.lang === "ru" ? "море" : "sea") + " " + (cl ? cl.sea : "+29") + "°</span>";
    html += '<span class="hchip">🌡 ' + (cl ? cl.t : "+25…+31") + "°</span>";
    html += "</div></div>";
    html += '<div class="dots">';
    slides.forEach(function (_, i) { html += '<i style="--d:' + (i * 9) + 's"></i>'; });
    html += "</div>";
    html += "</section>";

    html += '<section class="livegrid" style="margin-top:12px">';
    html += liveCard(state.lang === "ru" ? "Сейчас" : "Now", timeStr, dateStr);
    var w = (state.live && state.live.weather && state.live.weather.daily && state.live.weather.daily[0]) || null;
    html += liveCard(state.lang === "ru" ? "Погода" : "Weather", w ? (Math.round(w.tmax) + "° / " + Math.round(w.tmin) + "°") : (cl ? cl.t + "°" : "24–31 °C"), w ? (state.lang === "ru" ? "сегодня" : "today") : seasonLabel);
    html += liveCard(state.lang === "ru" ? "Курс" : "Rate", "1$ = " + (1 / r.USD).toFixed(0) + "฿", "1฿ = " + r.RUB.toFixed(2) + "₽");
    html += "</section>";

    html += '<section class="card calc">';
    html += '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px">';
    html += "<div><h3 style='font-size:15px'>" + (state.lang === "ru" ? "Калькулятор валют" : "Currency calculator") + "</h3>";
    html += '<div class="s" style="font-size:12px;color:var(--muted)">' + (state.lang === "ru" ? "Курс обновляется автоматически" : "Rates update automatically") + "</div></div>";
    html += '<button class="btn ghost" id="refreshBtn" style="padding:6px 10px">⟳ ' + (state.lang === "ru" ? "Обновить" : "Refresh") + "</button>";
    html += "</div>";
    var sel = curByCode(state.calcCur);
    html += '<div class="exchange calc-top" style="margin-top:10px">';
    html += '<div><label>THB</label><input id="thbInput" type="number" inputmode="decimal" value="1000" min="0" aria-label="Thai baht"></div>';
    html += '<div><label id="calcCurLabel">' + sel.code + " · " + sel.sym + '</label><div class="rate-out" id="calcOut">' + calcAmount(sel.code, 1000) + "</div></div>";
    html += "</div>";
    html += '<div class="calc-grid" id="calcGrid">';
    CURRENCIES.forEach(function (c) {
      html += '<button type="button" class="calc-item' + (c.code === sel.code ? " on" : "") + '" data-cur="' + c.code + '" title="' + esc(L(c.name)) + '">' +
        '<span class="ci-top"><b>' + c.code + '</b><i>' + c.sym + "</i></span>" +
        '<span class="cv">' + calcAmount(c.code, 1000) + "</span></button>";
    });
    html += "</div>";
    html += '<div class="s calc-note" id="calcNote">' + (state.lang === "ru"
      ? "1 THB = " + rates().USD.toFixed(3) + "$ · " + rates().RUB.toFixed(2) + "₽ · " + rates().EUR.toFixed(3) + "€ — нажмите на валюту"
      : "1 THB = " + rates().USD.toFixed(3) + "$ · " + rates().RUB.toFixed(2) + "₽ · " + rates().EUR.toFixed(3) + "€ — tap a currency") + "</div>";
    html += "</section>";

    html += '<section class="quickgrid">';
    [
      { href: "#/airport", icon: "✈️", cls: "q-air", t: { ru: "Аэропорты", en: "Airports" }, s: { ru: "BKK · DMK · UTP", en: "BKK · DMK · UTP" } },
      { href: "#/money", icon: "💱", cls: "q-money", t: { ru: "Деньги и обмен", en: "Money & exchange" }, s: { ru: "курс · обменники", en: "rates · booths" } },
      { href: "#/phrases", icon: "🗣", cls: "q-talk", t: { ru: "Фразы", en: "Phrases" }, s: { ru: d.phrases.length + " с озвучкой", en: d.phrases.length + " with audio" } },
      { href: "#/transport", icon: "🚐", cls: "q-go", t: { ru: "Транспорт", en: "Getting around" }, s: { ru: "сонгтэу · Grab · паром", en: "songthaew · Grab · ferry" } }
    ].forEach(function (q) {
      html += '<a class="qtile ' + q.cls + '" href="' + q.href + '"><span class="qi">' + q.icon + '</span><span class="qt">' + esc(L(q.t)) + '</span><span class="qs">' + esc(L(q.s)) + '</span><span class="qa">›</span></a>';
    });
    html += "</section>";

    html += '<a class="qf-light" href="#/tdac"><span class="qf-i">🛂</span><span class="qf-t">' +
      (state.lang === "ru" ? "Летите в Таиланд? TDAC — за 3 дня" : "Flying to Thailand? TDAC — 3 days before") +
      '</span><span class="qf-s">' + (state.lang === "ru" ? "бесплатно · официальный гид" : "free · official guide") +
      '</span><span class="qf-a">›</span></a>';

    html += homeNews();

    var shots = [
      { img: "images/koh-larn.jpg", href: "#/places/islands", t: { ru: "Ко Лан", en: "Koh Larn" }, s: { ru: "бирюзовая вода · паром 30 THB", en: "turquoise water · 30 THB ferry" } },
      { img: "images/market.jpg", href: "#/places/markets", t: { ru: "Ночные рынки", en: "Night markets" }, s: { ru: "еда, свет, торг", en: "food, lights, bargaining" } },
      { img: "images/food.jpg", href: "#/places/food", t: { ru: "Уличная еда", en: "Street food" }, s: { ru: "пад тай · 50–80 THB", en: "pad Thai · 50–80 THB" } },
      { img: "images/temple.jpg", href: "#/places/sights", t: { ru: "Sanctuary of Truth", en: "Sanctuary of Truth" }, s: { ru: "деревянный храм у моря", en: "wooden temple by the sea" } },
      { img: "images/walking.jpg", href: "#/places/sights", t: { ru: "Walking Street", en: "Walking Street" }, s: { ru: "после 20:00", en: "after 20:00" } }
    ];
    html += '<section class="section"><div class="section-head"><h2>' + (state.lang === "ru" ? "В объективе" : "In pictures") + '</h2><a class="link" href="#/places">' + (state.lang === "ru" ? "Все места" : "All places") + "</a></div>";
    html += '<div class="gallery">';
    shots.forEach(function (s) {
      html += '<a class="shot" href="' + s.href + '"><img src="' + s.img + '" alt="' + esc(L(s.t)) + '" loading="lazy" decoding="async"><span class="cap"><b>' + esc(L(s.t)) + "</b><span>" + esc(L(s.s)) + "</span></span></a>";
    });
    html += "</div></section>";

    html += '<section class="section"><div class="section-head"><h2>' + (state.lang === "ru" ? "Когда ехать" : "When to go") + '</h2><a class="link" href="#/climate">' + (state.lang === "ru" ? "По месяцам" : "By month") + '</a></div><div class="rows">';
    [
      { i: "☀️", t: { ru: "Ноябрь — февраль", en: "November — February" }, s: { ru: "сухо, +23…+31 · высокий сезон и цены", en: "dry, +23…+31 · high season and prices" } },
      { i: "🔥", t: { ru: "Март — май", en: "March — May" }, s: { ru: "+33 и море +30 · Сонгкран в апреле", en: "+33 and sea +30 · Songkran in April" } },
      { i: "🌧", t: { ru: "Июнь — октябрь", en: "June — October" }, s: { ru: "короткие ливни · скидки 30–50%", en: "short showers · 30–50% discounts" } }
    ].forEach(function (x) {
      html += '<a class="row" href="#/climate"><span class="ico">' + x.i + '</span><div class="grow"><div>' + esc(L(x.t)) + '</div><div class="sub">' + esc(L(x.s)) + '</div></div><span class="val">›</span></a>';
    });
    html += "</div></section>";

    if (state.live && state.live.weather && state.live.weather.daily && state.live.weather.daily.length) {
      html += '<section class="section"><div class="section-head"><h2>' + (state.lang === "ru" ? "Погода на неделю" : "7-day forecast") + "</h2>";
      html += '<span class="link" style="color:var(--muted)">' + (state.live.updatedAt ? fmtIso(state.live.updatedAt) : "") + "</span></div>";
      html += '<div class="weatherrow">';
      state.live.weather.daily.slice(0, 7).forEach(function (day) {
        html += '<div class="wday"><div class="d">' + esc(fmtDate(day.date)) + '</div><div class="e">' + weatherEmoji(day.code) + '</div><div class="t">' + Math.round(day.tmax) + "° <span style='color:var(--muted)'>" + Math.round(day.tmin) + "</span></div></div>";
      });
      html += "</div></section>";
    }

    if (musts.length) {
      html += '<section class="section"><div class="section-head"><h2>' + (state.lang === "ru" ? "Не пропустите" : "Don't miss") + '</h2><a class="link" href="#/events">' + (state.lang === "ru" ? "Все события" : "All events") + "</a></div>";
      musts.forEach(function (e) { html += itemCard(e, "events", { photo: true }); });
      html += "</section>";
    }

    if (picks.length) {
      html += '<section class="section"><div class="section-head"><h2>' + (state.lang === "ru" ? "Must do" : "Must do") + '</h2><a class="link" href="#/places">' + (state.lang === "ru" ? "Все места" : "All places") + "</a></div>";
      picks.forEach(function (p) { html += compactCard(p.item, p.cat); });
      html += "</section>";
    }

    var foodPicks = [];
    ["sky-gallery", "amporn", "pier21"].forEach(function (fid) {
      (d.food || []).forEach(function (f) { if (f.id === fid) foodPicks.push(f); });
    });
    if (foodPicks.length) {
      html += '<section class="section"><div class="section-head"><h2>' + (state.lang === "ru" ? "Где поесть" : "Where to eat") + '</h2><a class="link" href="#/places/food">' + (state.lang === "ru" ? "Все рестораны" : "All food") + "</a></div>";
      foodPicks.forEach(function (f) { html += compactCard(f, "food"); });
      html += "</section>";
    }

    html += '<section class="section"><div class="section-head"><h2>' + (state.lang === "ru" ? "План на 3 дня" : "3-day plan") + '</h2><a class="link" href="#/itinerary">' + (state.lang === "ru" ? "Открыть" : "Open") + "</a></div>";
    html += '<div class="rows">';
    [
      { ru: ["День 1", "Пляж Паттайя, Big Buddha, Walking Street вечером"], en: ["Day 1", "Pattaya Beach, Big Buddha, Walking Street in the evening"] },
      { ru: ["День 2", "Ко Лан: Таваен и Самае, паром 30 THB"], en: ["Day 2", "Koh Larn: Tawaen and Samae, 30 THB ferry"] },
      { ru: ["День 3", "Sanctuary of Truth, Terminal 21, Thepprasit market"], en: ["Day 3", "Sanctuary of Truth, Terminal 21, Thepprasit market"] }
    ].forEach(function (x) {
      var t = state.lang === "ru" ? x.ru : x.en;
      html += '<div class="row"><span class="ico">📅</span><div class="grow"><div>' + esc(t[0]) + '</div><div class="sub">' + esc(t[1]) + "</div></div></div>";
    });
    html += "</div></section>";

    html += '<section class="section"><div class="section-head"><h2>' + (state.lang === "ru" ? "Экстренные номера" : "Emergency") + '</h2></div><div class="rows">';
    html += '<a class="row" href="tel:191"><span class="ico">🚓</span><div class="grow">Police · полиция</div><span class="val">191</span></a>';
    html += '<a class="row" href="tel:1155"><span class="ico">🛟</span><div class="grow">Tourist Police · туристическая полиция</div><span class="val">1155</span></a>';
    html += '<a class="row" href="tel:1669"><span class="ico">🚑</span><div class="grow">Ambulance · скорая</div><span class="val">1669</span></a>';
    html += "</div></section>";

    html += footer();
    return html;
  }

  function liveCard(k, v, s) {
    return '<div class="livecard"><div class="k">' + esc(k) + '</div><div class="v">' + esc(v) + '</div><div class="s">' + esc(s) + "</div></div>";
  }

  function bannerHtml(catId, icon, title, sub) {
    return '<section class="banner"><div class="bimg" style="background-image:url(' + (PHOTO_CAT[catId] || "images/skyline.jpg") + ')"></div>' +
      '<div class="btxt"><div class="eb">' + icon + " " + esc(state.lang === "ru" ? "раздел" : "section") + "</div>" +
      "<h2>" + esc(title) + "</h2>" +
      (sub ? '<div class="sb">' + esc(sub) + "</div>" : "") + "</div></section>";
  }

  function viewEvents() {
    var d = D();
    var months = [{ id: "all", label: { ru: "Все", en: "All" } }].concat(MONTHS.map(function (m) {
      return { id: m.id, label: { ru: m.ru, en: m.en } };
    }));
    var html = bannerHtml("events", "🎉",
      state.lang === "ru" ? "События" : "Events",
      d.events.length + " " + (state.lang === "ru" ? plural(d.events.length, "событие", "события", "событий") + " · календарь на год" : (d.events.length === 1 ? "event" : "events") + " · year-round calendar"));
    html += '<div class="chips">';
    months.forEach(function (m) {
      html += '<button class="chip' + (state.eventMonth === m.id ? " on" : "") + '" data-month="' + m.id + '">' + esc(L(m.label)) + "</button>";
    });
    html += "</div>";

    var mo = {};
    MONTHS.forEach(function (m, i) { mo[m.id] = i; });
    var list = d.events.filter(function (e) { return state.eventMonth === "all" || e.month === state.eventMonth; });
    list.sort(function (a, b) {
      var ai = a.month in mo ? mo[a.month] : 99;
      var bi = b.month in mo ? mo[b.month] : 99;
      return ai - bi;
    });
    if (!list.length) html += '<div class="empty">' + (state.lang === "ru"
      ? "Крупных событий в этом месяце нет — это нормально для низкого сезона.<br>Посмотрите климат и чем заняться: <a href=\"#/climate\">климат по месяцам</a>."
      : "No major events this month — normal for low season.<br>Check the weather and what to do: <a href=\"#/climate\">climate by month</a>.") + "</div>";
    list.forEach(function (e) { html += itemCard(e, "events"); });

    html += '<p class="notice" style="margin-top:14px">' + (state.lang === "ru"
      ? "Даты ежегодных фестивалей плавающие (лунный календарь, решения города) — сверяйте с TAT и афишами Паттайи. События обновляются в data/live.json."
      : "Annual festival dates shift (lunar calendar, city decisions) — check TAT and Pattaya listings. Events update via data/live.json.") + "</p>";
    return html;
  }

  function dishesCard(dishes) {
    var html = '<section class="card" style="margin-bottom:10px">';
    html += "<h3 style='font-size:16px'>" + (state.lang === "ru" ? "Что заказать" : "What to order") + "</h3>";
    html += '<div class="priceboard" style="margin-top:8px">';
    dishes.forEach(function (x) {
      html += '<div class="pb-row"><div><div>' + esc(L(x.name)) + '</div><div class="as">' + esc(L(x.note)) + '</div></div><div class="v">' + esc(L(x.price)) + "</div></div>";
    });
    html += "</div></section>";
    return html;
  }

  function viewPlaces(cat) {
    var d = D();
    var c = catById(cat) || CATS[0];
    var total = (d[c.key] || []).length;
    var html = '<div class="chips">';
    CATS.forEach(function (x) {
      html += '<button class="chip' + (x.id === c.id ? " on" : "") + '" data-cat="' + x.id + '">' + x.icon + " " + esc(L(x.title)) + "</button>";
    });
    html += "</div>";
    html += bannerHtml(c.id, c.icon, L(c.title),
      total + " " + (state.lang === "ru" ? plural(total, "место", "места", "мест") : (total === 1 ? "place" : "places")) +
      (c.sub ? " · " + L(c.sub) : ""));
    var list = d[c.key] || [];
    if (c.id === "food" && d.dishes && d.dishes.length) html += dishesCard(d.dishes);
    if (!list.length) html += '<div class="empty">' + (state.lang === "ru" ? "Раздел наполняется" : "Coming soon") + "</div>";
    list.forEach(function (it) { html += itemCard(it, c.id); });
    return html;
  }

  function viewAirport() {
    var A = window.GUIDE5 && window.GUIDE5.airport;
    if (!A) return '<div class="empty">' + (state.lang === "ru" ? "Раздел наполняется" : "Coming soon") + "</div>";
    var hub = A.hubs[state.airHub] || A.hubs.bkk;
    var html = bannerHtml("airport", "✈️",
      state.lang === "ru" ? "Аэропорты Бангкока" : "Bangkok airports",
      state.lang === "ru" ? "BKK · DMK · UTP — как доехать до Паттайи" : "BKK · DMK · UTP — how to reach Pattaya");

    html += '<div class="seg hubtabs">';
    ["bkk", "dmk", "utp"].forEach(function (id) {
      var h = A.hubs[id];
      html += '<button class="segbtn' + (state.airHub === id ? " on" : "") + '" data-airhub="' + id + '"><b>' + h.code + '</b><span>' + esc(L(h.name)) + "</span><i>" + esc(L(h.time)) + "</i></button>";
    });
    html += "</div>";

    html += '<section class="airhero" style="--hub:' + hub.color + '">';
    html += '<div class="airhero-top"><div class="aircode">' + hub.code + '</div><div class="airt"><h2>' + esc(L(hub.name)) + '</h2><div class="airrole">' + esc(L(hub.role)) + "</div></div></div>";
    html += '<p class="airblurb">' + esc(L(hub.blurb)) + "</p>";
    html += '<div class="airstats">';
    html += '<div><b>' + esc(L(hub.distance)) + '</b><span>' + (state.lang === "ru" ? "расстояние" : "distance") + "</span></div>";
    html += '<div><b>' + esc(L(hub.time)) + '</b><span>' + (state.lang === "ru" ? "в пути" : "travel time") + "</span></div>";
    html += '<div><b>' + esc(L(hub.terminals)) + '</b><span>' + (state.lang === "ru" ? "терминалы" : "terminals") + "</span></div>";
    html += "</div></section>";

    html += '<section class="section airmapsection"><div class="section-head"><h2>' + (state.lang === "ru" ? "Схема терминала" : "Terminal map") + '</h2><span class="link" style="color:var(--muted)">' + (state.lang === "ru" ? "упрощённо" : "schematic") + "</span></div>";
    html += airportMap(state.airHub, hub);
    html += '<div class="maplegend"><span><i class="lg hot"></i>' + (state.lang === "ru" ? "выход к автобусам" : "bus exit") + "</span><span><i class=\"lg cool\"></i>" + (state.lang === "ru" ? "пассажирские уровни" : "passenger levels") + "</span><span><i class=\"lg dash\"></i>" + (state.lang === "ru" ? "путь в Паттайю" : "route to Pattaya") + "</span></div>";
    html += "</section>";

    html += '<section class="section"><div class="section-head"><h2>' + (state.lang === "ru" ? "До Паттайи" : "To Pattaya") + '</h2><span class="link" style="color:var(--muted)">' + (state.lang === "ru" ? "цены 2026" : "2026 prices") + "</span></div>";
    html += '<div class="transfers">';
    (hub.transfer || []).forEach(function (t) {
      html += '<article class="tr' + (t.best ? " best" : "") + '">';
      html += '<span class="tri">' + transferIcon(L(t.mode)) + "</span>";
      html += '<div class="trmain"><div class="trmode">' + esc(L(t.mode)) + (t.best ? '<span class="besttag">' + (state.lang === "ru" ? "лучший выбор" : "best pick") + "</span>" : "") + "</div>";
      html += '<div class="trwhere">📍 ' + esc(L(t.where)) + "</div>";
      html += '<div class="trnote">' + esc(L(t.note)) + "</div>";
      html += '<div class="trlinks">' + (t.map ? '<a class="minilink" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(t.map) + '">🗺 ' + (state.lang === "ru" ? "карта" : "map") + "</a>" : "") + "</div></div>";
      html += '<div class="trside"><b>' + esc(t.price) + "</b><span>" + esc(t.time) + "</span></div>";
      html += "</article>";
    });
    html += "</div></section>";

    html += '<section class="section"><div class="section-head"><h2>' + (state.lang === "ru" ? "Пошагово" : "Step by step") + "</h2></div>";
    html += '<ol class="steps">';
    (hub.steps || []).forEach(function (s, i) {
      html += '<li><span class="sn">' + (i + 1) + "</span><div>" + esc(L(s)) + "</div></li>";
    });
    html += "</ol></section>";

    html += '<section class="card crosscard"><div class="ccicon">🔁</div><div><h3>' + esc(L(A.cross.title)) + '</h3><p class="desc">' + esc(L(A.cross.text)) + "</p></div></section>";
    html += '<section class="card latecard"><div class="ccicon">🌙</div><div><h3>' + esc(L(A.late.title)) + '</h3><p class="desc">' + esc(L(A.late.text)) + "</p></div></section>";

    html += '<section class="section"><div class="section-head"><h2>' + (state.lang === "ru" ? "Не потеряться" : "Don't get caught out") + "</h2></div><div class=\"rows\">";
    (A.tips || []).forEach(function (t) {
      html += '<div class="row"><span class="ico">💡</span><div class="grow">' + esc(L(t)) + "</div></div>";
    });
    html += "</div></section>";
    html += '<p class="notice" style="margin-top:12px">' + (state.lang === "ru"
      ? "Цены и часы работы проверены в декабре 2026 по данным аэропортов и перевозчиков. Расписания меняются — сверяйте на стойке."
      : "Prices and hours checked in December 2026 against airport and operator data. Schedules change — confirm at the counter.") + "</p>";
    return html;
  }

  function transferIcon(name) {
    if (/grab|bolt|indrive|приложен/i.test(name)) return "📱";
    if (/taxi|такси/i.test(name)) return "🚕";
    if (/bus|автобус|999|bell|rrc|mochit|мо чит/i.test(name)) return "🚌";
    if (/minivan|минивэн|трансфер|transfer|private|частн/i.test(name)) return "🚐";
    return "🚏";
  }

  function airportMap(id, hub) {
    var ru = state.lang === "ru";
    if (id === "bkk") {
      var lv = [
        { y: 10, n: "4", icon: "🛫", name: ru ? "ВЫЛЕТ" : "DEPARTURES", note: ru ? "Регистрация · безопасность · бизнес-залы" : "Check-in · security · lounges" },
        { y: 68, n: "3", icon: "🛍", name: ru ? "МАГАЗИНЫ" : "SHOPS", note: ru ? "Кафе · магазины · место встречи" : "Cafés · shops · meeting point" },
        { y: 126, n: "2", icon: "🛄", name: ru ? "ПРИЛЁТ" : "ARRIVALS", note: ru ? "Паспортный контроль · багаж · выход" : "Immigration · baggage · exit" },
        { y: 184, n: "1", icon: "🚌", name: ru ? "ТРАНСПОРТ · GATE 8" : "TRANSPORT · GATE 8", note: ru ? "Автобусы в Паттайю · такси · лимузины" : "Pattaya buses · taxis · limousines", hot: true },
        { y: 242, n: "B", icon: "🚆", name: "AIRPORT RAIL LINK", note: ru ? "Поезд до Phaya Thai · 45 THB · 30 мин" : "Train to Phaya Thai · 45 THB · 30 min" }
      ];
      var s = '<svg class="airmap" viewBox="0 0 360 330" role="img" aria-label="' + esc(ru ? "Схема уровней Суварнабхуми" : "Suvarnabhumi levels diagram") + '">';
      s += '<defs><linearGradient id="hotG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffb703"/><stop offset="1" stop-color="#ff6b4a"/></linearGradient></defs>';
      lv.forEach(function (l) {
        s += '<g class="mlv' + (l.hot ? " hot" : "") + '">';
        s += '<rect x="12" y="' + l.y + '" width="336" height="48" rx="13" class="' + (l.hot ? "mrect hot" : "mrect") + '"/>';
        s += '<rect x="12" y="' + l.y + '" width="44" height="48" rx="13" class="mnum"/>';
        s += '<text x="34" y="' + (l.y + 30) + '" class="mnumtxt" text-anchor="middle">' + l.n + "</text>";
        s += '<text x="68" y="' + (l.y + 20) + '" class="mlabel">' + l.name + "</text>";
        s += '<text x="68" y="' + (l.y + 36) + '" class="mnote">' + esc(l.note) + "</text>";
        s += '<text x="336" y="' + (l.y + 31) + '" class="micon" text-anchor="end">' + l.icon + "</text>";
        s += "</g>";
      });
      s += '<rect x="12" y="300" width="336" height="24" rx="12" class="mroutebox"/>';
      s += '<path d="M26 312 H334" class="mroute"/>';
      s += '<text x="24" y="316" class="mroutetxt">🚌 GATE 8 → PATTAYA · 135–158 ฿ · ~2 ' + (ru ? "ч" : "h") + "</text>";
      s += "</svg>";
      return s;
    }
    if (id === "dmk") {
      var t1 = ru ? "МЕЖДУНАРОДНЫЙ" : "INTERNATIONAL";
      var t2 = ru ? "ВНУТРЕННИЙ" : "DOMESTIC";
      var s2 = '<svg class="airmap" viewBox="0 0 360 330" role="img" aria-label="' + esc(ru ? "Схема Дон Мыанг" : "Don Mueang diagram") + '">';
      s2 += '<defs><linearGradient id="hotG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffb703"/><stop offset="1" stop-color="#ff6b4a"/></linearGradient></defs>';
      s2 += '<rect x="12" y="10" width="160" height="66" rx="14" class="mrect"/>';
      s2 += '<text x="26" y="36" class="mlabel">TERMINAL 1</text><text x="26" y="52" class="mnote">' + t1 + '</text><text x="26" y="66" class="mnote2">Gate 1 · Pattaya counter</text>';
      s2 += '<rect x="188" y="10" width="160" height="66" rx="14" class="mrect"/>';
      s2 += '<text x="202" y="36" class="mlabel">TERMINAL 2</text><text x="202" y="52" class="mnote">' + t2 + '</text><text x="202" y="66" class="mnote2">Gate 11 · Pattaya counter</text>';
      s2 += '<path d="M172 43 H188" class="mwalk"/><text x="180" y="30" class="mwalktxt" text-anchor="middle">↔</text>';
      s2 += '<rect x="12" y="94" width="336" height="74" rx="14" class="mrect hot"/>';
      s2 += '<text x="26" y="120" class="mlabel">FLOOR 1 · ARRIVALS</text>';
      s2 += '<text x="26" y="138" class="mnote">' + (ru ? "Прилёт · такси · автобусы A1–A4 · 999" : "Arrivals · taxi · A1–A4 buses · 999") + '</text>';
      s2 += '<text x="26" y="154" class="mnote2">' + (ru ? "Стойка Transport Co. 06:30–17:30" : "Transport Co. counter 06:30–17:30") + '</text>';
      s2 += '<rect x="12" y="182" width="160" height="44" rx="12" class="mchip"/><text x="92" y="209" class="mchiptxt" text-anchor="middle">🚕 TAXI</text>';
      s2 += '<rect x="188" y="182" width="160" height="44" rx="12" class="mchip"/><text x="268" y="209" class="mchiptxt" text-anchor="middle">🚌 999 → PATTAYA</text>';
      s2 += '<rect x="12" y="240" width="160" height="44" rx="12" class="mchip"/><text x="92" y="267" class="mchiptxt" text-anchor="middle">🚈 SRT RED LINE</text>';
      s2 += '<rect x="188" y="240" width="160" height="44" rx="12" class="mchip gold"/><text x="268" y="267" class="mchiptxt" text-anchor="middle">164 ฿ · 3–3,5 ' + (ru ? "ч" : "h") + "</text>";
      s2 += '<rect x="12" y="300" width="336" height="24" rx="12" class="mroutebox"/>';
      s2 += '<path d="M26 312 H334" class="mroute"/>';
      s2 += '<text x="24" y="316" class="mroutetxt">🚌 SUKHUMVIT → PATTAYA · ' + (ru ? "до 17:30" : "last 17:30") + "</text>";
      s2 += "</svg>";
      return s2;
    }
    var s3 = '<svg class="airmap" viewBox="0 0 360 240" role="img" aria-label="' + esc(ru ? "Схема У-Тапао" : "U-Tapao diagram") + '">';
    s3 += '<defs><linearGradient id="hotG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffb703"/><stop offset="1" stop-color="#ff6b4a"/></linearGradient></defs>';
    s3 += '<rect x="12" y="12" width="336" height="76" rx="14" class="mrect hot"/>';
    s3 += '<text x="26" y="40" class="mlabel">U-TAPAO · UTP</text>';
    s3 += '<text x="26" y="58" class="mnote">' + (ru ? "Один терминал · прилёт и вылет" : "One terminal · arrivals and departures") + '</text>';
    s3 += '<text x="26" y="74" class="mnote2">' + (ru ? "Багаж и касса рядом с выходом" : "Baggage and ticket desk by the exit") + '</text>';
    s3 += '<rect x="12" y="104" width="160" height="54" rx="13" class="mchip"/><text x="92" y="128" class="mchiptxt" text-anchor="middle">🚐 MINIVAN 250 ฿</text><text x="92" y="145" class="mchiptxt2" text-anchor="middle">' + (ru ? "по заполнению" : "when full") + '</text>';
    s3 += '<rect x="188" y="104" width="160" height="54" rx="13" class="mchip"/><text x="268" y="128" class="mchiptxt" text-anchor="middle">🚕 TAXI 800–1 000 ฿</text><text x="268" y="145" class="mchiptxt2" text-anchor="middle">40–50 ' + (ru ? "мин" : "min") + '</text>';
    s3 += '<rect x="12" y="176" width="336" height="48" rx="14" class="mroutebox"/>';
    s3 += '<path d="M26 200 H334" class="mroute"/>';
    s3 += '<text x="24" y="205" class="mroutetxt">🚐 40–50 ' + (ru ? "МИНУТ ДО ПАТТАЙИ" : "MINUTES TO PATTAYA") + "</text>";
    s3 += "</svg>";
    return s3;
  }

  function viewMoney() {
    var M = window.GUIDE5 && window.GUIDE5.money;
    if (!M) return '<div class="empty">' + (state.lang === "ru" ? "Раздел наполняется" : "Coming soon") + "</div>";
    var ru = state.lang === "ru";
    var usd = thbPer("USD"), eur = thbPer("EUR"), rub = thbPer("RUB"), gbp = thbPer("GBP"), cny = thbPer("CNY");
    var upd = (state.live && state.live.rates && state.live.rates.updatedAt) || (state.live && state.live.updatedAt) || "";
    var html = bannerHtml("money", "💱",
      ru ? "Деньги и обмен" : "Money & exchange",
      ru ? "живой курс · обменники · банкоматы" : "live rates · booths · ATMs");

    var ticks = [
      "$1 = " + fmtNum(usd, 2) + " ฿",
      "€1 = " + fmtNum(eur, 2) + " ฿",
      "₽1 = " + fmtNum(rub, 3) + " ฿",
      "£1 = " + fmtNum(gbp, 2) + " ฿",
      "¥1 = " + fmtNum(cny, 2) + " ฿"
    ];
    var tickHtml = ticks.map(function (t) { return '<span class="tick"><i></i>' + t + "</span>"; }).join("");
    html += '<div class="ticker"><div class="tk-run">' + tickHtml + "</div><div class=\"tk-run\">" + tickHtml + "</div></div>";

    html += '<section class="moneyhero">';
    html += '<div class="mh-top"><span class="mh-live"><i></i> live</span><span class="mh-upd">' + esc(upd ? fmtIso(upd) : (ru ? "встроенный курс" : "bundled rate")) + "</span></div>";
    html += '<div class="mh-rate"><span class="mh-cur">$1</span><span class="mh-eq">=</span><b data-count="' + usd.toFixed(2) + '" data-dec="2">' + fmtNum(usd, 2) + '</b><span class="mh-unit">฿</span></div>';
    html += '<div class="mh-sub">1 000 ฿ = <b>$' + fmtNum(1000 / usd, 1) + "</b> · <b>€" + fmtNum(1000 / eur, 1) + "</b> · <b>₽" + fmtNum(1000 * (1 / rub), 0) + "</b></div>";
    html += '<div class="mh-note">' + (ru ? "Биржевой курс, обновляется автоматически" : "Mid-market rate, updates automatically") + "</div>";
    html += "</section>";

    html += '<div class="rate3">';
    [
      { k: "USD", v: usd, dec: 2, sub: ru ? "100$ = " + fmtNum(usd * 100, 0) + " ฿" : "$100 = " + fmtNum(usd * 100, 0) + " ฿" },
      { k: "EUR", v: eur, dec: 2, sub: ru ? "100€ = " + fmtNum(eur * 100, 0) + " ฿" : "€100 = " + fmtNum(eur * 100, 0) + " ฿" },
      { k: "RUB", v: rub, dec: 3, sub: ru ? "100₽ = " + fmtNum(rub * 100, 1) + " ฿" : "₽100 = " + fmtNum(rub * 100, 1) + " ฿" }
    ].forEach(function (x) {
      html += '<div class="rc"><div class="rk">' + x.k + '</div><div class="rnum"><b data-count="' + x.v.toFixed(x.dec) + '" data-dec="' + x.dec + '">' + fmtNum(x.v, x.dec) + '</b> ฿</div><div class="rs">' + esc(x.sub) + "</div></div>";
    });
    html += "</div>";

    html += '<section class="section"><div class="section-head"><h2>' + (ru ? "1 000 $ → баты" : "$1,000 → baht") + '</h2><span class="link" style="color:var(--muted)">' + (ru ? "чем ниже, тем хуже" : "lower is worse") + "</span></div>";
    html += '<div class="card moneycmp"><div class="cmpbase">' + (ru ? "Биржевой курс: " : "Mid-market: ") + '<b>' + fmtNum(usd * 1000, 0) + " ฿</b></div>";
    html += '<div class="bars">';
    (M.channels || []).forEach(function (ch) {
      var spread = ch.id === "mid" ? 0 : (ch.spread || 0);
      var got = usd * 1000 * (1 - spread);
      var pct = got / (usd * 1000) * 100;
      var loss = usd * 1000 - got;
      html += '<div class="barrow ' + (ch.tone || "") + '">';
      html += '<div class="bhead"><span>' + esc(L(ch.label)) + '</span><b>' + fmtNum(got, 0) + " ฿</b></div>";
      html += '<div class="btrack"><i style="--w:' + pct.toFixed(2) + '%"></i></div>';
      html += '<div class="bfoot"><span>' + esc(L(ch.note)) + '</span><span class="bloss">' + (loss > 1 ? "−" + fmtNum(loss, 0) + " ฿" : "—") + "</span></div>";
      html += "</div>";
    });
    html += "</div>";
    html += '<p class="cmpnote">' + (ru
      ? "Спреды ориентировочные: лучшие обменники теряют 0,3–0,5% на долларе и евро, банки — 2–4%, аэропорт — 6–8%. Для рублей спред шире."
      : "Spreads are indicative: the best booths lose 0.3–0.5% on dollars and euros, banks 2–4%, the airport 6–8%. Rouble spreads are wider.") + "</p>";
    html += "</div></section>";

    html += '<section class="section"><div class="section-head"><h2>' + (ru ? "Где менять" : "Where to change") + '</h2><span class="link" style="color:var(--muted)">' + (ru ? "проверено 14.12.2026" : "checked 14 Dec 2026") + "</span></div>";
    html += '<div class="booths">';
    (M.places || []).forEach(function (p) {
      html += '<article class="booth">';
      html += '<div class="bhead2"><h3>' + esc(L(p.name)) + '</h3><span class="bbadge">' + esc(L(p.badge)) + "</span></div>";
      html += '<div class="barea">📍 ' + esc(L(p.area)) + "</div>";
      html += '<div class="bhours">🕘 ' + esc(L(p.hours)) + "</div>";
      html += '<p class="bnote">' + esc(L(p.note)) + "</p>";
      if (p.map) html += '<a class="minilink" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(p.map) + '">🗺 ' + (ru ? "открыть карту" : "open map") + "</a>";
      html += "</article>";
    });
    html += "</div></section>";

    html += '<section class="card"><h3 style="font-size:16px">' + (ru ? "Купюры решают больше, чем обменник" : "Notes matter more than the booth") + "</h3>";
    html += '<div class="denoms">';
    (M.denomination || []).forEach(function (d) {
      html += '<div class="denom' + (d.good ? " good" : "") + '"><b>' + esc(d.note) + '</b><span>' + esc(L(d.value)) + "</span></div>";
    });
    html += "</div>";
    html += '<p class="notice" style="margin-top:8px">' + (ru
      ? "Данные октября 2026: $100 и $50 давали лучший курс, $20–$5 — примерно на 1,5% меньше, $1–$2 — на 3%. Евро почти без разницы, рубли выгоднее в T.T. Jomtien и SuperRich."
      : "October 2026 data: $100 and $50 got the best rate, $20–$5 about 1.5% less, $1–$2 3% less. Euros were almost flat; roubles were best at T.T. Jomtien and SuperRich.") + "</p></section>";

    html += '<section class="card atmcard"><div class="atmbig">220 ฿</div><div><h3 style="font-size:16px">' + (ru ? "Банкомат и карты" : "ATMs & cards") + "</h3>";
    html += '<p class="desc">' + (ru
      ? "Сбор за снятие фиксированный — снимайте максимум за раз (20 000–30 000 THB). На экране выбирайте списание в THB и отказывайтесь от конвертации в рубли. В ТЦ и отелях карты принимают, на рынках и в сонгтэу — нет."
      : "The withdrawal fee is fixed — take the maximum at once (20,000–30,000 THB). Choose to be charged in THB and decline conversion into your currency. Malls and hotels take cards; markets and songthaews do not.") + "</p></div></section>";

    html += '<section class="section"><div class="section-head"><h2>' + (ru ? "Правила, которые экономят" : "Rules that save money") + "</h2></div><div class=\"rows\">";
    (M.rules || []).forEach(function (r) {
      html += '<div class="row"><span class="ico">✓</span><div class="grow">' + esc(L(r)) + "</div></div>";
    });
    html += "</div></section>";

    html += '<p class="notice" style="margin-top:12px">' + (ru
      ? "Курс на экране — mid-market от open.er-api.com, он обновляется при открытии приложения. Курс в конкретном обменнике всегда отличается: смотрите колонку BUY на табло."
      : "The on-screen rate is mid-market from open.er-api.com and refreshes when the app opens. A booth's rate always differs: read the BUY column on its board.") + "</p>";
    return html;
  }

  /* ---------- TDAC: Thailand Digital Arrival Card ---------- */
  function tdacChecked() {
    try {
      var a = JSON.parse(localStorage.getItem("pg.tdac") || "[]");
      return Array.isArray(a) ? a : [];
    } catch (e) { return []; }
  }

  function viewTdac() {
    var TD = window.GUIDE5 && window.GUIDE5.tdac;
    if (!TD) return '<div class="empty">' + (state.lang === "ru" ? "Раздел наполняется" : "Coming soon") + "</div>";
    var ru = state.lang === "ru";

    var html = bannerHtml("tdac", "🛂",
      ru ? "TDAC — карта прибытия" : "TDAC — arrival card",
      ru ? "официальный гид · бесплатно · за 3 дня" : "official guide · free · 3 days before");

    // Official CTA
    html += '<section class="tdac-hero">';
    html += '<div class="tdac-hero-top"><span class="tdac-off">✓ ' + (ru ? "Официальный сайт иммиграции Таиланда" : "Official site of Thailand Immigration") + "</span></div>";
    html += '<h2>' + (ru ? "Thailand Digital Arrival Card" : "Thailand Digital Arrival Card") + "</h2>";
    html += '<p>' + (ru
      ? "Цифровая карта прибытия заменила бумажную карту миграции: заполняется онлайн за 3 дня до прилёта, приходит письмом с QR-кодом и ничего не стоит."
      : "The digital arrival card replaced the paper immigration card: fill it in online within 3 days before landing, get a QR code by email, and pay nothing.") + "</p>";
    html += '<div class="tdac-cta">';
    html += '<a class="btn tdac-go" href="' + esc(TD.official) + '" target="_blank" rel="noopener">' + (ru ? "Открыть tdac.immigration.go.th" : "Open tdac.immigration.go.th") + " ↗</a>";
    html += '<a class="btn ghost" href="' + esc(TD.manual) + '" target="_blank" rel="noopener">📘 ' + (ru ? "Официальная инструкция" : "Official manual") + "</a>";
    html += "</div>";
    html += '<div class="tdac-url">tdac.immigration.go.th · ' + (ru ? "только этот адрес настоящий" : "this is the only real address") + "</div>";
    html += "</section>";

    // Facts
    html += '<section class="tfacts">';
    (TD.facts || []).forEach(function (f) {
      html += '<div class="tfact"><span class="tfi">' + f.icon + '</span><b class="tfv">' + esc(L(f.v)) + '</b><span class="tfk">' + esc(L(f.k)) + '</span><span class="tfs">' + esc(L(f.s)) + "</span></div>";
    });
    html += "</section>";

    // Steps
    html += '<section class="section"><div class="section-head"><h2>' + (ru ? "Как заполнить: 8 шагов" : "How to fill it in: 8 steps") +
      '</h2><span class="link" style="color:var(--muted)">' + (ru ? "3–5 минут" : "3–5 minutes") + "</span></div>";
    html += '<div class="tsteps">';
    (TD.steps || []).forEach(function (s, i) {
      html += '<article class="tstep" style="--i:' + i + '">';
      html += '<div class="ts-rail"><span class="ts-num">' + (i + 1) + '</span></div>';
      html += '<div class="ts-body">';
      html += '<h3><span class="ts-ico">' + s.icon + "</span>" + esc(L(s.t)) + "</h3>";
      html += '<p class="ts-d">' + esc(L(s.d)) + "</p>";
      if (s.tip) html += '<div class="ts-tip">💡 ' + esc(L(s.tip)) + "</div>";
      html += "</div></article>";
    });
    html += "</div></section>";

    // Fields cheat-sheet
    html += '<section class="section"><div class="section-head"><h2>' + (ru ? "Шпаргалка по полям" : "Field cheat sheet") +
      '</h2><span class="link" style="color:var(--muted)">' + (ru ? "нажмите, чтобы скопировать" : "tap to copy") + "</span></div>";
    (TD.fields || []).forEach(function (g) {
      html += '<div class="card tfields">';
      html += '<h3 class="tfg">' + esc(L(g.g)) + "</h3>";
      (g.rows || []).forEach(function (row) {
        html += '<div class="tfrow"><div class="tf-l"><b>' + esc(L(row.k)) + '</b><span>' + esc(L(row.v)) + "</span></div>" +
          '<button type="button" class="tf-ex" data-copy="' + esc(row.ex) + '" title="' + (ru ? "Скопировать пример" : "Copy example") + '">' +
          "<code>" + esc(row.ex) + "</code><i>⧉</i></button></div>";
      });
      html += "</div>";
    });
    html += "</section>";

    // Checklist
    var done = tdacChecked();
    html += '<section class="card tcheck"><h3>' + (ru ? "Чек-лист перед отправкой" : "Checklist before you submit") + "</h3>";
    html += '<div class="tcheck-list">';
    (TD.checklist || []).forEach(function (c, i) {
      var on = done.indexOf(i) !== -1;
      html += '<label class="tci' + (on ? " on" : "") + '"><input type="checkbox" data-tdac="' + i + '"' + (on ? " checked" : "") + "><span>" + esc(L(c)) + "</span></label>";
    });
    html += "</div>";
    html += '<div class="tcheck-bar"><i style="width:' + Math.round(done.filter(function (n) { return n < (TD.checklist || []).length; }).length / Math.max(1, (TD.checklist || []).length) * 100) + '%"></i></div>';
    html += "</section>";

    // Tips
    html += '<section class="section"><div class="section-head"><h2>' + (ru ? "Что важно знать" : "Good to know") + '</h2></div><div class="rows">';
    (TD.tips || []).forEach(function (t) {
      html += '<div class="row"><span class="ico">✓</span><div class="grow">' + esc(L(t)) + "</div></div>";
    });
    html += "</div></section>";

    // FAQ
    html += '<section class="section"><div class="section-head"><h2>' + (ru ? "Частые вопросы" : "Common questions") + '</h2></div><div class="faq">';
    (TD.faq || []).forEach(function (x) {
      html += '<details class="card"><summary><h3 style="flex:1;font-size:15.5px">' + esc(L(x.q)) + '</h3><span class="chev">›</span></summary>' +
        '<p class="desc">' + esc(L(x.a)) + "</p></details>";
    });
    html += "</div></section>";

    // Source note
    html += '<p class="notice" style="margin-top:12px">' + (ru
      ? "Источник: официальный сайт и руководство TDAC (tdac.immigration.go.th/manual/en). Проверено в декабре 2026. TDAC — не виза: она не заменяет визу и не продлевает срок пребывания. Поддержка: contact@tdac.immigration.go.th. Остерегайтесь сайтов-клонов, которые берут деньги за бесплатную карту."
      : "Source: the official TDAC site and manual (tdac.immigration.go.th/manual/en). Checked in December 2026. TDAC is not a visa: it replaces neither a visa nor an extension. Support: contact@tdac.immigration.go.th. Beware of clone sites charging for the free card.") + "</p>";
    return html;
  }

  function bindTdac() {
    $$("[data-copy]").forEach(function (b) {
      b.addEventListener("click", function () {
        var text = b.getAttribute("data-copy") || "";
        var ok = function () {
          b.classList.add("copied");
          setTimeout(function () { b.classList.remove("copied"); }, 1400);
          toast(state.lang === "ru" ? "Скопировано: " + text : "Copied: " + text);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(ok, function () { fallbackCopy(text, ok); });
        } else fallbackCopy(text, ok);
      });
    });
    $$("[data-tdac]").forEach(function (cb) {
      cb.addEventListener("change", function () {
        var idx = Number(cb.getAttribute("data-tdac"));
        var list = tdacChecked().filter(function (n) { return n !== idx; });
        if (cb.checked) list.push(idx);
        try { localStorage.setItem("pg.tdac", JSON.stringify(list)); } catch (e) {}
        var row = cb.closest(".tci");
        if (row) row.classList.toggle("on", cb.checked);
        var all = $$("[data-tdac]").length;
        var bar = $(".tcheck-bar i");
        if (bar && all) bar.style.width = Math.round(list.length / all * 100) + "%";
      });
    });
  }

  function fallbackCopy(text, done) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); done(); } catch (e) {}
    document.body.removeChild(ta);
  }

  function viewTransport() {
    var d = D();
    var html = bannerHtml("transport", "🚐",
      state.lang === "ru" ? "Транспорт" : "Getting around",
      state.lang === "ru" ? "сонгтеу, байк, Grab, паромы" : "songthaew, bike, Grab, ferries");
    if (!d.transport.length) return html + '<div class="empty">' + (state.lang === "ru" ? "Раздел наполняется" : "Coming soon") + "</div>";

    html += '<section class="quickgrid two">';
    html += '<a class="qtile q-air" href="#/airport"><span class="qi">✈️</span><span class="qt">' + (state.lang === "ru" ? "Аэропорты Бангкока" : "Bangkok airports") + '</span><span class="qs">BKK · DMK · UTP</span><span class="qa">›</span></a>';
    html += '<a class="qtile q-money" href="#/money"><span class="qi">💱</span><span class="qt">' + (state.lang === "ru" ? "Обмен валют" : "Currency exchange") + '</span><span class="qs">' + (state.lang === "ru" ? "курс и обменники" : "rates & booths") + '</span><span class="qa">›</span></a>';
    html += "</section>";

    html += '<section class="card" style="margin-top:12px"><h3 style="font-size:16px">' + (state.lang === "ru" ? "Цены: проезд и билеты" : "Fares & tickets") + "</h3>";
    html += '<div class="priceboard" style="margin-top:8px">';
    d.prices.forEach(function (p) {
      html += '<div class="pb-row"><div><div>' + esc(L(p.name)) + '</div><div class="as">' + esc(fmtAsOf(p.asOf)) + '</div></div><div class="v">' + esc(L(p.value)) + "</div></div>";
    });
    html += "</div></section>";

    html += '<section class="section"><div class="section-head"><h2>' + (state.lang === "ru" ? "Как передвигаться" : "Getting around") + "</h2></div>";
    d.transport.forEach(function (t) { html += itemCard(t, "transport"); });
    html += "</section>";
    return html;
  }

  function viewMore() {
    var html = "";    var live = state.live;
    html += '<section class="card">';
    html += '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px">';
    html += "<div><h3 style='font-size:16px'>" + (state.lang === "ru" ? "Данные приложения" : "App data") + "</h3>";
    html += '<div style="font-size:12.5px;color:var(--muted);margin-top:2px">' + (live && live.updatedAt ? (state.lang === "ru" ? "Обновлено: " : "Updated: ") + fmtIso(live.updatedAt) : (state.lang === "ru" ? "Встроенные данные" : "Bundled data")) + "</div></div>";
    html += '<span class="pill"><span class="dot ' + (state.liveStatus === "offline" ? "off" : "") + '"></span>' + (state.liveStatus === "offline" ? "offline" : "live") + "</span>";
    html += "</div>";
    html += '<div class="actions"><button class="btn" id="refreshBtn">⟳ ' + (state.lang === "ru" ? "Обновить курс и погоду" : "Refresh rates & weather") + "</button>";
    html += '<button class="btn ghost" id="hardReload">' + (state.lang === "ru" ? "Обновить приложение" : "Update app") + "</button></div>";
    html += '<p class="notice" style="margin-top:8px">' + (state.lang === "ru"
      ? "Курс валют и погода подтягиваются автоматически. Цены и события — из data/live.json, обновляются ежедневно."
      : "Rates and weather load automatically. Prices and events come from data/live.json and update daily.") + "</p>";
    html += "</section>";

    html += '<section class="section"><div class="rows">';
    html += moreRow("#/tdac", "🛂", state.lang === "ru" ? "TDAC — карта прибытия" : "TDAC — arrival card", state.lang === "ru" ? "официальный гид · бесплатно" : "official guide · free");
    html += moreRow("#/news", "📰", state.lang === "ru" ? "Новости Таиланда" : "Thailand news", state.lang === "ru" ? "официальные источники · RU/EN" : "official sources · RU/EN");
    html += moreRow("#/saved", "⭐", state.lang === "ru" ? "Избранное" : "Saved", state.fav.length ? String(state.fav.length) : "");
    html += moreRow("#/airport", "✈️", state.lang === "ru" ? "Аэропорты Бангкока" : "Bangkok airports", "BKK · DMK · UTP");
    html += moreRow("#/money", "💱", state.lang === "ru" ? "Деньги и обмен" : "Money & exchange", state.lang === "ru" ? "курс · обменники · банкоматы" : "rates · booths · ATMs");
    html += moreRow("#/info", "ℹ️", state.lang === "ru" ? "Полезная информация" : "Practical info", state.lang === "ru" ? "виза, деньги, связь" : "visa, money, SIM");
    html += moreRow("#/phrases", "🗣", state.lang === "ru" ? "Фразы" : "Phrases", (D().phrases.length) + " · สวัสดี");
    html += moreRow("#/budget", "💰", state.lang === "ru" ? "Бюджет" : "Budget", "THB");
    html += moreRow("#/prices", "💵", state.lang === "ru" ? "Актуальные цены" : "Current prices", state.lang === "ru" ? "обновляются" : "auto-updated");
    html += moreRow("#/climate", "🌤", state.lang === "ru" ? "Климат по месяцам" : "Climate by month", state.lang === "ru" ? "когда ехать" : "when to go");
    html += moreRow("#/faq", "❓", state.lang === "ru" ? "Вопросы и ответы" : "FAQ", ((window.GUIDE3 && window.GUIDE3.faq) || []).length + (state.lang === "ru" ? " ответов" : " answers"));
    html += moreRow("#/itinerary", "📅", state.lang === "ru" ? "Маршруты" : "Itineraries", "3 / 7");
    html += moreRow("#/about", "⚙️", state.lang === "ru" ? "О приложении" : "About", "v1.7");
    html += "</div></section>";

    html += '<section class="section"><div class="section-head"><h2>' + (state.lang === "ru" ? "Экстренные номера" : "Emergency") + "</h2></div><div class=\"rows\">";
    html += '<a class="row" href="tel:191"><span class="ico">🚓</span><div class="grow">Police · полиция</div><span class="val">191</span></a>';
    html += '<a class="row" href="tel:1155"><span class="ico">🛟</span><div class="grow">Tourist Police</div><span class="val">1155</span></a>';
    html += '<a class="row" href="tel:1669"><span class="ico">🚑</span><div class="grow">Ambulance</div><span class="val">1669</span></a>';
    html += "</div></section>";

    html += footer();
    return html;
  }

  function moreRow(href, icon, title, sub) {
    return '<a class="row" href="' + href + '"><span class="ico">' + icon + '</span><div class="grow"><div>' + esc(title) + "</div>" + (sub ? '<div class="sub">' + esc(sub) + "</div>" : "") + "</div><span style=\"color:var(--muted)\">›</span></a>";
  }

  function viewFaq() {
    var f = (window.GUIDE3 && window.GUIDE3.faq) || [];
    if (!f.length) return '<div class="empty">' + (state.lang === "ru" ? "Раздел наполняется" : "Coming soon") + "</div>";
    var html = '<div class="faq">';
    f.forEach(function (x, i) {
      html += '<details class="card"><summary><h3 style="flex:1;font-size:15.5px">' + esc(L(x.q)) + '</h3><span class="chev">›</span></summary>' +
        '<p class="desc">' + esc(L(x.a)) + "</p></details>";
    });
    html += "</div>";
    return html;
  }

  function viewClimate() {
    var d = D();
    var cur = bangkokMonth();
    var html = bannerHtml("climate", "🌤",
      state.lang === "ru" ? "Климат по месяцам" : "Climate by month",
      state.lang === "ru" ? "когда ехать и чего ждать" : "when to go and what to expect");

    html += '<div class="chips" style="flex-wrap:wrap">';
    html += '<span class="chip on" style="cursor:default">☀️ ' + (state.lang === "ru" ? "ноя–фев: сухо" : "Nov–Feb: dry") + "</span>";
    html += '<span class="chip" style="cursor:default">🔥 ' + (state.lang === "ru" ? "мар–май: жарко" : "Mar–May: hot") + "</span>";
    html += '<span class="chip" style="cursor:default">🌧 ' + (state.lang === "ru" ? "июн–окт: дожди" : "Jun–Oct: rain") + "</span>";
    html += "</div>";

    html += '<div class="months">';
    d.climate.forEach(function (c, i) {
      html += '<section class="mcard' + (i === cur ? " now" : "") + '">';
      html += '<div class="mhead"><b>' + esc(L(c.m)) + "</b>";
      if (i === cur) html += '<span class="mtag">' + (state.lang === "ru" ? "сейчас" : "now") + "</span>";
      html += '<span class="badge">' + esc(L(c.badge)) + '</span><span class="mtemp">' + esc(c.t) + "°</span></div>";
      html += '<div class="mmeta">🌊 ' + esc(c.sea) + "° · ☔ " + esc(L(c.rain)) + "</div>";
      html += '<p class="desc">' + esc(L(c.note)) + "</p>";
      html += "</section>";
    });
    html += "</div>";

    html += '<p class="notice" style="margin-top:12px">' + (state.lang === "ru"
      ? "Это климатические средние за последние годы, а не прогноз. Точная погода — на главной (обновляется автоматически) и в live.json."
      : "These are recent climate averages, not a forecast. For exact weather see the home screen (auto-updated) and live.json.") + "</p>";
    return html;
  }

  function viewPrices() {
    var d = D();
    var html = bannerHtml("budget", "💵",
      state.lang === "ru" ? "Цены в Паттайе" : "Prices in Pattaya",
      state.lang === "ru" ? "транспорт · еда · билеты · сезон" : "transport · food · tickets · season");
    html += '<section class="card">';
    html += "<h3 style='font-size:16px'>" + (state.lang === "ru" ? "Цены в Паттайе" : "Prices in Pattaya") + "</h3>";
    html += '<p class="desc" style="font-size:13px">' + (state.lang === "ru"
      ? "Ориентиры 2026–2027. Обновляются из data/live.json; в высокий сезон (ноябрь–февраль) отели и туры дороже на 20–40%, в дождливый — скидки 30–50%."
      : "Reference prices for 2026–2027. Updated from data/live.json; in high season (November–February) hotels and tours cost 20–40% more, in the rainy season discounts reach 30–50%.") + "</p>";
    html += '<div class="priceboard" style="margin-top:10px">';
    d.prices.forEach(function (p) {
      html += '<div class="pb-row"><div><div>' + esc(L(p.name)) + '</div><div class="as">' + esc(fmtAsOf(p.asOf)) + '</div></div><div class="v">' + esc(L(p.value)) + "</div></div>";
    });
    html += "</div></section>";
    html += '<p class="notice" style="margin-top:12px">' + (state.lang === "ru"
      ? "Цена в меню, на рынке и в туристическом агентстве может отличаться в 1,5–2 раза. Торгуйтесь там, где нет ценника."
      : "Prices in menus, markets and tour agencies can differ 1.5–2×. Bargain where there is no price tag.") + "</p>";
    return html;
  }

  function viewInfo() {
    var d = D();
    var html = bannerHtml("info", "ℹ️",
      state.lang === "ru" ? "Полезное" : "Practical info",
      state.lang === "ru" ? "виза, деньги, связь, безопасность" : "visa, money, SIM, safety");
    html += '<section class="tdac-call"><div class="tdac-call-ico">🛂</div><div class="tdac-call-t"><b>' + (state.lang === "ru" ? "TDAC — цифровая карта прибытия" : "TDAC — digital arrival card") +
      "</b><span>" + (state.lang === "ru" ? "обязательна для всех · бесплатно · за 3 дня до прилёта" : "required for all · free · 3 days before arrival") + "</span></div>" +
      '<a class="btn tdac-call-btn" href="#/tdac">' + (state.lang === "ru" ? "Гид" : "Guide") + " →</a></section>";
    if (!d.info.length) return html + '<div class="empty">' + (state.lang === "ru" ? "Раздел наполняется" : "Coming soon") + "</div>";
    d.info.forEach(function (i) { html += itemCard(i, "info"); });
    return html;
  }

  function viewPhrases() {
    var d = D();
    if (!d.phrases.length) return '<div class="empty">' + (state.lang === "ru" ? "Раздел наполняется" : "Coming soon") + "</div>";
    var groups = d.phraseGroups || [];
    var byId = {};
    groups.forEach(function (g) { byId[g.id] = g; });
    var total = d.phrases.length;
    var html = "";

    html += '<section class="phrase-intro">';
    html += "<div><h2>" + (state.lang === "ru" ? "Тайский на каждый день" : "Everyday Thai") + "</h2>";
    html += '<p>' + (total + " " + (state.lang === "ru" ? "фраз в 8 темах" : "phrases in 8 topics") + " · " + (state.lang === "ru" ? "нажмите 🔊, чтобы услышать" : "tap 🔊 to hear it")) + "</p></div>";
    html += '<span class="phrase-badge">🗣 ' + total + "</span>";
    html += "</section>";

    html += voiceBoxHtml() + voiceHelpHtml();

    html += '<div class="chips phrasecats">';
    html += '<button class="chip' + (state.phraseCat === "all" ? " on" : "") + '" data-phrase-cat="all">✨ ' + (state.lang === "ru" ? "Все" : "All") + "</button>";
    groups.forEach(function (g) {
      var n = d.phrases.filter(function (p) { return p.cat === g.id; }).length;
      if (!n) return;
      html += '<button class="chip' + (state.phraseCat === g.id ? " on" : "") + '" data-phrase-cat="' + g.id + '">' + g.icon + " " + esc(L(g.name)) + ' <span class="cn">' + n + "</span></button>";
    });
    html += "</div>";

    var show = groups.filter(function (g) { return state.phraseCat === "all" || state.phraseCat === g.id; });
    if (!show.length) show = groups;
    html += '<div class="phrasewrap">';
    show.forEach(function (g) {
      var list = d.phrases.filter(function (p) { return (p.cat || "") === g.id; });
      if (!list.length) return;
      html += '<section class="pgroup" data-pgroup="' + g.id + '">';
      html += '<div class="pgroup-head"><span class="pgi">' + g.icon + "</span><h3>" + esc(L(g.name)) + '</h3><span class="pgc">' + list.length + "</span></div>";
      list.forEach(function (p) {
        var label = state.lang === "ru" ? p.ru : p.en;
        html += '<div class="phrase"><div class="p-main"><div class="ru">' + esc(label) + '</div><div class="pr">' + esc(p.pron || "") + "</div></div>";
        html += '<div class="p-th"><div class="th">' + esc(p.thai || "") + "</div>" + (p.thai ? '<button class="speak" data-say="' + esc(p.thai) + '" aria-label="' + esc(state.lang === "ru" ? "Озвучить" : "Play") + '" title="' + esc(state.lang === "ru" ? "Озвучить" : "Play") + '">🔊</button>' : "") + "</div></div>";
      });
      html += "</section>";
    });
    html += "</div>";

    html += '<p class="notice" style="margin-top:12px">' + (state.lang === "ru"
      ? "Транскрипция — русскими буквами, без тонов. Тайцы поймут и так, но вежливее добавить «кхрап» (мужчина) или «кха» (женщина) в конце."
      : "The transcription is phonetic and ignores tones. Thais will still understand, but it is politer to add «khrap» (male) or «kha» (female) at the end.") + "</p>";
    return html;
  }

  function voiceBoxInner() {
    var st = voiceStatus();
    return '<span class="vdot ' + st.cls + '"></span>' +
      '<div class="vgrow"><b>' + (state.lang === "ru" ? "Озвучка" : "Audio") + '</b><div class="vs">' + esc(st.text) + "</div></div>" +
      '<button class="btn ghost" data-say="สวัสดี">▶ ' + (state.lang === "ru" ? "Тест" : "Test") + "</button>";
  }

  function voiceBoxHtml() {
    return '<section class="voicebox" id="voiceBox">' + voiceBoxInner() + "</section>";
  }

  function voiceHelpHtml() {
    return '<details class="voicehelp"><summary>' + (state.lang === "ru" ? "Если не слышно" : "If you hear nothing") + "</summary>" +
      '<div class="vh-body">' +
      (state.lang === "ru"
        ? "<p><b>Все 110 фраз озвучены заранее</b> и работают без интернета. Если звука нет — проверьте громкость и беззвучный режим.</p><p><b>iPhone:</b> если кнопка молчит, переключите боковой рычажок «Звук» и проверьте громкость. Голос Thai нужен только для новых фраз без записи: Настройки → Универсальный доступ → Озвучивание → Голоса → Тайский.</p><p><b>Windows:</b> Параметры → Время и язык → Речь → Добавить голоса → Thai.</p><p><b>Android:</b> Настройки → Система → Языки → Синтез речи → Google → Установить голосовые данные → ไทย.</p><p>Для фраз без готовой записи приложение использует системный голос, а если его нет — онлайн-озвучку Google.</p>"
        : "<p><b>All 110 phrases are recorded in advance</b> and work without internet. If you hear nothing, check the volume and silent mode.</p><p><b>iPhone:</b> if the button is silent, flip the side mute switch and check the volume. A Thai voice is only needed for new phrases without a recording: Settings → Accessibility → Spoken Content → Voices → Thai.</p><p><b>Windows:</b> Settings → Time & Language → Speech → Add voices → Thai.</p><p><b>Android:</b> Settings → System → Languages → Text-to-speech → Google → Install voice data → ไทย.</p><p>For phrases without a recording the app uses the system voice, then Google online speech as a last resort.</p>") +
      "</div></details>";
  }

  /* ---------- speech ---------- */
  function soundId(text) {
    var h = 5381;
    for (var i = 0; i < text.length; i++) h = ((h << 5) + h + text.charCodeAt(i)) >>> 0;
    return "th-" + h.toString(36);
  }

  var Voice = (function () {
    var synth = window.speechSynthesis || null;
    var voices = [], thai = null, currentBtn = null, audio = null, timer = 0, failed = false;

    function pickThai(list) {
      var byLang = null, byName = null;
      for (var i = 0; i < list.length; i++) {
        var v = list[i];
        if (!byLang && /^th([-_]|$)/i.test(v.lang || "")) byLang = v;
        if (!byName && /thai|ไทย/i.test(v.name || "")) byName = v;
      }
      return byLang || byName;
    }

    function load() {
      if (!synth) return;
      try { voices = synth.getVoices() || []; } catch (e) { voices = []; }
      thai = pickThai(voices);
      refreshBox();
    }

    function status() {
      if (typeof Audio === "undefined") {
        return { cls: "err", text: state.lang === "ru"
          ? "Браузер не поддерживает аудио — читайте транскрипцию."
          : "This browser cannot play audio — use the transcription." };
      }
      return { cls: "ok", text: state.lang === "ru"
        ? "Встроенная озвучка · работает офлайн"
        : "Bundled audio · works offline" };
    }

    function refreshBox() {
      var box = document.getElementById("voiceBox");
      if (box && state.route.name === "phrases") box.innerHTML = voiceBoxInner();
    }

    function stopAudio() {
      if (!audio) return;
      try { audio.pause(); } catch (e) {}
      audio = null;
    }

    function clearTimer() {
      if (timer) { clearTimeout(timer); timer = 0; }
    }

    function finish() {
      clearTimer();
      if (currentBtn) currentBtn.classList.remove("speaking");
      currentBtn = null;
      audio = null;
    }

    function fail() {
      if (failed) return;
      failed = true;
      finish();
      toast(
        state.lang === "ru" ? "Не удалось озвучить. Проверьте громкость и голос Thai." : "Could not play audio. Check volume and the Thai voice.",
        state.lang === "ru" ? "Помощь" : "Help",
        function () {
          var d = document.querySelector(".voicehelp");
          if (d) { d.open = true; d.scrollIntoView({ behavior: "smooth", block: "center" }); }
        }
      );
    }

    function online(text) {
      if (!navigator.onLine) { fail(); return; }
      stopAudio();
      var q = encodeURIComponent(text);
      var urls = [
        "https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=th&total=1&idx=0&textlen=" + text.length + "&q=" + q,
        "https://translate.googleapis.com/translate_tts?ie=UTF-8&client=gtx&tl=th&total=1&idx=0&textlen=" + text.length + "&q=" + q
      ];
      var idx = 0;
      function play() {
        stopAudio();
        audio = new Audio(urls[idx]);
        audio.preload = "auto";
        audio.onended = finish;
        audio.onerror = function () {
          if (idx < urls.length - 1) { idx += 1; play(); } else fail();
        };
        var p = audio.play();
        if (p && p.catch) p.catch(function () { if (idx < urls.length - 1) { idx += 1; play(); } else fail(); });
      }
      play();
    }

    function speakSystem(text) {
      var started = false;
      failed = false;
      if (!synth) { online(text); return; }
      if (!thai && voices.length) { online(text); return; }

      var u = new SpeechSynthesisUtterance(text);
      u.lang = "th-TH";
      u.rate = 0.82;
      u.pitch = 1;
      u.volume = 1;
      if (thai) u.voice = thai;

      u.onstart = function () {
        started = true;
        clearTimer();
        stopAudio();
      };
      u.onend = finish;
      u.onerror = function () {
        if (!started) online(text); else finish();
      };

      try { synth.speak(u); } catch (e) { online(text); return; }
      if (synth.paused) { try { synth.resume(); } catch (e) {} }

      // iOS can take a while to start or fill its voice list on the first tap
      timer = setTimeout(function () {
        if (!started) online(text);
      }, thai ? 2600 : 1800);
    }

    function playLocal(text) {
      stopAudio();
      var fb = false;
      function fallback() {
        if (fb) return;
        fb = true;
        audio = null;
        speakSystem(text);
      }
      audio = new Audio("audio/" + soundId(text) + ".mp3");
      audio.preload = "auto";
      audio.onended = finish;
      audio.onerror = fallback;
      var p = audio.play();
      if (p && p.catch) p.catch(fallback);
      if (synth && synth.paused) { try { synth.resume(); } catch (e) {} }
    }

    function speak(text, btn) {
      if (!text) return;
      failed = false;
      clearTimer();
      stopAudio();
      if (synth && (synth.speaking || synth.pending)) { try { synth.cancel(); } catch (e) {} }
      if (currentBtn) currentBtn.classList.remove("speaking");
      currentBtn = btn || null;
      if (btn) btn.classList.add("speaking");
      if (typeof Audio !== "undefined") playLocal(text);
      else speakSystem(text);
    }

    function stop() {
      clearTimer();
      stopAudio();
      if (synth) { try { synth.cancel(); } catch (e) {} }
      if (currentBtn) currentBtn.classList.remove("speaking");
      currentBtn = null;
    }

    function init() {
      if (!synth) { refreshBox(); return; }
      load();
      if (synth.addEventListener) synth.addEventListener("voiceschanged", load);
      else synth.onvoiceschanged = load;
    }

    return { init: init, speak: speak, stop: stop, status: status, refresh: load };
  })();

  function voiceStatus() { return Voice.status(); }
  function stopSpeech() { try { Voice.stop(); } catch (e) {} }

  function viewBudget() {
    var d = D();
    if (!d.budget.length) return '<div class="empty">' + (state.lang === "ru" ? "Раздел наполняется" : "Coming soon") + "</div>";
    var icons = ["🎒", "🏨", "✨"];
    function weekTotal(s) {
      var nums = (String(s).match(/\d[\d\s,]*/g) || [])
        .map(function (x) { return Number(x.replace(/[^\d]/g, "")); })
        .filter(function (n) { return n > 0; });
      if (nums.length < 2) return "";
      return fmtNum(nums[0] * 7, 0) + "–" + fmtNum(nums[1] * 7, 0) + " ฿";
    }
    var html = bannerHtml("itinerary", "💰",
      state.lang === "ru" ? "Бюджет поездки" : "Trip budget",
      state.lang === "ru" ? "эконом · комфорт · премиум" : "budget · comfort · premium");
    html += '<section class="card"><p class="desc" style="font-size:13px">' + (state.lang === "ru"
      ? "Сколько стоит день в Паттайе без перелёта. В высокий сезон добавляйте 20–40%, в дождливый — минус 30–50%. Не входят: перелёт, виза, страховка и крупный шопинг."
      : "What a day in Pattaya costs, excluding flights. Add 20–40% in high season, subtract 30–50% in the rainy season. Flights, visa, insurance and big shopping are not included.") + "</p></section>";
    html += '<div class="budgets">';
    d.budget.forEach(function (b, i) {
      var week = weekTotal(L(b.perDay));
      html += '<div class="budget tier' + (i + 1) + '">';
      html += '<div class="bl"><span class="bi">' + icons[i % 3] + '</span><h4>' + esc(L(b.name)) + '</h4></div>';
      html += '<div class="p">' + esc(L(b.perDay)) + "</div>";
      if (week) html += '<div class="week">' + (state.lang === "ru" ? "≈ " : "≈ ") + week + (state.lang === "ru" ? " за 7 дней" : " for 7 days") + "</div>";
      html += '<div class="i">' + esc(L(b.includes)) + "</div></div>";
    });
    html += "</div>";
    html += '<p class="notice" style="margin-top:12px">' + (state.lang === "ru"
      ? "Сонгтэу по городу — 10–20 THB, обед на рынке — 60–100 THB, пиво в баре — 90–120 THB. Точные цены — в разделе «Цены»."
      : "A songthaew around town is 10–20 THB, lunch at a market 60–100 THB, a beer in a bar 90–120 THB. See “Prices” for details.") + "</p>";
    return html;
  }

  function viewItinerary() {
    var d = D();
    if (!d.itineraries.length) return '<div class="empty">' + (state.lang === "ru" ? "Раздел наполняется" : "Coming soon") + "</div>";
    var html = "";
    d.itineraries.forEach(function (it) {
      html += '<section class="card"><h3 style="font-size:17px">' + esc(L(it.name)) + "</h3>";
      if (it.days) html += '<div style="font-size:12.5px;color:var(--muted);margin-top:2px">' + esc(L(it.days)) + "</div>";
      html += '<div class="meta" style="margin-top:10px">';
      (it.items || []).forEach(function (x) {
        html += '<div class="row" style="display:grid;grid-template-columns:78px 1fr"><span class="l">' + esc(L(x.time)) + '</span><span class="v" style="font-weight:500">' + esc(L(x.what)) + "</span></div>";
      });
      html += "</div></section>";
    });
    return html;
  }

  function viewSaved() {
    var keys = state.fav;
    if (!keys.length) {
      return '<div class="empty">' + (state.lang === "ru" ? "Пока пусто. Нажмите ☆ на карточке, чтобы сохранить." : "Empty. Tap ☆ on a card to save it.") + "</div>";
    }
    var html = "";
    keys.forEach(function (k) {
      var parts = k.split(":");
      var item = findItem(parts[0], parts[1]);
      if (item) html += itemCard(item, parts[0]);
    });
    return html;
  }

  function viewItem(catId, itemId) {
    if (catId === "faq") {
      var f = (window.GUIDE3 && window.GUIDE3.faq) || [];
      var qa = f[Number(itemId)];
      if (!qa) return '<div class="empty">' + (state.lang === "ru" ? "Не найдено" : "Not found") + "</div>";
      return '<article class="card"><h3 style="font-size:17px">' + esc(L(qa.q)) + '</h3><p class="desc" style="margin-top:10px">' + esc(L(qa.a)) + "</p></article>";
    }
    var item = findItem(catId, itemId);
    if (!item) return '<div class="empty">' + (state.lang === "ru" ? "Не найдено" : "Not found") + "</div>";
    var noPhoto = { food: 1, info: 1, faq: 1 };
    return itemCard(item, catId, { photo: !noPhoto[catId] });
  }

  function viewAbout() {
    var html = '<section class="card">';
    html += "<h3>" + (state.lang === "ru" ? "Паттайя · путеводитель" : "Pattaya · guide") + "</h3>";
    html += '<p class="desc">' + (state.lang === "ru"
      ? "Офлайн-приложение для iPhone: круглогодичный путеводитель по Паттайе — события, рынки, пляжи, острова, транспорт, аэропорты Бангкока, обмен валют в 9 валютах, новости Таиланда с переводом, официальный гид по TDAC, 110 озвученных фраз, цены и климат по месяцам. Работает без интернета после первого открытия."
      : "An offline iPhone app: a year-round Pattaya guide — events, markets, beaches, islands, transport, Bangkok airports, currency exchange in 9 currencies, Thailand news with translation, the official TDAC guide, 110 recorded phrases, prices and climate by month. Works offline after the first load.") + "</p>";
    html += '<div class="meta" style="margin-top:10px">';
    html += '<div class="row"><span class="l">' + (state.lang === "ru" ? "Версия" : "Version") + '</span><span class="v">1.7 · 2026</span></div>';
    html += '<div class="row"><span class="l">' + (state.lang === "ru" ? "Новости" : "News") + '</span><span class="v">' + (state.news && state.news.updatedAt ? fmtIso(state.news.updatedAt) : "—") + "</span></div>";
    html += '<div class="row"><span class="l">' + (state.lang === "ru" ? "Данные" : "Data") + '</span><span class="v">' + (state.live && state.live.updatedAt ? fmtIso(state.live.updatedAt) : "—") + "</span></div>";
    html += "</div></section>";

    html += '<section class="card" style="margin-top:10px"><h3 style="font-size:15px">' + (state.lang === "ru" ? "Как поставить на экран Домой" : "Add to Home Screen") + "</h3>";
    html += '<p class="desc">' + (state.lang === "ru"
      ? "Откройте приложение в Safari → кнопка «Поделиться» → «На экран Домой». Запускается как обычное приложение, без адресной строки."
      : "Open in Safari → Share → Add to Home Screen. It launches like a normal app, without the address bar.") + "</p></section>";

    html += '<section class="card" style="margin-top:10px"><h3 style="font-size:15px">' + (state.lang === "ru" ? "Фотографии" : "Photo credits") + "</h3>";
    html += '<p class="desc" style="font-size:12.5px">' + (state.lang === "ru"
      ? "Фотографии Паттайи — Wikimedia Commons, свободные лицензии. Авторы и лицензии:"
      : "Pattaya photos from Wikimedia Commons under free licences. Authors and licences:") + "</p>";
    html += '<div class="meta" style="margin-top:8px;font-size:12px">';
    [
      ["Vyacheslav Argenberg", "Pattaya Bay, Walking Street", "CC BY 4.0"],
      ["Stefan Fussan", "Tawaen Beach, Ko Lan", "CC BY-SA 3.0"],
      ["easy4444", "Jomtien Beach", "CC BY 3.0"],
      ["PattayaPatrol", "Night market", "CC BY-SA 4.0"],
      ["Rolf Heinrich", "Sanctuary of Truth", "CC BY 3.0"],
      ["Jonashtand", "Floating Market", "CC BY-SA 4.0"],
      ["Ilya Plekhanov", "Songthaew", "CC BY-SA 3.0"],
      ["pockethifi", "Fireworks", "CC BY 2.0"],
      ["Kgbo", "Pad Thai", "CC BY-SA 4.0"],
      ["iMahesh", "Pattaya skyline", "CC BY-SA 4.0"]
    ].forEach(function (c) {
      html += '<div class="row"><span class="l">' + esc(c[0]) + '</span><span class="v" style="font-weight:500">' + esc(c[1]) + " · " + esc(c[2]) + "</span></div>";
    });
    html += "</div>";
    html += '<p class="notice" style="margin-top:8px">commons.wikimedia.org</p>';
    html += "</section>";

    html += '<p class="footer">' + (state.lang === "ru"
      ? "Цены, время работы и события — ориентировочные. Проверяйте перед поездкой: Pattaya City, TAT, The Pattaya News.<br>Сделано для iPhone · работает офлайн"
      : "Prices, opening hours and events are approximate. Verify before travelling: Pattaya City, TAT, The Pattaya News.<br>Made for iPhone · works offline") + "</p>";
    return html;
  }

  function footer() {
    return '<p class="footer">' + (state.lang === "ru"
      ? "Цены и события ориентировочные — проверяйте перед покупкой.<br>Данные: " + (state.live && state.live.updatedAt ? fmtIso(state.live.updatedAt) : "13.12.2026") + " · v1.7"
      : "Prices and events are approximate — verify before booking.<br>Data: " + (state.live && state.live.updatedAt ? fmtIso(state.live.updatedAt) : "13.12.2026") + " · v1.7") + "</p>";
  }

  /* ---------- routing ---------- */
  function parseHash() {
    var h = (location.hash || "#/home").replace(/^#\/?/, "");
    var parts = h.split("/").filter(Boolean);
    if (!parts.length) return { name: "home", cat: null, id: null };
    if (parts[0] === "places") return { name: "places", cat: parts[1] || state.placesCat, id: null };
    if (parts[0] === "item") return { name: "item", cat: parts[1], id: parts[2] };
    return { name: parts[0], cat: null, id: null };
  }

  function titleFor(r) {
    if (r.name === "home") return state.lang === "ru" ? "Путеводитель" : "Guide";
    if (r.name === "events") return L(T.tab.events);
    if (r.name === "places") return L((catById(r.cat) || CATS[0]).title);
    if (r.name === "transport") return L(T.tab.transport);
    if (r.name === "more") return L(T.tab.more);
    if (r.name === "saved") return L(T.saved);
    if (r.name === "info") return state.lang === "ru" ? "Полезное" : "Practical info";
    if (r.name === "phrases") return state.lang === "ru" ? "Фразы" : "Phrases";
    if (r.name === "budget") return state.lang === "ru" ? "Бюджет" : "Budget";
    if (r.name === "prices") return state.lang === "ru" ? "Цены" : "Prices";
    if (r.name === "climate") return state.lang === "ru" ? "Климат" : "Climate";
    if (r.name === "airport") return state.lang === "ru" ? "Аэропорты" : "Airports";
    if (r.name === "money") return state.lang === "ru" ? "Деньги" : "Money";
    if (r.name === "news") return state.lang === "ru" ? "Новости" : "News";
    if (r.name === "tdac") return state.lang === "ru" ? "TDAC" : "TDAC";
    if (r.name === "faq") return state.lang === "ru" ? "Вопросы" : "FAQ";
    if (r.name === "itinerary") return state.lang === "ru" ? "Маршруты" : "Itineraries";
    if (r.name === "about") return state.lang === "ru" ? "О приложении" : "About";
    if (r.name === "item") {
      var it = findItem(r.cat, r.id);
      if (!it) return "—";
      return L(it.name || it.q);
    }
    return "Паттайя";
  }

  function eyebrowFor(r) {
    if (r.name === "home") return state.lang === "ru" ? "Паттайя · круглый год" : "Pattaya · all year";
    if (r.name === "item") return L((catById(r.cat) || { title: { ru: "Место", en: "Place" } }).title);
    return state.lang === "ru" ? "Паттайя" : "Pattaya";
  }

  function renderHeader() {
    var r = state.route;
    var canBack = r.name !== "home";
    var html = "";
    if (canBack) html += '<button class="iconbtn backbtn" id="backBtn" aria-label="' + esc(L(T.back)) + '">‹</button>';
    html += '<div class="titles"><div class="eyebrow">' + esc(eyebrowFor(r)) + "</div><h1>" + esc(titleFor(r)) + "</h1></div>";
    html += '<div class="actions">';
    html += '<button class="iconbtn" id="searchBtn" aria-label="' + esc(L(T.search)) + '">🔎</button>';
    html += '<button class="iconbtn langbtn" id="langBtn" aria-label="Language">' + (state.lang === "ru" ? "EN" : "RU") + "</button>";
    html += "</div>";
    $("#topbar").innerHTML = html;
  }

  function renderTabs() {
    var r = state.route;
    var active = r.name;
    if (r.name === "places" || r.name === "item") active = "places";
    if (r.name === "news") active = "home";
    if (r.name === "airport" || r.name === "money" || r.name === "transport") active = "transport";
    if (["info", "phrases", "budget", "prices", "faq", "itinerary", "climate", "about", "saved", "more", "tdac"].indexOf(r.name) !== -1) active = "more";
    $$("#tabbar .tab").forEach(function (b) {
      b.classList.toggle("on", b.getAttribute("data-tab") === active);
    });
    $$("#tabbar .tab span[data-i18n]").forEach(function (s) {
      var k = s.getAttribute("data-i18n").split(".")[1];
      s.textContent = L(T.tab[k]);
    });
  }

  function render() {
    state.route = parseHash();
    if (state.route.name === "places") state.placesCat = state.route.cat;

    var r = state.route;
    var html = "";
    switch (r.name) {
      case "home": html = viewHome(); break;
      case "events": html = viewEvents(); break;
      case "places": html = viewPlaces(r.cat); break;
      case "transport": html = viewTransport(); break;
      case "more": html = viewMore(); break;
      case "info": html = viewInfo(); break;
      case "phrases": html = viewPhrases(); break;
      case "budget": html = viewBudget(); break;
      case "prices": html = viewPrices(); break;
      case "climate": html = viewClimate(); break;
      case "airport": html = viewAirport(); break;
      case "money": html = viewMoney(); break;
      case "news": html = viewNews(); break;
      case "tdac": html = viewTdac(); break;
      case "faq": html = viewFaq(); break;
      case "itinerary": html = viewItinerary(); break;
      case "saved": html = viewSaved(); break;
      case "item": html = viewItem(r.cat, r.id); break;
      case "about": html = viewAbout(); break;
      default: html = viewHome();
    }
    $("#view").innerHTML = html;
    renderHeader();
    renderTabs();
    bindView();
    decorate();
    requestAnimationFrame(function () { window.scrollTo(0, 0); });
  }

  /* ---------- photos, reveal & parallax ---------- */
  var io = null;
  var revealEls = [];
  function revealNow() {
    var vh = window.innerHeight || 800;
    revealEls.forEach(function (el) {
      if (el.classList.contains("in")) return;
      var r = el.getBoundingClientRect();
      if (r.top < vh * 0.98 && r.bottom > -60) el.classList.add("in");
    });
  }
  window.addEventListener("scroll", function () { revealNow(); }, { passive: true });

  function decorate() {
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var els = $$("#view > section, #view > .card, #view > .rows, #view > details, #view > .budgets, #view > .faq > details, #view > .chips, #view > .quickgrid, #view > .rate3");
    revealEls = els;
    els.forEach(function (el, i) {
      el.classList.add("rv");
      el.style.setProperty("--i", String(Math.min(i, 8)));
    });
    if (reduce || !("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("in"); });
    } else {
      if (io) io.disconnect();
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
        });
      }, { rootMargin: "0px 0px -6% 0px", threshold: 0.04 });
      els.forEach(function (el) { io.observe(el); });
      // safety net: IntersectionObserver can be throttled in background tabs
      setTimeout(revealNow, 700);
      setTimeout(revealNow, 2200);
    }
    // animated numbers (rates, counters)
    $$("[data-count]").forEach(function (el) {
      var target = parseFloat(el.getAttribute("data-count"));
      var dec = parseInt(el.getAttribute("data-dec") || "0", 10);
      if (!Number.isFinite(target)) return;
      if (reduce || document.visibilityState === "hidden") { el.textContent = fmtNum(target, dec); return; }
      var start = null, dur = 760, done = false;
      function finalize() {
        if (done) return;
        done = true;
        el.textContent = fmtNum(target, dec);
      }
      function step(ts) {
        if (!start) start = ts;
        var p = Math.min(1, (ts - start) / dur);
        var e = 1 - Math.pow(1 - p, 3);
        el.textContent = fmtNum(target * e, dec);
        if (p < 1) requestAnimationFrame(step);
        else finalize();
      }
      requestAnimationFrame(step);
      // rAF pauses in background tabs — never leave a zero on screen
      setTimeout(finalize, dur + 400);
    });

    // hero images: warm the cache so the slideshow never flashes empty
    ["images/hero.jpg", "images/koh-larn.jpg", "images/walking.jpg", "images/skyline.jpg"].forEach(function (src) {
      var im = new Image(); im.src = src;
    });
  }

  var heroRAF = 0;
  function heroParallax() {
    var bg = document.querySelector("#view .hero-bg");
    if (!bg || heroRAF) return;
    heroRAF = requestAnimationFrame(function () {
      heroRAF = 0;
      var y = window.scrollY || 0;
      if (y < 520) bg.style.transform = "translate3d(0," + (y * 0.16).toFixed(1) + "px,0)";
    });
  }
  window.addEventListener("scroll", heroParallax, { passive: true });

  function updateCalc() {
    var tx = $("#thbInput");
    if (!tx) return;
    var v = Math.max(0, parseFloat(tx.value) || 0);
    var sel = curByCode(state.calcCur);
    var out = $("#calcOut");
    if (out) out.textContent = calcAmount(sel.code, v);
    var label = $("#calcCurLabel");
    if (label) label.textContent = sel.code + " · " + sel.sym;
    $$("#calcGrid [data-cur]").forEach(function (b) {
      var code = b.getAttribute("data-cur");
      b.classList.toggle("on", code === sel.code);
      var cv = b.querySelector(".cv");
      if (cv) cv.textContent = calcAmount(code, v);
    });
  }

  function bindView() {
    var r = state.route;

    var rb = $("#refreshBtn");
    if (rb) rb.addEventListener("click", function () { loadLive(true); });

    var hr = $("#hardReload");
    if (hr) hr.addEventListener("click", hardReload);

    var tx = $("#thbInput");
    if (tx) {
      tx.addEventListener("input", updateCalc);
      $$("#calcGrid [data-cur]").forEach(function (b) {
        b.addEventListener("click", function () {
          state.calcCur = b.getAttribute("data-cur");
          try { localStorage.setItem("pg.calcCur", state.calcCur); } catch (err) {}
          updateCalc();
        });
      });
    }

    $$("[data-cat]").forEach(function (b) {
      b.addEventListener("click", function () { location.hash = "#/places/" + b.getAttribute("data-cat"); });
    });
    $$("[data-month]").forEach(function (b) {
      b.addEventListener("click", function () { state.eventMonth = b.getAttribute("data-month"); render(); });
    });
    $$("[data-news]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.newsFilter = b.getAttribute("data-news");
        var y = window.scrollY || 0;
        render();
        requestAnimationFrame(function () { window.scrollTo(0, y); });
      });
    });
    $$('[data-say]').forEach(function (b) {
      b.addEventListener("click", function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        Voice.speak(b.getAttribute("data-say"), b);
      });
    });

    $$("[data-phrase-cat]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.phraseCat = b.getAttribute("data-phrase-cat");
        stopSpeech();
        render();
      });
    });

    $$("[data-airhub]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.airHub = b.getAttribute("data-airhub");
        render();
      });
    });

    if (r.name === "tdac") bindTdac();

    var sb = $("#searchBtn");
    if (sb) sb.addEventListener("click", openSearch);
    var bb = $("#backBtn");
    if (bb) bb.addEventListener("click", function () { history.length > 1 ? history.back() : (location.hash = "#/home"); });
    var lb = $("#langBtn");
    if (lb) lb.addEventListener("click", function () {
      state.lang = state.lang === "ru" ? "en" : "ru";
      store();
      document.documentElement.lang = state.lang;
      render();
    });
  }

  /* ---------- favourites / share ---------- */
  document.addEventListener("click", function (ev) {
    var f = ev.target.closest ? ev.target.closest("[data-fav]") : null;
    if (f) {
      ev.preventDefault();
      ev.stopPropagation();
      var key = f.getAttribute("data-fav");
      toggleFav(key);
      f.classList.toggle("on", isFav(key));
      f.textContent = isFav(key) ? "★" : "☆";
      toast(isFav(key) ? (state.lang === "ru" ? "Сохранено" : "Saved") : (state.lang === "ru" ? "Удалено" : "Removed"));
      if (state.route.name === "saved") render();
      return;
    }
  });

  /* ---------- search ---------- */
  function openSearch() {
    var sheet = $("#searchSheet");
    sheet.classList.remove("hidden");
    var inp = $("#searchInput");
    inp.value = "";
    inp.placeholder = state.lang === "ru" ? "Пляжи, рынки, храмы, цены…" : "Beaches, markets, temples, prices…";
    renderSearch("");
    setTimeout(function () { inp.focus(); }, 50);
  }

  function closeSearch() {
    $("#searchSheet").classList.add("hidden");
  }

  function renderSearch(q) {
    var box = $("#searchResults");
    q = q.trim().toLowerCase();
    var items = allItems();
    items.push({
      cat: { id: "tdac", icon: "🛂", title: { ru: "Виза и въезд", en: "Visa & entry" } },
      item: {
        name: { ru: "TDAC — карта прибытия Таиланда", en: "TDAC — Thailand arrival card" },
        desc: { ru: "официальный гид по заполнению, бесплатно, за 3 дня", en: "official guide on how to fill it in, free, 3 days before" },
        map: "",
        href: "#/tdac"
      }
    });
    var infoList = (D().info || []).map(function (i) { return { cat: catById("info"), item: i }; });
    var transportList = (D().transport || []).map(function (i) { return { cat: catById("transport"), item: i }; });
    items = items.concat(infoList, transportList);
    ((window.GUIDE3 && window.GUIDE3.faq) || []).forEach(function (f, i) {
      items.push({ cat: catById("faq"), item: { id: String(i), name: f.q, desc: f.a, map: "", href: "#/faq" } });
    });

    if (!q) {
      box.innerHTML = '<p class="notice">' + (state.lang === "ru"
        ? "Ищите по названию: «Ко Лан», «рынок», «паром», «виза», «массаж»…"
        : "Search by name: “Koh Larn”, “market”, “ferry”, “visa”, “massage”…") + "</p>";
      return;
    }
    var res = items.filter(function (x) {
      var hay = (L(x.item.name) + " " + (x.item.desc ? L(x.item.desc) : "") + " " + (x.item.map || "") + " " + x.item.name.en + " " + x.item.name.ru).toLowerCase();
      return hay.indexOf(q) !== -1;
    }).slice(0, 40);

    if (!res.length) { box.innerHTML = '<div class="empty">' + esc(L(T.noresults)) + "</div>"; return; }
    box.innerHTML = res.map(function (x) {
      var href = x.item.href || ("#/item/" + x.cat.id + "/" + x.item.id);
      return '<a class="row" href="' + href + '" data-close-search>' +
        '<span class="ico">' + (x.cat.icon || "•") + '</span><div class="grow"><div>' + esc(L(x.item.name)) + "</div>" +
        '<div class="sub">' + esc(L(x.cat.title)) + '</div></div><span style="color:var(--muted)">›</span></a>';
    }).join("");
  }

  /* ---------- service worker ---------- */
  function hardReload() {
    if ("caches" in window) {
      caches.keys().then(function (keys) { return Promise.all(keys.map(function (k) { return caches.delete(k); })); })
        .then(function () { location.reload(); });
    } else {
      location.reload();
    }
  }

  function setupSW() {
    if (!("serviceWorker" in navigator) || !/^https?:$/.test(location.protocol)) return;
    navigator.serviceWorker.register("sw.js").then(function (reg) {
      function check(worker) {
        if (!worker) return;
        worker.addEventListener("statechange", function () {
          if (worker.state === "installed" && navigator.serviceWorker.controller) {
            toast(
              state.lang === "ru" ? "Готово обновление" : "Update ready",
              state.lang === "ru" ? "Обновить" : "Update",
              function () {
                worker.postMessage({ type: "SKIP_WAITING" });
                setTimeout(function () { location.reload(); }, 400);
              }
            );
          }
        });
      }
      if (reg.waiting) check(reg.waiting);
      reg.addEventListener("updatefound", function () { check(reg.installing); });
    }).catch(function () {});
  }

  /* ---------- boot ---------- */
  function boot() {
    document.documentElement.lang = state.lang;
    Voice.init();
    window.addEventListener("hashchange", function () { stopSpeech(); render(); });
    window.addEventListener("online", function () { toast(state.lang === "ru" ? "Онлайн" : "Online"); loadLive(false); });
    window.addEventListener("offline", function () { toast(state.lang === "ru" ? "Офлайн — данные сохранены" : "Offline — data saved"); });

    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState !== "visible") return;
      var last = Number(localStorage.getItem("pg.liveAt") || 0);
      if (Date.now() - last > 6 * 3600 * 1000) loadLive(false);
      var newsAt = Number(localStorage.getItem("pg.newsAt") || 0);
      if (Date.now() - newsAt > 3 * 3600 * 1000) loadNews();
      if (navigator.serviceWorker && navigator.serviceWorker.getRegistration) {
        navigator.serviceWorker.getRegistration().then(function (reg) { if (reg) reg.update(); }).catch(function () {});
      }
    });

    $$("#tabbar .tab").forEach(function (b) {
      b.addEventListener("click", function () {
        location.hash = "#/" + b.getAttribute("data-tab");
      });
    });

    $("#searchCancel").addEventListener("click", closeSearch);
    $("#searchInput").addEventListener("input", function (e) { renderSearch(e.target.value); });
    document.addEventListener("click", function (e) {
      var a = e.target.closest ? e.target.closest("[data-close-search]") : null;
      if (a) closeSearch();
    });

    var bar = $("#scrollbar i");
    if (bar) {
      var onScroll = function () {
        var h = document.documentElement;
        var max = h.scrollHeight - h.clientHeight;
        bar.style.transform = "scaleX(" + (max > 0 ? Math.min(1, (window.scrollY || 0) / max) : 0) + ")";
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
      onScroll();
    }

    render();
    loadLive(false);
    loadNews();
    setupSW();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
