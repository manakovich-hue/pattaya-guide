/* Pattaya Guide — data part 2: markets, malls, sights, transport, info, phrases, itineraries, budget */
window.GUIDE2 = {
  markets: [
    {
      id: "thepprasit",
      name: { ru: "Ночной рынок Тхеппрасит", en: "Thepprasit Night Market" },
      badge: { ru: "Главный рынок выходных", en: "The weekend market" },
      tag: "must",
      desc: {
        ru: "Самый большой открытый рынок Паттайи: несколько сотен прилавков вдоль Тхеппрасит-роуд, работает только с пятницы по воскресенье. Здесь едят сами тайцы — лапша, гриль, морепродукты, фрукты, а рядом одежда, чехлы, кроссовки и сувениры. Падтай — 60–80 THB, кальмар на гриле — 100–150 THB, футболка — от 120 THB, кокос — 40 THB.",
        en: "Pattaya's biggest open-air market: several hundred stalls along Thepprasit Road, Friday to Sunday only. This is where Thais eat — noodles, grills, seafood, fruit — with clothes, phone cases, trainers and souvenirs alongside. Pad thai 60–80 THB, grilled squid 100–150 THB, a T-shirt from 120 THB, coconut 40 THB."
      },
      meta: [
        { l: { ru: "Дни", en: "Days" }, v: { ru: "Пятница–воскресенье", en: "Friday–Sunday" } },
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "17:00–23:00, лучше к 18:30", en: "17:00–23:00, best around 18:30" } },
        { l: { ru: "Как добраться", en: "Getting there" }, v: { ru: "Сонгтэу по Тхеппрасит от Сукхумвита — 20 THB, Grab из центра — 80–120 THB", en: "Songthaew down Thepprasit from Sukhumvit 20 THB, Grab from the centre 80–120 THB" } },
        { l: { ru: "Оплата", en: "Payment" }, v: { ru: "Только наличные, банкомат у входа", en: "Cash only, one ATM at the entrance" } }
      ],
      tip: {
        ru: "Приезжайте к 18:30: в 20:00 очередь за едой самая длинная, а парковка превращается в хаос. На одежде торгуйтесь смело — минус 30–40% от первой цены здесь норма.",
        en: "Come by 18:30: by 20:00 food queues peak and parking turns to chaos. On clothes, bargaining 30–40% off the first price is normal."
      },
      map: "Thepprasit Night Market Pattaya"
    },
    {
      id: "jomtien-night",
      name: { ru: "Ночной рынок Джомтьен", en: "Jomtien Night Market" },
      badge: { ru: "Морепродукты каждый вечер", en: "Seafood every night" },
      tag: "budget",
      desc: {
        ru: "Рынок на Джомтьен-Секонд-роуд, в паре минут от пляжа: работает ежедневно с 17:00 до 23:00. Морепродукты лежат на льду и продаются по весу — креветки 300–450 THB/кг, краб 350–500, рыба 250–400; тайские блюда 50–80 THB, сом там 50. Атмосфера проще, чем на Тхеппрасит, зато еда дешевле, а порции больше.",
        en: "A market on Jomtien Second Road, two minutes from the beach, open nightly 17:00–23:00. Seafood is sold by weight off ice — prawns 300–450 THB/kg, crab 350–500, fish 250–400; Thai dishes 50–80 THB, som tam 50. Simpler than Thepprasit, but cheaper food and bigger portions."
      },
      meta: [
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "Ежедневно 17:00–23:00", en: "Daily 17:00–23:00" } },
        { l: { ru: "Цены", en: "Prices" }, v: { ru: "Креветки 300–450 THB/кг, блюда 50–80 THB", en: "Prawns 300–450 THB/kg, dishes 50–80 THB" } },
        { l: { ru: "Как добраться", en: "Getting there" }, v: { ru: "Сонгтэу по Джомтьен-роуд — 10–20 THB, Grab — 60–90 THB", en: "Songthaew along Jomtien Road 10–20 THB, Grab 60–90 THB" } }
      ],
      tip: {
        ru: "Выбирайте морепродукты сами, просите взвесить при вас и назвать цену до готовки. Уточняйте, входит ли рис и соус — иногда их добавляют в счёт отдельно.",
        en: "Pick the seafood yourself, ask them to weigh it in front of you and quote before cooking. Check whether rice and sauce are included — sometimes they are billed separately."
      },
      map: "Jomtien Night Market Pattaya"
    },
    {
      id: "floating-market",
      name: { ru: "Плавучий рынок четырёх регионов", en: "Pattaya Floating Market (Four Regions)" },
      badge: { ru: "Деревянные павильоны над водой", en: "Wooden pavilions on water" },
      tag: "family",
      desc: {
        ru: "Тематический рынок в стиле четырёх регионов Таиланда: деревянные павильоны на сваях, лодки, ремёсла, фрукты и сувениры. Вход 200 THB для взрослых и 100 для детей, прогулка на лодке — ещё 100–200 THB. Стоит на Сукхумвите южнее города, по дороге в Саттахип.",
        en: "A themed market built around Thailand's four regions: wooden pavilions on stilts, boats, crafts, fruit and souvenirs. Entry is 200 THB for adults, 100 for children, plus 100–200 THB for a boat ride. It sits on Sukhumvit south of town, on the road to Sattahip."
      },
      meta: [
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "09:00–18:00", en: "09:00–18:00" } },
        { l: { ru: "Вход", en: "Entry" }, v: { ru: "200 THB взрослый, 100 THB детский, лодка 100–200 THB", en: "200 THB adult, 100 THB child, boat 100–200 THB" } },
        { l: { ru: "Как добраться", en: "Getting there" }, v: { ru: "Grab 150–200 THB из центра, 15–20 минут", en: "Grab 150–200 THB from the centre, 15–20 min" } },
        { l: { ru: "Время", en: "Time" }, v: { ru: "1,5–2 часа", en: "1.5–2 hours" } }
      ],
      tip: {
        ru: "Приходите к открытию: к 12:00 подъезжают автобусы из отелей. Цены внутри в 1,5–2 раза выше уличных, торгуйтесь; расписание шоу и кормления рыбы уточняйте на входе.",
        en: "Arrive at opening: tour buses pull in by noon. Prices inside are 1.5–2 times street level, so bargain; check show and fish-feeding times at the gate."
      },
      map: "Pattaya Floating Market"
    },
    {
      id: "lan-po",
      name: { ru: "Рыбный рынок Лан По (Наклуа)", en: "Lan Po Fish Market, Naklua" },
      badge: { ru: "Утренний улов", en: "The morning catch" },
      tag: "budget",
      desc: {
        ru: "Настоящий рыбный рынок Наклуа, куда улов привозят прямо с лодок: креветки, крабы, кальмары, рыба на льду. Лучшее время — с 04:00 до 08:00, к полудню торговля уже сворачивается. Креветки 250–400 THB/кг, краб 300–450, кальмар 200–300; рядом жаровни, где купленное приготовят за 50–100 THB.",
        en: "Naklua's working fish market, where the catch comes straight off the boats: prawns, crab, squid and fish on ice. Best from 04:00 to 08:00; by noon it is winding down. Prawns 250–400 THB/kg, crab 300–450, squid 200–300, with grills nearby that cook your purchase for 50–100 THB."
      },
      meta: [
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "04:00–11:00, лучше до 08:00", en: "04:00–11:00, best before 08:00" } },
        { l: { ru: "Цены", en: "Prices" }, v: { ru: "Креветки 250–400 THB/кг, краб 300–450 THB/кг", en: "Prawns 250–400 THB/kg, crab 300–450 THB/kg" } },
        { l: { ru: "Как добраться", en: "Getting there" }, v: { ru: "Сонгтэу до Наклуа — 20 THB, дальше 5 минут пешком", en: "Songthaew to Naklua 20 THB, then a 5-minute walk" } }
      ],
      tip: {
        ru: "Английский здесь почти не понимают — показывайте на калькуляторе и берите сдачу мелочью. За вес торгуйтесь вежливо, но не сбивайте цену вдвое: это и так местная цена.",
        en: "Little English is spoken — use a calculator and carry small notes. Bargain politely on weight, but don't halve the price: this is already the local rate."
      },
      map: "Lan Po Market Naklua Pattaya"
    },
    {
      id: "buakhao",
      name: { ru: "Рынки Байкао и Tree Town", en: "Buakhao & Tree Town Markets" },
      badge: { ru: "Еда до поздней ночи", en: "Food till late" },
      tag: "budget",
      desc: {
        ru: "Два разных рынка на одной улице: днём Buakhao Market с фруктами, зеленью и дешёвой едой (09:00–18:00), вечером Tree Town с грилем, барбекю и пивом (18:00–01:00). Порции 60–100 THB, пиво 60–80, фрукты на 30–40% дешевле, чем у пляжа. От Второй роуд пешком 10 минут.",
        en: "Two different markets on one street: Buakhao Market by day with fruit, herbs and cheap eats (09:00–18:00), then Tree Town in the evening with grills, barbecue and beer (18:00–01:00). Dishes 60–100 THB, beer 60–80, fruit 30–40% cheaper than by the beach. Ten minutes on foot from Second Road."
      },
      meta: [
        { l: { ru: "Днём", en: "Daytime" }, v: { ru: "Buakhao Market 09:00–18:00", en: "Buakhao Market 09:00–18:00" } },
        { l: { ru: "Вечером", en: "Evening" }, v: { ru: "Tree Town 18:00–01:00", en: "Tree Town 18:00–01:00" } },
        { l: { ru: "Цены", en: "Prices" }, v: { ru: "Блюда 60–100 THB, пиво 60–80 THB", en: "Dishes 60–100 THB, beer 60–80 THB" } }
      ],
      tip: {
        ru: "Днём здесь же дешёвая прачечная (40–60 THB/кг) и обмен без комиссии. Ночью в толпе работают карманники — сумку держите спереди.",
        en: "By day there is cheap laundry (40–60 THB/kg) and commission-free exchange. At night the crowd draws pickpockets — keep your bag in front."
      },
      map: "Tree Town Night Market Pattaya"
    },
    {
      id: "pratamnak",
      name: { ru: "Рынок Пратамнак", en: "Pratamnak Market" },
      badge: { ru: "Локальный и тихий", en: "Local and quiet" },
      desc: {
        ru: "Небольшой вечерний рынок на Пратамнак-Сой 5, куда ходят в основном тайские семьи: курица на гриле 60 THB, сом там 50, клейкий рис 10, смузи 40. Работает примерно с 16:00 до 22:00, к 20:30 многие прилавки закрываются. Удобно совместить с закатом на Кози-Бич.",
        en: "A small evening market on Pratamnak Soi 5, mostly used by Thai families: grilled chicken 60 THB, som tam 50, sticky rice 10, smoothies 40. Open roughly 16:00–22:00; many stalls close by 20:30. Easy to combine with sunset at Cosy Beach."
      },
      meta: [
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "16:00–22:00", en: "16:00–22:00" } },
        { l: { ru: "Как добраться", en: "Getting there" }, v: { ru: "Сонгтэу по Пратамнак — 20 THB, Grab из центра — 60–80 THB", en: "Songthaew along Pratamnak 20 THB, Grab from the centre 60–80 THB" } },
        { l: { ru: "Рядом", en: "Nearby" }, v: { ru: "Кози-Бич, смотровая площадка", en: "Cosy Beach, the viewpoint" } }
      ],
      tip: {
        ru: "Берите еду с собой на пляж: до Кози-Бич 10 минут пешком. Посуду дают, но приборы и салфетки лучше попросить отдельно.",
        en: "Take the food to the beach: Cosy Beach is a 10-minute walk. They provide containers, but ask for cutlery and napkins separately."
      },
      map: "Pratamnak Market Pattaya"
    },
    {
      id: "otop",
      name: { ru: "Made in Thailand / OTOP", en: "Made in Thailand / OTOP" },
      badge: { ru: "Сувениры и ремёсла", en: "Souvenirs and crafts" },
      desc: {
        ru: "Уголок OTOP и Made in Thailand на Второй роуд рядом с ночным базаром: шёлк, хлопок, керамика, кокосовое масло, специи, сумки. Работает ежедневно с 11:00 до 23:00, цены почти фиксированные, но на наборы дают скидку 10–20%. Сезонные ярмарки OTOP проводят у Бали-Хай Пиер — даты смотрите на афишах.",
        en: "An OTOP and Made in Thailand corner on Second Road beside the night bazaar: silk, cotton, ceramics, coconut oil, spices and bags. Open daily 11:00–23:00, prices are fairly fixed but sets get 10–20% off. Seasonal OTOP fairs run at Bali Hai Pier — check the posters."
      },
      meta: [
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "11:00–23:00", en: "11:00–23:00" } },
        { l: { ru: "Что брать", en: "What to buy" }, v: { ru: "Шёлк, специи, кокосовое масло, керамика", en: "Silk, spices, coconut oil, ceramics" } },
        { l: { ru: "Цены", en: "Prices" }, v: { ru: "Платок 250–600 THB, масло 120–250 THB", en: "Scarf 250–600 THB, oil 120–250 THB" } }
      ],
      tip: {
        ru: "Настоящий OTOP маркирован знаком OTOP Thailand; дешёвый «шёлк» без бирки — синтетика. Для подарков берите специи и масло: не занимают место в чемодане.",
        en: "Real OTOP carries the OTOP Thailand mark; cheap «silk» with no label is synthetic. For gifts, spices and coconut oil take up no suitcase space."
      },
      map: "OTOP Market Pattaya Second Road"
    },
    {
      id: "night-bazaar",
      name: { ru: "Ночной базар Паттайи", en: "Pattaya Night Bazaar" },
      badge: { ru: "Торг и сувениры", en: "Haggling and souvenirs" },
      desc: {
        ru: "Крытый ночной базар на Второй роуд между Сои 15 и 16: одежда, сумки, часы, чемоданы, сувениры и фудкорт. Открыт с 11:00 до 23:00, оживает после 17:00. Стартовые цены завышены примерно вдвое — торг до 50–60% вполне реален.",
        en: "A covered night bazaar on Second Road between Soi 15 and 16: clothes, bags, watches, suitcases, souvenirs and a food court. Open 11:00–23:00, lively after 17:00. Opening prices are about double — bargaining down to 50–60% is realistic."
      },
      meta: [
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "11:00–23:00, лучше после 17:00", en: "11:00–23:00, best after 17:00" } },
        { l: { ru: "Что искать", en: "What to look for" }, v: { ru: "Сумки, часы, чемоданы, футболки", en: "Bags, watches, suitcases, T-shirts" } },
        { l: { ru: "Как добраться", en: "Getting there" }, v: { ru: "Сонгтэу по Второй роуд — 10 THB", en: "Songthaew along Second Road 10 THB" } }
      ],
      tip: {
        ru: "Начинайте с половины цены и уходите, если не уступают: часто окликают вслед с согласием. Сумки проверяйте сразу — молнии и швы здесь слабое место.",
        en: "Start at half the asking price and walk away if they refuse: you will often be called back. Check bags on the spot — zips and seams are the weak point."
      },
      map: "Pattaya Night Bazaar"
    },
    {
      id: "walking-street-food",
      name: { ru: "Еда и морепродукты на Walking Street", en: "Walking Street Street Food & Seafood" },
      badge: { ru: "Ночью и до утра", en: "Late night and beyond" },
      tag: "night",
      desc: {
        ru: "С 18:00 улица превращается в поток еды: гриль с морепродуктами, падтай, манго с клейким рисом, жареные насекомые. Креветки на гриле 150–300 THB, лобстер 800–1 500, падтай 80, манго 80–100. Рестораны морепродуктов стоят в переулках, но там цены выше на 20–30%.",
        en: "From 18:00 the street becomes a river of food: seafood grills, pad thai, mango sticky rice, fried insects. Grilled prawns 150–300 THB, lobster 800–1,500, pad thai 80, mango 80–100. Seafood restaurants sit in the side streets, where prices run 20–30% higher."
      },
      meta: [
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "18:00–02:00", en: "18:00–02:00" } },
        { l: { ru: "Цены", en: "Prices" }, v: { ru: "Креветки 150–300 THB, лобстер 800–1 500 THB", en: "Prawns 150–300 THB, lobster 800–1,500 THB" } },
        { l: { ru: "Как добраться", en: "Getting there" }, v: { ru: "Сонгтэу по Beach Road до Бали-Хай — 10 THB", en: "Songthaew along Beach Road to Bali Hai 10 THB" } }
      ],
      tip: {
        ru: "Спрашивайте цену за 100 г до готовки и смотрите, как взвешивают. В толпе работают карманники: телефон и кошелёк держите спереди, сумку застёгивайте.",
        en: "Ask the price per 100 g before cooking and watch the weighing. The crowd draws pickpockets: keep phone and wallet in front, bag zipped."
      },
      map: "Walking Street Pattaya"
    },
    {
      id: "ban-amphur",
      name: { ru: "Морепродукты Бан Ампхур", en: "Ban Amphur Seafood" },
      badge: { ru: "Рестораны на сваях", en: "Restaurants on stilts" },
      desc: {
        ru: "Рыбацкая деревня в 25 км южнее с ресторанами на сваях над водой: краб 400–600 THB/кг, креветки 350–500, рыба 300–500, счёт на двоих 800–1 400 THB. Работают с 11:00 до 22:00, закат над морем — главное блюдо. Grab 250–350 THB, удобно совместить с Нонг-Нуч.",
        en: "A fishing village 25 km south with restaurants on stilts over the water: crab 400–600 THB/kg, prawns 350–500, fish 300–500, dinner for two 800–1,400 THB. Open 11:00–22:00; sunset over the sea is the main course. Grab 250–350 THB, easy to pair with Nong Nooch."
      },
      meta: [
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "11:00–22:00", en: "11:00–22:00" } },
        { l: { ru: "Счёт", en: "Bill" }, v: { ru: "800–1 400 THB на двоих", en: "800–1,400 THB for two" } },
        { l: { ru: "Как добраться", en: "Getting there" }, v: { ru: "Grab 250–350 THB, 30–35 минут", en: "Grab 250–350 THB, 30–35 min" } }
      ],
      tip: {
        ru: "В выходные бронируйте столик у воды заранее; уточняйте, включён ли рис и сервисные 10%. После еды пройдите 5 минут до пляжа Бан Ампхур.",
        en: "At weekends book a table by the water in advance; check whether rice and the 10% service charge are included. After dinner, walk five minutes to Ban Amphur beach."
      },
      map: "Ban Amphur Seafood Restaurant"
    },
    {
      id: "fresh-halls",
      name: { ru: "Готовые витрины Big C и Lotus's", en: "Big C & Lotus's Fresh Food Halls" },
      badge: { ru: "Кондиционер и дешево", en: "Air-con and cheap" },
      tag: "budget",
      desc: {
        ru: "Готовые витрины в Big C Extra на Паттайя-Кланг и Lotus's на Сукхумвите: рис, карри, лапша, курица, фрукты и выпечка по 35–80 THB. Работают с 08:00 до 22:00, есть кондиционер, столики и туалеты — удобно с детьми и в дождь. Цены ниже уличных на 20–30%, порции стандартные.",
        en: "Cooked-food counters at Big C Extra on Pattaya Klang and Lotus's on Sukhumvit: rice, curries, noodles, chicken, fruit and bakery items at 35–80 THB. Open 08:00–22:00 with air-con, seating and toilets — handy with kids or in the rain. Prices run 20–30% below the street, portions are standard."
      },
      meta: [
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "08:00–22:00", en: "08:00–22:00" } },
        { l: { ru: "Цены", en: "Prices" }, v: { ru: "Блюда 35–80 THB, вода 7–10 THB", en: "Dishes 35–80 THB, water 7–10 THB" } },
        { l: { ru: "Где", en: "Where" }, v: { ru: "Big C Extra Pattaya Klang, Lotus's Sukhumvit", en: "Big C Extra Pattaya Klang, Lotus's Sukhumvit" } }
      ],
      tip: {
        ru: "После 19:30 горячие блюда уценивают на 30–50%. Здесь же дешевле всего брать воду, фрукты и снеки для пляжа.",
        en: "After 19:30 hot dishes are marked down 30–50%. This is also the cheapest place for water, fruit and beach snacks."
      },
      map: "Big C Extra Pattaya Klang"
    }
  ],

  malls: [
    {
      id: "central-festival",
      name: { ru: "Central Festival Pattaya Beach", en: "Central Festival Pattaya Beach" },
      badge: { ru: "Главный ТЦ у пляжа", en: "The beachfront mall" },
      tag: "must",
      desc: {
        ru: "Крупнейший торговый центр города прямо на Beach Road: более 300 магазинов, кинотеатр, фудкорт, отель Hilton наверху. Открыт с 11:00 до 22:00, в дождь и в жару здесь спасаются полдня. Бренды от Zara и Uniqlo до тайских марок, на нижнем этаже супермаркет Tops.",
        en: "The city's biggest mall, right on Beach Road: 300-plus shops, a cinema, food court and the Hilton on top. Open 11:00–22:00; it is where people hide from rain and midday heat. Brands from Zara and Uniqlo to Thai labels, with a Tops supermarket on the lower floor."
      },
      meta: [
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "11:00–22:00", en: "11:00–22:00" } },
        { l: { ru: "Где", en: "Where" }, v: { ru: "Beach Road, между Сои 9 и 10", en: "Beach Road, between Soi 9 and 10" } },
        { l: { ru: "Еда", en: "Food" }, v: { ru: "Фудкорт 80–150 THB, рестораны 250–600 THB", en: "Food court 80–150 THB, restaurants 250–600 THB" } },
        { l: { ru: "Как добраться", en: "Getting there" }, v: { ru: "Сонгтэу по Beach Road — 10 THB", en: "Songthaew along Beach Road 10 THB" } }
      ],
      tip: {
        ru: "Кино и фудкорт — на верхних этажах, у входа дорогие кафе. После 19:00 на Beach Road пробка, обратно лучше пешком или на сонгтэу.",
        en: "Cinema and food court are upstairs; the entrance cafés are the pricey ones. After 19:00 Beach Road jams up — walk or take a songthaew back."
      },
      map: "Central Festival Pattaya Beach"
    },
    {
      id: "terminal-21",
      name: { ru: "Terminal 21 Pattaya", en: "Terminal 21 Pattaya" },
      badge: { ru: "Аэропорт-тематика и дешёвый фудкорт", en: "Airport theme, cheap food" },
      tag: "budget",
      desc: {
        ru: "ТЦ на углу Сукхумвита и Норт-Паттайя-роуд, оформленный как аэропорт: каждый этаж — город, от Парижа до Токио, с золотыми воротами Сан-Франциско. Открыт 10:00–22:00, кино, магазины и лучший по цене фудкорт Pier 21. Блюда на фудкорте 30–60 THB по купонам.",
        en: "A mall on the corner of Sukhumvit and North Pattaya Road styled as an airport: each floor is a city, from Paris to Tokyo, with a Golden Gate replica. Open 10:00–22:00, with a cinema, shops and the best-value Pier 21 food court. Dishes there cost 30–60 THB on coupons."
      },
      meta: [
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "10:00–22:00", en: "10:00–22:00" } },
        { l: { ru: "Фудкорт", en: "Food court" }, v: { ru: "Pier 21, 30–60 THB за блюдо", en: "Pier 21, 30–60 THB per dish" } },
        { l: { ru: "Как добраться", en: "Getting there" }, v: { ru: "Сонгтэу до Дельфиньего кольца — 20 THB, Grab — 80–120 THB", en: "Songthaew to the Dolphin Roundabout 20 THB, Grab 80–120 THB" } }
      ],
      tip: {
        ru: "Купоны на фудкорт покупайте у входа в Pier 21, остаток возвращают. В выходные парковка заполняется к 14:00, приезжайте раньше.",
        en: "Buy food-court coupons at the Pier 21 entrance; leftovers are refunded. At weekends parking fills by 14:00, so come earlier."
      },
      map: "Terminal 21 Pattaya"
    },
    {
      id: "central-marina",
      name: { ru: "Central Marina", en: "Central Marina" },
      badge: { ru: "Открытый ТЦ в Наклуа", en: "Open-air mall in Naklua" },
      desc: {
        ru: "Небольшой открытый центр на Второй роуд в Норт-Паттайе: Tops, кафе, рестораны, детская площадка и кино. Работает 10:00–22:00, по вечерам на площади играют музыканты и ставят уличную еду. Хорош, если живёте в Наклуа и не хочется ехать в центр.",
        en: "A small open-air centre on Second Road in North Pattaya: Tops, cafés, restaurants, a kids' play area and a cinema. Open 10:00–22:00; in the evening the square has live music and street food. Good if you are staying in Naklua and don't want the centre."
      },
      meta: [
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "10:00–22:00", en: "10:00–22:00" } },
        { l: { ru: "Где", en: "Where" }, v: { ru: "Second Road, Норт-Паттайя", en: "Second Road, North Pattaya" } },
        { l: { ru: "Еда", en: "Food" }, v: { ru: "Фудкорт 70–150 THB", en: "Food court 70–150 THB" } }
      ],
      tip: {
        ru: "Крытых переходов мало — в сильный дождь лучше выбрать Central Festival или Terminal 21. Вечером удобно совместить с рынком Лан По.",
        en: "There is little covered walkway, so in heavy rain pick Central Festival or Terminal 21. In the evening it pairs well with Lan Po market."
      },
      map: "Central Marina Pattaya"
    },
    {
      id: "royal-garden",
      name: { ru: "Royal Garden Plaza", en: "Royal Garden Plaza" },
      badge: { ru: "Старый центр с Ripley's", en: "Old-school mall with Ripley's" },
      desc: {
        ru: "Один из первых ТЦ Паттайи на Beach Road: кино, фудкорт, массаж, магазины одежды и аттракционы Ripley's на верхних этажах. Открыт с 10:00 до 23:00, вечером удобно зайти после пляжа. Интерьер подуставший, зато цены ниже, чем в Central Festival.",
        en: "One of Pattaya's original Beach Road malls: cinema, food court, massage, clothing shops and the Ripley's attractions upstairs. Open 10:00–23:00, convenient after the beach. The interior is dated, but prices are below Central Festival."
      },
      meta: [
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "10:00–23:00", en: "10:00–23:00" } },
        { l: { ru: "Где", en: "Where" }, v: { ru: "Beach Road, Сои 12–13", en: "Beach Road, Soi 12–13" } },
        { l: { ru: "Что внутри", en: "Inside" }, v: { ru: "Ripley's, кино, фудкорт, массаж", en: "Ripley's, cinema, food court, massage" } }
      ],
      tip: {
        ru: "Билеты в Ripley's здесь же, но онлайн дешевле на 15–20%. Массаж на втором этаже дешёвый (250–300 THB/час), но очередь вечером.",
        en: "Ripley's tickets are sold here, but online is 15–20% cheaper. The second-floor massage is cheap (250–300 THB/hour) but queues in the evening."
      },
      map: "Royal Garden Plaza Pattaya"
    },
    {
      id: "mike-shopping",
      name: { ru: "Mike Shopping Mall", en: "Mike Shopping Mall" },
      badge: { ru: "Одежда и tailoring", en: "Clothes and tailors" },
      desc: {
        ru: "Старый торговый центр на Beach Road, известный дешёвой одеждой, сумками и ателье: костюм на заказ — от 3 500 THB, рубашка — от 700. Работает с 10:00 до 23:00, на верхнем этаже фудкорт с тайской едой за 50–80 THB. Торг уместен почти везде, кроме фудкорта.",
        en: "An old Beach Road mall known for cheap clothes, bags and tailors: a made-to-measure suit from 3,500 THB, a shirt from 700. Open 10:00–23:00, with a top-floor food court serving Thai food at 50–80 THB. Bargaining is fine almost everywhere except the food court."
      },
      meta: [
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "10:00–23:00", en: "10:00–23:00" } },
        { l: { ru: "Где", en: "Where" }, v: { ru: "Beach Road, напротив Сои 11", en: "Beach Road, opposite Soi 11" } },
        { l: { ru: "Цены", en: "Prices" }, v: { ru: "Костюм от 3 500 THB, футболка от 150 THB", en: "Suit from 3,500 THB, T-shirt from 150 THB" } }
      ],
      tip: {
        ru: "Заказывая костюм, приходите на примерку дважды и фиксируйте ткань на бумаге. Готовое изделие забирайте только после проверки швов при хорошем свете.",
        en: "If you order a suit, come for two fittings and put the fabric details in writing. Collect only after checking the seams in good light."
      },
      map: "Mike Shopping Mall Pattaya"
    },
    {
      id: "avenue",
      name: { ru: "The Avenue Pattaya", en: "The Avenue Pattaya" },
      badge: { ru: "Кино и рестораны", en: "Cinema and restaurants" },
      desc: {
        ru: "Открытый центр на Второй роуд рядом с Royal Garden: рестораны, кофейни, супермаркет и кинотеатр SF с сеансами на английском. Работает с 10:00 до 23:00, вечером приятно поужинать на улице. Меньше магазинов, чем в Central, зато спокойнее и дешевле парковка.",
        en: "An open-air centre on Second Road next to Royal Garden: restaurants, coffee shops, a supermarket and an SF cinema with English-language sessions. Open 10:00–23:00, pleasant for an outdoor dinner. Fewer shops than Central, but calmer and cheaper parking."
      },
      meta: [
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "10:00–23:00", en: "10:00–23:00" } },
        { l: { ru: "Кино", en: "Cinema" }, v: { ru: "SF, билет 180–250 THB", en: "SF, ticket 180–250 THB" } },
        { l: { ru: "Где", en: "Where" }, v: { ru: "Second Road, Сои 13", en: "Second Road, Soi 13" } }
      ],
      tip: {
        ru: "Сеансы на английском смотрите в приложении SF — в вечерних залах бывает по 5–10 человек. Парковка тесная, в выходные лучше прийти пешком.",
        en: "Check English sessions in the SF app — evening screenings can have 5–10 people. Parking is tight; walk in at weekends."
      },
      map: "The Avenue Pattaya"
    },
    {
      id: "tukcom",
      name: { ru: "Tukcom Pattaya", en: "Tukcom Pattaya" },
      badge: { ru: "Техника и ремонт", en: "IT and repairs" },
      desc: {
        ru: "IT-центр на Южной Паттайе: телефоны, ноутбуки, аксессуары, ремонт и комиссионная техника. Работает с 10:00 до 20:00, большинство лавок открывается к 11:00. Ремонт экрана iPhone — 1 500–4 000 THB в зависимости от модели, замена батареи — 800–1 500.",
        en: "An IT centre in South Pattaya: phones, laptops, accessories, repairs and second-hand gear. Open 10:00–20:00, though most stalls start around 11:00. An iPhone screen repair runs 1,500–4,000 THB depending on model, a battery swap 800–1,500."
      },
      meta: [
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "10:00–20:00", en: "10:00–20:00" } },
        { l: { ru: "Ремонт", en: "Repairs" }, v: { ru: "Экран 1 500–4 000 THB, батарея 800–1 500 THB", en: "Screen 1,500–4,000 THB, battery 800–1,500 THB" } },
        { l: { ru: "Где", en: "Where" }, v: { ru: "South Pattaya Road, у Третьей роуд", en: "South Pattaya Road, near Third Road" } }
      ],
      tip: {
        ru: "Сравните цену в 2–3 лавках и просите гарантию на бумаге с датой. Не оставляйте телефон без квитанции, даже на 20 минут.",
        en: "Compare two or three stalls and ask for a written guarantee with a date. Never leave a phone without a receipt, even for 20 minutes."
      },
      map: "Tukcom Pattaya"
    },
    {
      id: "outlet-mall",
      name: { ru: "Outlet Mall Pattaya", en: "Outlet Mall Pattaya" },
      badge: { ru: "Скидки без толпы", en: "Discounts, no crowds" },
      desc: {
        ru: "Аутлет на Сукхумвите южнее Тхеппрасит: Nike, Adidas, Levi's, тайские марки и обувь со скидками 30–70%. Работает с 10:00 до 21:00, по будням почти пусто. Ассортимент часто прошлых сезонов, размеры разрознены — ехать стоит за конкретной вещью.",
        en: "An outlet on Sukhumvit south of Thepprasit: Nike, Adidas, Levi's, Thai labels and shoes at 30–70% off. Open 10:00–21:00; weekdays are nearly empty. Stock is often past-season with scattered sizes — worth it for a specific item."
      },
      meta: [
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "10:00–21:00", en: "10:00–21:00" } },
        { l: { ru: "Скидки", en: "Discounts" }, v: { ru: "30–70%, кроссовки от 1 200 THB", en: "30–70%, trainers from 1,200 THB" } },
        { l: { ru: "Как добраться", en: "Getting there" }, v: { ru: "Grab 100–150 THB, сонгтэу по Сукхумвиту — 20 THB", en: "Grab 100–150 THB, songthaew along Sukhumvit 20 THB" } }
      ],
      tip: {
        ru: "Проверяйте условия возврата: в аутлете обмен обычно только в день покупки. В дождь здесь удобно — магазин крытый, но еда простая.",
        en: "Check the return policy: outlet exchanges are often same-day only. It is handy in the rain — the mall is covered, though the food is basic."
      },
      map: "Outlet Mall Pattaya"
    },
    {
      id: "king-power",
      name: { ru: "King Power Pattaya", en: "King Power Pattaya" },
      badge: { ru: "Дьюти-фри и бренды", en: "Duty-free and brands" },
      desc: {
        ru: "Большой комплекс дьюти-фри на Сукхумвите в Норт-Паттайе: парфюм, косметика, алкоголь, часы и тайские сувениры. Работает с 09:00 до 21:00, для покупки нужен паспорт, а алкоголь и табак — только при вылете. Есть бесплатный шаттл от некоторых отелей, расписание уточняйте на ресепшн.",
        en: "A large duty-free complex on Sukhumvit in North Pattaya: perfume, cosmetics, alcohol, watches and Thai souvenirs. Open 09:00–21:00; a passport is required, and alcohol or tobacco only with an outward flight. Some hotels run a free shuttle — ask at reception."
      },
      meta: [
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "09:00–21:00", en: "09:00–21:00" } },
        { l: { ru: "Документы", en: "Documents" }, v: { ru: "Паспорт, для алкоголя — посадочный", en: "Passport, boarding pass for alcohol" } },
        { l: { ru: "Как добраться", en: "Getting there" }, v: { ru: "Grab 100–150 THB из центра, 10–15 минут", en: "Grab 100–150 THB from the centre, 10–15 min" } }
      ],
      tip: {
        ru: "Цены на косметику здесь выше, чем в Central Festival, — сравнивайте. Бесплатный шаттл ходит по расписанию, обратно можно уехать на сонгтэу за 20 THB.",
        en: "Cosmetics cost more here than at Central Festival, so compare. The free shuttle runs to a timetable; you can return by songthaew for 20 THB."
      },
      map: "King Power Pattaya"
    },
    {
      id: "hypermarkets",
      name: { ru: "Big C Extra, Lotus's и Makro", en: "Big C Extra, Lotus's & Makro" },
      badge: { ru: "Продукты и вода на всю поездку", en: "Groceries and bulk water" },
      tag: "budget",
      desc: {
        ru: "Три сети, где закупаются и туристы, и местные: Big C Extra на Паттайя-Кланг (08:00–22:00), Lotus's на Сукхумвите (07:00–23:00) и Makro в Южной Паттайе (06:00–22:00). Вода 1,5 л — 7–10 THB, фрукты дешевле рынка на 20%, готовые блюда 35–80. В Makro продают упаковками, в Big C и Lotus's есть всё поштучно.",
        en: "Three chains used by tourists and locals alike: Big C Extra on Pattaya Klang (08:00–22:00), Lotus's on Sukhumvit (07:00–23:00) and Makro in South Pattaya (06:00–22:00). Water 1.5 l is 7–10 THB, fruit 20% below the market, ready meals 35–80. Makro sells in bulk; Big C and Lotus's sell singles."
      },
      meta: [
        { l: { ru: "Big C Extra", en: "Big C Extra" }, v: { ru: "Паттайя-Кланг, 08:00–22:00", en: "Pattaya Klang, 08:00–22:00" } },
        { l: { ru: "Lotus's", en: "Lotus's" }, v: { ru: "Сукхумвит, 07:00–23:00", en: "Sukhumvit, 07:00–23:00" } },
        { l: { ru: "Makro", en: "Makro" }, v: { ru: "Южная Паттайя, 06:00–22:00", en: "South Pattaya, 06:00–22:00" } },
        { l: { ru: "Цены", en: "Prices" }, v: { ru: "Вода 7–10 THB, готовые блюда 35–80 THB", en: "Water 7–10 THB, ready meals 35–80 THB" } }
      ],
      tip: {
        ru: "Берите воду и снеки упаковкой на 3–4 дня — экономия против 7-Eleven ощутимая. В Makro нужен паспорт для карты гостя, но разовая покупка возможна и без неё.",
        en: "Buy water and snacks by the pack for 3–4 days — the saving over 7-Eleven adds up. Makro asks for a passport for a guest card, but one-off purchases are fine without it."
      },
      map: "Big C Extra Pattaya Klang"
    }
  ],

  sights: [
    {
      id: "sanctuary-of-truth",
      name: { ru: "Храм Истины", en: "Sanctuary of Truth" },
      badge: { ru: "Деревянный храм у моря", en: "Wooden temple by the sea" },
      tag: "must",
      desc: {
        ru: "Гигантский храм целиком из тикового дерева, который строят с 1981 года: резьба по всем поверхностям, индуистские и буддийские сюжеты, вид на залив. Вход 500 THB для взрослых и 250 для детей, работает с 08:00 до 18:00. На осмотр нужно 1,5–2 часа, включая танцевальное шоу и прогулку по территории.",
        en: "A vast teak temple under construction since 1981: carving on every surface, Hindu and Buddhist scenes, and views over the bay. Entry is 500 THB for adults, 250 for children, open 08:00–18:00. Allow 1.5–2 hours, including the dance show and a walk around the grounds."
      },
      meta: [
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "08:00–18:00, вход до 17:00", en: "08:00–18:00, last entry 17:00" } },
        { l: { ru: "Билет", en: "Ticket" }, v: { ru: "500 THB взрослый, 250 THB детский", en: "500 THB adult, 250 THB child" } },
        { l: { ru: "Как добраться", en: "Getting there" }, v: { ru: "Наклуа, сонгтэу 20–30 THB, Grab 100–150 THB", en: "Naklua, songthaew 20–30 THB, Grab 100–150 THB" } },
        { l: { ru: "Время", en: "Time" }, v: { ru: "1,5–2 часа", en: "1.5–2 hours" } }
      ],
      tip: {
        ru: "Приезжайте к 08:30 или после 15:30 — в полдень негде спрятаться от солнца. Плечи и колени должны быть закрыты, парео выдают на входе, обувь снимают у храма.",
        en: "Come at 08:30 or after 15:30 — at midday there is no shade. Shoulders and knees must be covered, sarongs are lent at the gate, shoes come off at the temple."
      },
      map: "Sanctuary of Truth Pattaya"
    },
    {
      id: "big-buddha",
      name: { ru: "Холм Большого Будды (Wat Phra Yai)", en: "Big Buddha Hill (Wat Phra Yai)" },
      badge: { ru: "Панорама залива бесплатно", en: "Free bay panorama" },
      tag: "free",
      desc: {
        ru: "Храм на холме Пратамнак с 18-метровой золотой статуей Будды и смотровой площадкой над заливом. Вход свободный, открыто с 06:00 до 19:00, подъём по лестнице занимает 10 минут. По пути встречаются статуи Будды по дням недели — тайцы приходят молиться именно своей.",
        en: "A hilltop temple on Pratamnak with an 18-metre golden Buddha and a terrace over the bay. Free entry, open 06:00–19:00, with a 10-minute climb up the stairs. Along the way are Buddhas for each day of the week — Thais pray at the one matching their birthday."
      },
      meta: [
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "06:00–19:00", en: "06:00–19:00" } },
        { l: { ru: "Вход", en: "Entry" }, v: { ru: "Бесплатно, пожертвования по желанию", en: "Free, donations optional" } },
        { l: { ru: "Как добраться", en: "Getting there" }, v: { ru: "Сонгтэу по Пратамнак — 20 THB, пешком от пляжа 25 минут", en: "Songthaew along Pratamnak 20 THB, 25 min walk from the beach" } },
        { l: { ru: "Время", en: "Time" }, v: { ru: "40–60 минут", en: "40–60 minutes" } }
      ],
      tip: {
        ru: "Идите утром до 10:00 или к закату: днём ступени раскаляются. Рядом смотровая площадка — совместите оба места за один подъём.",
        en: "Go before 10:00 or at sunset: the steps get scorching by day. The viewpoint is next door — combine both in one climb."
      },
      map: "Big Buddha Temple Pattaya"
    },
    {
      id: "yansangwararam",
      name: { ru: "Ват Янсангварарам и Будда Кхао Чи Чан", en: "Wat Yansangwararam & Khao Chi Chan" },
      badge: { ru: "Храм и скальный Будда", en: "Temple and cliff Buddha" },
      tag: "free",
      desc: {
        ru: "Большой лесной храмовый комплекс в 30 км южнее: пруды, пагоды, китайский и индийский храмы, тишина. В 10 минутах — гора Кхао Чи Чан с вырезанным лазером Буддой высотой 130 м, самым большим в мире изображением такого типа. Вход свободный, открыто с 08:00 до 17:00.",
        en: "A large forest temple complex 30 km south: ponds, pagodas, Chinese and Indian shrines, and quiet. Ten minutes away is Khao Chi Chan hill with a 130-metre laser-cut Buddha, the world's largest image of its kind. Free entry, open 08:00–17:00."
      },
      meta: [
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "08:00–17:00", en: "08:00–17:00" } },
        { l: { ru: "Вход", en: "Entry" }, v: { ru: "Бесплатно", en: "Free" } },
        { l: { ru: "Как добраться", en: "Getting there" }, v: { ru: "Grab 500–700 THB туда-обратно, 40 минут", en: "Grab 500–700 THB return, 40 min" } },
        { l: { ru: "Время", en: "Time" }, v: { ru: "1,5–2 часа на оба места", en: "1.5–2 hours for both" } }
      ],
      tip: {
        ru: "Лучший свет на скального Будду — до 11:00, потом он уходит в тень. Оденьтесь скромно и возьмите воду: на территории почти нет кафе.",
        en: "The cliff Buddha is best lit before 11:00, then falls into shade. Dress modestly and bring water — there is almost no café on site."
      },
      map: "Wat Yansangwararam Pattaya"
    },
    {
      id: "nong-nooch",
      name: { ru: "Тропический сад Нонг-Нуч", en: "Nong Nooch Tropical Garden" },
      badge: { ru: "Сады и шоу", en: "Gardens and shows" },
      tag: "family",
      desc: {
        ru: "Огромный ландшафтный парк в 20 км южнее: французский сад, кактусы, орхидеи, сад камней и шоу слонов. Билет 500–700 THB в зависимости от пакета, открыто с 08:00 до 18:00. На осмотр нужно 3–4 часа, по территории ходит шаттл за 100 THB.",
        en: "A huge landscaped park 20 km south: French garden, cacti, orchids, a stone garden and elephant shows. Tickets 500–700 THB depending on the package, open 08:00–18:00. Allow 3–4 hours; a shuttle loops the grounds for 100 THB."
      },
      meta: [
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "08:00–18:00", en: "08:00–18:00" } },
        { l: { ru: "Билет", en: "Ticket" }, v: { ru: "500–700 THB взрослый, дети дешевле", en: "500–700 THB adult, children less" } },
        { l: { ru: "Как добраться", en: "Getting there" }, v: { ru: "Grab 400–500 THB, 25–30 минут", en: "Grab 400–500 THB, 25–30 min" } },
        { l: { ru: "Время", en: "Time" }, v: { ru: "3–4 часа", en: "3–4 hours" } }
      ],
      tip: {
        ru: "Сад огромный, без шаттла ноги отвалятся — берите билет с транспортом. Шоу слонов неоднозначно этически: катание пропустите, посмотрите сады.",
        en: "The gardens are vast — take the shuttle ticket or you will walk for hours. The elephant show raises ethical questions: skip the rides and enjoy the gardens."
      },
      map: "Nong Nooch Tropical Garden Pattaya"
    },
    {
      id: "viewpoint",
      name: { ru: "Смотровая площадка Кхао Пратамнак", en: "Pattaya Viewpoint (Khao Phra Tamnak)" },
      badge: { ru: "Лучший закат в городе", en: "The best sunset in town" },
      tag: "free",
      desc: {
        ru: "Смотровая над заливом с видом на дугу Паттайи, пирс Бали-Хай и Ко Лан: сюда приходят к 17:30. Вход свободный, работает круглосуточно, подъём от пляжа Кози занимает 15 минут. Рядом статуя адмирала и лотки с водой и снеками.",
        en: "A terrace over the bay with the arc of Pattaya, Bali Hai Pier and Koh Larn in view — people gather by 17:30. Free and open around the clock, 15 minutes up from Cosy Beach. There is an admiral's statue nearby and stalls selling water and snacks."
      },
      meta: [
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "Круглосуточно, лучше 17:30–18:30", en: "24 hours, best 17:30–18:30" } },
        { l: { ru: "Вход", en: "Entry" }, v: { ru: "Бесплатно", en: "Free" } },
        { l: { ru: "Как добраться", en: "Getting there" }, v: { ru: "Сонгтэу 20 THB или пешком 15 минут от Кози-Бич", en: "Songthaew 20 THB or a 15-min walk from Cosy Beach" } }
      ],
      tip: {
        ru: "Приходите за 40 минут до заката, чтобы занять место у ограды. Внизу есть парковка, но вечером она забита байками — лучше приехать на сонгтэу.",
        en: "Arrive 40 minutes before sunset to get a spot at the railing. There is parking below, but it fills with motorbikes in the evening — take a songthaew."
      },
      map: "Pattaya Viewpoint Khao Phra Tamnak"
    },
    {
      id: "walking-street",
      name: { ru: "Walking Street", en: "Walking Street" },
      badge: { ru: "Ночная улица-спектакль", en: "The nighttime spectacle" },
      tag: "night",
      desc: {
        ru: "Полкилометра баров, клубов, ресторанов и неоновых вывесок, закрытых для машин с 19:00 до 02:00. Вход свободный, идти по улице стоит хотя бы раз — это главный аттракцион Паттайи. С 18:00 работает уличная еда, к 23:00 толпа становится плотной.",
        en: "Half a kilometre of bars, clubs, restaurants and neon, closed to traffic from 19:00 to 02:00. Free entry, and worth walking once — it is Pattaya's main attraction. Street food runs from 18:00, and by 23:00 the crowd is dense."
      },
      meta: [
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "18:00–02:00, пешеходная с 19:00", en: "18:00–02:00, pedestrian from 19:00" } },
        { l: { ru: "Вход", en: "Entry" }, v: { ru: "Бесплатно", en: "Free" } },
        { l: { ru: "Как добраться", en: "Getting there" }, v: { ru: "Сонгтэу по Beach Road до Бали-Хай — 10 THB", en: "Songthaew along Beach Road to Bali Hai 10 THB" } },
        { l: { ru: "Время", en: "Time" }, v: { ru: "1–2 часа", en: "1–2 hours" } }
      ],
      tip: {
        ru: "Идите один раз ради атмосферы, но не ведитесь на зазывал с «шоу за 100 THB» — итоговый счёт будет в десять раз больше. Держите телефон и кошелёк во внутреннем кармане.",
        en: "Go once for the atmosphere, but ignore touts offering a «100 THB show» — the final bill is ten times that. Keep phone and wallet in an inside pocket."
      },
      map: "Walking Street Pattaya"
    },
    {
      id: "cabaret",
      name: { ru: "Шоу Tiffany's и Alcazar", en: "Tiffany's Show & Alcazar Cabaret" },
      badge: { ru: "Костюмы и сцена", en: "Costumes and stage" },
      tag: "family",
      desc: {
        ru: "Два главных кабаре-шоу города с трансвеститами-артистами, сложными костюмами и танцевальными номерами на 75 минут. Tiffany's — на Второй роуд, сеансы в 18:00, 19:30 и 21:00, билеты 1 000–1 500 THB; Alcazar дешевле, 600–1 000 THB. Шоу без пошлости, его спокойно смотрят семьями.",
        en: "The city's two main cabaret shows, with transgender performers, elaborate costumes and 75 minutes of dance numbers. Tiffany's on Second Road runs 18:00, 19:30 and 21:00, tickets 1,000–1,500 THB; Alcazar is cheaper at 600–1,000. The shows are not risqué and are fine for families."
      },
      meta: [
        { l: { ru: "Сеансы", en: "Shows" }, v: { ru: "18:00, 19:30, 21:00", en: "18:00, 19:30, 21:00" } },
        { l: { ru: "Билет", en: "Ticket" }, v: { ru: "Tiffany's 1 000–1 500 THB, Alcazar 600–1 000 THB", en: "Tiffany's 1,000–1,500 THB, Alcazar 600–1,000 THB" } },
        { l: { ru: "Где", en: "Where" }, v: { ru: "Tiffany's — Second Road, Alcazar — North Pattaya", en: "Tiffany's on Second Road, Alcazar in North Pattaya" } },
        { l: { ru: "Время", en: "Time" }, v: { ru: "75 минут", en: "75 minutes" } }
      ],
      tip: {
        ru: "Берите билеты онлайн за 1–2 дня: в кассе наценка 10–20%. Фото с артистами после шоу стоит 100 THB чаевых, снимать лучше на свой телефон.",
        en: "Book online a day or two ahead — the box office adds 10–20%. Photos with performers after the show cost a 100 THB tip; use your own phone."
      },
      map: "Tiffany's Show Pattaya"
    },

    {
      id: "underwater-world",
      name: { ru: "Underwater World Pattaya", en: "Underwater World Pattaya" },
      badge: { ru: "Тоннель с акулами", en: "Shark tunnel" },
      tag: "family",
      desc: {
        ru: "Океанариум с 100-метровым стеклянным тоннелем, акулами, скатами и черепахами, плюс зона прикосновений. Билет 500 THB для взрослых и 300 для детей, работает с 09:00 до 18:00. На осмотр хватает 1,5–2 часов, это хороший вариант в дождь и с детьми.",
        en: "An aquarium with a 100-metre glass tunnel, sharks, rays and turtles, plus a touch pool. Tickets 500 THB adult and 300 child, open 09:00–18:00. Allow 1.5–2 hours; a good rain-day option with kids."
      },
      meta: [
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "09:00–18:00, вход до 17:30", en: "09:00–18:00, last entry 17:30" } },
        { l: { ru: "Билет", en: "Ticket" }, v: { ru: "500 THB взрослый, 300 THB детский", en: "500 THB adult, 300 THB child" } },
        { l: { ru: "Как добраться", en: "Getting there" }, v: { ru: "Сукхумвит, южнее центра, Grab 100–150 THB", en: "Sukhumvit, south of the centre, Grab 100–150 THB" } },
        { l: { ru: "Время", en: "Time" }, v: { ru: "1,5–2 часа", en: "1.5–2 hours" } }
      ],
      tip: {
        ru: "Кормление рыб в 11:00 и 15:00 — приходите за 10 минут до начала. Онлайн-билет дешевле на 20–25%, но нужно выбрать дату.",
        en: "Fish feedings are at 11:00 and 15:00 — arrive 10 minutes early. Online tickets are 20–25% cheaper but date-specific."
      },
      map: "Underwater World Pattaya"
    },
    {
      id: "art-in-paradise",
      name: { ru: "Art in Paradise", en: "Art in Paradise" },
      badge: { ru: "3D-музей для фото", en: "3D photo museum" },
      tag: "family",
      desc: {
        ru: "Музей оптических иллюзий на два этажа: 10 зон, где картины на стенах и полу превращаются в сцену для фото. Билет 400 THB для взрослых и 250 для детей, работает с 09:00 до 21:00. На осмотр нужно 1–1,5 часа, с детьми — дольше.",
        en: "A two-floor optical-illusion museum: ten zones where paintings on walls and floors become a stage for photos. Tickets 400 THB adult, 250 child, open 09:00–21:00. Allow 1–1.5 hours, longer with kids."
      },
      meta: [
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "09:00–21:00", en: "09:00–21:00" } },
        { l: { ru: "Билет", en: "Ticket" }, v: { ru: "400 THB взрослый, 250 THB детский", en: "400 THB adult, 250 THB child" } },
        { l: { ru: "Где", en: "Where" }, v: { ru: "Second Road, Норт-Паттайя", en: "Second Road, North Pattaya" } },
        { l: { ru: "Время", en: "Time" }, v: { ru: "1–1,5 часа", en: "1–1.5 hours" } }
      ],
      tip: {
        ru: "Надевайте однотонную яркую одежду — на пёстрой сливаетесь с фоном. Самые популярные залы лучше проходить до 11:00, пока нет очередей.",
        en: "Wear bright, plain clothes — patterns blend into the backgrounds. Do the popular rooms before 11:00 while there are no queues."
      },
      map: "Art in Paradise Pattaya"
    },
    {
      id: "ripleys",
      name: { ru: "Ripley's Believe It or Not", en: "Ripley's Believe It or Not" },
      badge: { ru: "Музей странностей", en: "Museum of oddities" },
      tag: "family",
      desc: {
        ru: "Комплекс в Royal Garden Plaza: музей странных экспонатов, музей восковых фигур, 4D-кино и лабиринт. Комбинированный билет 1 200–1 500 THB, отдельные аттракционы 500–600, работает с 11:00 до 23:00. На всё нужно 2–2,5 часа.",
        en: "A complex inside Royal Garden Plaza: the oddities museum, a wax museum, 4D cinema and a laser maze. A combo ticket is 1,200–1,500 THB, single attractions 500–600, open 11:00–23:00. Allow 2–2.5 hours for everything."
      },
      meta: [
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "11:00–23:00", en: "11:00–23:00" } },
        { l: { ru: "Билет", en: "Ticket" }, v: { ru: "Комбо 1 200–1 500 THB, один аттракцион 500–600 THB", en: "Combo 1,200–1,500 THB, single attraction 500–600 THB" } },
        { l: { ru: "Где", en: "Where" }, v: { ru: "Royal Garden Plaza, 3-й этаж", en: "Royal Garden Plaza, 3rd floor" } },
        { l: { ru: "Время", en: "Time" }, v: { ru: "2–2,5 часа", en: "2–2.5 hours" } }
      ],
      tip: {
        ru: "Комбо онлайн дешевле на 15–20%, но берите только то, что действительно интересно: восковой музей слабее основного. Хороший вариант на вечер в дождь.",
        en: "The combo is 15–20% cheaper online, but pick only what interests you: the wax museum is weaker than the main exhibit. A good wet-evening option."
      },
      map: "Ripley's Believe It or Not Pattaya"
    },
    {
      id: "mini-siam",
      name: { ru: "Мини-Сиам", en: "Mini Siam" },
      badge: { ru: "Мир в миниатюре", en: "The world in miniature" },
      tag: "family",
      desc: {
        ru: "Парк моделей 1:25 — копии храмов, дворцов и мировых достопримечательностей: Эйфелева башня, Тадж-Махал, тайские ваты. Билет 300 THB для взрослых и 150 для детей, работает с 07:00 до 22:00. Обход занимает 1–1,5 часа, вечером включают подсветку.",
        en: "A park of 1:25 scale models — temples, palaces and world landmarks from the Eiffel Tower to the Taj Mahal and Thai wats. Tickets 300 THB adult, 150 child, open 07:00–22:00. The loop takes 1–1.5 hours; models are lit in the evening."
      },
      meta: [
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "07:00–22:00", en: "07:00–22:00" } },
        { l: { ru: "Билет", en: "Ticket" }, v: { ru: "300 THB взрослый, 150 THB детский", en: "300 THB adult, 150 THB child" } },
        { l: { ru: "Как добраться", en: "Getting there" }, v: { ru: "Сукхумвит, Норт-Паттайя, Grab 100–150 THB", en: "Sukhumvit, North Pattaya, Grab 100–150 THB" } },
        { l: { ru: "Время", en: "Time" }, v: { ru: "1–1,5 часа", en: "1–1.5 hours" } }
      ],
      tip: {
        ru: "Приходите после 17:00: жара спадает, включается подсветка и почти нет групп. Подросткам может показаться скучно — им лучше Aquaverse.",
        en: "Come after 17:00: the heat drops, lights come on and tour groups are gone. Teenagers may find it dull — they would prefer Aquaverse."
      },
      map: "Mini Siam Pattaya"
    },
    {
      id: "aquaverse",
      name: { ru: "Columbia Pictures Aquaverse", en: "Columbia Pictures Aquaverse" },
      badge: { ru: "Горки и кино-сеты", en: "Water slides and movie sets" },
      tag: "family",
      desc: {
        ru: "Большой аквапарк в На-Джомтьене по мотивам фильмов Columbia: горки, волновой бассейн, зоны «Охотников за привидениями» и «Джуманджи». Билет 1 290 THB в кассе, онлайн около 990, работает с 10:00 до 18:00. Ехать 45 минут от центра, на весь день.",
        en: "A large water park in Na Jomtien themed on Columbia films: slides, a wave pool and Ghostbusters and Jumanji zones. Walk-up tickets 1,290 THB, about 990 online, open 10:00–18:00. It is 45 minutes from the centre and takes a full day."
      },
      meta: [
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "10:00–18:00", en: "10:00–18:00" } },
        { l: { ru: "Билет", en: "Ticket" }, v: { ru: "1 290 THB касса, ~990 THB онлайн", en: "1,290 THB gate, ~990 THB online" } },
        { l: { ru: "Как добраться", en: "Getting there" }, v: { ru: "Grab 400–500 THB, 45 минут", en: "Grab 400–500 THB, 45 min" } },
        { l: { ru: "Время", en: "Time" }, v: { ru: "Целый день", en: "A full day" } }
      ],
      tip: {
        ru: "Берите билет онлайн и приезжайте к открытию: к 12:00 очереди на горки по 30–40 минут. Шкафчик 200 THB, полотенце своё — прокат дорогой.",
        en: "Book online and arrive at opening: by noon slide queues hit 30–40 minutes. Lockers are 200 THB; bring your own towel — rental is pricey."
      },
      map: "Columbia Pictures Aquaverse Pattaya"
    },
    {
      id: "ramayana",
      name: { ru: "Ramayana Water Park", en: "Ramayana Water Park" },
      badge: { ru: "21 горка, очередей меньше", en: "21 slides, shorter queues" },
      tag: "family",
      desc: {
        ru: "Аквапарк в 50 минутах южнее с 21 горкой, двумя волновыми бассейнами, детской зоной и рекой. Билет 1 190 THB в кассе, онлайн 950–1 000, работает с 09:00 до 18:00. Территория большая, зелёная и заметно спокойнее, чем в Aquaverse.",
        en: "A water park 50 minutes south with 21 slides, two wave pools, a kids' zone and a lazy river. Gate price 1,190 THB, online 950–1,000, open 09:00–18:00. The grounds are large, green and noticeably calmer than Aquaverse."
      },
      meta: [
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "09:00–18:00", en: "09:00–18:00" } },
        { l: { ru: "Билет", en: "Ticket" }, v: { ru: "1 190 THB касса, 950–1 000 THB онлайн", en: "1,190 THB gate, 950–1,000 THB online" } },
        { l: { ru: "Как добраться", en: "Getting there" }, v: { ru: "Grab 500–600 THB, 50 минут", en: "Grab 500–600 THB, 50 min" } },
        { l: { ru: "Время", en: "Time" }, v: { ru: "4–6 часов", en: "4–6 hours" } }
      ],
      tip: {
        ru: "Для детей до 120 см есть отдельная зона, но часть взрослых горок закрыта — смотрите карту на входе. В дождь горки не закрывают, если нет грозы.",
        en: "There is a separate zone for kids under 120 cm, though some adult slides are off-limits — check the map at the gate. Slides stay open in rain unless there is thunder."
      },
      map: "Ramayana Water Park Pattaya"
    },
    {
      id: "khao-kheow",
      name: { ru: "Открытый зоопарк Кхао Кхео", en: "Khao Kheow Open Zoo" },
      badge: { ru: "Зоопарк без клеток", en: "Cageless zoo" },
      tag: "family",
      desc: {
        ru: "Огромный зоопарк в 45 минутах севернее: звери живут в просторных вольерах, по территории ходит трамвай и ездят гольф-кары. Билет 250 THB для взрослых и 100 для детей, работает с 08:00 до 18:00. На осмотр нужно 3–4 часа, в выходные многолюдно у бегемотов.",
        en: "A vast zoo 45 minutes north where animals live in large enclosures, with a tram and golf carts to get around. Tickets 250 THB adult, 100 child, open 08:00–18:00. Allow 3–4 hours; the hippo enclosure is crowded at weekends."
      },
      meta: [
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "08:00–18:00", en: "08:00–18:00" } },
        { l: { ru: "Билет", en: "Ticket" }, v: { ru: "250 THB взрослый, 100 THB детский", en: "250 THB adult, 100 THB child" } },
        { l: { ru: "Как добраться", en: "Getting there" }, v: { ru: "Grab 500–600 THB, 45–60 минут", en: "Grab 500–600 THB, 45–60 min" } },
        { l: { ru: "Время", en: "Time" }, v: { ru: "3–4 часа, гольф-кар 500 THB/2 часа", en: "3–4 hours, golf cart 500 THB/2 hours" } }
      ],
      tip: {
        ru: "Берите гольф-кар на компанию: пешком территория огромная, а солнце жёсткое. К бегемотам приходите к открытию, к 11:00 там уже толпа.",
        en: "Share a golf cart: the grounds are huge and the sun is harsh. Visit the hippos at opening — by 11:00 there is a crowd."
      },
      map: "Khao Kheow Open Zoo"
    }
  ],

  transport: [
    {
      id: "baht-bus",
      name: { ru: "Сонгтэу (байт-бас)", en: "Baht Bus (Songthaew)" },
      badge: { ru: "10 THB по городу", en: "10 THB around town" },
      tag: "budget",
      desc: {
        ru: "Пикап с двумя лавками в кузове — главный транспорт Паттайи. По Beach Road едут только на юг, по Второй роуд — только на север, круг замыкается у Бали-Хай и Дельфиньего кольца. Проезд по городу 10 THB, до Джомтьена или Наклуа — 20 THB, ночью просят 20–30. Платите водителю при выходе, сдачи не дают.",
        en: "A pickup with two benches in the back — Pattaya's main transport. Beach Road runs south only, Second Road north only, looping at Bali Hai and the Dolphin Roundabout. A ride in town is 10 THB, to Jomtien or Naklua 20 THB, and 20–30 at night. Pay the driver on exit; there is no change."
      },
      meta: [
        { l: { ru: "Цена", en: "Price" }, v: { ru: "10 THB по городу, 20 THB до Джомтьена и Наклуа", en: "10 THB in town, 20 THB to Jomtien and Naklua" } },
        { l: { ru: "Маршрут", en: "Route" }, v: { ru: "Beach Road на юг, Вторая роуд на север", en: "Beach Road southbound, Second Road northbound" } },
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "05:00–02:00, ночью реже", en: "05:00–02:00, sparse after midnight" } },
        { l: { ru: "Оплата", en: "Payment" }, v: { ru: "Наличные, без сдачи", en: "Cash, no change" } }
      ],
      tip: {
        ru: "Не спрашивайте «сколько до…» — просто садитесь и звоните в звонок. Если водитель называет 100–200 THB, это чартер: торгуйтесь или ждите следующий.",
        en: "Don't ask «how much to…» — just get in and ring the bell. If the driver quotes 100–200 THB it is a charter: bargain or wait for the next one."
      },
      map: "Pattaya Beach Road"
    },
    {
      id: "motorbike-taxi",
      name: { ru: "Мототакси", en: "Motorbike Taxi" },
      badge: { ru: "Быстро через пробки", en: "Fast through traffic" },
      desc: {
        ru: "Водители в оранжевых жилетах стоят на перекрёстках и у ТЦ: 20–40 THB за короткую поездку, 60–100 до Джомтьена, 100–150 до Наклуа. Цену называйте до посадки, шлем обязателен — если не дают, берите другого. В час пик мотоцикл быстрее такси в 2–3 раза.",
        en: "Riders in orange vests wait at junctions and malls: 20–40 THB for a short hop, 60–100 to Jomtien, 100–150 to Naklua. Agree the price before you get on; a helmet is compulsory — if there isn't one, pick another rider. At rush hour a bike is two to three times faster than a car."
      },
      meta: [
        { l: { ru: "Цена", en: "Price" }, v: { ru: "20–40 THB по центру, 60–100 THB до Джомтьена", en: "20–40 THB in the centre, 60–100 THB to Jomtien" } },
        { l: { ru: "Где ловить", en: "Where to find" }, v: { ru: "Перекрёстки Второй роуд, у Central Festival", en: "Second Road junctions, outside Central Festival" } },
        { l: { ru: "Шлем", en: "Helmet" }, v: { ru: "Обязателен, спрашивайте до посадки", en: "Compulsory, ask before getting on" } }
      ],
      tip: {
        ru: "Держитесь за поручень, а не за водителя, и не садитесь втроём. Ночью после алкоголя лучше взять Grab — аварий с байками больше всего.",
        en: "Hold the grab rail, not the rider, and never ride three-up. After drinking at night take a Grab — bike accidents are the most common."
      },
      map: "Pattaya Second Road"
    },
    {
      id: "ride-apps",
      name: { ru: "Grab, Bolt и inDrive", en: "Grab, Bolt & inDrive" },
      badge: { ru: "Цена известна заранее", en: "Price known upfront" },
      tag: "tip",
      desc: {
        ru: "Приложения показывают цену до поездки: Grab 60–120 THB по центру, Bolt на 15–25% дешевле, inDrive — торг с водителем. Машина приходит за 3–7 минут, в дождь — 15–20. Оплата картой или наличными, чек и маршрут остаются в приложении.",
        en: "The apps show the fare before you book: Grab 60–120 THB around the centre, Bolt 15–25% cheaper, inDrive lets you bid. Cars arrive in 3–7 minutes, or 15–20 in rain. Pay by card or cash; the receipt and route stay in the app."
      },
      meta: [
        { l: { ru: "Цена", en: "Price" }, v: { ru: "Grab 60–120 THB, Bolt на 15–25% дешевле", en: "Grab 60–120 THB, Bolt 15–25% cheaper" } },
        { l: { ru: "Ожидание", en: "Wait" }, v: { ru: "3–7 минут, в дождь 15–20", en: "3–7 minutes, 15–20 in rain" } },
        { l: { ru: "Аэропорт", en: "Airport" }, v: { ru: "Grab до Суварнабхуми 1 200–1 500 THB", en: "Grab to Suvarnabhumi 1,200–1,500 THB" } }
      ],
      tip: {
        ru: "Указывайте точку у входа в отель или ТЦ, а не на дороге: водители не могут остановиться в запрещённом месте. В чате пишите по-английски, звонки часто сбрасывают.",
        en: "Set the pin at the hotel or mall entrance, not on the road — drivers can't stop where it is prohibited. Message in English in the chat; calls often go unanswered."
      },
      map: "Central Festival Pattaya Beach"
    },
    {
      id: "taxi-bangkok",
      name: { ru: "Такси из Бангкока", en: "Taxi from Bangkok" },
      badge: { ru: "1,5–2,5 часа до отеля", en: "1.5–2.5 hours door to door" },
      desc: {
        ru: "Из Суварнабхуми — 1 200–1 500 THB, 1,5–2 часа; из Дон Мыанг — 1 500–1 800 THB, 2–2,5 часа, плюс платные дороги 60–100 THB. Официальная стойка такси на первом этаже аэропорта, счётчик плюс сбор 50 THB. Фиксированные 2 500 THB с рук — переплата вдвое.",
        en: "From Suvarnabhumi 1,200–1,500 THB, 1.5–2 hours; from Don Mueang 1,500–1,800 THB, 2–2.5 hours, plus 60–100 THB in tolls. Use the official taxi desk on the airport's ground floor: meter plus a 50 THB surcharge. A flat 2,500 THB offered in the hall is double the going rate."
      },
      meta: [
        { l: { ru: "Суварнабхуми", en: "Suvarnabhumi" }, v: { ru: "1 200–1 500 THB, 1,5–2 часа", en: "1,200–1,500 THB, 1.5–2 hours" } },
        { l: { ru: "Дон Мыанг", en: "Don Mueang" }, v: { ru: "1 500–1 800 THB, 2–2,5 часа", en: "1,500–1,800 THB, 2–2.5 hours" } },
        { l: { ru: "Дороги", en: "Tolls" }, v: { ru: "+60–100 THB, платит пассажир", en: "+60–100 THB, paid by the passenger" } }
      ],
      tip: {
        ru: "При ночном прилёте заказывайте трансфер через отель (1 500–1 800 THB) — на стойке может не быть машин. Проверьте, что водитель включил счётчик, до выезда.",
        en: "On a night arrival book a hotel transfer (1,500–1,800 THB) — the desk may have no cars. Check that the meter is running before you leave."
      },
      map: "Suvarnabhumi Airport"
    },
    {
      id: "suvarnabhumi-bus",
      name: { ru: "Автобус из Суварнабхуми", en: "Suvarnabhumi Airport Bus" },
      badge: { ru: "130–150 THB", en: "130–150 THB" },
      tag: "budget",
      desc: {
        ru: "Автобус 389 (Roong Reuang) до Паттайи: 130–150 THB, каждые 60–90 минут с 06:00 до 22:00, выход с первого этажа у Gate 8. В пути 1,5–2 часа, конечная — автовокзал Норт-Паттайя, откуда сонгтэу за 20–30 THB. Bell Travel за 250 THB довозит до отеля, стойка там же.",
        en: "Bus 389 (Roong Reuang) to Pattaya: 130–150 THB, every 60–90 minutes from 06:00 to 22:00, leaving from Level 1 at Gate 8. The trip takes 1.5–2 hours to North Pattaya bus station, then a songthaew for 20–30 THB. Bell Travel at 250 THB drops you at your hotel, desk in the same hall."
      },
      meta: [
        { l: { ru: "Цена", en: "Price" }, v: { ru: "130–150 THB, Bell Travel 250 THB", en: "130–150 THB, Bell Travel 250 THB" } },
        { l: { ru: "Где", en: "Where" }, v: { ru: "Первый этаж, Gate 8", en: "Level 1, Gate 8" } },
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "06:00–22:00, раз в 60–90 минут", en: "06:00–22:00, every 60–90 min" } },
        { l: { ru: "В пути", en: "Journey" }, v: { ru: "1,5–2 часа", en: "1.5–2 hours" } }
      ],
      tip: {
        ru: "Покупайте билет на официальной стойке, а не у «помощников» в зале. Автобус уходит по заполнению — приезжайте за 20 минут.",
        en: "Buy at the official counter, not from «helpers» in the hall. Buses leave when full — be there 20 minutes early."
      },
      map: "Suvarnabhumi Airport Gate 8"
    },
    {
      id: "don-mueang-bus",
      name: { ru: "Автобус из Дон Мыанг", en: "Don Mueang Airport Bus" },
      badge: { ru: "200 THB, 3 часа", en: "200 THB, 3 hours" },
      tag: "budget",
      desc: {
        ru: "Прямой автобус до Паттайи от терминала 1: 200 THB, 2,5–3 часа, отправление примерно раз в час с 06:00 до 20:00. Идёт с остановкой у автовокзала Норт-Паттайя, дальше сонгтэу или Grab. Альтернатива — автобус до Мо Чит за 30 THB и пересадка, но с чемоданом это лишний час.",
        en: "A direct bus to Pattaya from Terminal 1: 200 THB, 2.5–3 hours, roughly hourly from 06:00 to 20:00. It stops at North Pattaya bus station, then a songthaew or Grab. The alternative is a 30 THB bus to Mo Chit and a change, but with luggage that adds an hour."
      },
      meta: [
        { l: { ru: "Цена", en: "Price" }, v: { ru: "200 THB", en: "200 THB" } },
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "06:00–20:00, раз в час", en: "06:00–20:00, hourly" } },
        { l: { ru: "В пути", en: "Journey" }, v: { ru: "2,5–3 часа", en: "2.5–3 hours" } },
        { l: { ru: "Где", en: "Where" }, v: { ru: "Терминал 1, выход к автобусам", en: "Terminal 1, bus exit" } }
      ],
      tip: {
        ru: "Рейсы из Дон Мыанг бывают реже, чем из Суварнабхуми: при опоздании берите Grab до Мо Чит и автобус за 130 THB. Расписание сфотографируйте на стойке.",
        en: "Don Mueang departures are less frequent than Suvarnabhumi: if you miss one, take a Grab to Mo Chit and a 130 THB bus. Photograph the timetable at the counter."
      },
      map: "Don Mueang Airport"
    },
    {
      id: "utapao",
      name: { ru: "Аэропорт У-Тапао (UTP)", en: "U-Tapao Airport (UTP)" },
      badge: { ru: "40 минут от города", en: "40 minutes from town" },
      desc: {
        ru: "Региональный аэропорт в 40 минутах южнее, между Паттайей и Районгом: рейсы в Бангкок, Пхукет, Чиангмай и несколько международных — список меняется по сезону. Минивэн до Паттайи 250 THB, такси 800–1 000, Grab работает слабо. Закладывайте 2 часа до вылета: терминал маленький, но очереди бывают.",
        en: "A regional airport 40 minutes south, between Pattaya and Rayong: flights to Bangkok, Phuket, Chiang Mai and a few international routes that change by season. A minivan to Pattaya is 250 THB, a taxi 800–1,000; Grab is unreliable. Allow two hours before departure — the terminal is small but queues happen."
      },
      meta: [
        { l: { ru: "Дорога", en: "Transfer" }, v: { ru: "Минивэн 250 THB, такси 800–1 000 THB", en: "Minivan 250 THB, taxi 800–1,000 THB" } },
        { l: { ru: "Время", en: "Time" }, v: { ru: "40–50 минут от центра", en: "40–50 minutes from the centre" } },
        { l: { ru: "Рейсы", en: "Flights" }, v: { ru: "Бангкок, Пхукет, Чиангмай, сезонные международные", en: "Bangkok, Phuket, Chiang Mai, seasonal international" } }
      ],
      tip: {
        ru: "Не путайте UTP с BKK: таксисты везут по названию, а не по коду. Трансфер заказывайте заранее — вечером машин у терминала мало.",
        en: "Don't confuse UTP with BKK: drivers go by name, not code. Book a transfer ahead — there are few cars at the terminal in the evening."
      },
      map: "U-Tapao Rayong Pattaya International Airport"
    },
    {
      id: "bus-bangkok",
      name: { ru: "Автобус в Бангкок", en: "Bus to Bangkok" },
      badge: { ru: "130 THB до Эккамай", en: "130 THB to Ekkamai" },
      tag: "budget",
      desc: {
        ru: "С автовокзала Норт-Паттайя (North Pattaya Road) автобусы до Эккамай — 130 THB, каждые 30–40 минут с 05:00 до 22:00, в пути 2–2,5 часа. До Мо Чит — те же 130 THB, но реже. Минивэны от агентств 150–200 THB, зато тесные и с остановками по требованию.",
        en: "From North Pattaya bus station on North Pattaya Road, buses to Ekkamai cost 130 THB, every 30–40 minutes from 05:00 to 22:00, taking 2–2.5 hours. Mo Chit is the same 130 THB but less frequent. Agency minivans are 150–200 THB but cramped with stops on request."
      },
      meta: [
        { l: { ru: "Цена", en: "Price" }, v: { ru: "130 THB, минивэн 150–200 THB", en: "130 THB, minivan 150–200 THB" } },
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "05:00–22:00, каждые 30–40 минут", en: "05:00–22:00, every 30–40 min" } },
        { l: { ru: "В пути", en: "Journey" }, v: { ru: "2–2,5 часа", en: "2–2.5 hours" } },
        { l: { ru: "Куда", en: "Destination" }, v: { ru: "Эккамай (BTS), Мо Чит (BTS/MRT)", en: "Ekkamai (BTS), Mo Chit (BTS/MRT)" } }
      ],
      tip: {
        ru: "В пятницу вечером и в праздники берите билет за день. В Эккамай автобус приходит прямо к BTS — дальше по городу удобно без такси.",
        en: "On Friday evenings and holidays buy tickets a day ahead. At Ekkamai the bus arrives at the BTS station, so onward travel needs no taxi."
      },
      map: "North Pattaya Bus Station"
    },
    {
      id: "koh-larn-boat",
      name: { ru: "Паром и скоростная лодка на Ко Лан", en: "Ferry & Speedboat to Koh Larn" },
      badge: { ru: "30 THB, 30–45 минут", en: "30 THB, 30–45 minutes" },
      tag: "must",
      desc: {
        ru: "С Бали-Хай Пиер: паром 30 THB, 30–45 минут, с 07:00 до 18:00 примерно раз в час; скоростная лодка 150 THB, 15 минут, отходит по заполнению. На острове сонгтэу до пляжей 20–40 THB, байк 250–300 THB в день. Касса и посадка — в конце пирса, у флага своего пляжа.",
        en: "From Bali Hai Pier: the ferry is 30 THB, 30–45 minutes, roughly hourly from 07:00 to 18:00; a speedboat is 150 THB, 15 minutes, leaving when full. On the island songthaews to the beaches cost 20–40 THB, motorbikes 250–300 THB a day. Tickets and boarding are at the end of the pier, by each beach's flag."
      },
      meta: [
        { l: { ru: "Паром", en: "Ferry" }, v: { ru: "30 THB, 30–45 минут, 07:00–18:00", en: "30 THB, 30–45 min, 07:00–18:00" } },
        { l: { ru: "Скоростная лодка", en: "Speedboat" }, v: { ru: "150 THB, 15 минут, по заполнению", en: "150 THB, 15 min, when full" } },
        { l: { ru: "Где", en: "Where" }, v: { ru: "Bali Hai Pier, конец пирса", en: "Bali Hai Pier, end of the pier" } }
      ],
      tip: {
        ru: "Последний паром обратно около 18:00 — уточните время на причале утром. Опоздали — частная лодка обойдётся в 1 500–2 000 THB.",
        en: "The last ferry back is around 18:00 — confirm the time at the pier in the morning. Miss it and a private boat costs 1,500–2,000 THB."
      },
      map: "Bali Hai Pier Pattaya"
    },
    {
      id: "rental",
      name: { ru: "Аренда байка, авто и велосипеда", en: "Motorbike, Car & Bicycle Rental" },
      badge: { ru: "250 THB в день и выше", en: "From 250 THB a day" },
      desc: {
        ru: "Байк 250–350 THB в день, 2 000–2 500 в неделю; авто 800–1 200, внедорожник 1 500–2 000. Нужны права категории A и международное водительское удостоверение (IDP), шлем обязателен для обоих. Залог — паспорт или 3 000–5 000 THB: оригинал паспорта не оставляйте, предлагайте копию и наличные. Велосипед 100–150 THB в день, пешком по Beach Road приятно вечером.",
        en: "A motorbike is 250–350 THB a day, 2,000–2,500 a week; a car 800–1,200, an SUV 1,500–2,000. You need an A licence and an International Driving Permit, and helmets for both riders. Deposits are a passport or 3,000–5,000 THB: never leave the original passport, offer a copy and cash instead. Bicycles are 100–150 THB a day; Beach Road is pleasant on foot in the evening."
      },
      meta: [
        { l: { ru: "Байк", en: "Motorbike" }, v: { ru: "250–350 THB/день, 2 000–2 500 THB/неделя", en: "250–350 THB/day, 2,000–2,500 THB/week" } },
        { l: { ru: "Авто", en: "Car" }, v: { ru: "800–1 200 THB/день, SUV 1 500–2 000", en: "800–1,200 THB/day, SUV 1,500–2,000" } },
        { l: { ru: "Документы", en: "Documents" }, v: { ru: "Права A, IDP, шлем", en: "A licence, IDP, helmet" } },
        { l: { ru: "Залог", en: "Deposit" }, v: { ru: "Копия паспорта + 3 000–5 000 THB", en: "Passport copy + 3,000–5,000 THB" } }
      ],
      tip: {
        ru: "Сфотографируйте все царапины и тормоза до выезда, снимите видео. На Сукхумвите и Тхеппрасит регулярно стоят посты — штраф без прав 500–1 000 THB, а страховка при ДТП без IDP не действует.",
        en: "Photograph every scratch and the brakes before riding off, and take a video. Police checkpoints on Sukhumvit and Thepprasit fine 500–1,000 THB for no licence, and insurance is void after a crash without an IDP."
      },
      map: "Pattaya Motorbike Rental"
    }
  ],

  info: [
    {
      id: "visa-tdac",
      name: { ru: "Виза, въезд и TDAC", en: "Visa, Entry & TDAC" },
      badge: { ru: "30 дней без визы", en: "30 days visa-free" },
      tag: "must",
      desc: {
        ru: "С 15 сентября 2026 россияне въезжают в Таиланд без визы на срок до 30 дней по двустороннему соглашению 2005 года — штамп ставят в аэропорту (ранее было 60 дней, правило отменено). Один раз продлить пребывание можно на 30 дней в иммиграционном офисе Таиланда, примерно 1 900 THB. Сухопутные пересечения границы — не чаще двух раз в календарный год. С 1 мая 2025 все въезжающие заполняют Thailand Digital Arrival Card (TDAC) онлайн на tdac.immigration.go.th в течение 3 дней до прилёта: бесплатно, нужны паспорт, рейс и адрес отеля. Паспорт должен быть действителен 6 месяцев, на границе могут спросить обратный билет и 10 000 THB на человека.",
        en: "Since 15 September 2026 Russians enter Thailand visa-free for up to 30 days under the 2005 bilateral agreement — stamped at the airport (the old 60-day rule has been abolished). A one-time 30-day extension is possible at a Thai Immigration Office for about 1,900 THB. Land border crossings are limited to two per calendar year. Since 1 May 2025 every arrival completes the Thailand Digital Arrival Card (TDAC) online at tdac.immigration.go.th within three days before flying: free, and it needs your passport, flight and hotel address. Passports must be valid six months; border staff may ask for an onward ticket and 10,000 THB per person."
      },
      meta: [
        { l: { ru: "Без визы", en: "Visa-free" }, v: { ru: "До 30 дней с 15.09.2026; продление +30 дней в иммиграционном офисе (~1 900 THB)", en: "Up to 30 days since 15 Sep 2026; +30-day extension at an Immigration Office (~1,900 THB)" } },
        { l: { ru: "TDAC", en: "TDAC" }, v: { ru: "Онлайн за 3 дня, бесплатно, tdac.immigration.go.th", en: "Online within 3 days, free, tdac.immigration.go.th" } },
        { l: { ru: "Продление", en: "Extension" }, v: { ru: "1 900 THB, иммиграция на Джомтьен-Сой 5", en: "1,900 THB, immigration on Jomtien Soi 5" } },
        { l: { ru: "Просрочка", en: "Overstay" }, v: { ru: "500 THB/день, максимум 20 000 THB", en: "500 THB/day, capped at 20,000 THB" } }
      ],
      tip: {
        ru: "Сохраните PDF и QR-код TDAC офлайн — на границе показывайте скриншот. Осторожно с платными «сервисами TDAC»: официальный сайт бесплатный.",
        en: "Save the TDAC PDF and QR code offline and show a screenshot at the border. Beware paid «TDAC services»: the official site is free."
      },
      map: "Pattaya Immigration Jomtien Soi 5"
    },
    {
      id: "money",
      name: { ru: "Деньги, обмен и банкоматы", en: "Money, Exchange & ATMs" },
      badge: { ru: "Бат, наличные, 220 THB за снятие", en: "Baht, cash, 220 THB per withdrawal" },
      tag: "tip",
      desc: {
        ru: "Валюта — тайский бат (THB), около 32–36 THB за доллар и 0,35–0,42 за рубль; курс ходит каждый день, смотрите его в приложении на главной. Меняйте в SuperRich, Kiwi или TT Exchange: курс лучше банковского на 1–3%, в аэропорту хуже на 5–8%. Банкоматы берут 220 THB за снятие независимо от суммы, лимит 20 000–30 000 THB.",
        en: "The currency is the Thai baht (THB), around 32–36 to the dollar and 0.35–0.42 to the rouble; rates move daily — check the live figure on the home screen. Change money at SuperRich, Kiwi or TT Exchange: 1–3% better than banks, 5–8% better than the airport. ATMs charge 220 THB per withdrawal regardless of amount, with a 20,000–30,000 THB limit."
      },
      meta: [
        { l: { ru: "Курс", en: "Rate" }, v: { ru: "≈32–35 THB за USD, 0,35–0,40 за RUB", en: "≈32–35 THB per USD, 0.35–0.40 per RUB" } },
        { l: { ru: "Банкомат", en: "ATM" }, v: { ru: "220 THB сбор, лимит 20 000–30 000 THB", en: "220 THB fee, limit 20,000–30,000 THB" } },
        { l: { ru: "Обмен", en: "Exchange" }, v: { ru: "SuperRich, Kiwi, TT Exchange", en: "SuperRich, Kiwi, TT Exchange" } },
        { l: { ru: "Карты", en: "Cards" }, v: { ru: "ТЦ и отели — да, рынки и сонгтэу — нет", en: "Malls and hotels yes, markets and songthaews no" } }
      ],
      tip: {
        ru: "При снятии отказывайтесь от «динамической конвертации» и выбирайте списание в THB. Снимайте максимум за раз — сбор фиксированный. Наличные делите: часть в карман, часть в сейф.",
        en: "At the ATM decline «dynamic conversion» and choose to be charged in THB. Withdraw the maximum at once — the fee is fixed. Split your cash: some in a pocket, some in the safe."
      },
      map: "SuperRich Pattaya"
    },
    {
      id: "sim",
      name: { ru: "SIM, eSIM и интернет", en: "SIM, eSIM & Internet" },
      badge: { ru: "300–500 THB на 15 дней", en: "300–500 THB for 15 days" },
      desc: {
        ru: "Туристическая SIM в аэропорту: AIS, TrueMove и dtac — 15 дней с 30–50 ГБ за 300–500 THB, нужен паспорт. eSIM на 10–20 дней стоит 250–500 THB и ставится до вылета. 5G в Паттайе стабильный, Wi-Fi в отелях и ТЦ бесплатный, но вечером проседает.",
        en: "Tourist SIMs at the airport: AIS, TrueMove and dtac — 15 days with 30–50 GB for 300–500 THB, passport required. An eSIM for 10–20 days costs 250–500 THB and installs before you fly. 5G in Pattaya is solid; hotel and mall Wi-Fi is free but slows in the evening."
      },
      meta: [
        { l: { ru: "SIM", en: "SIM" }, v: { ru: "300–500 THB, 15 дней, 30–50 ГБ", en: "300–500 THB, 15 days, 30–50 GB" } },
        { l: { ru: "eSIM", en: "eSIM" }, v: { ru: "250–500 THB, ставить до вылета", en: "250–500 THB, install before flying" } },
        { l: { ru: "Операторы", en: "Networks" }, v: { ru: "AIS, TrueMove, dtac", en: "AIS, TrueMove, dtac" } }
      ],
      tip: {
        ru: "Берите AIS: на Ко Лане и в Наклуа покрытие лучше. Если трафик кончился, топ-ап на 50–100 THB продают в 7-Eleven.",
        en: "Choose AIS: coverage is better on Koh Larn and in Naklua. If data runs out, 50–100 THB top-ups are sold at 7-Eleven."
      },
      map: "AIS Shop Central Festival Pattaya"
    },
    {
      id: "weather-pack",
      name: { ru: "Погода и что взять", en: "Weather & What to Pack" },
      badge: { ru: "Круглый год", en: "All year" },
      desc: {
        ru: "Паттайя — тропики без зимы: круглый год +25…+33, море +26…+30. Сухой сезон с ноября по февраль — лучшее время: мало дождей, комфортная жара. Март–май — самое жаркое; июнь–октябрь — сезон дождей, но ливни короткие, обычно 30–60 минут во второй половине дня. UV-индекс 9–11, к полудню обгорает за 20 минут. Вещи: лёгкий хлопок, шляпа, SPF 50, купальник, одна тёплая кофта для кондиционера и закрытая одежда для храмов.",
        en: "Pattaya is tropical all year: +25…+33 and sea +26…+30. The dry season from November to February is the best time — little rain and comfortable heat. March–May is the hottest stretch; June–October is the rainy season, but showers are short, usually 30–60 minutes in the afternoon. The UV index is 9–11 and skin burns in 20 minutes at midday. Pack light cotton, a hat, SPF 50, swimwear, one warm layer for air-con and covered clothing for temples."
      },
      meta: [
        { l: { ru: "Сухой сезон", en: "Dry season" }, v: { ru: "ноябрь–февраль, +23…+31", en: "November–February, +23…+31" } },
        { l: { ru: "Жарко", en: "Hot" }, v: { ru: "март–май, до +33, море +30", en: "March–May, up to +33, sea +30" } },
        { l: { ru: "Дожди", en: "Rain" }, v: { ru: "июнь–октябрь, короткие ливни", en: "June–October, short showers" } },
        { l: { ru: "Море", en: "Sea" }, v: { ru: "+26…+30 круглый год", en: "+26…+30 all year" } }
      ],
      tip: {
        ru: "Для храмов держите в рюкзаке парео и футболку с рукавом: без них не пустят на Большого Будду и в Храм Истины. Дождевик удобнее зонта — ветер ломает зонты.",
        en: "Keep a sarong and a sleeved shirt in your bag for temples: without them you won't get into Big Buddha or the Sanctuary of Truth. A rain shell beats an umbrella — wind wrecks umbrellas."
      },
      map: "Jomtien Beach Pattaya"
    },
    {
      id: "health",
      name: { ru: "Здоровье, аптеки и больницы", en: "Health, Pharmacies & Hospitals" },
      badge: { ru: "Страховка обязательна", en: "Insurance is essential" },
      tag: "must",
      desc: {
        ru: "Аптеки Boots, Watsons и местные есть на каждом шагу: консультация и антибиотики без рецепта — 200–500 THB. Больницы: Bangkok Hospital Pattaya на Сукхумвите (международный стандарт, дорого), Pattaya Memorial и Pattaya International. Без страховки перелом ноги с операцией обойдётся от 80 000 THB, поэтому полис с покрытием от 100 000 USD — не формальность.",
        en: "Boots, Watsons and local pharmacies are everywhere: a consultation and antibiotics without a prescription cost 200–500 THB. Hospitals: Bangkok Hospital Pattaya on Sukhumvit (international standard, expensive), Pattaya Memorial and Pattaya International. Without insurance a broken leg with surgery starts at 80,000 THB, so a policy covering at least 100,000 USD is not a formality."
      },
      meta: [
        { l: { ru: "Аптеки", en: "Pharmacies" }, v: { ru: "Boots, Watsons, круглосуточные у Walking Street", en: "Boots, Watsons, 24-hour near Walking Street" } },
        { l: { ru: "Больницы", en: "Hospitals" }, v: { ru: "Bangkok Hospital Pattaya, Pattaya Memorial, Pattaya International", en: "Bangkok Hospital Pattaya, Pattaya Memorial, Pattaya International" } },
        { l: { ru: "Скорая", en: "Ambulance" }, v: { ru: "1669", en: "1669" } },
        { l: { ru: "Страховка", en: "Insurance" }, v: { ru: "От 100 000 USD покрытия", en: "From 100,000 USD cover" } }
      ],
      tip: {
        ru: "Не пейте воду из-под крана и не глотайте воду в бассейне. При диарее берите Oral Rehydration Salts (20–30 THB) и на день откажитесь от молочного и салатов.",
        en: "Don't drink tap water or swallow pool water. For diarrhoea take oral rehydration salts (20–30 THB) and skip dairy and salads for a day."
      },
      map: "Bangkok Hospital Pattaya"
    },
    {
      id: "safety",
      name: { ru: "Безопасность и разводы", en: "Safety & Common Scams" },
      badge: { ru: "Спокойно, но без наивности", en: "Calm, but not naive" },
      tag: "must",
      desc: {
        ru: "Паттайя безопаснее, чем её репутация: насилия мало, но карманники и разводы есть. Классика — гидроцикл с «повреждением» на 30 000 THB, туры без лицензии, счёт в баре с завышенными ценами и обмен с недодачей. Полиция — 191, туристическая полиция — 1155 (говорят по-английски), скорая — 1669.",
        en: "Pattaya is safer than its reputation: violent crime is rare, but pickpockets and scams exist. The classics are the jet ski with a 30,000 THB «damage» claim, unlicensed tours, inflated bar bills and short-changing exchange booths. Police 191, tourist police 1155 (English spoken), ambulance 1669."
      },
      meta: [
        { l: { ru: "Полиция", en: "Police" }, v: { ru: "191", en: "191" } },
        { l: { ru: "Туристическая полиция", en: "Tourist police" }, v: { ru: "1155, английский", en: "1155, English" } },
        { l: { ru: "Скорая", en: "Ambulance" }, v: { ru: "1669", en: "1669" } }
      ],
      tip: {
        ru: "Не отдавайте паспорт в залог и не садитесь в машину к незнакомцу, предлагающему «дешёвый тур». Аренду байка и гидроцикла фотографируйте со всех сторон до начала.",
        en: "Never leave your passport as security, and don't get into a car with a stranger offering a «cheap tour». Photograph rentals and jet skis from every side before you start."
      },
      map: "Tourist Police Pattaya"
    },
    {
      id: "laws",
      name: { ru: "Законы и этикет", en: "Laws & Etiquette" },
      badge: { ru: "Штрафы большие", en: "Heavy fines" },
      tag: "must",
      desc: {
        ru: "Наркотики — тюрьма, оскорбление монархии — статья 112, электронные сигареты запрещены к ввозу и использованию (штраф до 100 000 THB). Курить на пляже нельзя — штраф до 100 000 THB, в отелях и ТЦ тоже. Алкоголь в магазинах продают 11:00–14:00 и 17:00–24:00, бары работают по лицензии.",
        en: "Drugs mean prison, insulting the monarchy falls under Article 112, and e-cigarettes are banned from import and use (fines up to 100,000 THB). Smoking on the beach is prohibited with fines up to 100,000 THB, as in hotels and malls. Shops sell alcohol 11:00–14:00 and 17:00–24:00; bars operate on licence."
      },
      meta: [
        { l: { ru: "Сигареты", en: "E-cigarettes" }, v: { ru: "Запрещены, штраф до 100 000 THB", en: "Banned, fines up to 100,000 THB" } },
        { l: { ru: "Пляж", en: "Beach" }, v: { ru: "Курить нельзя, штраф до 100 000 THB", en: "No smoking, fines up to 100,000 THB" } },
        { l: { ru: "Алкоголь", en: "Alcohol" }, v: { ru: "Магазины 11:00–14:00 и 17:00–24:00", en: "Shops 11:00–14:00 and 17:00–24:00" } }
      ],
      tip: {
        ru: "Снимайте обувь перед храмом и домом, не трогайте голову и не направляйте ступни на Будду. Пьяная громкость на улице — быстрый способ получить штраф или попасть в участок.",
        en: "Take off shoes before temples and homes, don't touch heads and don't point your feet at a Buddha. Loud drunkenness in the street is a fast route to a fine or a police station."
      },
      map: "Walking Street Pattaya"
    },

    {
      id: "tipping",
      name: { ru: "Чаевые", en: "Tipping" },
      badge: { ru: "20–50 THB и 10%", en: "20–50 THB and 10%" },
      desc: {
        ru: "Чаевые не обязательны, но ожидаемы: 20–50 THB в кафе, 10% в ресторане, если в счёте нет service charge (обычно её уже включают). Массажисту — 50–100 THB, носильщику — 20 THB, уборщице в отеле — 20–40 THB в день. В такси и сонгтэу просто округляют сумму.",
        en: "Tipping is not compulsory but expected: 20–50 THB in cafés, 10% in restaurants when service charge is not already added (it usually is). A massage therapist gets 50–100 THB, a porter 20, hotel housekeeping 20–40 a day. In taxis and songthaews people simply round up."
      },
      meta: [
        { l: { ru: "Кафе", en: "Café" }, v: { ru: "20–50 THB", en: "20–50 THB" } },
        { l: { ru: "Ресторан", en: "Restaurant" }, v: { ru: "10%, если нет service charge", en: "10% if no service charge" } },
        { l: { ru: "Массаж", en: "Massage" }, v: { ru: "50–100 THB", en: "50–100 THB" } }
      ],
      tip: {
        ru: "Не оставляйте чаевые монетами — мелочь воспринимается как подачка. Если в счёте уже есть 10% service charge, добавлять ничего не нужно.",
        en: "Don't tip in coins — small change reads as an insult. If the bill already includes 10% service charge, add nothing."
      }
    },
    {
      id: "electricity",
      name: { ru: "Электричество и розетки", en: "Electricity & Plugs" },
      badge: { ru: "220 В, типы A, B, C, O", en: "220 V, types A, B, C, O" },
      desc: {
        ru: "Напряжение 220 В, 50 Гц, розетки типов A, B, C и O — плоские и круглые штыри, как в Европе и США. Техника из России и Европы работает без переходника, американские вилки иногда не входят. Универсальный адаптер стоит 100–150 THB в 7-Eleven или Big C.",
        en: "Power is 220 V, 50 Hz, with type A, B, C and O sockets — flat and round pins, as in Europe and the US. Russian and European devices work without an adapter; some US plugs won't fit. A universal adapter costs 100–150 THB at 7-Eleven or Big C."
      },
      meta: [
        { l: { ru: "Напряжение", en: "Voltage" }, v: { ru: "220 В, 50 Гц", en: "220 V, 50 Hz" } },
        { l: { ru: "Розетки", en: "Sockets" }, v: { ru: "A, B, C, O", en: "A, B, C, O" } },
        { l: { ru: "Адаптер", en: "Adapter" }, v: { ru: "100–150 THB в 7-Eleven", en: "100–150 THB at 7-Eleven" } }
      ],
      tip: {
        ru: "Проверяйте фен и утюжок: 110-вольтовые без трансформатора сгорят. В отелях мало розеток — берите удлинитель с USB.",
        en: "Check hairdryers and irons: 110 V devices burn out without a transformer. Hotel rooms have few sockets — bring a USB power strip."
      }
    },
    {
      id: "water-food",
      name: { ru: "Вода и уличная еда", en: "Tap Water & Food Safety" },
      badge: { ru: "Из крана не пить", en: "Don't drink the tap water" },
      desc: {
        ru: "Воду из-под крана не пьют даже местные — только бутилированную, 7–15 THB за 1,5 л в 7-Eleven. Лёд в кафе и барах делают из очищенной воды, уличный лёд в виде трубки обычно безопасен. Уличная еда безопасна там, где очередь и всё жарят при вас.",
        en: "Even locals don't drink tap water — only bottled, 7–15 THB for 1.5 litres at 7-Eleven. Ice in cafés and bars is made from filtered water, and street ice in tube form is usually safe. Street food is safe where there is a queue and everything is cooked in front of you."
      },
      meta: [
        { l: { ru: "Вода", en: "Water" }, v: { ru: "1,5 л — 7–15 THB", en: "1.5 l — 7–15 THB" } },
        { l: { ru: "Лёд", en: "Ice" }, v: { ru: "В кафе безопасен, на улице — трубчатый", en: "Safe in cafés, tube ice on the street" } },
        { l: { ru: "Еда", en: "Food" }, v: { ru: "Где очередь и жарят при вас", en: "Where there's a queue and it's cooked to order" } }
      ],
      tip: {
        ru: "Избегайте салатов и нарезанных фруктов, которые стоят на солнце; фрукты лучше чистить самим. При первых симптомах — Oresol и день без молочного.",
        en: "Avoid salads and cut fruit sitting in the sun; peel fruit yourself. At the first symptoms take rehydration salts and skip dairy for a day."
      }
    },
    {
      id: "emergency",
      name: { ru: "Экстренные номера", en: "Emergency Numbers" },
      badge: { ru: "191 · 1155 · 1669", en: "191 · 1155 · 1669" },
      tag: "must",
      desc: {
        ru: "Полиция — 191, туристическая полиция — 1155 (английский, работают с туристами), скорая — 1669, пожарные — 199. Bangkok Hospital Pattaya: +66 38 259 999, Pattaya International: +66 38 428 374. Посты туристической полиции есть на Beach Road и у Walking Street.",
        en: "Police 191, tourist police 1155 (English, used to tourists), ambulance 1669, fire 199. Bangkok Hospital Pattaya: +66 38 259 999; Pattaya International: +66 38 428 374. Tourist police posts sit on Beach Road and by Walking Street."
      },
      meta: [
        { l: { ru: "Полиция", en: "Police" }, v: { ru: "191", en: "191" } },
        { l: { ru: "Туристы", en: "Tourist police" }, v: { ru: "1155", en: "1155" } },
        { l: { ru: "Скорая", en: "Ambulance" }, v: { ru: "1669", en: "1669" } },
        { l: { ru: "Пожарные", en: "Fire" }, v: { ru: "199", en: "199" } }
      ],
      tip: {
        ru: "Сохраните номера в офлайн-заметки и запишите адрес отеля по-тайски — таксисту и врачу он важнее названия. В экстренной ситуации звоните 1155: там помогут перевести.",
        en: "Save the numbers in offline notes and write your hotel address in Thai — drivers and doctors need it more than the name. In a crisis call 1155: they can interpret."
      }
    },
    {
      id: "apps",
      name: { ru: "Полезные приложения", en: "Useful Apps" },
      badge: { ru: "Что поставить до вылета", en: "Install before you fly" },
      desc: {
        ru: "Grab и Bolt — такси, inDrive — торг; Google Maps работает офлайн, если скачать карту Паттайи. Google Translate с камерой переводит меню, LINE — местный мессенджер для отелей и гидов. Klook и Agoda дают билеты и отели дешевле, Foodpanda и Robinhood — доставку еды.",
        en: "Grab and Bolt for taxis, inDrive for bidding; Google Maps works offline once Pattaya is downloaded. Google Translate's camera reads menus, LINE is the local messenger for hotels and guides. Klook and Agoda are cheaper for tickets and hotels, Foodpanda and Robinhood deliver food."
      },
      meta: [
        { l: { ru: "Транспорт", en: "Transport" }, v: { ru: "Grab, Bolt, inDrive", en: "Grab, Bolt, inDrive" } },
        { l: { ru: "Карты и язык", en: "Maps and language" }, v: { ru: "Google Maps офлайн, Google Translate", en: "Google Maps offline, Google Translate" } },
        { l: { ru: "Билеты", en: "Tickets" }, v: { ru: "Klook, Agoda", en: "Klook, Agoda" } },
        { l: { ru: "Еда", en: "Food" }, v: { ru: "Foodpanda, Robinhood", en: "Foodpanda, Robinhood" } }
      ],
      tip: {
        ru: "Скачайте офлайн-карту и тайский язык в Translate до вылета. TDAC и посадочные храните в файлах, а не в почте — на границе интернет может не работать.",
        en: "Download the offline map and Thai language pack before flying. Keep TDAC and boarding passes in files, not email — there may be no signal at the border."
      }
    },
    {
      id: "budget-tiers",
      name: { ru: "Бюджет на день", en: "Daily Budget Tiers" },
      badge: { ru: "1 200 / 4 000 / 10 000 THB", en: "1,200 / 4,000 / 10,000 THB" },
      tag: "budget",
      desc: {
        ru: "Эконом — 1 200–1 800 THB в день: гестхаус 700–900, еда с рынка 300–400, сонгтэу и один платный вход. Комфорт — 3 500–5 000: отель 3* 1 800–2 500, кафе и такси, один тур. Премиум — 8 000–15 000: 4–5* за 4 000–8 000, рестораны, спа и экскурсии. Алкоголь и шопинг считайте отдельно.",
        en: "Budget is 1,200–1,800 THB a day: guesthouse 700–900, market food 300–400, songthaews and one paid entry. Comfort is 3,500–5,000: a 3-star at 1,800–2,500, cafés and taxis, one tour. Premium is 8,000–15,000: a 4–5 star at 4,000–8,000, restaurants, spa and excursions. Add alcohol and shopping on top."
      },
      meta: [
        { l: { ru: "Эконом", en: "Budget" }, v: { ru: "1 200–1 800 THB/день", en: "1,200–1,800 THB/day" } },
        { l: { ru: "Комфорт", en: "Comfort" }, v: { ru: "3 500–5 000 THB/день", en: "3,500–5,000 THB/day" } },
        { l: { ru: "Премиум", en: "Premium" }, v: { ru: "8 000–15 000 THB/день", en: "8,000–15,000 THB/day" } }
      ],
      tip: {
        ru: "В высокий сезон отели дороже на 30–50%, бронируйте за 2–3 месяца. Еда на рынке вместо ресторанов экономит 500–800 THB в день без потери качества.",
        en: "Hotels cost 30–50% more in high season — book two to three months ahead. Eating at markets instead of restaurants saves 500–800 THB a day with no loss of quality."
      }
    },
    {
      id: "kids",
      name: { ru: "С детьми", en: "Travelling with Kids" },
      badge: { ru: "Аквапарки и аквариум", en: "Water parks and aquariums" },
      tag: "family",
      desc: {
        ru: "Лучшее с детьми: Aquaverse и Ramayana (горки, 1 000–1 300 THB), Underwater World, Mini Siam, Nong Nooch и пляж Джомтьен с пологим входом. Коляска по Паттайе неудобна — тротуары узкие, бордюры высокие, берите слинг. В ТЦ есть детские комнаты и кино на английском.",
        en: "Best with kids: Aquaverse and Ramayana (slides, 1,000–1,300 THB), Underwater World, Mini Siam, Nong Nooch and Jomtien beach with its gentle entry. Strollers are awkward in Pattaya — narrow pavements, high kerbs — bring a carrier. Malls have play areas and English-language cinema."
      },
      meta: [
        { l: { ru: "Аквапарки", en: "Water parks" }, v: { ru: "1 000–1 300 THB, дети дешевле", en: "1,000–1,300 THB, children less" } },
        { l: { ru: "Аквариум", en: "Aquarium" }, v: { ru: "500 THB взрослый, 300 детский", en: "500 THB adult, 300 child" } },
        { l: { ru: "Пляж", en: "Beach" }, v: { ru: "Джомтьен — пологий вход", en: "Jomtien — gentle entry" } }
      ],
      tip: {
        ru: "На многих горках ограничение по росту 100–120 см — уточняйте на входе. В полдень лучше аквариум или ТЦ: солнце жжёт всерьёз в любой месяц.",
        en: "Many slides have a 100–120 cm height limit — check at the gate. At midday choose the aquarium or a mall: the sun burns hard in every month."
      }
    }
  ],

  phrases: [
    { ru: "Здравствуйте", en: "Hello", thai: "สวัสดี", pron: "сава́тди" },
    { ru: "Спасибо", en: "Thank you", thai: "ขอบคุณ", pron: "кхоп кхун" },
    { ru: "Сколько стоит?", en: "How much is it?", thai: "เท่าไหร่", pron: "тхао рай" },
    { ru: "Слишком дорого", en: "Too expensive", thai: "แพงเกินไป", pron: "пхэнг кён пай" },
    { ru: "Где туалет?", en: "Where is the toilet?", thai: "ห้องน้ำอยู่ที่ไหน", pron: "хонг нам ю тхи най" },
    { ru: "Очень вкусно", en: "Delicious", thai: "อร่อย", pron: "арой" },
    { ru: "Не остро, пожалуйста", en: "Not spicy, please", thai: "ไม่เผ็ด", pron: "май пхет" },
    { ru: "Без сахара", en: "No sugar", thai: "ไม่ใส่น้ำตาล", pron: "май сай нам тан" },
    { ru: "Можно скидку?", en: "Can you lower the price?", thai: "ลดหน่อยได้ไหม", pron: "лот ной дай май" },
    { ru: "Я не понимаю", en: "I don't understand", thai: "ไม่เข้าใจ", pron: "май кхао джай" },
    { ru: "Счёт, пожалуйста", en: "The bill, please", thai: "เก็บเงิน", pron: "кеп нген" },
    { ru: "Помогите!", en: "Help!", thai: "ช่วยด้วย", pron: "чуай дуай" }
  ],

  itineraries: [
    {
      id: "three-days",
      name: { ru: "3 дня в Паттайе", en: "3 Days in Pattaya" },
      days: "3 дня",
      items: [
        { time: { ru: "День 1 · 09:00", en: "Day 1 · 09:00" }, what: { ru: "Большой Будда и смотровая Пратамнак: подъём по лестнице, панорама залива, 1,5 часа.", en: "Big Buddha and the Pratamnak viewpoint: climb the stairs, take in the bay, 1.5 hours." } },
        { time: { ru: "День 1 · 12:00", en: "Day 1 · 12:00" }, what: { ru: "Обед на рынке Джомтьен, потом пляж и море до 16:00.", en: "Lunch at Jomtien market, then beach and sea until 16:00." } },
        { time: { ru: "День 1 · 18:30", en: "Day 1 · 18:30" }, what: { ru: "Тхеппрасит (пятница–воскресенье) или Tree Town: ужин с гриля, фрукты, сувениры.", en: "Thepprasit (Fri–Sun) or Tree Town: grilled dinner, fruit, souvenirs." } },
        { time: { ru: "День 1 · 21:00", en: "Day 1 · 21:00" }, what: { ru: "Пройти Walking Street один раз — ради атмосферы, без захода в бары.", en: "Walk Walking Street once for the spectacle, without going into bars." } },
        { time: { ru: "День 2 · 08:30", en: "Day 2 · 08:30" }, what: { ru: "Храм Истины до жары: резьба, шоу, вид на залив, 2 часа.", en: "Sanctuary of Truth before the heat: carving, show, bay views, 2 hours." } },
        { time: { ru: "День 2 · 12:00", en: "Day 2 · 12:00" }, what: { ru: "Рынок Лан По в Наклуа: креветки и крабы на гриле, обед за 300–400 THB на двоих.", en: "Lan Po market in Naklua: grilled prawns and crab, lunch for 300–400 THB for two." } },
        { time: { ru: "День 2 · 15:00", en: "Day 2 · 15:00" }, what: { ru: "Central Festival и Beach Road: кондиционер, кофе, магазины.", en: "Central Festival and Beach Road: air-con, coffee, shops." } },
        { time: { ru: "День 2 · 19:30", en: "Day 2 · 19:30" }, what: { ru: "Шоу Tiffany's или Alcazar, после — ужин в The Avenue.", en: "Tiffany's or Alcazar show, then dinner at The Avenue." } },
        { time: { ru: "День 3 · 08:00", en: "Day 3 · 08:00" }, what: { ru: "Нонг-Нуч и Будда Кхао Чи Чан: сады, шаттл, скальное изображение.", en: "Nong Nooch and the Khao Chi Chan Buddha: gardens, shuttle, cliff image." } },
        { time: { ru: "День 3 · 17:00", en: "Day 3 · 17:00" }, what: { ru: "Закат и морепродукты в Бан Ампхур, обратно к 21:00.", en: "Sunset and seafood at Ban Amphur, back by 21:00." } }
      ]
    },
    {
      id: "seven-days",
      name: { ru: "7 дней в Паттайе", en: "7 Days in Pattaya" },
      days: "7 дней",
      items: [
        { time: { ru: "День 1", en: "Day 1" }, what: { ru: "Заселение, пляж Джомтьен, вечером рынок Джомтьен и Walking Street.", en: "Check in, Jomtien beach, then Jomtien market and Walking Street in the evening." } },
        { time: { ru: "День 2", en: "Day 2" }, what: { ru: "Большой Будда, смотровая, Храм Истины; ужин на Тхеппрасит (пт–вс) или в Tree Town.", en: "Big Buddha, the viewpoint, Sanctuary of Truth; dinner at Thepprasit (Fri–Sun) or Tree Town." } },
        { time: { ru: "День 3", en: "Day 3" }, what: { ru: "Ко Лан: паром в 08:30, Таваен и Самае, последний паром в 18:00.", en: "Koh Larn: 08:30 ferry, Tawaen and Samae, last ferry at 18:00." } },
        { time: { ru: "День 4", en: "Day 4" }, what: { ru: "Аквапарк Aquaverse или Ramayana на целый день, вечером массаж.", en: "A full day at Aquaverse or Ramayana, massage in the evening." } },
        { time: { ru: "День 5", en: "Day 5" }, what: { ru: "Нонг-Нуч и Кхао Чи Чан, закат и крабы в Бан Ампхур.", en: "Nong Nooch and Khao Chi Chan, sunset and crab at Ban Amphur." } },
        { time: { ru: "День 6", en: "Day 6" }, what: { ru: "Зоопарк Кхао Кхео утром, днём Terminal 21 и Pier 21, вечером кабаре.", en: "Khao Kheow zoo in the morning, Terminal 21 and Pier 21 by day, cabaret in the evening." } },
        { time: { ru: "День 7", en: "Day 7" }, what: { ru: "Плавучий рынок, шопинг в Central Festival, прощальный ужин на Пратамнак.", en: "Floating market, shopping at Central Festival, farewell dinner in Pratamnak." } }
      ]
    },
    {
      id: "koh-larn-day",
      name: { ru: "День на Ко Лан", en: "A Day on Koh Larn" },
      days: "1 день",
      items: [
        { time: { ru: "08:00", en: "08:00" }, what: { ru: "Сонгтэу до Бали-Хай Пиер, билет на паром 30 THB у кассы в конце пирса.", en: "Songthaew to Bali Hai Pier, 30 THB ferry ticket from the booth at the end of the pier." } },
        { time: { ru: "08:30", en: "08:30" }, what: { ru: "Паром 40 минут; на острове сонгтэу до Таваена 20–30 THB.", en: "A 40-minute ferry; on the island a songthaew to Tawaen for 20–30 THB." } },
        { time: { ru: "09:30", en: "09:30" }, what: { ru: "Таваен: лежак 100 THB, купание до 11:00, пока вода спокойная.", en: "Tawaen: sunbed 100 THB, swim before 11:00 while the water is calm." } },
        { time: { ru: "11:30", en: "11:30" }, what: { ru: "Переезд на Самае, маска и трубка 100–150 THB, снорклинг у правого края.", en: "Move to Samae, mask and snorkel 100–150 THB, snorkel at the right-hand edge." } },
        { time: { ru: "13:30", en: "13:30" }, what: { ru: "Обед в кафе на склоне: рис с морепродуктами 120–180 THB, кокос 50.", en: "Lunch at a hillside café: seafood rice 120–180 THB, coconut 50." } },
        { time: { ru: "15:00", en: "15:00" }, what: { ru: "Смотровая острова и пляж Тиен, если есть силы и байк.", en: "The island viewpoint and Tien beach if you still have energy and a bike." } },
        { time: { ru: "17:00", en: "17:00" }, what: { ru: "Вернуться к пирсу, последний паром около 18:00 — не опаздывать.", en: "Head back to the pier; the last ferry is around 18:00 — don't miss it." } },
        { time: { ru: "19:00", en: "19:00" }, what: { ru: "Ужин морепродуктами на Walking Street или в Джомтьене.", en: "Seafood dinner on Walking Street or in Jomtien." } }
      ]
    }
  ],

  budget: [
    {
      id: "budget",
      name: { ru: "Эконом", en: "Budget" },
      perDay: { ru: "1 200–1 800 THB в день", en: "1,200–1,800 THB per day" },
      includes: { ru: "Гестхаус или 2* за 700–900, еда на рынке 300–400, сонгтэу и один платный вход. Без алкоголя и шопинга.", en: "Guesthouse or 2-star at 700–900, market food 300–400, songthaews and one paid entry. Excludes alcohol and shopping." }
    },
    {
      id: "comfort",
      name: { ru: "Комфорт", en: "Comfort" },
      perDay: { ru: "3 500–5 000 THB в день", en: "3,500–5,000 THB per day" },
      includes: { ru: "Отель 3* за 1 800–2 500, кафе и рестораны, Grab и сонгтэу, один тур или шоу. Хватает на пляж, спа и пару коктейлей.", en: "3-star hotel at 1,800–2,500, cafés and restaurants, Grab and songthaews, one tour or show. Covers beach, spa and a couple of cocktails." }
    },
    {
      id: "premium",
      name: { ru: "Премиум", en: "Premium" },
      perDay: { ru: "8 000–15 000 THB в день", en: "8,000–15,000 THB per day" },
      includes: { ru: "Отель 4–5* за 4 000–8 000, рестораны у моря, спа, частные экскурсии и трансферы. Шопинг и алкоголь — сверху.", en: "4–5 star hotel at 4,000–8,000, seafront restaurants, spa, private excursions and transfers. Shopping and alcohol on top." }
    }
  ]
};

