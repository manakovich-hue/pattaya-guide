/* Pattaya Guide — restaurants & local eateries */
window.GUIDE4 = {
  dishes: [
    { name: { ru: "Пад Тай", en: "Pad Thai" }, price: { ru: "50–80 THB", en: "50–80 THB" }, note: { ru: "Рисовая лапша с креветкой, яйцом и тамариндом. Эталон уличной кухни.", en: "Rice noodles with prawn, egg and tamarind. The street-food benchmark." } },
    { name: { ru: "Сом Там", en: "Som Tam" }, price: { ru: "40–60 THB", en: "40–60 THB" }, note: { ru: "Салат из зелёной папайи. Просите «mai phet» — не остро.", en: "Green papaya salad. Ask for “mai phet” — not spicy." } },
    { name: { ru: "Том Ям", en: "Tom Yum" }, price: { ru: "80–150 THB", en: "80–150 THB" }, note: { ru: "Кисло-острый суп с креветками или курицей. С рисом — полноценный обед.", en: "Hot and sour soup with prawns or chicken. With rice it is a full meal." } },
    { name: { ru: "Массаман", en: "Massaman" }, price: { ru: "80–120 THB", en: "80–120 THB" }, note: { ru: "Мягкое карри с картошкой и арахисом — самое «неострое» тайское блюдо.", en: "Mild curry with potato and peanuts — the least spicy Thai dish." } },
    { name: { ru: "Као Пад", en: "Khao Pad" }, price: { ru: "50–70 THB", en: "50–70 THB" }, note: { ru: "Жареный рис с яйцом, курицей или креветками. Спасает, когда не хочется экспериментов.", en: "Fried rice with egg, chicken or prawn. Safe choice when you want no surprises." } },
    { name: { ru: "Манго со стики-райсом", en: "Mango sticky rice" }, price: { ru: "60–80 THB", en: "60–80 THB" }, note: { ru: "Клейкий рис, кокосовое молоко и спелое манго. Сезон манго — март–май, но дают круглый год.", en: "Sticky rice, coconut milk and ripe mango. Peak mango season is March–May but it is served all year." } },
    { name: { ru: "Краб по весу", en: "Crab by weight" }, price: { ru: "350–500 THB/кг", en: "350–500 THB/kg" }, note: { ru: "Смотрите, чтобы взвешивали при вас, и уточняйте цену за килограмм, а не «за порцию».", en: "Make sure it is weighed in front of you and confirm the price per kilo, not “per portion”." } },
    { name: { ru: "Креветки / кальмар", en: "Prawns / squid" }, price: { ru: "300–450 / 250–350 THB за кг", en: "300–450 / 250–350 THB per kg" }, note: { ru: "На рынке дешевле на 30–40%, чем в ресторане на Walking Street.", en: "Market prices are 30–40% cheaper than Walking Street restaurants." } }
  ],

  food: [
    {
      id: "sky-gallery",
      name: { ru: "The Sky Gallery", en: "The Sky Gallery" },
      badge: { ru: "Закат · Пратамнак", en: "Sunset · Pratamnak" },
      tag: "must",
      desc: {
        ru: "Самый фотогеничный ресторан Паттайи: терраса на скале над морем, подвесные кресла и закат прямо напротив столика. Кухня тайская и европейская, порции небольшие, но вид того стоит. Бронируйте стол на 17:30–18:00.",
        en: "Pattaya's most photogenic restaurant: a cliff terrace over the sea, hanging chairs and the sunset straight ahead. Thai and Western menu, modest portions, but the view is the point. Book a table for 17:30–18:00."
      },
      meta: [
        { l: { ru: "Кухня", en: "Cuisine" }, v: { ru: "Тайская, европейская", en: "Thai, Western" } },
        { l: { ru: "Цена", en: "Price" }, v: { ru: "400–900 THB с человека", en: "400–900 THB per person" } },
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "11:00–23:00", en: "11:00–23:00" } },
        { l: { ru: "Где", en: "Where" }, v: { ru: "Пратамнак, Rajchawaroon Rd", en: "Pratamnak, Rajchawaroon Rd" } }
      ],
      tip: { ru: "Закат в Паттайе круглый год около 18:00–18:45: зимой раньше, летом позже. Без брони в сезон посадят далеко от края.", en: "Sunset in Pattaya is around 18:00–18:45 all year — earlier in winter, later in summer. Without a booking you will be seated away from the edge." },
      map: "The Sky Gallery Pattaya"
    },
    {
      id: "3-mermaids",
      name: { ru: "3 Mermaids", en: "3 Mermaids" },
      badge: { ru: "Вид · тайская кухня", en: "View · Thai food" },
      desc: {
        ru: "Сосед The Sky Gallery на том же холме: огромные скульптуры русалок, качели над обрывом и панорама залива. Кормят просто и остро, цены средние. Хорошо для обеда с видом без пафоса.",
        en: "Next door to The Sky Gallery on the same hill: giant mermaid sculptures, swings over the cliff and a bay panorama. Simple, spicy food at mid prices. Good for a view lunch without formality."
      },
      meta: [
        { l: { ru: "Кухня", en: "Cuisine" }, v: { ru: "Тайская, исаан", en: "Thai, Isan" } },
        { l: { ru: "Цена", en: "Price" }, v: { ru: "300–700 THB", en: "300–700 THB" } },
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "10:00–22:00", en: "10:00–22:00" } }
      ],
      map: "3 Mermaids Pattaya"
    },
    {
      id: "glass-house",
      name: { ru: "The Glass House", en: "The Glass House" },
      badge: { ru: "Джомтьен · на берегу", en: "Jomtien · beachfront" },
      desc: {
        ru: "Стеклянный павильон прямо на песке Джомтьена: завтраки, паста, тайские салаты, вечером — вино и морепродукты под шум волн. Удобно совместить с пляжным днём, есть детское меню.",
        en: "A glass pavilion right on the Jomtien sand: breakfasts, pasta, Thai salads, and in the evening wine and seafood to the sound of waves. Easy to combine with a beach day; kids' menu available."
      },
      meta: [
        { l: { ru: "Кухня", en: "Cuisine" }, v: { ru: "Тайская, европейская", en: "Thai, European" } },
        { l: { ru: "Цена", en: "Price" }, v: { ru: "400–900 THB", en: "400–900 THB" } },
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "08:00–23:00", en: "08:00–23:00" } }
      ],
      map: "The Glass House Pattaya Jomtien"
    },
    {
      id: "rimpa-lapin",
      name: { ru: "Rimpa Lapin", en: "Rimpa Lapin" },
      badge: { ru: "Бан Ампхур · скала", en: "Ban Amphur · cliff" },
      desc: {
        ru: "Ресторан на террасах над морем в 25 минутах к югу: тайцы едут сюда семьями на закат. Морепродукты, сом там, большие столы, живая музыка по выходным. Цены выше среднего, вид — один из лучших.",
        en: "A terraced restaurant over the sea 25 minutes south; Thai families come for sunset. Seafood, som tam, big tables and live music at weekends. Above-average prices, one of the best views."
      },
      meta: [
        { l: { ru: "Кухня", en: "Cuisine" }, v: { ru: "Тайская, морепродукты", en: "Thai, seafood" } },
        { l: { ru: "Цена", en: "Price" }, v: { ru: "500–1 200 THB", en: "500–1,200 THB" } },
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "11:00–23:00", en: "11:00–23:00" } },
        { l: { ru: "Дорога", en: "Getting there" }, v: { ru: "Grab ~300–400 THB", en: "Grab ~300–400 THB" } }
      ],
      map: "Rimpa Lapin Pattaya"
    },
    {
      id: "preecha",
      name: { ru: "Preecha Seafood", en: "Preecha Seafood" },
      badge: { ru: "Бан Ампхур · по-тайски", en: "Ban Amphur · local" },
      desc: {
        ru: "Огромный зал на сваях у рыбацкой деревни: крабы, креветки, ракушки по весу, всё свежее и по-тайски острое. Здесь почти нет иностранцев, а чек в полтора раза ниже, чем в центре.",
        en: "A huge stilted hall by the fishing village: crab, prawns and shellfish by weight, fresh and properly spicy. Almost no foreigners, and the bill is 1.5× lower than in the centre."
      },
      meta: [
        { l: { ru: "Цена", en: "Price" }, v: { ru: "400–800 THB", en: "400–800 THB" } },
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "10:00–22:00", en: "10:00–22:00" } },
        { l: { ru: "Совет", en: "Tip" }, v: { ru: "Просите «mai phet» и рис отдельно", en: "Ask for “mai phet” and rice on the side" } }
      ],
      map: "Preecha Seafood Ban Amphur"
    },
    {
      id: "pupen",
      name: { ru: "Pupen Seafood", en: "Pupen Seafood" },
      badge: { ru: "Джомтьен · крабы", en: "Jomtien · crab" },
      desc: {
        ru: "Легенда Джомтьена: жёлтый краб в карри, жареные креветки и сом там — сюда приходят и тайцы, и туристы. Очередь вечером, лучше приходить к 17:00 или бронировать.",
        en: "A Jomtien legend: yellow crab curry, grilled prawns and som tam draw both Thais and tourists. There is a queue in the evening — come by 17:00 or book."
      },
      meta: [
        { l: { ru: "Цена", en: "Price" }, v: { ru: "500–1 000 THB", en: "500–1,000 THB" } },
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "10:30–22:00", en: "10:30–22:00" } },
        { l: { ru: "Где", en: "Where" }, v: { ru: "Джомтьен, у пляжа", en: "Jomtien, near the beach" } }
      ],
      map: "Pupen Seafood Pattaya"
    },
    {
      id: "nang-nual",
      name: { ru: "Nang Nual", en: "Nang Nual" },
      badge: { ru: "Walking Street · 1967", en: "Walking Street · since 1967" },
      desc: {
        ru: "Старейший ресторан Walking Street: морепродукты на льду у входа, выбор по весу, тайская классика. Туристическое место, но готовят честно, а терраса нависает над заливом.",
        en: "Walking Street's oldest restaurant: seafood on ice at the entrance, sold by weight, plus Thai classics. Touristy but honest cooking, and the terrace hangs over the bay."
      },
      meta: [
        { l: { ru: "Цена", en: "Price" }, v: { ru: "500–1 200 THB", en: "500–1,200 THB" } },
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "11:00–01:00", en: "11:00–01:00" } },
        { l: { ru: "Совет", en: "Tip" }, v: { ru: "Уточняйте цену за кг до заказа", en: "Confirm the price per kg before ordering" } }
      ],
      map: "Nang Nual Pattaya Walking Street"
    },
    {
      id: "king-seafood",
      name: { ru: "King Seafood", en: "King Seafood" },
      badge: { ru: "Walking Street · морепродукты", en: "Walking Street · seafood" },
      desc: {
        ru: "Большой открытый ресторан с аквариумами и грилем: лобстер, краб, рыба, креветки. Место шумное и туристическое, зато работает допоздна и подходит для компании.",
        en: "A big open-air restaurant with tanks and a grill: lobster, crab, fish, prawns. Loud and touristy, but open late and good for a group."
      },
      meta: [
        { l: { ru: "Цена", en: "Price" }, v: { ru: "500–1 500 THB", en: "500–1,500 THB" } },
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "12:00–02:00", en: "12:00–02:00" } }
      ],
      map: "King Seafood Pattaya Walking Street"
    },
    {
      id: "amporn",
      name: { ru: "Amporn Seafood (буфет)", en: "Amporn Seafood (buffet)" },
      badge: { ru: "Буфет · 399 THB", en: "Buffet · 399 THB" },
      desc: {
        ru: "Тайский буфет морепродуктов: креветки, крабы, мидии, рыба на гриле — всё включено за фиксированную цену. Накрывают вечером, сидят под навесом, пиво отдельно. Лучшее соотношение «объелся морепродуктами / потратил».",
        en: "Thai seafood buffet: prawns, crab, mussels and grilled fish all included for a flat price. Evening only, under a canopy, beer extra. The best value for a seafood binge."
      },
      meta: [
        { l: { ru: "Цена", en: "Price" }, v: { ru: "399–499 THB с человека", en: "399–499 THB per person" } },
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "17:00–23:00", en: "17:00–23:00" } },
        { l: { ru: "Где", en: "Where" }, v: { ru: "Южная Паттайя, Thepprasit", en: "South Pattaya, Thepprasit" } }
      ],
      tip: { ru: "Приходите к 17:30: к 19:00 самые крупные креветки заканчиваются.", en: "Come at 17:30 — by 19:00 the biggest prawns are gone." },
      map: "Amporn Seafood Pattaya"
    },
    {
      id: "mum-aroi",
      name: { ru: "Mum Aroi", en: "Mum Aroi" },
      badge: { ru: "Наклуа · тайская классика", en: "Naklua · Thai classic" },
      desc: {
        ru: "Сетевой тайский ресторан у моря в Наклуа: понятное меню с картинками, большие порции, много местных. Хорош для первого знакомства с тайской кухней без риска.",
        en: "A Thai chain restaurant by the sea in Naklua: photo menu, big portions, plenty of locals. Good for a first, low-risk introduction to Thai food."
      },
      meta: [
        { l: { ru: "Цена", en: "Price" }, v: { ru: "300–700 THB", en: "300–700 THB" } },
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "10:00–22:00", en: "10:00–22:00" } }
      ],
      map: "Mum Aroi Naklua Pattaya"
    },
    {
      id: "kiss",
      name: { ru: "Kiss Food & Drinks", en: "Kiss Food & Drinks" },
      badge: { ru: "24 часа · дёшево", en: "24h · cheap" },
      desc: {
        ru: "Круглосуточная столовая на Паттайя-Кланг: тайская и европейская кухня, завтраки в любое время, порции огромные. Место без претензий, зато открыто, когда всё остальное закрыто.",
        en: "A 24-hour canteen on Pattaya Klang: Thai and European food, breakfast at any hour, huge portions. No frills, but open when everything else is closed."
      },
      meta: [
        { l: { ru: "Цена", en: "Price" }, v: { ru: "80–200 THB", en: "80–200 THB" } },
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "круглосуточно", en: "24/7" } }
      ],
      map: "Kiss Food and Drinks Pattaya"
    },
    {
      id: "pier21",
      name: { ru: "Pier 21 (Terminal 21)", en: "Pier 21 (Terminal 21)" },
      badge: { ru: "Фудкорт · 30–70 THB", en: "Food court · 30–70 THB" },
      desc: {
        ru: "Лучший фудкорт города на верхнем этаже Terminal 21: пад тай, том ям, сом там, десерты — по 30–70 THB. Оплата картой-купоном на входе, остаток возвращают. Кондиционер и чистота.",
        en: "The city's best food court on Terminal 21's top floor: pad Thai, tom yum, som tam, desserts for 30–70 THB. Pay with a coupon card at the entrance; the balance is refunded. Air-conditioned and clean."
      },
      meta: [
        { l: { ru: "Цена", en: "Price" }, v: { ru: "30–70 THB за блюдо", en: "30–70 THB per dish" } },
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "10:00–22:00", en: "10:00–22:00" } },
        { l: { ru: "Где", en: "Where" }, v: { ru: "Terminal 21, верхний этаж", en: "Terminal 21, top floor" } }
      ],
      tip: { ru: "Берите купоны на 200 THB — хватит на обед из двух блюд и напитка.", en: "Get 200 THB in coupons — enough for a two-dish lunch and a drink." },
      map: "Terminal 21 Pattaya"
    },
    {
      id: "buakhao-food",
      name: { ru: "Soi Buakhao: уличная еда", en: "Soi Buakhao street food" },
      badge: { ru: "Дёшево · вечер", en: "Cheap · evening" },
      desc: {
        ru: "Самая густая концентрация дешёвой еды: гриль-стойки, супы, сом там, блинчики с бананом. Порция 40–120 THB, пиво в соседнем 7-Eleven. Идеально, когда не хочется ресторана.",
        en: "The densest concentration of cheap food: grills, noodle soups, som tam, banana pancakes. A plate is 40–120 THB, beer from the 7-Eleven next door. Perfect when you don't want a restaurant."
      },
      meta: [
        { l: { ru: "Цена", en: "Price" }, v: { ru: "40–120 THB", en: "40–120 THB" } },
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "с 17:00 до поздней ночи", en: "from 17:00 until late" } }
      ],
      map: "Soi Buakhao Pattaya"
    },
    {
      id: "jomtien-carts",
      name: { ru: "Тележки на Джомтьен-Бич-Роуд", en: "Jomtien Beach Road carts" },
      badge: { ru: "Перекус · 30–100 THB", en: "Snack · 30–100 THB" },
      desc: {
        ru: "Вечером вдоль пляжа выстраиваются тележки: сатай, курица на гриле, манго со стики-райсом, тайский чай. Берите там, где стоит очередь из местных, и ешьте сразу.",
        en: "In the evening the beach road fills with carts: satay, grilled chicken, mango sticky rice, Thai tea. Choose the one with a local queue and eat straight away."
      },
      meta: [
        { l: { ru: "Цена", en: "Price" }, v: { ru: "30–100 THB", en: "30–100 THB" } },
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "17:00–22:00", en: "17:00–22:00" } }
      ],
      map: "Jomtien Beach Road Pattaya"
    },
    {
      id: "leng-kee",
      name: { ru: "Leng Kee", en: "Leng Kee" },
      badge: { ru: "Китайско-тайская · утка", en: "Chinese-Thai · duck" },
      desc: {
        ru: "Столовая для местных на Паттайя-Тай: утка, свинина в медовом соусе, лапша с бульоном и хрустящая свинина. Порции простые, цены низкие, обед за 150–250 THB.",
        en: "A locals' canteen on Pattaya Tai: duck, honey pork, noodle soup and crispy pork. Plain portions, low prices, lunch for 150–250 THB."
      },
      meta: [
        { l: { ru: "Цена", en: "Price" }, v: { ru: "100–250 THB", en: "100–250 THB" } },
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "08:00–20:00", en: "08:00–20:00" } }
      ],
      map: "Leng Kee Pattaya"
    },
    {
      id: "casa-pascal",
      name: { ru: "Casa Pascal", en: "Casa Pascal" },
      badge: { ru: "Европейская · fine dining", en: "European · fine dining" },
      desc: {
        ru: "Классика Паттайи для ужина «по-взрослому»: французско-европейское меню, дегустационные сеты, винная карта и тихий зал. Дорого по местным меркам, но уровень стабильный много лет.",
        en: "A Pattaya classic for a grown-up dinner: French-European menu, tasting sets, wine list and a quiet room. Expensive by local standards, but consistent for years."
      },
      meta: [
        { l: { ru: "Цена", en: "Price" }, v: { ru: "800–2 000 THB", en: "800–2,000 THB" } },
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "11:00–23:00", en: "11:00–23:00" } },
        { l: { ru: "Совет", en: "Tip" }, v: { ru: "Бронируйте заранее в сезон", en: "Book ahead in high season" } }
      ],
      map: "Casa Pascal Pattaya"
    },
    {
      id: "gians",
      name: { ru: "Gian's Italian", en: "Gian's Italian" },
      badge: { ru: "Итальянская · паста", en: "Italian · pasta" },
      desc: {
        ru: "Итальянский ресторан на Тапрайя-роуд: домашняя паста, пицца из печи, ризотто и приличное вино. Хорош для семейного ужина и когда надоела острая еда.",
        en: "An Italian on Thappraya Road: homemade pasta, wood-fired pizza, risotto and decent wine. Good for a family dinner and when you are tired of spicy food."
      },
      meta: [
        { l: { ru: "Цена", en: "Price" }, v: { ru: "400–900 THB", en: "400–900 THB" } },
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "12:00–23:00", en: "12:00–23:00" } }
      ],
      map: "Gian's Italian Pattaya"
    },
    {
      id: "madras-darbar",
      name: { ru: "Madras Darbar", en: "Madras Darbar" },
      badge: { ru: "Индийская · вегетарианская", en: "Indian · vegetarian" },
      desc: {
        ru: "Индийский ресторан рядом с Walking Street: доса, карри, тандури, большой выбор вегетарианских блюд. Порции щедрые, специи настоящие — просите «medium», если не привыкли.",
        en: "An Indian near Walking Street: dosa, curries, tandoori and a big vegetarian choice. Generous portions, real spices — ask for “medium” if you are not used to heat."
      },
      meta: [
        { l: { ru: "Цена", en: "Price" }, v: { ru: "300–700 THB", en: "300–700 THB" } },
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "11:00–23:30", en: "11:00–23:30" } }
      ],
      map: "Madras Darbar Pattaya"
    },
    {
      id: "hemingways",
      name: { ru: "Hemingway's", en: "Hemingway's" },
      badge: { ru: "Завтраки · Джомтьен", en: "Breakfast · Jomtien" },
      desc: {
        ru: "Ресторан при отеле в Джомтьене: английские завтраки, сэндвичи, стейки и тайские блюда. Спокойно, с кондиционером и нормальным кофе — редкая комбинация в этих краях.",
        en: "A hotel restaurant in Jomtien: English breakfasts, sandwiches, steaks and Thai dishes. Calm, air-conditioned and with proper coffee — a rare combination around here."
      },
      meta: [
        { l: { ru: "Цена", en: "Price" }, v: { ru: "250–600 THB", en: "250–600 THB" } },
        { l: { ru: "Часы", en: "Hours" }, v: { ru: "07:00–23:00", en: "07:00–23:00" } }
      ],
      map: "Hemingways Pattaya Jomtien"
    },
    {
      id: "chains",
      name: { ru: "Проверенные сети в ТЦ", en: "Reliable chains in malls" },
      badge: { ru: "Без сюрпризов", en: "No surprises" },
      desc: {
        ru: "Если хочется предсказуемо: MK (тайский хот-пот), Fuji (японская), Sizzler, Pizza Company, Bonchon, Starbucks — в Central Festival и Terminal 21. Средний чек 250–500 THB, меню с картинками, кондиционер.",
        en: "For predictable food: MK (Thai hot pot), Fuji (Japanese), Sizzler, Pizza Company, Bonchon and Starbucks in Central Festival and Terminal 21. Average bill 250–500 THB, photo menus, air-conditioning."
      },
      meta: [
        { l: { ru: "Цена", en: "Price" }, v: { ru: "250–500 THB", en: "250–500 THB" } },
        { l: { ru: "Где", en: "Where" }, v: { ru: "Central Festival, Terminal 21", en: "Central Festival, Terminal 21" } }
      ],
      map: "Central Festival Pattaya Beach"
    }
  ]
};
