/* Pattaya Guide — data part 1: meta, weather, events, beaches, islands */
window.GUIDE = {
  updated: { ru: "Обновлено: декабрь 2026", en: "Updated: December 2026" },
  season: { ru: "Круглый год · тропики без зимы", en: "All year · tropical, no winter" },

  climate: [
    {
      m: { ru: "Январь", en: "January" }, t: "+23…+31", sea: "+27", rain: { ru: "1–2 дня", en: "1–2 days" },
      badge: { ru: "Пик сезона", en: "Peak season" }, level: "high",
      note: { ru: "Лучший месяц: сухо, море спокойное, вечером +24. Отели дороже всего, бронируйте заранее.", en: "The best month: dry, calm sea, +24 in the evening. Hotels are at their priciest — book ahead." }
    },
    {
      m: { ru: "Февраль", en: "February" }, t: "+24…+31", sea: "+27", rain: { ru: "1–2 дня", en: "1–2 days" },
      badge: { ru: "Пик сезона", en: "Peak season" }, level: "high",
      note: { ru: "Почти как январь, но людей больше из-за китайского Нового года. Ветер чуть сильнее — хорошо для кайтсерфинга.", en: "Much like January but busier thanks to Chinese New Year. A bit more wind — good for kitesurfing." }
    },
    {
      m: { ru: "Март", en: "March" }, t: "+25…+32", sea: "+28", rain: { ru: "2–3 дня", en: "2–3 days" },
      badge: { ru: "Жарко", en: "Hot" }, level: "mid",
      note: { ru: "Сезон ещё сухой, но жара растёт. Месяц Pattaya Music Festival — бесплатные концерты на пляже.", en: "Still dry but heating up. Pattaya Music Festival brings free beach concerts." }
    },
    {
      m: { ru: "Апрель", en: "April" }, t: "+26…+33", sea: "+29", rain: { ru: "4–5 дней", en: "4–5 days" },
      badge: { ru: "Самый жаркий", en: "Hottest" }, level: "mid",
      note: { ru: "Пекло к полудню, спасает море и кондиционер. Сонгкран 13–19 апреля: город обливают водой, это праздник, а не беспорядки.", en: "Scorching by noon; the sea and air-con save you. Songkran on 13–19 April: the whole city throws water — it's a festival, not a riot." }
    },
    {
      m: { ru: "Май", en: "May" }, t: "+26…+32", sea: "+30", rain: { ru: "8–10 дней", en: "8–10 days" },
      badge: { ru: "Начало дождей", en: "Rains begin" }, level: "mid",
      note: { ru: "Первые ливни: обычно 30–60 минут во второй половине дня. Море самое тёплое за год. Цены падают.", en: "First downpours, usually 30–60 minutes in the afternoon. The sea is at its warmest. Prices drop." }
    },
    {
      m: { ru: "Июнь", en: "June" }, t: "+26…+31", sea: "+29", rain: { ru: "10–12 дней", en: "10–12 days" },
      badge: { ru: "Низкий сезон", en: "Low season" }, level: "low",
      note: { ru: "Дожди короткие, между ними солнце. Отели дешевле на 30–50%, острова полупустые — лучший баланс цены и погоды.", en: "Short showers with sun in between. Hotels are 30–50% cheaper and the islands are half empty — the best value for weather." }
    },
    {
      m: { ru: "Июль", en: "July" }, t: "+26…+31", sea: "+29", rain: { ru: "10–12 дней", en: "10–12 days" },
      badge: { ru: "Низкий сезон", en: "Low season" }, level: "low",
      note: { ru: "Похож на июнь, волны на море сильнее — на Ко Лан выбирайте Таваен, он закрыт от ветра. Сезонных скидок много.", en: "Like June, with bigger waves — on Koh Larn pick Tawaen, which is sheltered. Plenty of seasonal discounts." }
    },
    {
      m: { ru: "Август", en: "August" }, t: "+26…+31", sea: "+29", rain: { ru: "11–13 дней", en: "11–13 days" },
      badge: { ru: "Дожди", en: "Rainy" }, level: "low",
      note: { ru: "Самый ветреный месяц: кайтсерфинг, вейкборд, парусники. 12 августа — День матери, выходной.", en: "The windiest month: kiteboarding, wakeboarding, sailing. 12 August is Mother's Day, a public holiday." }
    },
    {
      m: { ru: "Сентябрь", en: "September" }, t: "+25…+31", sea: "+29", rain: { ru: "14–16 дней", en: "14–16 days" },
      badge: { ru: "Самый дождливый", en: "Wettest" }, level: "low",
      note: { ru: "Ливни чаще, но всё ещё короткие. Минимум туристов и максимум скидок — берите зонт и планируйте ТЦ, аквариум, массаж.", en: "More frequent but still short showers. Fewest tourists and deepest discounts — pack an umbrella and plan malls, the aquarium, massage." }
    },
    {
      m: { ru: "Октябрь", en: "October" }, t: "+25…+31", sea: "+29", rain: { ru: "12–14 дней", en: "12–14 days" },
      badge: { ru: "Дожди стихают", en: "Rains ease" }, level: "low",
      note: { ru: "К концу месяца заметно суше. Вегетарианский фестиваль в Наклуа — 9 дней вегетарианской еды и шествий.", en: "Noticeably drier by late October. The Naklua Vegetarian Festival brings nine days of vegetarian food and processions." }
    },
    {
      m: { ru: "Ноябрь", en: "November" }, t: "+24…+31", sea: "+28", rain: { ru: "5–6 дней", en: "5–6 days" },
      badge: { ru: "Сезон начинается", en: "Season starts" }, level: "high",
      note: { ru: "Лучший компромисс: уже сухо, ещё не пик цен. Фестиваль фейерверков и Лой Кратонг — два повода приехать.", en: "The sweet spot: dry already, not yet peak prices. The Fireworks Festival and Loy Krathong are two reasons to come." }
    },
    {
      m: { ru: "Декабрь", en: "December" }, t: "+23…+30", sea: "+27", rain: { ru: "2–3 дня", en: "2–3 days" },
      badge: { ru: "Пик сезона", en: "Peak season" }, level: "high",
      note: { ru: "Комфортная жара, сухо, вечером +24. Новый год на Бали-Хай — главная ночь года, отели бронируйте за 2–3 месяца.", en: "Comfortable heat, dry, +24 in the evening. New Year at Bali Hai is the night of the year — book hotels 2–3 months ahead." }
    }
  ],

  events: [
    {
      id: "countdown",
      month: "dec",
      date: { ru: "31 декабря 2026, 18:00 → 00:30", en: "31 Dec 2026, 18:00 → 00:30" },
      name: { ru: "Pattaya Countdown 2027", en: "Pattaya Countdown 2027" },
      badge: { ru: "Главное событие", en: "Headline event" },
      tag: "must",
      desc: {
        ru: "Новогодний концерт и салют над Бали-Хай Пиер. Сцена на пляже, тайские поп-звёзды, фейерверк ровно в полночь. Вход свободный. Beach Road перекрывают с ~20:00, так что приезжайте заранее и уходите пешком.",
        en: "New Year concert and fireworks over Bali Hai Pier. Beach stage, Thai pop acts, midnight fireworks. Free entry. Beach Road closes around 20:00 — arrive early and plan to walk out."
      },
      meta: [
        { l: { ru: "Где", en: "Where" }, v: { ru: "Bali Hai Pier и Beach Road", en: "Bali Hai Pier & Beach Road" } },
        { l: { ru: "Цена", en: "Price" }, v: { ru: "Бесплатно", en: "Free" } },
        { l: { ru: "Совет", en: "Tip" }, v: { ru: "Приходите к 19:00–20:00, берите воду и наличные", en: "Come by 19:00–20:00, bring water and cash" } }
      ],
      map: "Bali Hai Pier Pattaya"
    },
    {
      id: "walking-ny",
      month: "dec",
      date: { ru: "31 декабря → 1 января", en: "31 Dec → 1 Jan" },
      name: { ru: "Новый год на Walking Street", en: "New Year on Walking Street" },
      badge: { ru: "Ночная жизнь", en: "Nightlife" },
      desc: {
        ru: "Улица становится одной большой вечеринкой: бары выносят столики на улицу, диджеи играют до утра. Многолюдно и шумно — не лучшее место с детьми, но атмосфера настоящая.",
        en: "The street turns into one big party: bars spill onto the road, DJs play until dawn. Crowded and loud — not the place for kids, but the atmosphere is real."
      },
      meta: [
        { l: { ru: "Где", en: "Where" }, v: { ru: "Walking Street, Южная Паттайя", en: "Walking Street, South Pattaya" } },
        { l: { ru: "Цена", en: "Price" }, v: { ru: "Вход свободный, напитки платные", en: "Free entry, drinks paid" } }
      ],
      map: "Walking Street Pattaya"
    },
    {
      id: "xmas",
      month: "dec",
      date: { ru: "24–25 декабря", en: "24–25 December" },
      name: { ru: "Рождественские ужины в отелях", en: "Christmas dinners in hotels" },
      badge: { ru: "Еда", en: "Food" },
      desc: {
        ru: "Буфеты и сет-меню в Hilton, Royal Cliff, Dusit Thani, Centara Grand, Amari. Бронируйте за 1–2 недели: в высокий сезон залы заполняются. Средний чек 1 500–3 500 THB с человека.",
        en: "Buffets and set menus at Hilton, Royal Cliff, Dusit Thani, Centara Grand, Amari. Book 1–2 weeks ahead in high season. Expect 1,500–3,500 THB per person."
      },
      meta: [
        { l: { ru: "Цена", en: "Price" }, v: { ru: "1 500–3 500 THB", en: "1,500–3,500 THB" } },
        { l: { ru: "Бронь", en: "Booking" }, v: { ru: "Напрямую в отеле или через Agoda", en: "Direct with the hotel or via Agoda" } }
      ],
      map: "Hilton Pattaya"
    },
    {
      id: "constitution",
      month: "dec",
      date: { ru: "10 декабря", en: "10 December" },
      name: { ru: "День Конституции", en: "Constitution Day" },
      badge: { ru: "Гос. праздник", en: "Public holiday" },
      desc: {
        ru: "Официальный выходной: закрыты банки, госучреждения, часть музеев. Торговые центры, рынки и туристические места работают как обычно.",
        en: "Official holiday: banks, government offices and some museums close. Malls, markets and tourist spots run as usual."
      },
      meta: [
        { l: { ru: "Что закрыто", en: "Closed" }, v: { ru: "Банки, госорганы, почта", en: "Banks, government offices, post" } }
      ]
    },
    {
      id: "taksin",
      month: "dec",
      date: { ru: "28 декабря", en: "28 December" },
      name: { ru: "День короля Таксина", en: "King Taksin Day" },
      badge: { ru: "Гос. праздник", en: "Public holiday" },
      desc: {
        ru: "Выходной в память короля Таксина Великого. Церемонии у храмов, вечером — концерты и ярмарки в парках.",
        en: "Holiday honouring King Taksin the Great. Temple ceremonies, evening concerts and fairs in parks."
      },
      meta: [
        { l: { ru: "Где смотреть", en: "Where" }, v: { ru: "Городской парк, храмы", en: "City park, temples" } }
      ]
    },
    {
      id: "ny-day",
      month: "jan",
      date: { ru: "1 января 2027", en: "1 January 2027" },
      name: { ru: "Новый год · официальный выходной", en: "New Year's Day" },
      badge: { ru: "Гос. праздник", en: "Public holiday" },
      desc: {
        ru: "После ночного праздника город спит до полудня. Пляжи и кафе работают, банки и часть магазинов — нет. Хороший день для Ко Лан: лодки ходят по расписанию.",
        en: "After the night party the city sleeps until noon. Beaches and cafés are open, banks and some shops are not. A good day for Koh Larn — boats run on schedule."
      },
      meta: [
        { l: { ru: "Совет", en: "Tip" }, v: { ru: "Уточните расписание парома 1 января", en: "Check ferry times for 1 Jan" } }
      ]
    },
    {
      id: "wonderfruit",
      month: "dec",
      date: { ru: "середина декабря (даты уточняйте)", en: "mid-December (check dates)" },
      name: { ru: "Wonderfruit Festival", en: "Wonderfruit Festival" },
      badge: { ru: "Музыка · 15 мин от города", en: "Music · 15 min away" },
      desc: {
        ru: "Большой фестиваль музыки, искусства и еды в Siam Country Club (район Паттайи). Несколько сцен, кемпинг, ночные сеты. Билеты 6 000–12 000 THB, продаются заранее.",
        en: "Big music, art and food festival at Siam Country Club (Pattaya area). Several stages, camping, late sets. Tickets 6,000–12,000 THB, sold in advance."
      },
      meta: [
        { l: { ru: "Билеты", en: "Tickets" }, v: { ru: "6 000–12 000 THB, только онлайн", en: "6,000–12,000 THB, online only" } },
        { l: { ru: "Дорога", en: "Getting there" }, v: { ru: "Grab/Bolt ~250–400 THB из центра", en: "Grab/Bolt ~250–400 THB from centre" } }
      ],
      map: "Siam Country Club Pattaya"
    },
    {
      id: "children",
      month: "jan",
      date: { ru: "9 января 2027 (2-я суббота)", en: "9 January 2027 (2nd Saturday)" },
      name: { ru: "День детей", en: "Children's Day" },
      badge: { ru: "С детьми", en: "With kids" },
      desc: {
        ru: "Национальный праздник: многие аттракционы, зоопарки и музеи делают бесплатный вход или скидки, на авиабазе U-Tapao — open house с самолётами. Очереди большие, приезжайте к открытию.",
        en: "National holiday: many attractions, zoos and museums offer free entry or discounts, and U-Tapao airbase hosts an open house with aircraft. Long queues — arrive at opening."
      },
      meta: [
        { l: { ru: "Идеи", en: "Ideas" }, v: { ru: "Nong Nooch, Underwater World, Mini Siam, U-Tapao", en: "Nong Nooch, Underwater World, Mini Siam, U-Tapao" } },
        { l: { ru: "Совет", en: "Tip" }, v: { ru: "Берите воду и кепку, тень на аттракционах кончается", en: "Bring water and a cap, shade runs out" } }
      ]
    },
    {
      id: "teachers",
      month: "jan",
      date: { ru: "16 января", en: "16 January" },
      name: { ru: "День учителей", en: "Teachers' Day" },
      badge: { ru: "Гос. праздник", en: "Public holiday" },
      desc: {
        ru: "Школы устраивают церемонии, музеи и парки — скидки для учителей. Для туриста почти незаметно, но часть госучреждений закрыта.",
        en: "Schools hold ceremonies, museums and parks offer teacher discounts. Barely noticeable for tourists, but some government offices close."
      },
      meta: [
        { l: { ru: "Влияние", en: "Impact" }, v: { ru: "Минимальное", en: "Minimal" } }
      ]
    },
    {
      id: "naklua-walk",
      month: "dec",
      date: { ru: "субботы декабря–января, 16:00–22:00", en: "Saturdays Dec–Jan, 16:00–22:00" },
      name: { ru: "Naklua Walk & Eat", en: "Naklua Walk & Eat" },
      badge: { ru: "Уличная еда", en: "Street food" },
      desc: {
        ru: "Старый рынок Наклуа превращается в фуд-стрит: морепродукты на гриле, тайские десерты, живая музыка. Атмосфернее и дешевле, чем в центре. Даты уточняйте в местных группах.",
        en: "The old Naklua market turns into a food street: grilled seafood, Thai desserts, live music. More local and cheaper than the centre. Check local pages for dates."
      },
      meta: [
        { l: { ru: "Где", en: "Where" }, v: { ru: "Naklua Old Market, Soi 18", en: "Naklua Old Market, Soi 18" } },
        { l: { ru: "Цена", en: "Price" }, v: { ru: "50–200 THB за блюдо", en: "50–200 THB per dish" } }
      ],
      map: "Naklua Old Market Pattaya"
    },
    {
      id: "temple-fair",
      month: "dec",
      date: { ru: "плавающие даты, декабрь–январь", en: "floating dates, Dec–Jan" },
      name: { ru: "Храмовые ярмарки (ngan wat)", en: "Temple fairs (ngan wat)" },
      badge: { ru: "Локальное", en: "Local" },
      desc: {
        ru: "Wat Chai Mongkhon, Wat Nong Prue и храмы Наклуа проводят ярмарки: колесо обозрения, лотереи, лампа (тайский поп-фолк) на сцене, еда за 20–50 THB. Настоящая Таиланд без туристической наценки.",
        en: "Wat Chai Mongkhon, Wat Nong Prue and Naklua temples host fairs: ferris wheel, lotteries, mor lam music on stage, food for 20–50 THB. Real Thailand without tourist mark-ups."
      },
      meta: [
        { l: { ru: "Как узнать", en: "How to find" }, v: { ru: "Афиши у храма, местные Facebook-группы", en: "Posters at the temple, local Facebook groups" } },
        { l: { ru: "Вечер", en: "Evening" }, v: { ru: "Лучше после 18:00", en: "Best after 18:00" } }
      ]
    },
    {
      id: "cny",
      month: "feb",
      date: { ru: "6 февраля 2027 (подготовка с конца января)", en: "6 February 2027 (prep from late Jan)" },
      name: { ru: "Китайский Новый год", en: "Chinese New Year" },
      badge: { ru: "Февраль", en: "February" },
      desc: {
        ru: "В Паттайе большая китайско-тайская община: храм в Наклуа, шествия, красные фонари, ярмарки начинаются уже в конце января.",
        en: "Pattaya has a large Thai-Chinese community: the Naklua shrine, processions, red lanterns and fairs start in late January."
      },
      meta: [
        { l: { ru: "Где", en: "Where" }, v: { ru: "Naklua Chinese Shrine, Walking Street", en: "Naklua Chinese Shrine, Walking Street" } }
      ],
      map: "Naklua Chinese Shrine Pattaya"
    },
    {
      id: "fireworks-fest",
      month: "nov",
      date: { ru: "конец ноября (следующий — ноябрь 2027)", en: "late November (next: Nov 2027)" },
      name: { ru: "Pattaya International Fireworks Festival", en: "Pattaya International Fireworks Festival" },
      badge: { ru: "Фейерверки", en: "Fireworks" },
      desc: {
        ru: "Двухдневный фестиваль фейерверков над заливом — обычно последние выходные ноября. Пляжи забиты, лучшие точки у Бали-Хай и на Пратамнаке.",
        en: "Two-day fireworks festival over the bay, usually the last weekend of November. Beaches are packed; the best spots are Bali Hai and Pratamnak."
      },
      meta: [
        { l: { ru: "Когда", en: "When" }, v: { ru: "Последние выходные ноября", en: "Last weekend of November" } }
      ]
    },
    {
      id: "music-fest",
      month: "mar",
      date: { ru: "март 2027", en: "March 2027" },
      name: { ru: "Pattaya Music Festival", en: "Pattaya Music Festival" },
      badge: { ru: "Музыка", en: "Music" },
      desc: {
        ru: "Бесплатные концерты на нескольких пляжных сценах в течение месяца: тайский поп, рок, джаз. Афишу публикуют в марте.",
        en: "Free concerts on several beach stages throughout the month: Thai pop, rock, jazz. The line-up is published in March."
      },
      meta: [
        { l: { ru: "Цена", en: "Price" }, v: { ru: "Бесплатно", en: "Free" } }
      ]
    },
    {
      id: "songkran",
      month: "apr",
      date: { ru: "13–19 апреля, главный день — 19-е", en: "13–19 April, main day the 19th" },
      name: { ru: "Сонгкран · тайский Новый год", en: "Songkran · Thai New Year" },
      badge: { ru: "Главный праздник года", en: "Biggest festival" },
      tag: "must",
      desc: {
        ru: "Три официальных дня 13–15 апреля, а в Паттайе гуляют до 19-го (Wan Lai). Город превращается в водную битву: ведра, пистолеты, пикапы с бочками. Вода — уважение, а не агрессия: не обливайте монахов и пожилых людей без согласия. Техника в гермопакете, документы — в отеле.",
        en: "Three official days on 13–15 April, but Pattaya keeps going until the 19th (Wan Lai). The city becomes a water battle: buckets, guns, pickups with barrels. Water is respect, not aggression — don't soak monks or elderly people uninvited. Phone in a dry bag, documents in the hotel."
      },
      meta: [
        { l: { ru: "Где", en: "Where" }, v: { ru: "Beach Road, Second Road, Soi Buakhao", en: "Beach Road, Second Road, Soi Buakhao" } },
        { l: { ru: "Цена", en: "Price" }, v: { ru: "Бесплатно, вода и пакеты 20–100 THB", en: "Free; water and bags 20–100 THB" } },
        { l: { ru: "Совет", en: "Tip" }, v: { ru: "Отели в эти дни дороже, транспорт стоит", en: "Hotels cost more and traffic stalls these days" } }
      ],
      map: "Beach Road Pattaya"
    },
    {
      id: "visakha",
      month: "may",
      date: { ru: "май, день полнолуния (даты плавающие)", en: "May, full-moon day (dates vary)" },
      name: { ru: "Висакха Буча", en: "Visakha Bucha" },
      badge: { ru: "Храмы · свечи", en: "Temples · candles" },
      desc: {
        ru: "Главный буддийский праздник: рождение, просветление и уход Будды. Вечером верующие идут по кругу вокруг храма со свечами — в Wat Chai Mongkhon это красиво и спокойно. Алкоголь в этот день не продают.",
        en: "The main Buddhist holiday: the Buddha's birth, enlightenment and passing. In the evening people walk clockwise around the temple with candles — beautiful and calm at Wat Chai Mongkhon. Alcohol sales are banned that day."
      },
      meta: [
        { l: { ru: "Где", en: "Where" }, v: { ru: "Wat Chai Mongkhon, Wat Nong Prue", en: "Wat Chai Mongkhon, Wat Nong Prue" } },
        { l: { ru: "Дресс-код", en: "Dress code" }, v: { ru: "Закрытые плечи и колени, снять обувь", en: "Covered shoulders and knees, shoes off" } }
      ]
    },
    {
      id: "pride",
      month: "jun",
      date: { ru: "июнь (даты уточняйте)", en: "June (check dates)" },
      name: { ru: "Pattaya Pride", en: "Pattaya Pride" },
      badge: { ru: "Прайд · город", en: "Pride · city" },
      desc: {
        ru: "Месяц прайда: радужные флаги по всему городу, шествие и вечеринки в барах Джомтьена и Walking Street. Вход на уличную часть свободный, концерты и шоу — по билетам.",
        en: "Pride month: rainbow flags across town, a parade and parties in Jomtien and Walking Street bars. The street events are free; concerts and shows are ticketed."
      },
      meta: [
        { l: { ru: "Где", en: "Where" }, v: { ru: "Jomtien Complex, Walking Street", en: "Jomtien Complex, Walking Street" } },
        { l: { ru: "Цена", en: "Price" }, v: { ru: "Улица — бесплатно", en: "Street events — free" } }
      ],
      map: "Jomtien Complex Pattaya"
    },
    {
      id: "asalha",
      month: "jul",
      date: { ru: "июль, день полнолуния", en: "July, full-moon day" },
      name: { ru: "Асалха Буча и Као Пханса", en: "Asalha Bucha & Khao Phansa" },
      badge: { ru: "Начало буддийского поста", en: "Start of the rains retreat" },
      desc: {
        ru: "День первой проповеди Будды и начало трёхмесячного поста: монахи остаются в храмах, миряне приносят еду и свечи. Тихий, атмосферный вечер — хороший повод зайти в храм впервые.",
        en: "The Buddha's first sermon and the start of the three-month rains retreat: monks stay in their temples and lay people bring food and candles. A quiet, atmospheric evening — a good first temple visit."
      },
      meta: [
        { l: { ru: "Цена", en: "Price" }, v: { ru: "Вход свободный", en: "Free entry" } }
      ]
    },
    {
      id: "marathon",
      month: "jul",
      date: { ru: "июль (дата меняется)", en: "July (date varies)" },
      name: { ru: "Pattaya Marathon", en: "Pattaya Marathon" },
      badge: { ru: "Спорт", en: "Sport" },
      desc: {
        ru: "Забег вдоль залива: марафон, полумарафон, 10 км и 5 км, старт рано утром у Бали-Хай. Регистрация за месяц-два, в день старта перекрывают Beach Road.",
        en: "A run along the bay: marathon, half, 10 km and 5 km, starting early at Bali Hai. Register a month or two ahead; Beach Road closes on race morning."
      },
      meta: [
        { l: { ru: "Старт", en: "Start" }, v: { ru: "Bali Hai Pier, ~04:30", en: "Bali Hai Pier, ~04:30" } },
        { l: { ru: "Цена", en: "Price" }, v: { ru: "600–2 500 THB в зависимости от дистанции", en: "600–2,500 THB depending on distance" } }
      ]
    },
    {
      id: "mothers-day",
      month: "aug",
      date: { ru: "12 августа", en: "12 August" },
      name: { ru: "День матери", en: "Mother's Day" },
      badge: { ru: "Гос. праздник", en: "Public holiday" },
      desc: {
        ru: "День рождения королевы Сирикит: город украшают портретами и жёлтыми флагами, вечером — концерты и фейерверк на набережной. Госучреждения закрыты, банки тоже.",
        en: "Queen Sirikit's birthday: portraits and yellow flags everywhere, with concerts and fireworks on the waterfront in the evening. Government offices and banks close."
      },
      meta: [
        { l: { ru: "Где", en: "Where" }, v: { ru: "Beach Road, Bali Hai", en: "Beach Road, Bali Hai" } }
      ]
    },
    {
      id: "mid-autumn",
      month: "sep",
      date: { ru: "сентябрь–октябрь, полнолуние (даты плавающие)", en: "September–October, full moon (dates vary)" },
      name: { ru: "Праздник середины осени", en: "Mid-Autumn Festival" },
      badge: { ru: "Наклуа · фонари", en: "Naklua · lanterns" },
      desc: {
        ru: "Тайско-китайский праздник урожая: в храме Наклуа зажигают фонари, продают лунные пряники (юэбин) и устраивают вечерние шествия. Тихо, красиво и почти без туристов.",
        en: "A Thai-Chinese harvest festival: lanterns at the Naklua shrine, mooncakes for sale and evening processions. Quiet, pretty and almost tourist-free."
      },
      meta: [
        { l: { ru: "Где", en: "Where" }, v: { ru: "Naklua Chinese Shrine", en: "Naklua Chinese Shrine" } },
        { l: { ru: "Попробовать", en: "Try" }, v: { ru: "Лунные пряники 60–150 THB", en: "Mooncakes 60–150 THB" } }
      ],
      map: "Naklua Chinese Shrine Pattaya"
    },
    {
      id: "vegetarian",
      month: "oct",
      date: { ru: "октябрь, 9 дней (даты по лунному календарю)", en: "October, 9 days (lunar dates)" },
      name: { ru: "Вегетарианский фестиваль", en: "Vegetarian Festival" },
      badge: { ru: "Наклуа · еда", en: "Naklua · food" },
      desc: {
        ru: "Девять дней вегетарианской еды и ритуалов в китайских храмах Наклуа: жёлтые флаги, уличные лотки с тофу и грибами, вечерние шествия. Еда дешёвая и неожиданно вкусная.",
        en: "Nine days of vegetarian food and rituals at Naklua's Chinese shrines: yellow flags, street stalls with tofu and mushrooms, evening processions. Cheap and surprisingly good food."
      },
      meta: [
        { l: { ru: "Где", en: "Where" }, v: { ru: "Naklua, Soi 18–20", en: "Naklua, Soi 18–20" } },
        { l: { ru: "Цена", en: "Price" }, v: { ru: "Блюда 40–80 THB", en: "Dishes 40–80 THB" } }
      ]
    },
    {
      id: "loy-krathong",
      month: "nov",
      date: { ru: "ноябрь, ночь полнолуния", en: "November, full-moon night" },
      name: { ru: "Лой Кратонг", en: "Loy Krathong" },
      badge: { ru: "Красиво · вечер", en: "Beautiful · evening" },
      tag: "must",
      desc: {
        ru: "Праздник воды: тайцы пускают по морю и прудам кратонги — лодочки из бананового листа со свечой и цветами, загадывая желание. На Джомтьене и у Бали-Хай сотни огоньков на воде. Кратонги продают за 30–100 THB.",
        en: "The water festival: Thais float krathongs — banana-leaf boats with a candle and flowers — and make a wish. On Jomtien and at Bali Hai hundreds of lights drift on the water. Krathongs cost 30–100 THB."
      },
      meta: [
        { l: { ru: "Где", en: "Where" }, v: { ru: "Jomtien Beach, Bali Hai, пруды храмов", en: "Jomtien Beach, Bali Hai, temple ponds" } },
        { l: { ru: "Цена", en: "Price" }, v: { ru: "Кратонг 30–100 THB", en: "Krathong 30–100 THB" } }
      ]
    }
  ],

  beaches: [
    {
      id: "pattaya-beach",
      name: { ru: "Пляж Паттайя", en: "Pattaya Beach" },
      badge: { ru: "Центр · оживлённо", en: "Central · busy" },
      tag: "must",
      desc: {
        ru: "3 км песчаной полосы вдоль Beach Road. Вода в центре мутнее, чем на островах, зато всё рядом: кафе, массаж, водные виды спорта. Лучшее время — утро до 10:00 и закат.",
        en: "3 km of sand along Beach Road. Water is murkier than on the islands, but everything is nearby: cafés, massage, water sports. Best at sunrise and sunset."
      },
      meta: [
        { l: { ru: "Лежак", en: "Sunbed" }, v: { ru: "100 THB/день (торгуйтесь)", en: "100 THB/day (negotiate)" } },
        { l: { ru: "Как добраться", en: "Getting there" }, v: { ru: "Пешком из центра или бас 10 THB", en: "Walk from centre or 10 THB baht bus" } },
        { l: { ru: "Минус", en: "Downside" }, v: { ru: "Шумно, много торговцев", en: "Noisy, many vendors" } }
      ],
      map: "Pattaya Beach"
    },
    {
      id: "jomtien",
      name: { ru: "Пляж Джомтьен", en: "Jomtien Beach" },
      badge: { ru: "Семьи · 4 км", en: "Families · 4 km" },
      desc: {
        ru: "Длинный чистый пляж в 10 минутах от центра. Широкий, с тенью деревьев, много кафе и отелей. Хорош для кайтсерфинга и вейкборда, вечером — ветер и волны.",
        en: "Long, cleaner beach 10 minutes from the centre. Wide, with tree shade, plenty of cafés and hotels. Good for kitesurfing and wakeboarding; windy in the evening."
      },
      meta: [
        { l: { ru: "Как добраться", en: "Getting there" }, v: { ru: "Бас по Second Rd → Jomtien, 20 THB", en: "Baht bus via Second Rd → Jomtien, 20 THB" } },
        { l: { ru: "Совет", en: "Tip" }, v: { ru: "Южная часть (Dongtan) тише", en: "The southern end (Dongtan) is quieter" } }
      ],
      map: "Jomtien Beach Pattaya"
    },
    {
      id: "dongtan",
      name: { ru: "Пляж Донтан", en: "Dongtan Beach" },
      badge: { ru: "Тихо · закат", en: "Quiet · sunset" },
      desc: {
        ru: "Южный конец Джомтьена, известен как «гей-пляж» — с барами и лежаками в радужных цветах. При этом спокойный и ухоженный, с хорошим закатом.",
        en: "The southern end of Jomtien, known as the gay beach with rainbow sunbeds and bars. Still calm and tidy, with a good sunset."
      },
      meta: [
        { l: { ru: "Атмосфера", en: "Vibe" }, v: { ru: "Спокойная, дружелюбная", en: "Calm, friendly" } }
      ],
      map: "Dongtan Beach Pattaya"
    },
    {
      id: "wong-amat",
      name: { ru: "Пляж Вонг Амат", en: "Wong Amat Beach" },
      badge: { ru: "Север · спокойно", en: "North · calm" },
      desc: {
        ru: "Тихая бухта на севере у Наклуа, рядом пятизвёздочные отели. Вода чище центральной Паттайи, мало торговцев, хорошие закаты. Идеально для утреннего плавания.",
        en: "Quiet bay in the north near Naklua, surrounded by five-star hotels. Cleaner than central Pattaya, few vendors, great sunsets. Ideal for morning swims."
      },
      meta: [
        { l: { ru: "Как добраться", en: "Getting there" }, v: { ru: "Бас по Naklua Rd, 10–20 THB", en: "Baht bus along Naklua Rd, 10–20 THB" } }
      ],
      map: "Wong Amat Beach Pattaya"
    },
    {
      id: "naklua-beach",
      name: { ru: "Пляж Наклуа", en: "Naklua Beach" },
      badge: { ru: "Локальный · еда", en: "Local · food" }  ,
      desc: {
        ru: "Небольшой городской пляж у рыбного рынка. Не курортный, зато настоящий: местные едят морепродукты на набережной, цены в 2 раза ниже центра.",
        en: "A small town beach by the fish market. Not a resort beach, but authentic: locals eat seafood on the promenade at half the centre's prices."
      },
      meta: [
        { l: { ru: "Рядом", en: "Nearby" }, v: { ru: "Lan Po seafood market", en: "Lan Po seafood market" } }
      ],
      map: "Naklua Beach Pattaya"
    },
    {
      id: "cosy",
      name: { ru: "Кози-Бич (Пратамнак)", en: "Cosy Beach (Pratamnak)" },
      badge: { ru: "Бухта · вид", en: "Cove · views" },
      desc: {
        ru: "Маленькая бухта под холмом Пратамнак с видом на залив. Каменистое дно — берите тапочки. Закат здесь один из лучших в городе, рядом кафе на скале.",
        en: "A small cove below Pratamnak hill with bay views. Rocky bottom — bring shoes. One of the best sunsets in town, with cliff cafés nearby."
      },
      meta: [
        { l: { ru: "Совет", en: "Tip" }, v: { ru: "Приходите к 17:30 занять место на закат", en: "Come by 17:30 for a sunset spot" } }
      ],
      map: "Cosy Beach Pattaya"
    },
    {
      id: "ban-amphur",
      name: { ru: "Бан Ампхур", en: "Ban Amphur Beach" },
      badge: { ru: "Юг · морепродукты", en: "South · seafood" },
      desc: {
        ru: "Тихий пляж в 25 минутах к югу, любимый тайцами за морепродукты. Мало иностранцев, просторные рестораны на сваях, можно совместить с Нонг-Нуч.",
        en: "A quiet beach 25 minutes south, loved by Thais for seafood. Few foreigners, spacious stilt restaurants, easy to combine with Nong Nooch."
      },
      meta: [
        { l: { ru: "Дорога", en: "Getting there" }, v: { ru: "Grab/Bolt ~250–350 THB", en: "Grab/Bolt ~250–350 THB" } }
      ],
      map: "Ban Amphur Beach"
    }
  ],

  islands: [
    {
      id: "koh-larn",
      name: { ru: "Ко Лан (Coral Island)", en: "Koh Larn (Coral Island)" },
      badge: { ru: "Главный остров · 30–45 мин", en: "Main island · 30–45 min" },
      tag: "must",
      desc: {
        ru: "Ближайший остров с прозрачной водой и шестью пляжами. Паром с Бали-Хай Пиер — 30 THB, скоростная лодка — 150–300 THB. На острове своя жизнь: деревня, смотровые, храм и лучшие пляжи Паттайи.",
        en: "The nearest island with clear water and six beaches. Ferry from Bali Hai Pier is 30 THB, speedboat 150–300 THB. The island has its own village, viewpoints, a temple and Pattaya's best beaches."
      },
      meta: [
        { l: { ru: "Паром", en: "Ferry" }, v: { ru: "30 THB, 30–45 мин, с 07:00 до 18:00", en: "30 THB, 30–45 min, 07:00–18:00" } },
        { l: { ru: "Скоростная лодка", en: "Speedboat" }, v: { ru: "150–300 THB, 15 мин (сборная)", en: "150–300 THB, 15 min (shared)" } },
        { l: { ru: "По острову", en: "On the island" }, v: { ru: "Байк 250–300 THB/день, сонгтэу 20–40 THB", en: "Motorbike 250–300 THB/day, songthaew 20–40 THB" } },
        { l: { ru: "Пляжи", en: "Beaches" }, v: { ru: "Tawaen, Samae, Tonglang, Nual, Tien, Tayaiyong", en: "Tawaen, Samae, Tonglang, Nual, Tien, Tayaiyong" } }
      ],
      tip: {
        ru: "Последний паром обратно около 18:00 — не опаздывайте, иначе придётся брать лодку за 1 500 THB. Берите наличные: банкоматов мало.",
        en: "The last ferry back is around 18:00 — don't miss it or you'll pay 1,500 THB for a boat. Bring cash: few ATMs."
      },
      map: "Koh Larn Pattaya"
    },
    {
      id: "tawaen",
      name: { ru: "Пляж Таваен (Ко Лан)", en: "Tawaen Beach (Koh Larn)" },
      badge: { ru: "Самый популярный", en: "Most popular" },
      desc: {
        ru: "Главный пляж острова: белый песок, 7-Eleven, рестораны, парашют и бананы. Многолюдно с 10:00 до 15:00, зато вся инфраструктура здесь.",
        en: "The island's main beach: white sand, 7-Eleven, restaurants, parasailing and banana boats. Busy 10:00–15:00, but all the facilities are here."
      },
      meta: [
        { l: { ru: "Как добраться", en: "Getting there" }, v: { ru: "Паром до Ко Лан + сонгтэу 20 THB", en: "Ferry to Koh Larn + songthaew 20 THB" } },
        { l: { ru: "Лежак", en: "Sunbed" }, v: { ru: "100 THB", en: "100 THB" } }
      ],
      map: "Tawaen Beach Koh Larn"
    },
    {
      id: "samae",
      name: { ru: "Пляж Самае (Ко Лан)", en: "Samae Beach (Koh Larn)" },
      badge: { ru: "Снорклинг · тише", en: "Snorkelling · quieter" },
      desc: {
        ru: "Второй по популярности, но спокойнее Таваена. Чистая вода, кораллы у правого края, кафе на склоне с видом. Отличный выбор на день.",
        en: "Second most popular but calmer than Tawaen. Clear water, coral at the right edge, hillside cafés with views. A great day choice."
      },
      meta: [
        { l: { ru: "Совет", en: "Tip" }, v: { ru: "Маска и трубка 100–150 THB", en: "Mask and snorkel 100–150 THB" } }
      ],
      map: "Samae Beach Koh Larn"
    },
    {
      id: "koh-sak",
      name: { ru: "Ко Сак", en: "Koh Sak" },
      badge: { ru: "Снорклинг · 30 мин", en: "Snorkelling · 30 min" },
      desc: {
        ru: "Крошечный остров в 600 м от Ко Лан, известен кораллами и прозрачной водой. Паромов нет — только экскурсия на скоростной лодке (800–1 500 THB с Ко Лан или Паттайи).",
        en: "A tiny island 600 m from Koh Larn, known for coral and clear water. No ferries — speedboat tours only (800–1,500 THB from Koh Larn or Pattaya)."
      },
      meta: [
        { l: { ru: "Как попасть", en: "Getting there" }, v: { ru: "Только экскурсия/чартер лодки", en: "Tour or chartered boat only" } },
        { l: { ru: "Цена", en: "Price" }, v: { ru: "800–1 500 THB с человека", en: "800–1,500 THB per person" } }
      ],
      map: "Koh Sak Pattaya"
    },
    {
      id: "koh-phai",
      name: { ru: "Ко Пхай", en: "Koh Phai" },
      badge: { ru: "Дайвинг", en: "Diving" },
      desc: {
        ru: "Островок рядом с Ко Лан, популярен у дайверов: рифы, черепахи, хорошая видимость в сухой сезон. Пляжа почти нет, едут за подводным миром.",
        en: "A small island near Koh Larn, popular with divers: reefs, turtles and good visibility in the dry season. Almost no beach — people come for the underwater world."
      },
      meta: [
        { l: { ru: "Активность", en: "Activity" }, v: { ru: "Дайвинг, снорклинг", en: "Diving, snorkelling" } }
      ],
      map: "Koh Phai Pattaya"
    },
    {
      id: "koh-si-chang",
      name: { ru: "Ко Си Чанг", en: "Koh Si Chang" },
      badge: { ru: "Другое лицо · день", en: "A different island · day trip" },
      desc: {
        ru: "Настоящий тайский остров без туристов, в 1 часе от Паттайи (до Шрирачи + паром 50 THB). Храмы, дворец, рыбацкие деревни, смотровые. Идеально для дня без пляжного бизнеса.",
        en: "A real Thai island without tourists, an hour from Pattaya (to Sriracha + 50 THB ferry). Temples, a palace, fishing villages, viewpoints. Perfect for a day away from beach business."
      },
      meta: [
        { l: { ru: "Дорога", en: "Getting there" }, v: { ru: "Grab до Шрирачи (~400 THB) + паром 50 THB", en: "Grab to Sriracha (~400 THB) + 50 THB ferry" } },
        { l: { ru: "Время", en: "Time" }, v: { ru: "Весь день, последний паром ~18:00", en: "Full day, last ferry ~18:00" } }
      ],
      map: "Koh Si Chang"
    },
    {
      id: "koh-samet",
      name: { ru: "Ко Самет", en: "Koh Samet" },
      badge: { ru: "Уикенд · 3 часа", en: "Weekend · 3 hours" },
      desc: {
        ru: "Классика для уикенда: белый песок, вечеринки на пляже, доступные бунгало. Дорога: 2–2,5 часа до Бан Пхе + паром 30 минут. В высокий сезон бронируйте жильё заранее.",
        en: "A weekend classic: white sand, beach parties, affordable bungalows. Getting there: 2–2.5 hours to Ban Phe + 30-minute ferry. Book accommodation ahead in high season."
      },
      meta: [
        { l: { ru: "Дорога", en: "Getting there" }, v: { ru: "Минивэн/автобус до Бан Пхе + паром", en: "Minivan/bus to Ban Phe + ferry" } },
        { l: { ru: "Срок", en: "Stay" }, v: { ru: "1–2 ночи", en: "1–2 nights" } }
      ],
      map: "Koh Samet"
    }
  ]
};
