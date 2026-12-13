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

  var DEFAULT_RATES = { base: "THB", RUB: 2.45, USD: 0.031, EUR: 0.027 };

  var DEFAULT_PRICES = [
    { id: "bahtbus", name: { ru: "Бас (сонгтэу) по городу", en: "Baht bus in town" }, value: { ru: "10–20 THB", en: "10–20 THB" }, asOf: "2026-12" },
    { id: "moto", name: { ru: "Мотобайк-такси, короткая поездка", en: "Motorbike taxi, short hop" }, value: { ru: "20–50 THB", en: "20–50 THB" }, asOf: "2026-12" },
    { id: "grab", name: { ru: "Grab/Bolt по городу", en: "Grab/Bolt across town" }, value: { ru: "60–150 THB", en: "60–150 THB" }, asOf: "2026-12" },
    { id: "ferry", name: { ru: "Паром до Ко Лан", en: "Ferry to Koh Larn" }, value: { ru: "30 THB", en: "30 THB" }, asOf: "2026-12" },
    { id: "speedboat", name: { ru: "Скоростная лодка до Ко Лан", en: "Speedboat to Koh Larn" }, value: { ru: "150–300 THB", en: "150–300 THB" }, asOf: "2026-12" },
    { id: "airport-bus", name: { ru: "Автобус Суварнабхуми → Паттайя", en: "Suvarnabhumi → Pattaya bus" }, value: { ru: "143 THB", en: "143 THB" }, asOf: "2026-12" },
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
    eventMonth: "all"
  };

  try { state.fav = JSON.parse(localStorage.getItem("pg.fav") || "[]"); } catch (e) { state.fav = []; }
  try { state.live = JSON.parse(localStorage.getItem("pg.live") || "null"); } catch (e) { state.live = null; }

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
      phrases: g2.phrases || [],
      itineraries: g2.itineraries || [],
      budget: g2.budget || [],
      weather: g1.weather || [],
      climate: g1.climate || [],
      prices: (live && Array.isArray(live.prices) && live.prices.length) ? live.prices : DEFAULT_PRICES
    };
  }

  function rates() {
    var r = (state.live && state.live.rates) || {};
    return {
      RUB: Number(r.RUB) || DEFAULT_RATES.RUB,
      USD: Number(r.USD) || DEFAULT_RATES.USD,
      EUR: Number(r.EUR) || DEFAULT_RATES.EUR
    };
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
    itinerary: "images/hero.jpg"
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

  function loadLive(manual) {
    if (manual) toast(state.lang === "ru" ? "Обновляю…" : "Refreshing…");
    var url = "data/live.json?ts=" + Date.now();
    fetch(url, { cache: "no-store" })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (j) {
        applyLive(j);
        localStorage.setItem("pg.liveAt", String(Date.now()));
        state.liveStatus = "ok";
        if (manual) toast(state.lang === "ru" ? "Данные обновлены" : "Data updated");
        render();
      })
      .catch(function () {
        state.liveStatus = "offline";
        if (manual) toast(state.lang === "ru" ? "Нет связи — показываю сохранённые данные" : "Offline — showing saved data");
        render();
      });
  }

  /* ---------- components ---------- */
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

    html += '<section class="card" style="margin-top:12px">';
    html += '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px">';
    html += "<div><h3 style='font-size:15px'>" + (state.lang === "ru" ? "Калькулятор валют" : "Currency calculator") + "</h3>";
    html += '<div class="s" style="font-size:12px;color:var(--muted)">' + (state.lang === "ru" ? "Курс обновляется автоматически" : "Rates update automatically") + "</div></div>";
    html += '<button class="btn ghost" id="refreshBtn" style="padding:6px 10px">⟳ ' + (state.lang === "ru" ? "Обновить" : "Refresh") + "</button>";
    html += "</div>";
    html += '<div class="exchange" style="margin-top:10px">';
    html += '<div><label>THB</label><input id="thbInput" type="number" inputmode="decimal" value="1000" min="0"></div>';
    html += '<div><label>RUB</label><div class="rate-out" id="rubOut">' + (1000 * r.RUB).toFixed(0) + " ₽</div></div>";
    html += "</div>";
    html += '<div class="s" style="font-size:12px;color:var(--muted);margin-top:6px" id="usdOut">$' + (1000 * r.USD).toFixed(1) + " · €" + (1000 * r.EUR).toFixed(1) + "</div>";
    html += "</section>";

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

  function viewTransport() {
    var d = D();
    var html = bannerHtml("transport", "🚐",
      state.lang === "ru" ? "Транспорт" : "Getting around",
      state.lang === "ru" ? "сонгтеу, байк, Grab, паромы" : "songthaew, bike, Grab, ferries");
    if (!d.transport.length) return html + '<div class="empty">' + (state.lang === "ru" ? "Раздел наполняется" : "Coming soon") + "</div>";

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
    html += '<div class="actions"><button class="btn" id="refreshBtn">⟳ ' + (state.lang === "ru" ? "Обновить цены и события" : "Refresh prices & events") + "</button>";
    html += '<button class="btn ghost" id="hardReload">' + (state.lang === "ru" ? "Обновить приложение" : "Update app") + "</button></div>";
    html += '<p class="notice" style="margin-top:8px">' + (state.lang === "ru"
      ? "Курс валют и погода подтягиваются автоматически. Цены и события — из data/live.json, обновляются ежедневно."
      : "Rates and weather load automatically. Prices and events come from data/live.json and update daily.") + "</p>";
    html += "</section>";

    html += '<section class="section"><div class="rows">';
    html += moreRow("#/saved", "⭐", state.lang === "ru" ? "Избранное" : "Saved", state.fav.length ? String(state.fav.length) : "");
    html += moreRow("#/info", "ℹ️", state.lang === "ru" ? "Полезная информация" : "Practical info", state.lang === "ru" ? "виза, деньги, связь" : "visa, money, SIM");
    html += moreRow("#/phrases", "🗣", state.lang === "ru" ? "Фразы" : "Phrases", "สวัสดี");
    html += moreRow("#/budget", "💰", state.lang === "ru" ? "Бюджет" : "Budget", "THB");
    html += moreRow("#/prices", "💵", state.lang === "ru" ? "Актуальные цены" : "Current prices", state.lang === "ru" ? "обновляются" : "auto-updated");
    html += moreRow("#/climate", "🌤", state.lang === "ru" ? "Климат по месяцам" : "Climate by month", state.lang === "ru" ? "когда ехать" : "when to go");
    html += moreRow("#/faq", "❓", state.lang === "ru" ? "Вопросы и ответы" : "FAQ", state.lang === "ru" ? "14 ответов" : "14 answers");
    html += moreRow("#/itinerary", "📅", state.lang === "ru" ? "Маршруты" : "Itineraries", "3 / 7");
    html += moreRow("#/about", "⚙️", state.lang === "ru" ? "О приложении" : "About", "v1.0");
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

  function viewPrices() {    var d = D();
    var html = '<section class="card">';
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
    if (!d.info.length) return html + '<div class="empty">' + (state.lang === "ru" ? "Раздел наполняется" : "Coming soon") + "</div>";
    d.info.forEach(function (i) { html += itemCard(i, "info"); });
    return html;
  }

  function viewPhrases() {
    var d = D();
    if (!d.phrases.length) return '<div class="empty">' + (state.lang === "ru" ? "Раздел наполняется" : "Coming soon") + "</div>";
    var html = '<div class="rows">';
    d.phrases.forEach(function (p) {
      var label = state.lang === "ru" ? p.ru : p.en;
      html += '<div class="phrase"><div><div class="ru">' + esc(label) + '</div><div class="pr">' + esc(p.pron || "") + "</div></div>";
      html += '<div style="text-align:right"><div class="th">' + esc(p.thai || "") + "</div>" + (p.thai ? '<button class="speak" data-say="' + esc(p.thai) + '" aria-label="speak">🔊</button>' : "") + "</div></div>";
    });
    html += "</div>";
    html += '<p class="notice" style="margin-top:12px">' + (state.lang === "ru" ? "Кнопка 🔊 озвучивает тайскую фразу голосом iOS." : "The 🔊 button speaks the Thai phrase using iOS voice.") + "</p>";
    return html;
  }

  function viewBudget() {
    var d = D();
    if (!d.budget.length) return '<div class="empty">' + (state.lang === "ru" ? "Раздел наполняется" : "Coming soon") + "</div>";
    var html = '<div class="budgets">';
    d.budget.forEach(function (b) {
      html += '<div class="budget"><h4>' + esc(L(b.name)) + '</h4><div class="p">' + esc(L(b.perDay)) + '</div><div class="i">' + esc(L(b.includes)) + "</div></div>";
    });
    html += "</div>";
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
      ? "Офлайн-приложение для iPhone: круглогодичный путеводитель по Паттайе — события, рынки, пляжи, острова, транспорт, цены, климат по месяцам и практическая информация. Работает без интернета после первого открытия."
      : "An offline iPhone app: a year-round Pattaya guide — events, markets, beaches, islands, transport, prices, climate by month and practical info. Works offline after the first load.") + "</p>";
    html += '<div class="meta" style="margin-top:10px">';
    html += '<div class="row"><span class="l">' + (state.lang === "ru" ? "Версия" : "Version") + '</span><span class="v">1.2 · 2026</span></div>';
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
      ? "Цены и события ориентировочные — проверяйте перед покупкой.<br>Данные: " + (state.live && state.live.updatedAt ? fmtIso(state.live.updatedAt) : "13.12.2026")
      : "Prices and events are approximate — verify before booking.<br>Data: " + (state.live && state.live.updatedAt ? fmtIso(state.live.updatedAt) : "13.12.2026")) + "</p>";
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
    if (["info", "phrases", "budget", "prices", "faq", "itinerary", "about", "saved", "more"].indexOf(r.name) !== -1) active = "more";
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
  function decorate() {
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var els = $$("#view > section, #view > .card, #view > .rows, #view > details, #view > .budgets, #view > .faq > details, #view > .chips");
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
    }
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

  function bindView() {
    var r = state.route;

    var rb = $("#refreshBtn");
    if (rb) rb.addEventListener("click", function () { loadLive(true); });

    var hr = $("#hardReload");
    if (hr) hr.addEventListener("click", hardReload);

    var tx = $("#thbInput");
    if (tx) {
      tx.addEventListener("input", function () {
        var v = parseFloat(tx.value) || 0;
        var rt = rates();
        $("#rubOut").textContent = (v * rt.RUB).toFixed(0) + " ₽";
        $("#usdOut").textContent = "$" + (v * rt.USD).toFixed(1) + " · €" + (v * rt.EUR).toFixed(1);
      });
    }

    $$("[data-cat]").forEach(function (b) {
      b.addEventListener("click", function () { location.hash = "#/places/" + b.getAttribute("data-cat"); });
    });
    $$("[data-month]").forEach(function (b) {
      b.addEventListener("click", function () { state.eventMonth = b.getAttribute("data-month"); render(); });
    });
    $$('[data-say]').forEach(function (b) {
      b.addEventListener("click", function () {
        var u = new SpeechSynthesisUtterance(b.getAttribute("data-say"));
        u.lang = "th-TH";
        speechSynthesis.speak(u);
      });
    });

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
    window.addEventListener("hashchange", render);
    window.addEventListener("online", function () { toast(state.lang === "ru" ? "Онлайн" : "Online"); loadLive(false); });
    window.addEventListener("offline", function () { toast(state.lang === "ru" ? "Офлайн — данные сохранены" : "Offline — data saved"); });

    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState !== "visible") return;
      var last = Number(localStorage.getItem("pg.liveAt") || 0);
      if (Date.now() - last > 6 * 3600 * 1000) loadLive(false);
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

    render();
    loadLive(false);
    setupSW();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
