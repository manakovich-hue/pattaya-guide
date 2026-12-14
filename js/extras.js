/* Pattaya Guide — data part 3: airport guide, money/exchange guide, phrasebook */
window.GUIDE5 = {
  updated: "2026-12",

  phraseGroups: [
    { id: "basics", icon: "👋", name: { ru: "Базовое", en: "Basics" } },
    { id: "taxi", icon: "🚕", name: { ru: "Такси и дорога", en: "Taxi & directions" } },
    { id: "hotel", icon: "🏨", name: { ru: "Отель", en: "Hotel" } },
    { id: "food", icon: "🍜", name: { ru: "Еда", en: "Food" } },
    { id: "shopping", icon: "🛍", name: { ru: "Покупки", en: "Shopping" } },
    { id: "health", icon: "💊", name: { ru: "Здоровье", en: "Health" } },
    { id: "emergency", icon: "🆘", name: { ru: "Экстренное", en: "Emergency" } },
    { id: "numbers", icon: "🔢", name: { ru: "Числа и деньги", en: "Numbers & money" } }
  ],

  phrases: [
    /* basics */
    { cat: "basics", ru: "Здравствуйте", en: "Hello", thai: "สวัสดี", pron: "сава́тди" },
    { cat: "basics", ru: "Спасибо", en: "Thank you", thai: "ขอบคุณ", pron: "кхоп кхун" },
    { cat: "basics", ru: "Да", en: "Yes", thai: "ใช่", pron: "чай" },
    { cat: "basics", ru: "Нет", en: "No", thai: "ไม่ใช่", pron: "май чай" },
    { cat: "basics", ru: "Извините / простите", en: "Sorry / excuse me", thai: "ขอโทษ", pron: "кхо тхот" },
    { cat: "basics", ru: "Я не понимаю", en: "I don't understand", thai: "ไม่เข้าใจ", pron: "май кхао джай" },
    { cat: "basics", ru: "Вы говорите по-английски?", en: "Do you speak English?", thai: "คุณพูดภาษาอังกฤษได้ไหม", pron: "кхун пхут пхаса ангкрит дай май" },
    { cat: "basics", ru: "Сколько стоит?", en: "How much is it?", thai: "เท่าไหร่", pron: "тхао рай" },
    { cat: "basics", ru: "Слишком дорого", en: "Too expensive", thai: "แพงเกินไป", pron: "пхэнг кён пай" },
    { cat: "basics", ru: "Можно скидку?", en: "Can you lower the price?", thai: "ลดหน่อยได้ไหม", pron: "лот ной дай май" },
    { cat: "basics", ru: "Где находится…?", en: "Where is…?", thai: "อยู่ที่ไหน", pron: "ю тхи най" },
    { cat: "basics", ru: "Приятно познакомиться", en: "Nice to meet you", thai: "ยินดีที่ได้รู้จัก", pron: "йинди тхи дай ру джак" },
    { cat: "basics", ru: "Меня зовут…", en: "My name is…", thai: "ผมชื่อ… / ฉันชื่อ…", pron: "пхом чы… / чан чы…" },
    { cat: "basics", ru: "До свидания", en: "Goodbye", thai: "ลาก่อน", pron: "ла кон" },
    { cat: "basics", ru: "Без проблем", en: "No problem", thai: "ไม่มีปัญหา", pron: "май ми панха" },

    /* taxi */
    { cat: "taxi", ru: "Отвезите меня в…", en: "Take me to…", thai: "พาไป…", pron: "пха пай…" },
    { cat: "taxi", ru: "Сколько до…?", en: "How much to…?", thai: "ไป…เท่าไหร่", pron: "пай… тхао рай" },
    { cat: "taxi", ru: "Остановите здесь", en: "Stop here", thai: "จอดที่นี่", pron: "чот тхи ни" },
    { cat: "taxi", ru: "Налево", en: "Turn left", thai: "เลี้ยวซ้าย", pron: "лиао сай" },
    { cat: "taxi", ru: "Направо", en: "Turn right", thai: "เลี้ยวขวา", pron: "лиао кхва" },
    { cat: "taxi", ru: "Прямо", en: "Go straight", thai: "ตรงไป", pron: "тронг пай" },
    { cat: "taxi", ru: "Включите счётчик", en: "Use the meter", thai: "ใช้มิเตอร์", pron: "чай митэ" },
    { cat: "taxi", ru: "Это не та дорога", en: "This is the wrong road", thai: "ไม่ใช่ทางนี้", pron: "май чай тханг ни" },
    { cat: "taxi", ru: "Я спешу", en: "I'm in a hurry", thai: "ฉันรีบ", pron: "чан рип" },
    { cat: "taxi", ru: "Аэропорт", en: "Airport", thai: "สนามบิน", pron: "санам бин" },
    { cat: "taxi", ru: "Отель", en: "Hotel", thai: "โรงแรม", pron: "ронг рэм" },
    { cat: "taxi", ru: "Подождите меня", en: "Wait for me", thai: "รอฉันด้วย", pron: "ро чан дуай" },
    { cat: "taxi", ru: "Как долго ехать?", en: "How long does it take?", thai: "นานแค่ไหน", pron: "нан кхэ най" },

    /* hotel */
    { cat: "hotel", ru: "У меня есть бронь", en: "I have a reservation", thai: "จองห้องไว้แล้ว", pron: "чонг хонг вай лэу" },
    { cat: "hotel", ru: "Заселение (check-in)", en: "Check in", thai: "เช็คอิน", pron: "чек ин" },
    { cat: "hotel", ru: "Выселение (check-out)", en: "Check out", thai: "เช็คเอาท์", pron: "чек ао" },
    { cat: "hotel", ru: "Какой номер у меня?", en: "What is my room number?", thai: "ห้องของฉันคือหมายเลขอะไร", pron: "хонг кхонг чан кхы майлек арай" },
    { cat: "hotel", ru: "Кондиционер не работает", en: "The air conditioner isn't working", thai: "แอร์ไม่ทำงาน", pron: "э май тхам нган" },
    { cat: "hotel", ru: "Нет горячей воды", en: "There is no hot water", thai: "น้ำร้อนไม่ทำงาน", pron: "нам рон май тхам нган" },
    { cat: "hotel", ru: "Ещё одно полотенце, пожалуйста", en: "One more towel, please", thai: "ขอผ้าเช็ดตัวเพิ่ม", pron: "кхо пха чет туа пхём" },
    { cat: "hotel", ru: "Пароль от Wi-Fi?", en: "What is the Wi-Fi password?", thai: "รหัสไวไฟคืออะไร", pron: "рахат вай фай кхы арай" },
    { cat: "hotel", ru: "Во сколько завтрак?", en: "What time is breakfast?", thai: "อาหารเช้ากี่โมง", pron: "ахан чао ки монг" },
    { cat: "hotel", ru: "Можно оставить багаж?", en: "Can I leave my luggage?", thai: "ฝากกระเป๋าได้ไหม", pron: "фак крапао дай май" },
    { cat: "hotel", ru: "Поздний выезд возможен?", en: "Is late check-out possible?", thai: "เช็คเอาท์สายได้ไหม", pron: "чек ао сай дай май" },
    { cat: "hotel", ru: "Ключ от номера", en: "Room key", thai: "กุญแจห้อง", pron: "кунчэ хонг" },

    /* food */
    { cat: "food", ru: "Не остро, пожалуйста", en: "Not spicy, please", thai: "ไม่เผ็ด", pron: "май пхет" },
    { cat: "food", ru: "Чуть-чуть остро", en: "A little spicy", thai: "เผ็ดนิดหน่อย", pron: "пхет нит ной" },
    { cat: "food", ru: "Без сахара", en: "No sugar", thai: "ไม่ใส่น้ำตาล", pron: "май сай нам тан" },
    { cat: "food", ru: "Без глутамата", en: "No MSG", thai: "ไม่ใส่ผงชูรส", pron: "май сай пхонг чу рот" },
    { cat: "food", ru: "Вегетарианская еда", en: "Vegetarian food", thai: "อาหารเจ", pron: "ахан че" },
    { cat: "food", ru: "Без свинины", en: "No pork", thai: "ไม่ใส่หมู", pron: "май сай му" },
    { cat: "food", ru: "Без рыбного соуса", en: "No fish sauce", thai: "ไม่ใส่น้ำปลา", pron: "май сай нам пла" },
    { cat: "food", ru: "Счёт, пожалуйста", en: "The bill, please", thai: "เช็คบิล", pron: "чек бил" },
    { cat: "food", ru: "Очень вкусно", en: "Delicious", thai: "อร่อย", pron: "арой" },
    { cat: "food", ru: "Вода без газа", en: "Still water", thai: "น้ำเปล่า", pron: "нам плао" },
    { cat: "food", ru: "Лёд", en: "Ice", thai: "น้ำแข็ง", pron: "нам кхэнг" },
    { cat: "food", ru: "С собой, пожалуйста", en: "Take away, please", thai: "ใส่กล่อง", pron: "сай клонг" },
    { cat: "food", ru: "Меню", en: "Menu", thai: "เมนู", pron: "мену" },
    { cat: "food", ru: "Курица / свинина / говядина", en: "Chicken / pork / beef", thai: "ไก่ / หมู / เนื้อ", pron: "кай / му / ныа" },
    { cat: "food", ru: "Креветки", en: "Shrimp", thai: "กุ้ง", pron: "кунг" },
    { cat: "food", ru: "Жареный рис", en: "Fried rice", thai: "ข้าวผัด", pron: "кхао пхат" },
    { cat: "food", ru: "Пад Тай", en: "Pad Thai", thai: "ผัดไทย", pron: "пхат тхай" },

    /* shopping */
    { cat: "shopping", ru: "Можно примерить?", en: "Can I try it on?", thai: "ลองได้ไหม", pron: "лонг дай май" },
    { cat: "shopping", ru: "Какой размер?", en: "What size is it?", thai: "ไซส์อะไร", pron: "сай арай" },
    { cat: "shopping", ru: "Есть больше?", en: "Do you have a bigger one?", thai: "มีใหญ่กว่านี้ไหม", pron: "ми яй ква ни май" },
    { cat: "shopping", ru: "Есть меньше?", en: "Do you have a smaller one?", thai: "มีเล็กกว่านี้ไหม", pron: "ми лек ква ни май" },
    { cat: "shopping", ru: "Другой цвет", en: "Another colour", thai: "สีอื่น", pron: "си ыен" },
    { cat: "shopping", ru: "Я просто смотрю", en: "I'm just looking", thai: "ดูเฉยๆ", pron: "ду чой чой" },
    { cat: "shopping", ru: "Есть скидка?", en: "Is there a discount?", thai: "มีส่วนลดไหม", pron: "ми суан лот май" },
    { cat: "shopping", ru: "Дорого", en: "Expensive", thai: "แพง", pron: "пхэнг" },
    { cat: "shopping", ru: "Дешево", en: "Cheap", thai: "ถูก", pron: "тхук" },
    { cat: "shopping", ru: "Можно картой?", en: "Can I pay by card?", thai: "จ่ายบัตรได้ไหม", pron: "чай бат дай май" },
    { cat: "shopping", ru: "Чек, пожалуйста", en: "Receipt, please", thai: "ขอใบเสร็จ", pron: "кхо бай сет" },
    { cat: "shopping", ru: "Пакет, пожалуйста", en: "A bag, please", thai: "ขอถุง", pron: "кхо тхунг" },

    /* health */
    { cat: "health", ru: "Я плохо себя чувствую", en: "I don't feel well", thai: "ฉันไม่สบาย", pron: "чан май сабай" },
    { cat: "health", ru: "У меня температура", en: "I have a fever", thai: "เป็นไข้", pron: "пен кхай" },
    { cat: "health", ru: "Болит голова", en: "I have a headache", thai: "ปวดหัว", pron: "пуат хуа" },
    { cat: "health", ru: "Болит живот", en: "I have a stomach ache", thai: "ปวดท้อง", pron: "пуат тхонг" },
    { cat: "health", ru: "Диарея", en: "Diarrhoea", thai: "ท้องเสีย", pron: "тхонг сиа" },
    { cat: "health", ru: "Аптека", en: "Pharmacy", thai: "ร้านขายยา", pron: "ран кхай я" },
    { cat: "health", ru: "Больница", en: "Hospital", thai: "โรงพยาบาล", pron: "ронг пхаябан" },
    { cat: "health", ru: "Врач", en: "Doctor", thai: "หมอ", pron: "мо" },
    { cat: "health", ru: "У меня аллергия", en: "I have an allergy", thai: "ฉันแพ้", pron: "чан пхэ" },
    { cat: "health", ru: "Лекарство", en: "Medicine", thai: "ยา", pron: "я" },
    { cat: "health", ru: "Обезболивающее", en: "Painkiller", thai: "ยาแก้ปวด", pron: "я кэ пуат" },
    { cat: "health", ru: "Мне нужен врач", en: "I need a doctor", thai: "ต้องการหมอ", pron: "тонг кан мо" },

    /* emergency */
    { cat: "emergency", ru: "Помогите!", en: "Help!", thai: "ช่วยด้วย", pron: "чуай дуай" },
    { cat: "emergency", ru: "Вызовите полицию", en: "Call the police", thai: "โทรเรียกตำรวจ", pron: "тхо риак тамруат" },
    { cat: "emergency", ru: "Вызовите скорую", en: "Call an ambulance", thai: "โทรเรียกรถพยาบาล", pron: "тхо риак рот пхаябан" },
    { cat: "emergency", ru: "Пожар!", en: "Fire!", thai: "ไฟไหม้", pron: "фай май" },
    { cat: "emergency", ru: "Я потерял паспорт", en: "I lost my passport", thai: "พาสปอร์ตหาย", pron: "пхаспот хай" },
    { cat: "emergency", ru: "Я потерял телефон", en: "I lost my phone", thai: "โทรศัพท์หาย", pron: "тхорасап хай" },
    { cat: "emergency", ru: "У меня украли сумку", en: "My bag was stolen", thai: "กระเป๋าถูกขโมย", pron: "крапао тхук кхамой" },
    { cat: "emergency", ru: "Авария / несчастный случай", en: "Accident", thai: "อุบัติเหตุ", pron: "убатти хет" },
    { cat: "emergency", ru: "Опасно", en: "Danger", thai: "อันตราย", pron: "антарай" },
    { cat: "emergency", ru: "Туристическая полиция", en: "Tourist police", thai: "ตำรวจท่องเที่ยว", pron: "тамруат тхонг тхиао" },
    { cat: "emergency", ru: "Мне нужна помощь", en: "I need help", thai: "ต้องการความช่วยเหลือ", pron: "тонг кан кхвам чуай лыа" },
    { cat: "emergency", ru: "Где посольство?", en: "Where is the embassy?", thai: "สถานทูตอยู่ที่ไหน", pron: "сатхан тхут ю тхи най" },

    /* numbers */
    { cat: "numbers", ru: "0 · ноль", en: "0 · zero", thai: "ศูนย์", pron: "сун" },
    { cat: "numbers", ru: "1 · один", en: "1 · one", thai: "หนึ่ง", pron: "нынг" },
    { cat: "numbers", ru: "2 · два", en: "2 · two", thai: "สอง", pron: "сонг" },
    { cat: "numbers", ru: "3 · три", en: "3 · three", thai: "สาม", pron: "сам" },
    { cat: "numbers", ru: "4 · четыре", en: "4 · four", thai: "สี่", pron: "си" },
    { cat: "numbers", ru: "5 · пять", en: "5 · five", thai: "ห้า", pron: "ха" },
    { cat: "numbers", ru: "6 · шесть", en: "6 · six", thai: "หก", pron: "хок" },
    { cat: "numbers", ru: "7 · семь", en: "7 · seven", thai: "เจ็ด", pron: "чет" },
    { cat: "numbers", ru: "8 · восемь", en: "8 · eight", thai: "แปด", pron: "пэт" },
    { cat: "numbers", ru: "9 · девять", en: "9 · nine", thai: "เก้า", pron: "као" },
    { cat: "numbers", ru: "10 · десять", en: "10 · ten", thai: "สิบ", pron: "сип" },
    { cat: "numbers", ru: "20 · двадцать", en: "20 · twenty", thai: "ยี่สิบ", pron: "йи сип" },
    { cat: "numbers", ru: "50 · пятьдесят", en: "50 · fifty", thai: "ห้าสิบ", pron: "ха сип" },
    { cat: "numbers", ru: "100 · сто", en: "100 · one hundred", thai: "หนึ่งร้อย", pron: "нынг рой" },
    { cat: "numbers", ru: "1 000 · тысяча", en: "1,000 · one thousand", thai: "หนึ่งพัน", pron: "нынг пхан" },
    { cat: "numbers", ru: "10 000 · десять тысяч", en: "10,000 · ten thousand", thai: "หนึ่งหมื่น", pron: "нынг мын" },
    { cat: "numbers", ru: "1 000 бат", en: "1,000 baht", thai: "หนึ่งพันบาท", pron: "нынг пхан бат" }
  ],

  airport: {
    updated: "2026-12",
    intro: {
      ru: "В Бангкоке два больших аэропорта, и от обоих до Паттайи можно доехать за 1,5–3,5 часа. Ниже — схемы терминалов, где искать автобус, сколько стоит такси и что делать при позднем прилёте.",
      en: "Bangkok has two big airports, and both reach Pattaya in 1.5–3.5 hours. Below are terminal diagrams, where to find the bus, taxi prices and what to do after a late landing."
    },
    hubs: {
      bkk: {
        code: "BKK",
        color: "#0a84ff",
        name: { ru: "Суварнабхуми", en: "Suvarnabhumi" },
        role: { ru: "Главный международный хаб", en: "Main international hub" },
        distance: { ru: "110 км от Паттайи", en: "110 km from Pattaya" },
        time: { ru: "1,5–2 часа", en: "1.5–2 hours" },
        terminals: { ru: "Главный терминал + SAT-1", en: "Main terminal + SAT-1" },
        blurb: {
          ru: "Самый удобный аэропорт для Паттайи: автобус уходит прямо с первого этажа, а поезд Airport Rail Link идёт в центр Бангкока. Главный терминал — четыре уровня; гейты S101–S128 вынесены в SAT-1, туда везёт подземный APM за ~3 минуты.",
          en: "The most convenient airport for Pattaya: the bus leaves from Level 1, and the Airport Rail Link runs into central Bangkok. The main terminal has four levels; gates S101–S128 sit in SAT-1, reached by an underground APM in about 3 minutes."
        },
        levels: [
          { n: "4", icon: "🛫", name: { ru: "Вылет", en: "Departures" }, note: { ru: "Регистрация, безопасность, бизнес-залы", en: "Check-in, security, lounges" } },
          { n: "3", icon: "🛍", name: { ru: "Магазины и встречи", en: "Shops & meeting point" }, note: { ru: "Кафе, магазины, место встречи", en: "Cafés, shops, meeting point" } },
          { n: "2", icon: "🛄", name: { ru: "Прилёт", en: "Arrivals" }, note: { ru: "Паспортный контроль, багаж, выход", en: "Immigration, baggage, exit" } },
          { n: "1", icon: "🚌", name: { ru: "Транспорт · Gate 8", en: "Transport · Gate 8" }, note: { ru: "Автобусы в Паттайю, такси, лимузины", en: "Pattaya buses, taxis, limousines" }, hot: true },
          { n: "B", icon: "🚆", name: { ru: "Airport Rail Link", en: "Airport Rail Link" }, note: { ru: "Поезд до Phaya Thai, 45 THB, 30 мин", en: "Train to Phaya Thai, 45 THB, 30 min" } }
        ],
        steps: [
          { ru: "После трапа — паспортный контроль и багаж: обычно 30–60 минут.", en: "After the gate — immigration and baggage: usually 30–60 minutes." },
          { ru: "Спуститесь на Level 1 и идите к Gate 8, к стойке Pattaya / Hua Hin.", en: "Go down to Level 1 and walk to Gate 8, the Pattaya / Hua Hin counter." },
          { ru: "Купите билет на официальной стойке: 135–158 THB в зависимости от оператора.", en: "Buy at the official counter: 135–158 THB depending on the operator." },
          { ru: "Автобус идёт ~2 часа до North Pattaya или Jomtien — уточните конечную.", en: "The bus takes ~2 hours to North Pattaya or Jomtien — confirm the final stop." },
          { ru: "До отеля — сонгтэу 20–50 THB или Grab/Bolt 80–200 THB.", en: "To the hotel — songthaew 20–50 THB or Grab/Bolt 80–200 THB." }
        ],
        transfer: [
          { mode: { ru: "Автобус 389 / RRC", en: "Bus 389 / RRC" }, price: "135–158 THB", time: "~2 ч", where: { ru: "Level 1, Gate 8", en: "Level 1, Gate 8" }, best: true, note: { ru: "Самый дешёвый способ. Ходит примерно раз в час до позднего вечера; конечная — North Pattaya или Jomtien.", en: "The cheapest option. Roughly hourly until late evening; terminates at North Pattaya or Jomtien." }, map: "Suvarnabhumi Airport Gate 8" },
          { mode: { ru: "Bell Travel / door-to-door", en: "Bell Travel / door-to-door" }, price: "~250 THB", time: "2–2,5 ч", where: { ru: "Level 1, та же стойка", en: "Level 1, same counter" }, note: { ru: "Довозит до отеля в центре Паттайи; бронируйте заранее, на месте мест может не быть.", en: "Drops at hotels in central Pattaya; book ahead, walk-up seats may be sold out." }, map: "Suvarnabhumi Airport" },
          { mode: { ru: "Такси по счётчику", en: "Metered taxi" }, price: "1 200–1 500 THB + 60–100 THB дороги", time: "1,5–2 ч", where: { ru: "Level 1, официальная стойка", en: "Level 1, official taxi desk" }, note: { ru: "Счётчик + сбор 50 THB. Не соглашайтесь на фиксированные 2 500 THB с рук.", en: "Meter + 50 THB surcharge. Refuse the flat 2,500 THB offers in the hall." }, map: "Suvarnabhumi Airport Taxi" },
          { mode: { ru: "Grab / Bolt", en: "Grab / Bolt" }, price: "1 200–1 600 THB", time: "1,5–2 ч", where: { ru: "Level 1 / паркинг", en: "Level 1 / car park" }, note: { ru: "Цена известна заранее, но в час пик и ночью бывает на 20–30% выше.", en: "Price known upfront, but 20–30% higher at rush hour and at night." }, map: "Suvarnabhumi Airport" },
          { mode: { ru: "Частный трансфер", en: "Private transfer" }, price: "1 500–2 200 THB", time: "1,5–2 ч", where: { ru: "Встреча в зале прилёта", en: "Meet in arrivals" }, note: { ru: "Водитель ждёт с табличкой, помогает с чемоданами. Удобно с детьми и при ночном прилёте.", en: "Driver waits with a sign and helps with luggage. Best with kids or a night arrival." } }
        ]
      },
      dmk: {
        code: "DMK",
        color: "#ff9f0a",
        name: { ru: "Дон Мыанг", en: "Don Mueang" },
        role: { ru: "Лоукостеры и внутренние рейсы", en: "Low-cost and domestic flights" },
        distance: { ru: "150 км от Паттайи", en: "150 km from Pattaya" },
        time: { ru: "2,5–3,5 часа", en: "2.5–3.5 hours" },
        terminals: { ru: "T1 международный · T2 внутренний", en: "T1 international · T2 domestic" },
        blurb: {
          ru: "Дон Мыанг дальше от Паттайи и меньше: два терминала соединены крытым переходом. Прямой автобус Transport Co. (999) идёт с первого этажа, но рейсов всего несколько в день — проверьте время до выхода из терминала.",
          en: "Don Mueang is farther from Pattaya and smaller: two terminals linked by a covered walkway. The direct Transport Co. (999) bus leaves from Floor 1, but runs only a few times a day — check the time before leaving the terminal."
        },
        levels: [
          { n: "T1", icon: "🛫", name: { ru: "Международный терминал", en: "International terminal" }, note: { ru: "Прилёт и вылет, стойка Pattaya у Gate 1", en: "Arrivals and departures, Pattaya counter by Gate 1" } },
          { n: "T2", icon: "🛬", name: { ru: "Внутренний терминал", en: "Domestic terminal" }, note: { ru: "Внутренние рейсы, стойка Pattaya у Gate 11", en: "Domestic flights, Pattaya counter by Gate 11" } },
          { n: "1", icon: "🚌", name: { ru: "Первый этаж", en: "Floor 1" }, note: { ru: "Прилёт, такси, автобусы A1–A4, 999", en: "Arrivals, taxis, A1–A4 buses, 999" }, hot: true },
          { n: "🚆", icon: "🚈", name: { ru: "SRT Red Line", en: "SRT Red Line" }, note: { ru: "Поезд до Bang Sue / Krung Thep Aphiwat", en: "Train to Bang Sue / Krung Thep Aphiwat" } }
        ],
        steps: [
          { ru: "Иммиграция и багаж, затем выход в общий зал прилёта на Floor 1.", en: "Immigration and baggage, then out into the public arrivals hall on Floor 1." },
          { ru: "Найдите стойку Transport Co. / 999: T1 — Gate 1, T2 — Gate 11.", en: "Find the Transport Co. / 999 counter: T1 — Gate 1, T2 — Gate 11." },
          { ru: "Билет от 164 THB; рейсы примерно каждые 4 часа, стойка работает 06:30–17:30.", en: "Ticket from 164 THB; departures roughly every 4 hours, counter open 06:30–17:30." },
          { ru: "В пути 3–3,5 часа; остановка на Sukhumvit между North и Central Pattaya.", en: "The ride is 3–3.5 hours; the stop is on Sukhumvit between North and Central Pattaya." },
          { ru: "Дальше — сонгтэу или Grab/Bolt до отеля.", en: "Then a songthaew or Grab/Bolt to the hotel." }
        ],
        transfer: [
          { mode: { ru: "Прямой автобус 999", en: "Direct bus 999" }, price: "от 164 THB", time: "3–3,5 ч", where: { ru: "T1 Gate 1 · T2 Gate 11", en: "T1 Gate 1 · T2 Gate 11" }, best: true, note: { ru: "Рейсы примерно каждые 4 часа, последний около 17:30. Остановка на Sukhumvit, дальше сонгтэу.", en: "Departures roughly every 4 hours, last around 17:30. Stops on Sukhumvit, then a songthaew." }, map: "Don Mueang Airport" },
          { mode: { ru: "Такси", en: "Taxi" }, price: "1 200–1 700 THB + дороги", time: "2–2,5 ч", where: { ru: "Floor 1, стойка такси", en: "Floor 1, taxi desk" }, note: { ru: "Счётчик + сбор. Фиксированная цена 2 000+ THB — переплата.", en: "Meter + surcharge. A flat 2,000+ THB is overpaying." }, map: "Don Mueang Airport Taxi" },
          { mode: { ru: "Grab / Bolt", en: "Grab / Bolt" }, price: "1 300–1 800 THB", time: "2–2,5 ч", where: { ru: "Зона посадки у терминала", en: "Terminal pickup zone" }, note: { ru: "Удобно, если автобус уже ушёл; в дождь цена выше.", en: "Handy if the bus has gone; pricier in rain." }, map: "Don Mueang Airport" },
          { mode: { ru: "Через Mo Chit", en: "Via Mo Chit" }, price: "30 + 130–150 THB", time: "3,5–4,5 ч", where: { ru: "A1 до Mo Chit 2, затем автобус", en: "A1 to Mo Chit 2, then coach" }, note: { ru: "Самый дешёвый резерв, но с чемоданом добавляет час и пересадку.", en: "The cheapest backup, but with luggage it adds an hour and a change." }, map: "Mo Chit Bus Terminal" },
          { mode: { ru: "Частный трансфер", en: "Private transfer" }, price: "1 500–2 000 THB", time: "2–2,5 ч", where: { ru: "Встреча в зале прилёта", en: "Meet in arrivals" }, note: { ru: "Лучший вариант при прилёте после 17:30, когда автобусов уже нет.", en: "Best after 17:30, when the direct buses have gone." } }
        ]
      },
      utp: {
        code: "UTP",
        color: "#0aa3a3",
        name: { ru: "У-Тапао", en: "U-Tapao" },
        role: { ru: "Региональный аэропорт у Паттайи", en: "Regional airport near Pattaya" },
        distance: { ru: "40 км от Паттайи", en: "40 km from Pattaya" },
        time: { ru: "40–50 минут", en: "40–50 minutes" },
        terminals: { ru: "Один небольшой терминал", en: "One small terminal" },
        blurb: {
          ru: "Самый близкий аэропорт: 40–50 минут до города. Рейсов немного и расписание меняется по сезону, зато выход из терминала занимает минуты. Минивэн до Паттайи — 250 THB, такси — 800–1 000 THB.",
          en: "The closest airport: 40–50 minutes to town. Flights are limited and seasonal, but the terminal is quick to exit. A minivan to Pattaya is 250 THB, a taxi 800–1,000 THB."
        },
        levels: [
          { n: "1", icon: "🛬", name: { ru: "Прилёт и вылет", en: "Arrivals & departures" }, note: { ru: "Один зал, касса, выход к такси", en: "One hall, ticket desk, taxi exit" }, hot: true },
          { n: "🚐", icon: "🚐", name: { ru: "Минивэн", en: "Minivan" }, note: { ru: "250 THB до Паттайи, по заполнению", en: "250 THB to Pattaya, when full" } }
        ],
        steps: [
          { ru: "Выход в единственный зал терминала — багаж и касса рядом.", en: "Exit into the single terminal hall — baggage and the ticket desk are next to each other." },
          { ru: "Минивэн 250 THB или такси 800–1 000 THB до Паттайи.", en: "Minivan 250 THB or taxi 800–1,000 THB to Pattaya." },
          { ru: "Grab работает слабо: заказывайте трансфер заранее, особенно вечером.", en: "Grab is unreliable: book a transfer ahead, especially in the evening." }
        ],
        transfer: [
          { mode: { ru: "Минивэн", en: "Minivan" }, price: "250 THB", time: "40–50 мин", where: { ru: "Выход из терминала", en: "Terminal exit" }, best: true, note: { ru: "Уходит по заполнению; вечером может не быть.", en: "Leaves when full; may not run late evening." } },
          { mode: { ru: "Такси", en: "Taxi" }, price: "800–1 000 THB", time: "40–50 мин", where: { ru: "Стойка у выхода", en: "Desk by the exit" }, note: { ru: "Фиксированная цена, торг возможен.", en: "Fixed price, some room to negotiate." } },
          { mode: { ru: "Трансфер отеля", en: "Hotel transfer" }, price: "1 000–1 500 THB", time: "40–50 мин", where: { ru: "По брони", en: "Pre-booked" }, note: { ru: "Самый надёжный вариант при позднем прилёте.", en: "The safest bet for a late arrival." } }
        ]
      }
    },
    cross: {
      title: { ru: "Пересадка BKK ↔ DMK", en: "BKK ↔ DMK transfer" },
      text: {
        ru: "Бесплатный шаттл AOT ходит между аэропортами для пассажиров с билетом на стыковочный рейс: 1–1,5 часа в пути, места надо бронировать на стойке AOT. Такси между ними — 700–1 000 THB + дороги, 40–60 минут без пробок. На пересадку закладывайте минимум 4 часа.",
        en: "The free AOT shuttle runs between the airports for passengers with an onward ticket: 1–1.5 hours, seats booked at the AOT desk. A taxi between them is 700–1,000 THB + tolls, 40–60 minutes without traffic. Allow at least 4 hours for a connection."
      }
    },
    late: {
      title: { ru: "Поздний прилёт", en: "Late arrival" },
      text: {
        ru: "Автобусы в Паттайю не ходят круглосуточно: из BKK последние рейсы около 21:00–22:00, из DMK — около 17:30. Если прилетаете позже, заранее бронируйте трансфер или отель у аэропорта. Ночное такси до Паттайи — 1 300–2 000 THB, и это нормально.",
        en: "Pattaya buses don't run all night: the last from BKK is around 21:00–22:00, from DMK around 17:30. If you land later, book a transfer or an airport hotel in advance. A night taxi to Pattaya is 1,300–2,000 THB, and that is normal."
      }
    },
    tips: [
      { ru: "Покупайте билет только на официальной стойке — «помощники» в зале берут комиссию.", en: "Buy only at the official counter — «helpers» in the hall charge commission." },
      { ru: "Сфотографируйте расписание и конечную остановку: у разных операторов они отличаются.", en: "Photograph the timetable and final stop: they differ between operators." },
      { ru: "На Level 1 есть обменники, но курс там хуже городского на 5–8%. Меняйте только на такси.", en: "There are exchange booths on Level 1, but 5–8% worse than town. Change only taxi money there." },
      { ru: "Паспорт и посадочный держите под рукой: на стойке могут спросить.", en: "Keep your passport and boarding pass handy: the counter may ask." }
    ]
  },

  money: {
    updated: "2026-12-14",
    intro: {
      ru: "Курс в приложении — биржевой (mid-market). В обменнике смотрите колонку BUY: это цена, по которой у вас покупают ваши деньги. Лучшие курсы в Паттайе — у T.T. Currency и SuperRich, худшие — в отелях и аэропорту.",
      en: "The rate in the app is the mid-market rate. At a booth look at the BUY column: that is the price at which they buy your currency. The best rates in Pattaya are at T.T. Currency and SuperRich; the worst are hotels and the airport."
    },
    channels: [
      { id: "mid", label: { ru: "Биржевой курс", en: "Mid-market" }, spread: 0, spreadRUB: 0, tone: "mid", note: { ru: "Справочная цена, по ней никто не меняет", en: "Reference price, nobody trades at it" } },
      { id: "best", label: { ru: "T.T. / SuperRich", en: "T.T. / SuperRich" }, spread: 0.004, spreadRUB: 0.015, tone: "best", note: { ru: "Лучший курс в городе: −0,4% для USD/EUR", en: "Best in town: −0.4% for USD/EUR" } },
      { id: "bank", label: { ru: "Банк", en: "Bank branch" }, spread: 0.028, spreadRUB: 0.03, tone: "bank", note: { ru: "Bangkok Bank, Kasikorn, SCB: хуже на 2–4%", en: "Bangkok Bank, Kasikorn, SCB: 2–4% worse" } },
      { id: "airport", label: { ru: "Аэропорт", en: "Airport" }, spread: 0.07, spreadRUB: 0.08, tone: "bad", note: { ru: "Меняйте только 1 000–2 000 THB на дорогу", en: "Change only 1,000–2,000 THB for transport" } },
      { id: "hotel", label: { ru: "Отель", en: "Hotel desk" }, spread: 0.09, spreadRUB: 0.1, tone: "bad", note: { ru: "Самый дорогой вариант, до −10%", en: "The most expensive, up to −10%" } }
    ],
    places: [
      {
        name: { ru: "T.T. Currency Exchange", en: "T.T. Currency Exchange" },
        area: { ru: "Вторая улица · Terminal 21 (G) · Джомтьен · Walking Street", en: "Second Road · Terminal 21 (G) · Jomtien · Walking Street" },
        hours: { ru: "09:00–21:00, Walking Street 18:00–02:00", en: "09:00–21:00, Walking Street 18:00–02:00" },
        badge: { ru: "Лучший курс", en: "Best rate" },
        note: { ru: "59 из 62 обменников города — T.T., но курс в разных отделениях отличается. Лучший рубль — на Jomtien 2nd Road, доллар — на Second Road и в Terminal 21.", en: "59 of the city's 62 counters are T.T., but rates differ by branch. Best rouble on Jomtien 2nd Road, best dollar on Second Road and at Terminal 21." },
        map: "T.T. Currency Exchange Second Road Pattaya"
      },
      {
        name: { ru: "SuperRich 1965 (оранжевый)", en: "SuperRich 1965 (orange)" },
        area: { ru: "Terminal 21, этаж M", en: "Terminal 21, M floor" },
        hours: { ru: "11:00–20:00/22:00", en: "11:00–20:00/22:00" },
        badge: { ru: "Моллы", en: "Malls" },
        note: { ru: "Кондиционер и стабильный курс; на 14 октября 2026 здесь был лучший вон и один из лучших рублей. Закрывается вместе с ТЦ.", en: "Air-conditioned and consistent; on 14 Oct 2026 it had the best won and one of the best rouble rates. Closes with the mall." },
        map: "SuperRich Terminal 21 Pattaya"
      },
      {
        name: { ru: "SuperRich Thailand (зелёный)", en: "SuperRich Thailand (green)" },
        area: { ru: "Central Pattaya, 1 этаж у Hilton", en: "Central Pattaya, 1st floor by Hilton" },
        hours: { ru: "11:00–20:00", en: "11:00–20:00" },
        badge: { ru: "Больше валют", en: "More currencies" },
        note: { ru: "40 валют и лучшие курсы на евро, фунт и йену (октябрь 2026). Удобно, если меняете не только доллары.", en: "40 currencies and the best euro, pound and yen rates (October 2026). Handy if you change more than dollars." },
        map: "SuperRich Central Pattaya"
      },
      {
        name: { ru: "Damini Exchange", en: "Damini Exchange" },
        area: { ru: "Soi 13/2 (Soi Post Office)", en: "Soi 13/2 (Soi Post Office)" },
        hours: { ru: "09:00–21:00", en: "09:00–21:00" },
        badge: { ru: "Независимый", en: "Independent" },
        note: { ru: "31 валюта, давно на одном месте. Доллар обычно на уровне лучших, йена и вон — часто ниже.", en: "31 currencies, long-established. Dollar usually matches the best, yen and won often lower." },
        map: "Damini Exchange Pattaya Soi 13/2"
      },
      {
        name: { ru: "T.T. Walking Street", en: "T.T. Walking Street" },
        area: { ru: "Walking Street, вход со стороны Beach Road", en: "Walking Street, Beach Road end" },
        hours: { ru: "18:00–02:00", en: "18:00–02:00" },
        badge: { ru: "Ночью", en: "Late night" },
        note: { ru: "Единственный обменник в центре, который работает после 23:00. Курс на 2–3 шага хуже дневного, но ночью выбора мало.", en: "The only central counter open after 23:00. The rate is a couple of steps worse than daytime, but at night there is little choice." },
        map: "T.T. Currency Exchange Walking Street Pattaya"
      },
      {
        name: { ru: "Банки", en: "Banks" },
        area: { ru: "Bangkok Bank · Kasikorn · SCB", en: "Bangkok Bank · Kasikorn · SCB" },
        hours: { ru: "09:00–17:00, отделения в ТЦ дольше", en: "09:00–17:00, mall branches longer" },
        badge: { ru: "Резерв", en: "Backup" },
        note: { ru: "Хуже обменников на 2–4%, зато принимают редкие валюты и работают с крупными суммами. Паспорт обязателен.", en: "2–4% worse than exchange shops, but handle rare currencies and large sums. Passport required." },
        map: "Bangkok Bank Pattaya"
      }
    ],
    denomination: [
      { note: "$100 / $50", value: { ru: "Лучший курс", en: "Best rate" }, good: true },
      { note: "$20–$5", value: { ru: "−1,5%", en: "−1.5%" } },
      { note: "$2 / $1", value: { ru: "−3%", en: "−3%" } },
      { note: "€", value: { ru: "Почти без разницы", en: "Almost flat" } },
      { note: "₽", value: { ru: "T.T. Jomtien / SuperRich", en: "T.T. Jomtien / SuperRich" } }
    ],
    rules: [
      { ru: "Паспорт обязателен в любом лицензированном обменнике. Копию принимают не везде.", en: "Passport is required at every licensed booth. Copies are not always accepted." },
      { ru: "Крупные и чистые купюры дают лучший курс. Порванные и старые могут не принять.", en: "Large, clean notes get the best rate. Torn or old notes may be refused." },
      { ru: "Считайте деньги при окне и берите чек — без него обратный обмен сложнее.", en: "Count at the window and keep the receipt — re-exchange is harder without it." },
      { ru: "Не меняйте всё сразу: курс ходит, а крупная сумма наличных — лишний риск.", en: "Don't change everything at once: rates move, and a large cash pile is extra risk." },
      { ru: "В банкомате откажитесь от «конвертации в вашу валюту» и выбирайте списание в THB.", en: "At the ATM decline «conversion to your currency» and choose to be charged in THB." },
      { ru: "Снимайте максимум за раз: сбор 220 THB фиксированный, лимит 20 000–30 000 THB.", en: "Withdraw the maximum at once: the 220 THB fee is fixed, the limit 20,000–30,000 THB." }
    ]
  },

  /* ---------- TDAC: Thailand Digital Arrival Card ---------- */
  tdac: {
    official: "https://tdac.immigration.go.th",
    manual: "https://tdac.immigration.go.th/manual/en/",
    email: "contact@tdac.immigration.go.th",
    checked: "2026-12",

    facts: [
      { icon: "🆓", k: { ru: "Стоимость", en: "Cost" }, v: { ru: "Бесплатно", en: "Free" }, s: { ru: "0 ฿, без сборов", en: "no fee at all" } },
      { icon: "⏳", k: { ru: "Когда", en: "When" }, v: { ru: "За 3 дня", en: "3 days before" }, s: { ru: "72 часа до въезда", en: "72 hours before entry" } },
      { icon: "🧑‍🤝‍🧑", k: { ru: "Кому", en: "Who" }, v: { ru: "Все иностранцы", en: "All non-Thais" }, s: { ru: "дети и младенцы тоже", en: "children included" } },
      { icon: "🔂", k: { ru: "Срок", en: "Validity" }, v: { ru: "Один въезд", en: "One entry" }, s: { ru: "новая карта каждый раз", en: "new card each trip" } },
      { icon: "👨‍👩‍👧", k: { ru: "Группа", en: "Group" }, v: { ru: "До 10 человек", en: "Up to 10 people" }, s: { ru: "одна подача", en: "one submission" } },
      { icon: "⏱", k: { ru: "Время", en: "Time" }, v: { ru: "3–5 минут", en: "3–5 minutes" }, s: { ru: "если всё готово", en: "when prepared" } }
    ],

    steps: [
      {
        icon: "🖥",
        t: { ru: "Откройте официальный сайт", en: "Open the official website" },
        d: { ru: "tdac.immigration.go.th → кнопка «Arrival Card». Интерфейс на английском, с телефона работает так же, как с компьютера.", en: "tdac.immigration.go.th → the “Arrival Card” button. The interface is in English and works the same on a phone." },
        tip: { ru: "Любой сайт, который просит деньги за TDAC, — не официальный. Настоящая карта всегда бесплатна.", en: "Any site charging for a TDAC is not official. The real card is always free." }
      },
      {
        icon: "🛂",
        t: { ru: "Паспорт и личные данные", en: "Passport and personal details" },
        d: { ru: "Можно отсканировать MRZ (две строки внизу фото-страницы) или загрузить её фото — поля заполнятся сами. Фамилия и имя — латиницей, точно как в паспорте. Дальше: номер паспорта, гражданство, дата рождения, профессия, пол, телефон.", en: "Scan the MRZ (the two lines at the bottom of the photo page) or upload its picture and the fields fill themselves. Family and first name go in Latin letters exactly as printed. Then passport number, nationality, date of birth, occupation, gender, phone." },
        tip: { ru: "После сканирования всегда сверяйте номер паспорта и дату рождения: опечатку здесь нельзя исправить после отправки.", en: "After scanning, always check the passport number and date of birth: these cannot be fixed after submission." }
      },
      {
        icon: "✈️",
        t: { ru: "Рейс и дата прилёта", en: "Flight and arrival date" },
        d: { ru: "Дата прилёта, страна посадки, цель поездки (Holiday), вид транспорта (Air → Commercial flight) и номер рейса. Данные обратного вылета — по желанию.", en: "Arrival date, country of boarding, purpose of travel (Holiday), mode of travel (Air → Commercial flight) and flight number. Onward flight details are optional." },
        tip: { ru: "При пересадке указывайте страну, где вы сели на рейс, прилетающий в Таиланд.", en: "With a connection, use the country where you boarded the flight that lands in Thailand." }
      },
      {
        icon: "🏨",
        t: { ru: "Адрес в Паттайе", en: "Your address in Pattaya" },
        d: { ru: "Тип жилья, провинция Chonburi, район Bang Lamung, подрайон Nong Prue, индекс 20150 и адрес отеля из брони — до 215 символов.", en: "Accommodation type, Chonburi province, Bang Lamung district, Nong Prue sub-district, post code 20150 and the hotel address from your booking — up to 215 characters." },
        tip: { ru: "Копируйте строку из подтверждения брони: название отеля, улица, дом, Moo. Если живёте у друзей — их адрес и имя.", en: "Copy the line from your booking: hotel name, street, house number, Moo. Staying with friends? Use their address and name." }
      },
      {
        icon: "🩺",
        t: { ru: "Декларация здоровья", en: "Health declaration" },
        d: { ru: "Перечислите страны, где были за 2 недели до въезда. Дополнительные вопросы появятся только если ваша страна, рейс или гражданство есть в списке Минздрава Таиланда.", en: "List the countries you stayed in during the 2 weeks before arrival. Extra questions appear only if your country, flight or nationality is on Thailand’s Ministry of Public Health list." },
        tip: { ru: "Если была страна с риском жёлтой лихорадки, нужен сертификат о вакцинации: до паспортного контроля идите на стойку Department of Disease Control.", en: "If you visited a yellow-fever risk country, bring the vaccination certificate: visit the Department of Disease Control desk before immigration." }
      },
      {
        icon: "👀",
        t: { ru: "Проверьте Preview", en: "Check the preview" },
        d: { ru: "Система показывает все введённые данные. Кнопка Edit возвращает к нужному шагу, Delete удаляет путешественника из группы.", en: "The system shows everything you entered. Edit takes you back to the step, Delete removes a traveller from the group." },
        tip: { ru: "Сравните номер паспорта и дату рождения с самим паспортом — это самые дорогие для исправления поля.", en: "Compare the passport number and date of birth with the passport itself — the hardest fields to fix later." }
      },
      {
        icon: "📧",
        t: { ru: "Email и отправка", en: "Email and submit" },
        d: { ru: "Укажите почту, которую откроете на телефоне, поставьте галочку согласия и нажмите Submit. Без email кнопка не активна.", en: "Enter an email you can open on your phone, tick the agreement and press Submit. Without an email the button stays grey." },
        tip: { ru: "Пишите адрес без опечаток: именно туда придёт QR-код.", en: "Type the address carefully: that is where the QR code goes." }
      },
      {
        icon: "📲",
        t: { ru: "Сохраните QR-код офлайн", en: "Save the QR code offline" },
        d: { ru: "Скачайте карту (PDF) и сделайте скриншот QR. Копия придёт на почту и будет доступна на весь срок поездки.", en: "Download the card (PDF) and screenshot the QR. A copy arrives by email and stays valid for the whole trip." },
        tip: { ru: "Печатать не обязательно, но скриншот в «Избранном» надёжнее, чем поиск письма в роуминге.", en: "Printing is optional, but a screenshot in your favourites beats hunting for the email on roaming." }
      }
    ],

    fields: [
      {
        g: { ru: "Паспорт и человек", en: "Passport and person" },
        rows: [
          { k: { ru: "Family name / First name", en: "Family name / First name" }, v: { ru: "как в паспорте, только A–Z", en: "as printed, A–Z only" }, ex: "SHCHERBAKOVA / ANNA" },
          { k: { ru: "Passport No.", en: "Passport No." }, v: { ru: "без пробелов", en: "no spaces" }, ex: "751234567" },
          { k: { ru: "Nationality", en: "Nationality" }, v: { ru: "из списка", en: "pick from list" }, ex: "Russian Federation" },
          { k: { ru: "Date of Birth", en: "Date of Birth" }, v: { ru: "год / месяц / день", en: "year / month / day" }, ex: "1990 / 05 / 17" },
          { k: { ru: "Occupation", en: "Occupation" }, v: { ru: "любое слово по-английски", en: "any English word" }, ex: "Manager" },
          { k: { ru: "Phone No.", en: "Phone No." }, v: { ru: "код страны + номер", en: "country code + number" }, ex: "+7 999 123-45-67" }
        ]
      },
      {
        g: { ru: "Рейс", en: "Flight" },
        rows: [
          { k: { ru: "Date of Arrival", en: "Date of Arrival" }, v: { ru: "дата прилёта в Таиланд", en: "date you land" }, ex: "2027 / 01 / 12" },
          { k: { ru: "Country where boarded", en: "Country where boarded" }, v: { ru: "страна вылета рейса в Таиланд", en: "where the flight to Thailand starts" }, ex: "Russian Federation" },
          { k: { ru: "Purpose of Travel", en: "Purpose of Travel" }, v: { ru: "туризм", en: "tourism" }, ex: "Holiday" },
          { k: { ru: "Mode of Travel", en: "Mode of Travel" }, v: { ru: "самолёт", en: "air" }, ex: "Air · Commercial flight" },
          { k: { ru: "Flight No.", en: "Flight No." }, v: { ru: "номер из билета", en: "from your ticket" }, ex: "SU271" }
        ]
      },
      {
        g: { ru: "Адрес в Паттайе", en: "Address in Pattaya" },
        rows: [
          { k: { ru: "Province", en: "Province" }, v: { ru: "наберите «Cho» и выберите", en: "type “Cho” and pick" }, ex: "Chonburi" },
          { k: { ru: "District", en: "District" }, v: { ru: "район Паттайи", en: "Pattaya district" }, ex: "Bang Lamung" },
          { k: { ru: "Sub-district", en: "Sub-district" }, v: { ru: "центральная Паттайя", en: "central Pattaya" }, ex: "Nong Prue" },
          { k: { ru: "Postal code", en: "Postal code" }, v: { ru: "подставится сам", en: "fills in itself" }, ex: "20150" },
          { k: { ru: "Address", en: "Address" }, v: { ru: "отель, улица, дом, Moo", en: "hotel, street, house, Moo" }, ex: "Hilton Pattaya, 333/101 Moo 9, Nong Prue, Bang Lamung, Chonburi 20150", copy: true }
        ]
      }
    ],

    tips: [
      { ru: "Все поля — латиницей. «Щербакова» → SHCHERBAKOVA, без диакритики и отчества.", en: "Everything in Latin letters. Щербакова → SHCHERBAKOVA, no accents or patronymic." },
      { ru: "Нет фамилии в паспорте — поставьте дефис «-», как подсказывает само поле.", en: "No family name in the passport? Type a dash “-”, as the field hint says." },
      { ru: "Черновик сохранить нельзя: держите под рукой паспорт, бронь, номер рейса и почту.", en: "There is no draft: keep passport, booking, flight number and email at hand." },
      { ru: "После отправки можно изменить всё, кроме ФИО, гражданства и даты рождения. Иначе — новая карта, действует последняя.", en: "After submitting you can change anything except name, nationality and date of birth. Otherwise submit a new card — the latest one counts." },
      { ru: "TDAC — не виза: она не даёт права на въезд и не продлевает срок пребывания.", en: "TDAC is not a visa: it grants no right to enter and extends nothing." },
      { ru: "Транзит без прохождения паспортного контроля — карта не нужна. Выходите в город — нужна.", en: "Airside transit without immigration needs no card. Leaving the airport — it does." },
      { ru: "Нет смартфона или интернета — в аэропорту есть киоски и Wi-Fi, но там очередь.", en: "No smartphone or data? Airports have kiosks and Wi-Fi, but expect a queue." },
      { ru: "Каждый новый въезд — новая карта, даже с многократной визой.", en: "Every new entry needs a new card, even with a multiple-entry visa." }
    ],

    checklist: [
      { ru: "Паспорт под рукой (фото-страница)", en: "Passport at hand (photo page)" },
      { ru: "Дата прилёта и номер рейса", en: "Arrival date and flight number" },
      { ru: "Адрес отеля и индекс 20150", en: "Hotel address and post code 20150" },
      { ru: "Email, который откроется на телефоне", en: "An email you can open on the phone" },
      { ru: "Страны за 2 недели до выезда", en: "Countries from the last 2 weeks" },
      { ru: "Скриншот QR сохранён офлайн", en: "QR screenshot saved offline" }
    ],

    faq: [
      { q: { ru: "Нужна ли TDAC, если у меня виза?", en: "Do I need TDAC if I have a visa?" }, a: { ru: "Да. Карта нужна при любом типе въезда: безвизовый режим, туристическая виза, visa on arrival и даже дипломатический паспорт.", en: "Yes. The card is required for every entry type: visa exemption, tourist visa, visa on arrival and even diplomatic passports." } },
      { q: { ru: "Можно заполнить раньше, чем за 3 дня?", en: "Can I fill it earlier than 3 days?" }, a: { ru: "Официальный срок — 72 часа до прилёта, включая день въезда. Подавать за месяц нет смысла: карта привязана к конкретной дате.", en: "The official window is 72 hours before arrival, including the arrival day. A month ahead makes no sense: the card is tied to one date." } },
      { q: { ru: "Что будет, если прилететь без TDAC?", en: "What happens if I land without a TDAC?" }, a: { ru: "В аэропорту есть киоски и Wi-Fi, но это очередь после длинного перелёта. Заполните заранее — это 3–5 минут.", en: "Airports have kiosks and Wi-Fi, but that means a queue after a long flight. Do it in advance — it takes 3–5 minutes." } },
      { q: { ru: "Нужна ли карта детям?", en: "Do children need a card?" }, a: { ru: "Да, на каждого путешественника, включая младенцев. До 10 человек можно оформить одной подачей через групповой режим.", en: "Yes, for every traveller including infants. Up to 10 people fit in one group submission." } },
      { q: { ru: "Письмо с QR не пришло — что делать?", en: "The QR email never arrived — what now?" }, a: { ru: "Проверьте «Спам». Карта также доступна сразу после отправки на экране — сделайте скриншот. На границе обратитесь к офицеру иммиграции.", en: "Check spam. The card is also shown right after submitting — screenshot it. At the border, ask an immigration officer." } },
      { q: { ru: "Отель или рейс изменились", en: "My hotel or flight changed" }, a: { ru: "Откройте «Update Arrival Card», найдите запись по номеру карты, дате рождения и гражданству и исправьте данные. Действует последняя версия.", en: "Open “Update Arrival Card”, find the record by card number, date of birth and nationality, then edit it. The latest version counts." } },
      { q: { ru: "Можно заполнить за родственника?", en: "Can I fill it for a relative?" }, a: { ru: "Да. Родственники, друзья и группа до 10 человек оформляются в одном визите; для одинаковых отелей есть «Same as Previous Traveler».", en: "Yes. Family, friends and groups up to 10 go in one session; for identical hotels use “Same as Previous Traveler”." } },
      { q: { ru: "Это точно бесплатно?", en: "Is it really free?" }, a: { ru: "Да, официальный сайт не берёт денег. Если просят оплату «за оформление» — это сайт-клон. Официальная поддержка: contact@tdac.immigration.go.th.", en: "Yes, the official site charges nothing. If a site asks for a “processing fee”, it is a clone. Official support: contact@tdac.immigration.go.th." } }
    ]
  }
};
