(function () {
  window.AZEDU = window.AZEDU || {};
  const GUIDES = {
    "en-u1-l2": {
      tip: {
        uz: "Ingliz tilida o'zingizni tanishtirganda «I am» (qisqacha: «I'm») ishlatiladi. Shahar yoki davlatdan ekanligingizni aytish uchun «from» qo'shimchasini qo'ying.",
        ru: "Представляясь по-английски, используйте «I am» (сокращённо «I'm»). Чтобы сказать откуда вы, добавьте предлог «from».",
        en: "Use «I am» (or «I'm») to introduce yourself, and «from» to say your country or city."
      },
      vocab: [
        { term: "My name is...", meaning: { uz: "Mening ismim...", ru: "Меня зовут...", en: "My name is..." } },
        { term: "I am from...", meaning: { uz: "Men ...danman", ru: "Я из...", en: "I am from..." } },
        { term: "Where are you from?", meaning: { uz: "Qayerdansiz?", ru: "Откуда вы?", en: "Asking origin" } },
        { term: "Student / Teacher", meaning: { uz: "Talaba / O'qituvchi", ru: "Студент / Учитель", en: "Learner / Educator" } },
        { term: "Friend / Colleague", meaning: { uz: "Do'st / Hamkasb", ru: "Друг / Коллега", en: "Friend / Coworker" } }
      ],
      extraExercises: [
        {
          type: "choice",
          speak: "I am a student from Tashkent.",
          prompt: { uz: "«Men Toshkentlik talabaman» gapining to'g'ri tarjimasi:", ru: "Выберите перевод «Я студент из Ташкента»:", en: "Translate «I am a student from Tashkent»:" },
          options: [
            { uz: "I am a student from Tashkent.", ru: "I am a student from Tashkent.", en: "I am a student from Tashkent." },
            { uz: "I is student in Tashkent.", ru: "I is student in Tashkent.", en: "I is student in Tashkent." },
            { uz: "My name is Tashkent student.", ru: "My name is Tashkent student.", en: "My name is Tashkent student." },
            { uz: "She am from Tashkent.", ru: "She am from Tashkent.", en: "She am from Tashkent." }
          ],
          answerIndex: 0
        }
      ]
    },
    "en-u2-l1": {
      tip: {
        uz: "Kafeda xushmuomala buyurtma berish uchun «I want» o'rniga «I would like...» (Men ... xohlar edim) iborasini ishlating.",
        ru: "В кафе вежливее говорить «I would like...» вместо резкого «I want».",
        en: "In cafés and restaurants, «I would like...» is much more polite than «I want...»."
      },
      vocab: [
        { term: "Water / Juice", meaning: { uz: "Suv / Sharbat", ru: "Вода / Сок", en: "Water / Juice" } },
        { term: "Bread / Butter", meaning: { uz: "Non / Sariyog'", ru: "Хлеб / Масло", en: "Bread / Butter" } },
        { term: "Coffee / Tea", meaning: { uz: "Qahva / Choy", ru: "Кофе / Чай", en: "Coffee / Tea" } },
        { term: "Fresh / Delicious", meaning: { uz: "Yangi (barra) / Mazali", ru: "Свежий / Вкусный", en: "Fresh / Tasty" } },
        { term: "Menu / Bill", meaning: { uz: "Menyu / Hisob", ru: "Меню / Счёт", en: "Menu / Check" } }
      ],
      extraExercises: [
        {
          type: "input",
          speak: "Can I have the menu, please?",
          prompt: { uz: "Kafeda hisobni so'rash uchun «Bill» yoki «Menu» — «Can I have the ___, please?» (menyu)", ru: "Заполните пропуск: «Can I have the ___, please?» (меню)", en: "Fill in: «Can I have the ___, please?» (menu)" },
          accepted: ["menu"]
        }
      ]
    },
    "en-u2-l2": {
      tip: {
        uz: "Vaqtni so'rashning eng keng tarqalgan usuli — «What time is it?». Ertalabki soatlar AM, tushdan keyingi soatlar PM bilan belgilanadi.",
        ru: "Самый частый вопрос о времени — «What time is it?». Утро — AM, после полудня — PM.",
        en: "Ask the time with «What time is it?». Use AM for morning and PM for afternoon/evening."
      },
      vocab: [
        { term: "What time is it?", meaning: { uz: "Soat necha bo'ldi?", ru: "Который час?", en: "Asking the time" } },
        { term: "Today / Tomorrow", meaning: { uz: "Bugun / Ertaga", ru: "Сегодня / Завтра", en: "Present / Next day" } },
        { term: "Yesterday", meaning: { uz: "Kecha", ru: "Вчера", en: "Previous day" } },
        { term: "Hour / Minute", meaning: { uz: "Soat / Daqiqa", ru: "Час / Минута", en: "60 mins / 60 secs" } },
        { term: "Early / Late", meaning: { uz: "Erta / Kech", ru: "Рано / Поздно", en: "Ahead / Behind schedule" } }
      ],
      extraExercises: [
        {
          type: "builder",
          speak: "See you tomorrow morning",
          prompt: { uz: "«Ertaga ertalab ko'rishamiz» gapini tuzing:", ru: "Составьте «Увидимся завтра утром»:", en: "Build «See you tomorrow morning»:" },
          words: ["See", "you", "tomorrow", "morning", "today", "night"],
          answer: ["See", "you", "tomorrow", "morning"]
        }
      ]
    },
    "en-u3-l1": {
      tip: {
        uz: "1st Conditional (real kelajak): If + Present, will + Verb. 2nd Conditional (xayoliy/noreal holat): If + Past, would + Verb.",
        ru: "1st Conditional (реальное будущее): If + Present, will + V. 2nd Conditional (воображаемое): If + Past, would + V.",
        en: "1st Conditional: If + Present, will + Verb. 2nd Conditional (hypothetical): If + Past, would + Verb."
      },
      vocab: [
        { term: "Unless", meaning: { uz: "Agar ...masa", ru: "Если не", en: "If not" } },
        { term: "Provided that", meaning: { uz: "Sharti bilan", ru: "При условии что", en: "On condition that" } },
        { term: "In case", meaning: { uz: "Har ehtimolga qarshi", ru: "На случай если", en: "As a precaution" } },
        { term: "As soon as", meaning: { uz: "Bilanoq", ru: "Как только", en: "Immediately when" } }
      ]
    },
    "en-u3-l2": {
      tip: {
        uz: "Frazali fe'llar (Phrasal verbs) fe'l + predlogdan tuziladi va ko'pincha yangi ma'no beradi: «put off» = kechiktirmoq, «call off» = bekor qilmoq.",
        ru: "Фразовые глаголы состоят из глагола и предлога: «put off» = отложить, «call off» = отменить.",
        en: "Phrasal verbs combine a verb + particle for a new meaning: «put off» (postpone) vs «call off» (cancel)."
      },
      vocab: [
        { term: "Put off", meaning: { uz: "Kechiktirmoq", ru: "Отложить", en: "Postpone" } },
        { term: "Call off", meaning: { uz: "Bekor qilmoq", ru: "Отменить", en: "Cancel" } },
        { term: "Carry out", meaning: { uz: "Amalga oshirmoq", ru: "Выполнить", en: "Execute" } },
        { term: "Come up with", meaning: { uz: "G'oya o'ylab topmoq", ru: "Придумать", en: "Propose an idea" } },
        { term: "Turn down", meaning: { uz: "Rad etmoq", ru: "Отклонить", en: "Reject" } }
      ]
    },
    "en-u4-l1": {
      tip: {
        uz: "Majhul nisbatda (Passive Voice) harakatni kim bajargani emas, natija muhimroq: be + V3 (Past Participle).",
        ru: "В пассивном залоге важен сам результат действия, а не исполнитель: be + V3.",
        en: "In Passive Voice, focus on the action rather than the doer: form of «be» + Past Participle (V3)."
      },
      vocab: [
        { term: "Is being reviewed", meaning: { uz: "Ko'rib chiqilmoqda", ru: "Рассматривается", en: "Present Continuous Passive" } },
        { term: "Was implemented", meaning: { uz: "Joriy etildi", ru: "Было внедрено", en: "Past Simple Passive" } },
        { term: "It is widely believed", meaning: { uz: "Keng tarqalgan fikrga ko'ra", ru: "Широко считается", en: "Impersonal Passive" } },
        { term: "Quarterly report", meaning: { uz: "Choraklik hisobot", ru: "Квартальный отчёт", en: "3-month business report" } }
      ]
    },
    "en-u4-l2": {
      tip: {
        uz: "Idiomalar so'zma-so'z tarjima qilinmaydi — ularning ko'chma ma'nosini yodlang!",
        ru: "Идиомы не переводятся дословно — запоминайте их переносный смысл в контексте.",
        en: "Idioms have figurative meanings that differ from the individual words."
      },
      vocab: [
        { term: "Cut corners", meaning: { uz: "Sifat hisobiga tejamoq", ru: "Экономить на качестве", en: "Do something cheaply" } },
        { term: "On the same page", meaning: { uz: "Hamfikr bo'lmoq", ru: "Быть на одной волне", en: "In agreement" } },
        { term: "Hit the nail on the head", meaning: { uz: "Xuddi nishonga urmoq", ru: "Попасть в точку", en: "Be completely accurate" } },
        { term: "Think outside the box", meaning: { uz: "Nostandart fikrlamoq", ru: "Мыслить нестандартно", en: "Think creatively" } }
      ]
    },
    "ru-u1-l1": {
      tip: {
        uz: "Rus tilida notanish yoki katta yoshdagi odamlarga «Здравствуйте», do'stlarga esa «Привет» deb murojaat qilinadi.",
        ru: "«Здравствуйте» используют в вежливой и официальной речи, а «Привет» — с друзьями и близкими.",
        en: "Use «Здравствуйте» formally and «Привет» casually with friends."
      },
      vocab: [
        { term: "Здравствуйте", meaning: { uz: "Assalomu alaykum (rasmiy)", ru: "Вежливое приветствие", en: "Hello (formal)" } },
        { term: "Привет", meaning: { uz: "Salom (do'stona)", ru: "Дружеское приветствие", en: "Hi (casual)" } },
        { term: "Доброе утро", meaning: { uz: "Xayrli tong", ru: "Утреннее приветствие", en: "Good morning" } },
        { term: "Спасибо / Пожалуйста", meaning: { uz: "Rahmat / Marhamat", ru: "Благодарность / Просьба", en: "Thank you / Please" } },
        { term: "До свидания", meaning: { uz: "Xayr (rasmiy)", ru: "Официальное прощание", en: "Goodbye (formal)" } }
      ]
    },
    "ru-u1-l2": {
      tip: {
        uz: "O'zingizni tanishtirganda «Меня зовут...» (Mening ismim...) iborasi ishlatiladi.",
        ru: "Чтобы представиться, используйте конструкцию «Меня зовут + имя».",
        en: "To say your name in Russian, use «Меня зовут...» (literally: they call me...)."
      },
      vocab: [
        { term: "Меня зовут...", meaning: { uz: "Mening ismim...", ru: "Представление имени", en: "My name is..." } },
        { term: "Очень приятно", meaning: { uz: "Tanishganimdan xursandman", ru: "При знакомстве", en: "Nice to meet you" } },
        { term: "Друг / Семья", meaning: { uz: "Do'st / Oila", ru: "Друг / Семья", en: "Friend / Family" } },
        { term: "Дом / Работа", meaning: { uz: "Uy / Ish", ru: "Дом / Работа", en: "Home / Work" } }
      ]
    },
    "ru-u2-l1": {
      tip: {
        uz: "Yo'l so'rash uchun «Извините, где находится...?» (Kechirasiz, ... qayerda joylashgan?) iborasidan foydalaning.",
        ru: "Для вопроса о дороге используйте «Извините, где находится...?».",
        en: "Ask directions politely with «Извините, где находится...?» (Excuse me, where is...?)."
      },
      vocab: [
        { term: "Направо / Налево", meaning: { uz: "O'ngga / Chapga", ru: "Направо / Налево", en: "Right / Left" } },
        { term: "Прямо", meaning: { uz: "To'g'riga", ru: "Вперёд", en: "Straight ahead" } },
        { term: "Рядом / Далеко", meaning: { uz: "Yaqin / Uzoq", ru: "Близко / Далеко", en: "Nearby / Far" } },
        { term: "Метро / Остановка", meaning: { uz: "Metro / Bekat", ru: "Метро / Остановка", en: "Subway / Bus stop" } }
      ]
    },
    "ru-u3-l1": {
      tip: {
        uz: "«Идти» — hozir bir yo'nalishda piyoda ketish; «Ходить» — muntazam piyoda yurish. Transportda esa «Ехать / Ездить» ishlatiladi.",
        ru: "«Идти» — движение пешком сейчас в одну сторону; «ходить» — регулярное движение. На транспорте: «ехать / ездить».",
        en: "«Идти» = going on foot (one direction now); «ходить» = habitual walking; «ехать» = going by vehicle."
      },
      vocab: [
        { term: "Идти / Ходить", meaning: { uz: "Piyoda ketmoq / yurmoq", ru: "Пешком (сейчас / обычно)", en: "Walk (now / habitual)" } },
        { term: "Ехать / Ездить", meaning: { uz: "Transportda ketmoq / yurmoq", ru: "На транспорте (сейчас / обычно)", en: "Go by vehicle" } },
        { term: "Летать", meaning: { uz: "Uchmoq (muntazam)", ru: "Летать регулярно", en: "Fly (habitual)" } },
        { term: "Прийти", meaning: { uz: "Yetib kelmoq", ru: "Прибыть пешком", en: "Arrive on foot" } }
      ]
    },
    "ru-u4-l1": {
      tip: {
        uz: "«Если бы» + o'tgan zamon fe'li + «бы» noreal shartni bildiradi. Masalan: «Если бы я знал, я бы сказал».",
        ru: "Сослагательное наклонение строится с «бы» + глагол в прошедшем времени.",
        en: "Subjunctive mood uses «если бы» + past tense verb + «бы» for hypothetical situations."
      },
      vocab: [
        { term: "Если бы...", meaning: { uz: "Agar ... bo'lganida", ru: "Условие с «бы»", en: "If ... were / had" } },
        { term: "Держать слово", meaning: { uz: "Va'dasida turmoq", ru: "Выполнить обещание", en: "Keep one's word" } },
        { term: "Найти общий язык", meaning: { uz: "Til topishmoq", ru: "Понять друг друга", en: "Find common ground" } },
        { term: "Несмотря на...", meaning: { uz: "...ga qaramay (birga yoziladi)", ru: "Предлог (пишется слитно)", en: "Despite (one word)" } }
      ]
    },
    "ko-u1-l1": {
      tip: {
        uz: "Koreys tilida hurmat darajasi juda muhim. «-요» (yo) va «-습니다» (seumnida) qo'shimchalari xushmuomala nutqni bildiradi.",
        ru: "В корейском языке важна вежливость: окончания «-요» и «-습니다» делают речь уважительной.",
        en: "Politeness is essential in Korean: endings like «-요» and «-습니다» show respect."
      },
      vocab: [
        { term: "안녕하세요", meaning: { uz: "Salom (Annyeonghaseyo)", ru: "Здравствуйте", en: "Hello (polite)" } },
        { term: "감사합니다", meaning: { uz: "Rahmat (Gamsahamnida)", ru: "Спасибо", en: "Thank you" } },
        { term: "네 / 아니요", meaning: { uz: "Ha / Yo'q (Ne / Aniyo)", ru: "Да / Нет", en: "Yes / No" } },
        { term: "죄송합니다", meaning: { uz: "Kechirasiz (Joesonghamnida)", ru: "Извините", en: "I'm sorry" } },
        { term: "만나서 반갑습니다", meaning: { uz: "Tanishganimdan xursandman", ru: "Приятно познакомиться", en: "Nice to meet you" } }
      ]
    },
    "ko-u1-l2": {
      tip: {
        uz: "Kundalik so'zlarni ovoz chiqarib takrorlang — «🔊» tugmasi koreyscha ohangni eshitishga yordam beradi.",
        ru: "Повторяйте слова вслух с помощью кнопки «🔊» для привыкания к произношению.",
        en: "Practice saying each word aloud using the «🔊» button to build listening familiarity."
      },
      vocab: [
        { term: "물 (Mul)", meaning: { uz: "Suv", ru: "Вода", en: "Water" } },
        { term: "밥 (Bap)", meaning: { uz: "Guruch / Ovqat", ru: "Рис / Еда", en: "Rice / Meal" } },
        { term: "커피 (Keopi)", meaning: { uz: "Qahva", ru: "Кофе", en: "Coffee" } },
        { term: "친구 (Chingu)", meaning: { uz: "Do'st", ru: "Друг", en: "Friend" } },
        { term: "사랑해요", meaning: { uz: "Yaxshi ko'raman", ru: "Я люблю", en: "I love you" } }
      ]
    },
    "ko-u2-l1": {
      tip: {
        uz: "«-아/어서» sababni (...gani uchun), «-지만» esa qarama-qarshilikni (lekin) bog'laydi.",
        ru: "«-아/어서» выражает причину (потому что), а «-지만» — контраст (но).",
        en: "Attach «-아/어서» to express cause/reason, and «-지만» to express contrast (but)."
      },
      vocab: [
        { term: "-아/어서", meaning: { uz: "...gani uchun", ru: "Потому что", en: "Because / So" } },
        { term: "-지만", meaning: { uz: "Lekin / Ammo", ru: "Но / Однако", en: "But / However" } },
        { term: "-(으)면", meaning: { uz: "Agar ...sa", ru: "Если", en: "If" } },
        { term: "-고", meaning: { uz: "Va / Keyin", ru: "И / Затем", en: "And / Then" } }
      ]
    },
    "ko-u3-l1": {
      tip: {
        uz: "Ota-ona, ustoz yoki kattalar haqida gapirganda maxsus hurmat fe'llari (드시다, 주무시다, 계시다) ishlatiladi.",
        ru: "Говоря о старших или руководителях, используйте специальные гоноративные глаголы.",
        en: "Use special honorific verbs (드시다, 주무시다, 계시다) when speaking about elders or superiors."
      },
      vocab: [
        { term: "드시다", meaning: { uz: "Yemoq / Ichmoq (hurmat)", ru: "Кушать (вежл.)", en: "Eat/Drink (honorific)" } },
        { term: "주무시다", meaning: { uz: "Uxlamoq (hurmat)", ru: "Спать (вежл.)", en: "Sleep (honorific)" } },
        { term: "말씀하시다", meaning: { uz: "Gapirmoq (hurmat)", ru: "Говорить (вежл.)", en: "Speak (honorific)" } },
        { term: "계시다", meaning: { uz: "Bor bo'lmoq / Turmoq (hurmat)", ru: "Находиться (вежл.)", en: "Be/Stay (honorific)" } }
      ]
    },
    "de-u1-l1": {
      tip: {
        uz: "Nemis tilida barcha otlar (Substantive) bosh harf bilan yoziladi — masalan: «Deutsch», «Morgen», «Dank».",
        ru: "В немецком языке все существительные пишутся с заглавной буквы!",
        en: "In German, all nouns are always capitalized (e.g., «Morgen», «Dank»)."
      },
      vocab: [
        { term: "Hallo / Guten Morgen", meaning: { uz: "Salom / Xayrli tong", ru: "Привет / Доброе утро", en: "Hello / Good morning" } },
        { term: "Danke / Vielen Dank", meaning: { uz: "Rahmat / Katta rahmat", ru: "Спасибо / Большое спасибо", en: "Thanks / Thank you very much" } },
        { term: "Bitte", meaning: { uz: "Iltimos / Arzimaydi", ru: "Пожалуйста", en: "Please / You're welcome" } },
        { term: "Tschüss / Auf Wiedersehen", meaning: { uz: "Xayr (do'stona / rasmiy)", ru: "Пока / До свидания", en: "Bye / Goodbye" } }
      ]
    },
    "de-u3-l1": {
      tip: {
        uz: "«weil» va «obwohl» kabi ergash bog'lovchilardan keyin tuslangan fe'l gapning ENG OXIRIGA o'tadi!",
        ru: "После союзов «weil» и «obwohl» спрягаемый глагол уходит в самый конец придаточного предложения.",
        en: "After subordinating conjunctions like «weil» and «obwohl», the conjugated verb moves to the end of the clause."
      },
      vocab: [
        { term: "Weil", meaning: { uz: "Chunki (fe'l oxirida)", ru: "Потому что (глагол в конце)", en: "Because (verb-final)" } },
        { term: "Obwohl", meaning: { uz: "Garchi", ru: "Хотя", en: "Although" } },
        { term: "Deshalb", meaning: { uz: "Shuning uchun", ru: "Поэтому", en: "Therefore" } },
        { term: "Trotzdem", meaning: { uz: "Shunga qaramasdan", ru: "Тем не менее", en: "Nevertheless" } }
      ]
    },
    "de-u4-l1": {
      tip: {
        uz: "Konjunktiv II (hätte, wäre, würde) xushmuomala iltimos va xayoliy shart gaplar uchun ishlatiladi.",
        ru: "Konjunktiv II (hätte, wäre, würde) нужен для вежливых просьб и воображаемых условий.",
        en: "Konjunktiv II (hätte, wäre, würde) expresses polite requests and hypothetical situations."
      },
      vocab: [
        { term: "Wenn ich Zeit hätte...", meaning: { uz: "Agar vaqtim bo'lganida...", ru: "Если бы у меня было время...", en: "If I had time..." } },
        { term: "Daumen drücken", meaning: { uz: "Omad tilamoq", ru: "Желать удачи", en: "Cross one's fingers" } },
        { term: "Bescheid wissen", meaning: { uz: "Xabardor bo'lmoq", ru: "Быть в курсе", en: "Be informed" } },
        { term: "Auf den Punkt bringen", meaning: { uz: "Qisqa va aniq aytmoq", ru: "Попасть в суть", en: "Get to the point" } }
      ]
    },
    "fr-u1-l1": {
      tip: {
        uz: "Fransuz tilida so'z oxiridagi ko'plab undoshlar talaffuz qilinmaydi — masalan, «parle» va «nuit» oxiri yumshoq yoki o'qilmaydi.",
        ru: "Во французском языке многие конечные согласные не произносятся — слушайте через кнопку «🔊».",
        en: "Many final consonants in French are silent — use the «🔊» button to hear natural pronunciation."
      },
      vocab: [
        { term: "Bonjour", meaning: { uz: "Salom / Xayrli kun", ru: "Здравствуйте / Добрый день", en: "Hello / Good day" } },
        { term: "Merci / S'il vous plaît", meaning: { uz: "Rahmat / Iltimos", ru: "Спасибо / Пожалуйста", en: "Thank you / Please" } },
        { term: "Au revoir / Bonne nuit", meaning: { uz: "Xayr / Xayrli tun", ru: "До свидания / Спокойной ночи", en: "Goodbye / Good night" } },
        { term: "Excusez-moi", meaning: { uz: "Kechirasiz", ru: "Извините", en: "Excuse me" } }
      ]
    },
    "fr-u3-l1": {
      tip: {
        uz: "Passé Composé da ko'pchilik fe'llar «avoir» bilan, harakat fe'llari (aller, venir, partir) esa «être» bilan tuslanadi.",
        ru: "В Passé Composé глаголы движения (aller, venir) спрягаются с «être» и согласуются в роде и числе.",
        en: "In Passé Composé, movement verbs like «aller» use «être» as the auxiliary and agree with the subject."
      },
      vocab: [
        { term: "Nous sommes allés", meaning: { uz: "Biz bordik", ru: "Мы ходили / поехали", en: "We went" } },
        { term: "Parce que", meaning: { uz: "Chunki", ru: "Потому что", en: "Because" } },
        { term: "Bien que", meaning: { uz: "Garchi", ru: "Хотя", en: "Although" } },
        { term: "Cependant", meaning: { uz: "Biroq", ru: "Однако", en: "However" } }
      ]
    },
    "fr-u4-l1": {
      tip: {
        uz: "«Il faut que...» (kerakki...) iborasidan keyin har doim Subjonctif mayli keladi!",
        ru: "После выражения «Il faut que...» всегда используется сослагательное наклонение Subjonctif.",
        en: "The expression «Il faut que...» always triggers the Subjunctive mood."
      },
      vocab: [
        { term: "Il faut que tu fasses", meaning: { uz: "Sen qilishing kerak", ru: "Тебе нужно сделать", en: "You must do" } },
        { term: "Tomber à pic", meaning: { uz: "Ayni vaqtida kelmoq", ru: "Быть очень кстати", en: "Arrive at the right time" } },
        { term: "Avoir du pain sur la planche", meaning: { uz: "Ish boshdan oshib yotibdi", ru: "Много работы", en: "Have a lot to do" } },
        { term: "Coûter les yeux de la tête", meaning: { uz: "Juda qimmat turmoq", ru: "Стоить очень дорого", en: "Cost a fortune" } }
      ]
    },
    "tr-u1-l1": {
      tip: {
        uz: "Turk tili o'zbek tiliga juda yaqin! Ko'p so'zlar o'xshash, faqat talaffuz va qo'shimchalar (singarmonizm) ga e'tibor bering.",
        ru: "Турецкий язык имеет чёткую гармонию гласных — окончания подстраиваются под последний слог корня.",
        en: "Turkish follows vowel harmony, meaning suffixes adapt smoothly to the vowel in the word stem."
      },
      vocab: [
        { term: "Merhaba / Günaydın", meaning: { uz: "Salom / Xayrli tong", ru: "Привет / Доброе утро", en: "Hello / Good morning" } },
        { term: "Teşekkür ederim", meaning: { uz: "Rahmat", ru: "Спасибо", en: "Thank you" } },
        { term: "Lütfen", meaning: { uz: "Iltimos", ru: "Пожалуйста", en: "Please" } },
        { term: "İyi akşamlar / Görüşürüz", meaning: { uz: "Xayrli kech / Ko'rishguncha", ru: "Добрый вечер / Увидимся", en: "Good evening / See you" } }
      ]
    },
    "tr-u3-l1": {
      tip: {
        uz: "Kelasi zamon «-ecek / -acak» qo'shimchasi bilan yasaladi: «git + eceğ + im» = gideceğim (boraman).",
        ru: "Будущее время образуется с помощью аффикса «-ecek / -acak» (в 1-м лице «k» переходит в «ğ»).",
        en: "Future tense uses «-ecek / -acak»; before vowel suffixes, «k» softens to «ğ» (gideceğim)."
      },
      vocab: [
        { term: "Gideceğim", meaning: { uz: "Boraman", ru: "Я поеду / пойду", en: "I will go" } },
        { term: "Eğer vaktim olursa", meaning: { uz: "Agar vaqtim bo'lsa", ru: "Если будет время", en: "If I have time" } },
        { term: "Çünkü / Bunun için", meaning: { uz: "Chunki / Shuning uchun", ru: "Потому что / Поэтому", en: "Because / Therefore" } },
        { term: "Rağmen", meaning: { uz: "...ga qaramay", ru: "Несмотря на", en: "Despite" } }
      ]
    },
    "tr-u4-l1": {
      tip: {
        uz: "Turkcha iboralar kundalik suhbatda juda ko'p ishlatiladi — ularni bilish nutqingizni tabiiy qiladi.",
        ru: "Турецкие идиомы часто встречаются в живой речи и делают ваш турецкий естественным.",
        en: "Turkish idioms are used constantly in everyday conversation and make your speech sound natural."
      },
      vocab: [
        { term: "Göz kulak olmak", meaning: { uz: "Ko'z-quloq bo'lib turmoq", ru: "Присматривать", en: "Keep an eye on" } },
        { term: "Elinden geleni yapmak", meaning: { uz: "Qo'lidan kelganini qilmoq", ru: "Делать всё возможное", en: "Do one's best" } },
        { term: "Dört gözle beklemek", meaning: { uz: "Intizorlik bilan kutmoq", ru: "Ждать с нетерпением", en: "Look forward to" } },
        { term: "Ertelemek", meaning: { uz: "Kechiktirmoq", ru: "Отложить", en: "Postpone" } }
      ]
    }
  };

  if (Array.isArray(window.AZEDU.COURSES)) {
    window.AZEDU.COURSES.forEach((course) => {
      course.units.forEach((unit) => {
        unit.lessons.forEach((lesson) => {
          const g = GUIDES[lesson.id];
          if (!g) return;
          if (!lesson.guide) {
            lesson.guide = { tip: g.tip, vocab: g.vocab };
          }
          if (Array.isArray(g.extraExercises) && g.extraExercises.length > 0) {
            lesson.exercises = lesson.exercises.concat(g.extraExercises);
          }
        });
      });
    });
  }
})();
