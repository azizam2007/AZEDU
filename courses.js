window.AZEDU = window.AZEDU || {};

window.AZEDU.COURSES = [
  {
    id: "english",
    speechLang: "en-US",
    flag: "🇬🇧",
    code: "EN",
    name: { uz: "Ingliz tili", ru: "Английский язык", en: "English" },
    description: {
      uz: "A1 dan B2 gacha: kundalik muloqot, B1 grammatika va B2 idiomalar",
      ru: "От A1 до B2: повседневное общение, грамматика B1 и идиомы B2",
      en: "A1 to B2: everyday conversation, B1 grammar, and B2 idioms"
    },
    units: [
      {
        id: "en-u1",
        level: "A1",
        title: { uz: "Salomlashish va asoslar", ru: "Приветствия и основы", en: "Greetings & Basics" },
        lessons: [
          {
            id: "en-u1-l1",
            title: { uz: "Salom va xayr", ru: "Привет и пока", en: "Hello & Goodbye" },
            xpReward: 20,
            exercises: [
              {
                type: "choice",
                speak: "Hello, how are you?",
                prompt: {
                  uz: "«Hello, how are you?» gapining ma'nosi nima?",
                  ru: "Что означает «Hello, how are you?»?",
                  en: "What does «Hello, how are you?» mean?"
                },
                options: [
                  { uz: "Salom, yaxshimisiz?", ru: "Привет, как дела?", en: "Hello, how are you?" },
                  { uz: "Xayr, ko'rishguncha", ru: "Пока, до встречи", en: "Bye, see you soon" },
                  { uz: "Mening ismim Ali", ru: "Меня зовут Али", en: "My name is Ali" },
                  { uz: "Katta rahmat", ru: "Большое спасибо", en: "Thank you very much" }
                ],
                answerIndex: 0
              },
              {
                type: "match",
                pairs: [
                  { left: "Good morning", right: { uz: "Xayrli tong", ru: "Доброе утро", en: "Morning greeting" } },
                  { left: "Thank you", right: { uz: "Rahmat", ru: "Спасибо", en: "Gratitude" } },
                  { left: "Goodbye", right: { uz: "Xayr", ru: "До свидания", en: "Farewell" } },
                  { left: "Please", right: { uz: "Iltimos", ru: "Пожалуйста", en: "Polite request" } }
                ]
              },
              {
                type: "builder",
                speak: "Nice to meet you",
                prompt: {
                  uz: "«Tanishganimdan xursandman» gapini ingliz tilida tuzing:",
                  ru: "Составьте фразу «Приятно познакомиться» на английском:",
                  en: "Arrange the words to say «Nice to meet you»:"
                },
                words: ["Nice", "to", "meet", "you", "hello", "good"],
                answer: ["Nice", "to", "meet", "you"]
              },
              {
                type: "input",
                speak: "Good night",
                prompt: {
                  uz: "«Xayrli tun» iborasini inglizcha yozing (Good ...):",
                  ru: "Напишите «Спокойной ночи» по-английски (Good ...):",
                  en: "Type «Good night» in English:"
                },
                accepted: ["good night", "goodnight"]
              }
            ]
          },
          {
            id: "en-u1-l2",
            title: { uz: "O'zingizni tanishtirish", ru: "Знакомство", en: "Introducing Yourself" },
            xpReward: 25,
            exercises: [
              {
                type: "choice",
                speak: "My name is Sara",
                prompt: {
                  uz: "«Mening ismim Sara» ingliz tilida qanday bo'ladi?",
                  ru: "Как сказать «Меня зовут Сара» по-английски?",
                  en: "How do you say «My name is Sara»?"
                },
                options: [
                  { uz: "My name is Sara", ru: "My name is Sara", en: "My name is Sara" },
                  { uz: "I live in Sara", ru: "I live in Sara", en: "I live in Sara" },
                  { uz: "Your name is Sara", ru: "Your name is Sara", en: "Your name is Sara" },
                  { uz: "She is my friend", ru: "She is my friend", en: "She is my friend" }
                ],
                answerIndex: 0
              },
              {
                type: "builder",
                speak: "I am from Uzbekistan",
                prompt: {
                  uz: "«Men O'zbekistondanman» gapini tuzing:",
                  ru: "Составьте предложение «Я из Узбекистана»:",
                  en: "Build the sentence «I am from Uzbekistan»:"
                },
                words: ["I", "am", "from", "Uzbekistan", "is", "to"],
                answer: ["I", "am", "from", "Uzbekistan"]
              },
              {
                type: "match",
                pairs: [
                  { left: "I am", right: { uz: "Men ...man", ru: "Я есть", en: "First person" } },
                  { left: "Student", right: { uz: "Talaba", ru: "Студент", en: "Learner" } },
                  { left: "Friend", right: { uz: "Do'st", ru: "Друг", en: "Companion" } },
                  { left: "City", right: { uz: "Shahar", ru: "Город", en: "Urban place" } }
                ]
              },
              {
                type: "input",
                speak: "Where are you from?",
                prompt: {
                  uz: "Bo'sh joyni to'ldiring: «Where ___ you from?»",
                  ru: "Заполните пропуск: «Where ___ you from?»",
                  en: "Fill in the blank: «Where ___ you from?»"
                },
                accepted: ["are"]
              }
            ]
          }
        ]
      },
      {
        id: "en-u2",
        level: "A2",
        title: { uz: "Kundalik hayot", ru: "Повседневная жизнь", en: "Daily Life" },
        lessons: [
          {
            id: "en-u2-l1",
            title: { uz: "Suv, non va qahva", ru: "Вода, хлеб и кофе", en: "Food & Drinks" },
            xpReward: 25,
            exercises: [
              {
                type: "match",
                pairs: [
                  { left: "Water", right: { uz: "Suv", ru: "Вода", en: "Clear drink" } },
                  { left: "Bread", right: { uz: "Non", ru: "Хлеб", en: "Baked food" } },
                  { left: "Coffee", right: { uz: "Qahva", ru: "Кофе", en: "Hot drink" } },
                  { left: "Tea", right: { uz: "Choy", ru: "Чай", en: "Leaf drink" } }
                ]
              },
              {
                type: "builder",
                speak: "I would like some tea",
                prompt: {
                  uz: "«Men biroz choy xohlayman» gapini tuzing:",
                  ru: "Составьте фразу «Я бы хотел немного чая»:",
                  en: "Build «I would like some tea»:"
                },
                words: ["I", "would", "like", "some", "tea", "bread"],
                answer: ["I", "would", "like", "some", "tea"]
              },
              {
                type: "choice",
                speak: "The apple is fresh",
                prompt: {
                  uz: "«The apple is fresh» qaysi ma'noni anglatadi?",
                  ru: "Что означает «The apple is fresh»?",
                  en: "What does «The apple is fresh» mean?"
                },
                options: [
                  { uz: "Olma yangi (barra)", ru: "Яблоко свежее", en: "The apple is fresh" },
                  { uz: "Non issiq", ru: "Хлеб горячий", en: "The bread is hot" },
                  { uz: "Suv sovuq", ru: "Вода холодная", en: "The water is cold" },
                  { uz: "Choy shirin", ru: "Чай сладкий", en: "The tea is sweet" }
                ],
                answerIndex: 0
              }
            ]
          },
          {
            id: "en-u2-l2",
            title: { uz: "Sonlar va vaqt", ru: "Числа и время", en: "Numbers & Time" },
            xpReward: 30,
            exercises: [
              {
                type: "choice",
                speak: "What time is it?",
                prompt: {
                  uz: "«Soat necha bo'ldi?» ingliz tilida qanday so'raladi?",
                  ru: "Как спросить «Который час?» по-английски?",
                  en: "How do you ask «What time is it?»"
                },
                options: [
                  { uz: "What time is it?", ru: "What time is it?", en: "What time is it?" },
                  { uz: "How old are you?", ru: "How old are you?", en: "How old are you?" },
                  { uz: "Where is the clock?", ru: "Where is the clock?", en: "Where is the clock?" },
                  { uz: "When do you sleep?", ru: "When do you sleep?", en: "When do you sleep?" }
                ],
                answerIndex: 0
              },
              {
                type: "match",
                pairs: [
                  { left: "Today", right: { uz: "Bugun", ru: "Сегодня", en: "This day" } },
                  { left: "Tomorrow", right: { uz: "Ertaga", ru: "Завтра", en: "Next day" } },
                  { left: "Morning", right: { uz: "Ertalab", ru: "Утро", en: "AM hours" } },
                  { left: "Evening", right: { uz: "Kechqurun", ru: "Вечер", en: "PM hours" } }
                ]
              },
              {
                type: "input",
                speak: "Seven",
                prompt: {
                  uz: "«7» sonini inglizcha so'z bilan yozing:",
                  ru: "Напишите число «7» словом по-английски:",
                  en: "Write the number «7» in English:"
                },
                accepted: ["seven"]
              }
            ]
          }
        ]
      },
      {
        id: "en-u3",
        level: "B1",
        title: { uz: "Ish, sayohat va shart gaplar", ru: "Работа, поездки и условные предложения", en: "Work, Travel & Conditionals" },
        lessons: [
          {
            id: "en-u3-l1",
            title: { uz: "Shart gaplar (1st & 2nd Conditional)", ru: "Условные предложения (1-й и 2-й тип)", en: "1st & 2nd Conditionals" },
            xpReward: 40,
            exercises: [
              {
                type: "choice",
                speak: "If I had more time, I would learn another language.",
                prompt: {
                  uz: "2nd Conditional qoidasiga ko'ra to'g'ri gapni tanlang:",
                  ru: "Выберите грамматически верное предложение (2nd Conditional):",
                  en: "Choose the grammatically correct 2nd Conditional sentence:"
                },
                options: [
                  { uz: "If I had more time, I would learn another language.", ru: "If I had more time, I would learn another language.", en: "If I had more time, I would learn another language." },
                  { uz: "If I have more time, I would learn another language.", ru: "If I have more time, I would learn another language.", en: "If I have more time, I would learn another language." },
                  { uz: "If I had more time, I will learn another language.", ru: "If I had more time, I will learn another language.", en: "If I had more time, I will learn another language." },
                  { uz: "If I would have time, I learned another language.", ru: "If I would have time, I learned another language.", en: "If I would have time, I learned another language." }
                ],
                answerIndex: 0
              },
              {
                type: "builder",
                speak: "Unless you leave now, you will miss the train",
                prompt: {
                  uz: "«Hozir chiqmasangiz, poyezdga kechikasiz» (Unless...) gapini tuzing:",
                  ru: "Составьте предложение «Если не выйдете сейчас, опоздаете на поезд»:",
                  en: "Build the sentence using «Unless»:"
                },
                words: ["Unless", "you", "leave", "now,", "you", "will", "miss", "the", "train", "if"],
                answer: ["Unless", "you", "leave", "now,", "you", "will", "miss", "the", "train"]
              },
              {
                type: "input",
                speak: "If it rains tomorrow, we will stay indoors.",
                prompt: {
                  uz: "Bo'sh joyni to'ldiring (1st Conditional): «If it ___ tomorrow, we will stay indoors.» (rain)",
                  ru: "Заполните пропуск (1st Conditional): «If it ___ tomorrow, we will stay indoors.» (rain)",
                  en: "Fill in the blank (1st Conditional): «If it ___ tomorrow, we will stay indoors.» (rain)"
                },
                accepted: ["rains"]
              },
              {
                type: "match",
                pairs: [
                  { left: "Unless", right: { uz: "Agar ...masa", ru: "Если не", en: "If not" } },
                  { left: "Provided that", right: { uz: "Sharti bilan", ru: "При условии что", en: "On condition that" } },
                  { left: "As soon as", right: { uz: "Bilanoq / Shundoq", ru: "Как только", en: "Immediately when" } },
                  { left: "In case", right: { uz: "Har ehtimolga qarshi", ru: "На случай если", en: "Because it might happen" } }
                ]
              }
            ]
          },
          {
            id: "en-u3-l2",
            title: { uz: "Ishdagi frazali fe'llar", ru: "Фразовые глаголы на работе", en: "Phrasal Verbs at Work" },
            xpReward: 40,
            exercises: [
              {
                type: "match",
                pairs: [
                  { left: "Put off", right: { uz: "Kechiktirmoq", ru: "Отложить", en: "Postpone" } },
                  { left: "Carry out", right: { uz: "Amalga oshirmoq", ru: "Выполнить", en: "Execute / Conduct" } },
                  { left: "Come up with", right: { uz: "G'oya o'ylab topmoq", ru: "Придумать идею", en: "Invent / Propose" } },
                  { left: "Turn down", right: { uz: "Rad etmoq", ru: "Отклонить", en: "Reject / Refuse" } }
                ]
              },
              {
                type: "choice",
                speak: "We had to call off the meeting due to the storm.",
                prompt: {
                  uz: "«call off» frazali fe'lining ma'nosi nima?",
                  ru: "Что означает фразовый глагол «call off»?",
                  en: "In «We had to call off the meeting», what does «call off» mean?"
                },
                options: [
                  { uz: "Bekor qilmoq", ru: "Отменить", en: "Cancel" },
                  { uz: "Boshlamoq", ru: "Начать", en: "Start" },
                  { uz: "Yozib olmoq", ru: "Записать", en: "Record" },
                  { uz: "Tezlashtirmoq", ru: "Ускорить", en: "Speed up" }
                ],
                answerIndex: 0
              },
              {
                type: "input",
                speak: "Please fill out this application form.",
                prompt: {
                  uz: "Bo'sh joyni to'ldiring: «Please ___ out this application form.» (anketani to'ldirish)",
                  ru: "Заполните пропуск: «Please ___ out this application form.» (заполнить анкету)",
                  en: "Complete the phrasal verb: «Please ___ out this application form.»"
                },
                accepted: ["fill"]
              }
            ]
          }
        ]
      },
      {
        id: "en-u4",
        level: "B2",
        title: { uz: "Majhul nisbat va idiomalar", ru: "Пассивный залог и идиомы", en: "Nuance, Idioms & Passive Voice" },
        lessons: [
          {
            id: "en-u4-l1",
            title: { uz: "Majhul nisbat (Passive Voice)", ru: "Пассивный залог и отчёты", en: "Passive Voice & Reporting" },
            xpReward: 50,
            exercises: [
              {
                type: "choice",
                speak: "The quarterly report is currently being reviewed by the board.",
                prompt: {
                  uz: "«Hisobot hozir kengash tomonidan ko'rib chiqilmoqda» — to'g'ri B2 variantini tanlang:",
                  ru: "Выберите верный вариант для «Отчёт сейчас рассматривается советом»:",
                  en: "Select the accurate Present Continuous Passive sentence:"
                },
                options: [
                  { uz: "The report is currently being reviewed by the board.", ru: "The report is currently being reviewed by the board.", en: "The report is currently being reviewed by the board." },
                  { uz: "The report is currently reviewing by the board.", ru: "The report is currently reviewing by the board.", en: "The report is currently reviewing by the board." },
                  { uz: "The report has currently been review by the board.", ru: "The report has currently been review by the board.", en: "The report has currently been review by the board." },
                  { uz: "The report was currently being review by the board.", ru: "The report was currently being review by the board.", en: "The report was currently being review by the board." }
                ],
                answerIndex: 0
              },
              {
                type: "builder",
                speak: "The new policy was implemented last month",
                prompt: {
                  uz: "«Yangi qoida o'tgan oy joriy etildi» gapini tuzing:",
                  ru: "Составьте предложение «Новое правило было введено в прошлом месяце»:",
                  en: "Build «The new policy was implemented last month»:"
                },
                words: ["The", "new", "policy", "was", "implemented", "last", "month", "been"],
                answer: ["The", "new", "policy", "was", "implemented", "last", "month"]
              },
              {
                type: "input",
                speak: "It is widely believed that practice leads to mastery.",
                prompt: {
                  uz: "Bo'sh joyni to'ldiring (Impersonal Passive): «It is widely ___ that practice leads to mastery.» (believe)",
                  ru: "Заполните пропуск: «It is widely ___ that practice leads to mastery.» (believe)",
                  en: "Fill in the blank: «It is widely ___ that practice leads to mastery.» (believe)"
                },
                accepted: ["believed"]
              }
            ]
          },
          {
            id: "en-u4-l2",
            title: { uz: "Biznes va akademik idiomalar", ru: "Деловые и академические идиомы", en: "Business & Academic Idioms" },
            xpReward: 50,
            exercises: [
              {
                type: "match",
                pairs: [
                  { left: "Cut corners", right: { uz: "Sifat hisobiga tejamoq", ru: "Халтурить / экономить на качестве", en: "Do something cheaply/fast" } },
                  { left: "On the same page", right: { uz: "Hamfikr bo'lmoq", ru: "Быть на одной волне", en: "In agreement" } },
                  { left: "Hit the nail on the head", right: { uz: "Xuddi nishonga urmoq", ru: "Попасть в точку", en: "Be exactly right" } },
                  { left: "Bite the bullet", right: { uz: "Qiyin ishga jur'at qilmoq", ru: "Стиснуть зубы и сделать", en: "Face a tough situation" } }
                ]
              },
              {
                type: "choice",
                speak: "Let's wrap up the discussion and move to the action items.",
                prompt: {
                  uz: "«To wrap up» iborasi biznes uchrashuvida nimani anglatadi?",
                  ru: "Что означает «wrap up» на деловой встрече?",
                  en: "What does «wrap up» mean in a meeting?"
                },
                options: [
                  { uz: "Yakunlamoq / xulosa qilmoq", ru: "Завершить / подвести итог", en: "Conclude / finish" },
                  { uz: "Bahsni cho'zmoq", ru: "Затянуть спор", en: "Prolong the debate" },
                  { uz: "Hujjatni yashirmoq", ru: "Спрятать документ", en: "Hide a document" },
                  { uz: "Tanaffus e'lon qilmoq", ru: "Объявить перерыв", en: "Call a break" }
                ],
                answerIndex: 0
              },
              {
                type: "input",
                speak: "Think outside the box",
                prompt: {
                  uz: "Idiomani yakunlang (nostandart fikrlash): «Think outside the ___»",
                  ru: "Завершите идиому (мыслить нестандартно): «Think outside the ___»",
                  en: "Complete the idiom (creative thinking): «Think outside the ___»"
                },
                accepted: ["box"]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "russian",
    speechLang: "ru-RU",
    flag: "🇷🇺",
    code: "RU",
    name: { uz: "Rus tili", ru: "Русский язык", en: "Russian" },
    description: {
      uz: "A1 dan B2 gacha: talaffuz, harakat fe'llari va murakkab iboralar",
      ru: "От A1 до B2: произношение, глаголы движения и сложные конструкции",
      en: "A1 to B2: pronunciation, verbs of motion, and complex structures"
    },
    units: [
      {
        id: "ru-u1",
        level: "A1",
        title: { uz: "Salomlashish", ru: "Приветствия", en: "Greetings" },
        lessons: [
          {
            id: "ru-u1-l1",
            title: { uz: "Asosiy iboralar", ru: "Основные фразы", en: "Essential Phrases" },
            xpReward: 20,
            exercises: [
              {
                type: "choice",
                speak: "Здравствуйте",
                prompt: {
                  uz: "Rasmiy salomlashish uchun qaysi so'z ishlatiladi?",
                  ru: "Какое слово используется для вежливого приветствия?",
                  en: "Which word is used for a polite greeting?"
                },
                options: [
                  { uz: "Здравствуйте", ru: "Здравствуйте", en: "Здравствуйте" },
                  { uz: "До свидания", ru: "До свидания", en: "До свидания" },
                  { uz: "Спасибо", ru: "Спасибо", en: "Спасибо" },
                  { uz: "Извините", ru: "Извините", en: "Извините" }
                ],
                answerIndex: 0
              },
              {
                type: "match",
                pairs: [
                  { left: "Привет", right: { uz: "Salom", ru: "Приветствие", en: "Hi" } },
                  { left: "Спасибо", right: { uz: "Rahmat", ru: "Благодарность", en: "Thank you" } },
                  { left: "Пожалуйста", right: { uz: "Marhamat / Iltimos", ru: "Вежливая просьба", en: "Please" } },
                  { left: "Пока", right: { uz: "Xayr", ru: "Прощание", en: "Bye" } }
                ]
              },
              {
                type: "builder",
                speak: "Как у вас дела",
                prompt: {
                  uz: "«Ishlaringiz qalay?» gapini tuzing:",
                  ru: "Составьте фразу «Как у вас дела»:",
                  en: "Build «How are you» in Russian:"
                },
                words: ["Как", "у", "вас", "дела", "кто", "где"],
                answer: ["Как", "у", "вас", "дела"]
              },
              {
                type: "input",
                speak: "Доброе утро",
                prompt: {
                  uz: "«Xayrli tong» iborasini kirillchada yozing (Доброе ...):",
                  ru: "Напишите «Доброе утро» полностью:",
                  en: "Type «Доброе утро» in Russian:"
                },
                accepted: ["доброе утро"]
              }
            ]
          },
          {
            id: "ru-u1-l2",
            title: { uz: "Tanishuv", ru: "Знакомство", en: "Meeting People" },
            xpReward: 25,
            exercises: [
              {
                type: "builder",
                speak: "Меня зовут Амир",
                prompt: {
                  uz: "«Mening ismim Amir» gapini tuzing:",
                  ru: "Составьте предложение «Меня зовут Амир»:",
                  en: "Build «My name is Amir»:"
                },
                words: ["Меня", "зовут", "Амир", "тебя", "мой"],
                answer: ["Меня", "зовут", "Амир"]
              },
              {
                type: "choice",
                speak: "Очень приятно",
                prompt: {
                  uz: "«Очень приятно» iborasi qachon aytiladi?",
                  ru: "Когда говорят «Очень приятно»?",
                  en: "When do you say «Очень приятно»?"
                },
                options: [
                  { uz: "Tanishganda (Tanishganimdan xursandman)", ru: "При знакомстве", en: "When meeting someone" },
                  { uz: "Ovqatlanayotganda", ru: "Во время еды", en: "While eating" },
                  { uz: "Uxlashdan oldin", ru: "Перед сном", en: "Before sleeping" },
                  { uz: "Yo'l so'raganda", ru: "Когда спрашивают дорогу", en: "Asking directions" }
                ],
                answerIndex: 0
              },
              {
                type: "match",
                pairs: [
                  { left: "Друг", right: { uz: "Do'st", ru: "Товарищ", en: "Friend" } },
                  { left: "Семья", right: { uz: "Oila", ru: "Близкие", en: "Family" } },
                  { left: "Работа", right: { uz: "Ish", ru: "Труд", en: "Work" } },
                  { left: "Дом", right: { uz: "Uy", ru: "Жилище", en: "Home" } }
                ]
              }
            ]
          }
        ]
      },
      {
        id: "ru-u2",
        level: "A2",
        title: { uz: "Shahar va sayohat", ru: "Город и поездки", en: "City & Travel" },
        lessons: [
          {
            id: "ru-u2-l1",
            title: { uz: "Yo'nalish so'rash", ru: "Как пройти?", en: "Asking Directions" },
            xpReward: 25,
            exercises: [
              {
                type: "match",
                pairs: [
                  { left: "Направо", right: { uz: "O'ngga", ru: "Правая сторона", en: "Right" } },
                  { left: "Налево", right: { uz: "Chapga", ru: "Левая сторона", en: "Left" } },
                  { left: "Прямо", right: { uz: "To'g'riga", ru: "Вперёд", en: "Straight" } },
                  { left: "Рядом", right: { uz: "Yaqinida", ru: "Близко", en: "Nearby" } }
                ]
              },
              {
                type: "builder",
                speak: "Где находится метро",
                prompt: {
                  uz: "«Metro qayerda joylashgan?» savolini tuzing:",
                  ru: "Составьте вопрос «Где находится метро»:",
                  en: "Build «Where is the metro»:"
                },
                words: ["Где", "находится", "метро", "когда", "улица"],
                answer: ["Где", "находится", "метро"]
              }
            ]
          }
        ]
      },
      {
        id: "ru-u3",
        level: "B1",
        title: { uz: "Harakat fe'llari va ish", ru: "Глаголы движения и работа", en: "Verbs of Motion & Work" },
        lessons: [
          {
            id: "ru-u3-l1",
            title: { uz: "Идти / Ходить / Ехать", ru: "Идти, ходить или ехать?", en: "Verbs of Motion" },
            xpReward: 40,
            exercises: [
              {
                type: "choice",
                speak: "Каждый день я хожу в университет пешком.",
                prompt: {
                  uz: "Takrorlanadigan piyoda harakat uchun qaysi fe'l to'g'ri?",
                  ru: "Выберите верный глагол для регулярного действия пешком:",
                  en: "Choose the correct verb for regular walking:"
                },
                options: [
                  { uz: "Каждый день я хожу в офис пешком.", ru: "Каждый день я хожу в офис пешком.", en: "Каждый день я хожу в офис пешком." },
                  { uz: "Каждый день я иду в офис пешком.", ru: "Каждый день я иду в офис пешком.", en: "Каждый день я иду в офис пешком." },
                  { uz: "Каждый день я еду в офис пешком.", ru: "Каждый день я еду в офис пешком.", en: "Каждый день я еду в офис пешком." },
                  { uz: "Каждый день я пошёл в офис пешком.", ru: "Каждый день я пошёл в офис пешком.", en: "Каждый день я пошёл в офис пешком." }
                ],
                answerIndex: 0
              },
              {
                type: "match",
                pairs: [
                  { left: "Идти", right: { uz: "Piyoda ketmoq (bir yo'nalish)", ru: "Пешком (сейчас, в одну сторону)", en: "Going on foot (now)" } },
                  { left: "Ехать", right: { uz: "Transportda ketmoq (hozir)", ru: "На транспорте (сейчас)", en: "Going by vehicle (now)" } },
                  { left: "Летать", right: { uz: "Samolyotda uchmoq (muntazam)", ru: "На самолёте (регулярно)", en: "Flying (habitual)" } },
                  { left: "Прийти", right: { uz: "Yetib kelmoq (piyoda)", ru: "Прибыть пешком", en: "Arrive on foot" } }
                ]
              },
              {
                type: "input",
                speak: "Сейчас я еду на поезде в Самарканд.",
                prompt: {
                  uz: "Bo'sh joyni to'ldiring: «Сейчас я ___ на поезде в Самарканд.» (transportda hozir)",
                  ru: "Заполните пропуск: «Сейчас я ___ на поезде в Самарканд.»",
                  en: "Fill in the blank: «Сейчас я ___ на поезде в Самарканд.»"
                },
                accepted: ["еду"]
              }
            ]
          }
        ]
      },
      {
        id: "ru-u4",
        level: "B2",
        title: { uz: "Murakkab gaplar va iboralar", ru: "Сложные конструкции и идиомы", en: "Complex Clauses & Idioms" },
        lessons: [
          {
            id: "ru-u4-l1",
            title: { uz: "Shart mayli (Если бы) va iboralar", ru: "Сослагательное наклонение и фразеологизмы", en: "Subjunctive & Idioms" },
            xpReward: 50,
            exercises: [
              {
                type: "builder",
                speak: "Если бы у меня было время, я бы выучил корейский",
                prompt: {
                  uz: "«Agar vaqtim bo'lganida, koreys tilini o'rganar edim» gapini tuzing:",
                  ru: "Составьте предложение «Если бы у меня было время, я бы выучил корейский»:",
                  en: "Build the subjunctive sentence in Russian:"
                },
                words: ["Если", "бы", "у", "меня", "было", "время,", "я", "бы", "выучил", "корейский"],
                answer: ["Если", "бы", "у", "меня", "было", "время,", "я", "бы", "выучил", "корейский"]
              },
              {
                type: "match",
                pairs: [
                  { left: "Держать слово", right: { uz: "Va'dasida turmoq", ru: "Выполнить обещание", en: "Keep one's word" } },
                  { left: "Найти общий язык", right: { uz: "Til topishmoq", ru: "Достичь взаимопонимания", en: "Find common ground" } },
                  { left: "Не покладая рук", right: { uz: "Tinim bilmay ishlash", ru: "Усердно трудиться", en: "Work tirelessly" } },
                  { left: "В двух словах", right: { uz: "Qisqacha aytganda", ru: "Кратко", en: "In a nutshell" } }
                ]
              },
              {
                type: "choice",
                speak: "Несмотря на трудности, проект был успешно завершён.",
                prompt: {
                  uz: "«Qiyinchiliklarga qaramay» iborasi rus tilida qanday to'g'ri yoziladi?",
                  ru: "Выберите верное написание предлога:",
                  en: "Choose the correct spelling of «Despite the difficulties»:"
                },
                options: [
                  { uz: "Несмотря на трудности", ru: "Несмотря на трудности", en: "Несмотря на трудности" },
                  { uz: "Не смотря на трудности", ru: "Не смотря на трудности", en: "Не смотря на трудности" },
                  { uz: "Вопреки на трудности", ru: "Вопреки на трудности", en: "Вопреки на трудности" },
                  { uz: "Хотя на трудности", ru: "Хотя на трудности", en: "Хотя на трудности" }
                ],
                answerIndex: 0
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "korean",
    speechLang: "ko-KR",
    flag: "🇰🇷",
    code: "KO",
    name: { uz: "Koreys tili", ru: "Корейский язык", en: "Korean" },
    description: {
      uz: "A1 dan B2 gacha: Hangul, zamon qo'shimchalari va hurmat shakllari",
      ru: "От A1 до B2: Хангыль, времена глаголов и вежливая речь",
      en: "A1 to B2: Hangul, verb tenses, connectors, and honorifics"
    },
    units: [
      {
        id: "ko-u1",
        level: "A1",
        title: { uz: "Hangul va salomlashish", ru: "Хангыль и приветствия", en: "Hangul & Greetings" },
        lessons: [
          {
            id: "ko-u1-l1",
            title: { uz: "Salom va rahmat", ru: "Привет и спасибо", en: "Hello & Thank You" },
            xpReward: 20,
            exercises: [
              {
                type: "choice",
                speak: "안녕하세요",
                prompt: {
                  uz: "«안녕하세요» (Annyeonghaseyo) qanday ma'noni anglatadi?",
                  ru: "Что означает «안녕하세요» (Аннёнхасеё)?",
                  en: "What does «안녕하세요» (Annyeonghaseyo) mean?"
                },
                options: [
                  { uz: "Salom / Assalomu alaykum", ru: "Здравствуйте", en: "Hello (polite)" },
                  { uz: "Kechirasiz", ru: "Извините", en: "Excuse me" },
                  { uz: "Suv bering", ru: "Дайте воды", en: "Water please" },
                  { uz: "Xayrli tun", ru: "Спокойной ночи", en: "Good night" }
                ],
                answerIndex: 0
              },
              {
                type: "match",
                pairs: [
                  { left: "감사합니다", right: { uz: "Rahmat", ru: "Спасибо", en: "Thank you" } },
                  { left: "네", right: { uz: "Ha", ru: "Да", en: "Yes" } },
                  { left: "아니요", right: { uz: "Yo'q", ru: "Нет", en: "No" } },
                  { left: "죄송합니다", right: { uz: "Kechirasiz", ru: "Извините", en: "Sorry" } }
                ]
              },
              {
                type: "builder",
                speak: "만나서 반갑습니다",
                prompt: {
                  uz: "«Tanishganimdan xursandman» iborasini tuzing:",
                  ru: "Составьте «Приятно познакомиться» по-корейски:",
                  en: "Build «Nice to meet you» in Korean:"
                },
                words: ["만나서", "반갑습니다", "네", "감사합니다"],
                answer: ["만나서", "반갑습니다"]
              }
            ]
          },
          {
            id: "ko-u1-l2",
            title: { uz: "Kundalik so'zlar", ru: "Повседневные слова", en: "Everyday Words" },
            xpReward: 25,
            exercises: [
              {
                type: "match",
                pairs: [
                  { left: "물", right: { uz: "Suv (Mul)", ru: "Вода (Муль)", en: "Water (Mul)" } },
                  { left: "밥", right: { uz: "Guruch / Ovqat (Bap)", ru: "Рис / Еда (Пап)", en: "Rice / Meal (Bap)" } },
                  { left: "커피", right: { uz: "Qahva (Keopi)", ru: "Кофе (Копхи)", en: "Coffee (Keopi)" } },
                  { left: "친구", right: { uz: "Do'st (Chingu)", ru: "Друг (Чхингу)", en: "Friend (Chingu)" } }
                ]
              },
              {
                type: "choice",
                speak: "사랑해요",
                prompt: {
                  uz: "«사랑해요» (Saranghaeyo) nimani anglatadi?",
                  ru: "Что означает «사랑해요» (Саранхэё)?",
                  en: "What does «사랑해요» (Saranghaeyo) mean?"
                },
                options: [
                  { uz: "Men sizni yaxshi ko'raman", ru: "Я люблю вас", en: "I love you" },
                  { uz: "Men uyga ketyapman", ru: "Я иду домой", en: "I am going home" },
                  { uz: "Bu juda mazali", ru: "Это очень вкусно", en: "It is delicious" },
                  { uz: "Ertaga ko'rishamiz", ru: "Увидимся завтра", en: "See you tomorrow" }
                ],
                answerIndex: 0
              }
            ]
          }
        ]
      },
      {
        id: "ko-u2",
        level: "B1",
        title: { uz: "Zamonlar va bog'lovchilar", ru: "Времена и связки", en: "Tenses & Connectors" },
        lessons: [
          {
            id: "ko-u2-l1",
            title: { uz: "Sabab va qarama-qarshilik (-아/어서, -지만)", ru: "Причина и контраст (-아/어서, -지만)", en: "Cause & Contrast" },
            xpReward: 40,
            exercises: [
              {
                type: "choice",
                speak: "비가 와서 집에 있어요",
                prompt: {
                  uz: "«Yomg'ir yog'gani uchun uydaman» — to'g'ri gapni tanlang:",
                  ru: "Выберите правильный перевод «Так как идёт дождь, я дома»:",
                  en: "Choose «Because it's raining, I'm staying home»:"
                },
                options: [
                  { uz: "비가 와서 집에 있어요.", ru: "비가 와서 집에 있어요.", en: "비가 와서 집에 있어요." },
                  { uz: "비가 오지만 집에 있어요.", ru: "비가 오지만 집에 있어요.", en: "비가 오지만 집에 있어요." },
                  { uz: "비가 오고 집에 있어요.", ru: "비가 오고 집에 있어요.", en: "비가 오고 집에 있어요." },
                  { uz: "비가 오면 집에 없어요.", ru: "비가 오면 집에 없어요.", en: "비가 오면 집에 없어요." }
                ],
                answerIndex: 0
              },
              {
                type: "match",
                pairs: [
                  { left: "-지만", right: { uz: "Lekin / Ammo", ru: "Но / Однако", en: "But / However" } },
                  { left: "-아/어서", right: { uz: "...gani uchun", ru: "Потому что / Поэтому", en: "Because / So" } },
                  { left: "-(으)면", right: { uz: "Agar ...sa", ru: "Если", en: "If / When" } },
                  { left: "-고", right: { uz: "Va / Keyin", ru: "И / Затем", en: "And / Then" } }
                ]
              },
              {
                type: "builder",
                speak: "한국어는 어렵지만 재미있어요",
                prompt: {
                  uz: "«Koreys tili qiyin, lekin qiziqarli» gapini tuzing:",
                  ru: "Составьте «Корейский язык трудный, но интересный»:",
                  en: "Build «Korean is difficult, but interesting»:"
                },
                words: ["한국어는", "어렵지만", "재미있어요", "그리고", "바빠요"],
                answer: ["한국어는", "어렵지만", "재미있어요"]
              }
            ]
          }
        ]
      },
      {
        id: "ko-u3",
        level: "B2",
        title: { uz: "Hurmat shakli va idiomalar", ru: "Вежливый стиль и идиомы", en: "Honorifics & Idioms" },
        lessons: [
          {
            id: "ko-u3-l1",
            title: { uz: "Yuqori hurmat shakllari (-시-)", ru: "Гоноративные формы (-시-)", en: "Honorific Expressions" },
            xpReward: 50,
            exercises: [
              {
                type: "match",
                pairs: [
                  { left: "드시다", right: { uz: "Yemoq / Ichmoq (hurmat)", ru: "Кушать / Пить (вежл.)", en: "Eat / Drink (honorific)" } },
                  { left: "주무시다", right: { uz: "Uxlamoq (hurmat)", ru: "Спать (вежл.)", en: "Sleep (honorific)" } },
                  { left: "말씀하시다", right: { uz: "Gapirmoq (hurmat)", ru: "Говорить (вежл.)", en: "Speak (honorific)" } },
                  { left: "계시다", right: { uz: "Bo'lmoq / Turmoq (hurmat)", ru: "Находиться (вежл.)", en: "Be / Stay (honorific)" } }
                ]
              },
              {
                type: "choice",
                speak: "할아버지께서 댁에 계십니다",
                prompt: {
                  uz: "«Bobom uydalar» gapining to'g'ri hurmat shakli qaysi?",
                  ru: "Выберите верную гоноративную форму для «Дедушка дома»:",
                  en: "Select the proper honorific sentence for «Grandfather is at home»:"
                },
                options: [
                  { uz: "할아버지께서 댁에 계십니다.", ru: "할아버지께서 댁에 계십니다.", en: "할아버지께서 댁에 계십니다." },
                  { uz: "할아버지가 집에 있어요.", ru: "할아버지가 집에 있어요.", en: "할아버지가 집에 있어요." },
                  { uz: "할아버지께서 집에 주무십니다.", ru: "할아버지께서 집에 주무십니다.", en: "할아버지께서 집에 주무십니다." },
                  { uz: "할아버지를 댁에 먹습니다.", ru: "할아버지를 댁에 먹습니다.", en: "할아버지를 댁에 먹습니다." }
                ],
                answerIndex: 0
              }
            ]
          }
        ]
      }
    ]
  }
];

window.AZEDU.BADGES = [
  {
    id: "first_step",
    icon: "🌱",
    title: { uz: "Birinchi qadam", ru: "Первый шаг", en: "First Step" },
    desc: { uz: "Ilk darsni muvaffaqiyatli tugating", ru: "Завершите свой первый урок", en: "Complete your first lesson" },
    check: (user) => user.completedLessons.length >= 1
  },
  {
    id: "streak_3",
    icon: "🔥",
    title: { uz: "3 kunlik seriya", ru: "Серия 3 дня", en: "3-Day Streak" },
    desc: { uz: "Ketma-ket 3 kun dars bajaring", ru: "Занимайтесь 3 дня подряд", en: "Practice 3 days in a row" },
    check: (user) => user.streak >= 3
  },
  {
    id: "xp_50",
    icon: "⚡",
    title: { uz: "50 XP to'plandi", ru: "50 XP собрано", en: "50 XP Collector" },
    desc: { uz: "Jami 50 XP ball yig'ing", ru: "Наберите 50 XP", en: "Earn a total of 50 XP" },
    check: (user) => user.xp >= 50
  },
  {
    id: "perfect_score",
    icon: "💎",
    title: { uz: "Mukammal dars", ru: "Идеальный урок", en: "Flawless Lesson" },
    desc: { uz: "Biror darsni xatosiz tugating", ru: "Пройдите урок без единой ошибки", en: "Finish a lesson with 100% accuracy" },
    check: (user) => user.perfectLessons >= 1
  },
  {
    id: "level_up_b1_b2",
    icon: "🚀",
    title: { uz: "Yuqori bosqich (B1/B2)", ru: "Уровень B1/B2", en: "Intermediate & Beyond" },
    desc: { uz: "Kamida 1 ta B1 yoki B2 darsini yakunlang", ru: "Завершите хотя бы 1 урок уровня B1 или B2", en: "Complete at least 1 B1 or B2 lesson" },
    check: (user) => user.completedLessons.some((id) => id.includes("-u3-") || id.includes("-u4-"))
  },
  {
    id: "polyglot",
    icon: "🌍",
    title: { uz: "Poliglot", ru: "Полиглот", en: "Polyglot" },
    desc: { uz: "Kamida 2 ta tilda dars bajaring", ru: "Пройдите уроки минимум на 2 языках", en: "Complete lessons in at least 2 languages" },
    check: (user) => {
      const langs = new Set(user.completedLessons.map((id) => id.split("-")[0]));
      return langs.size >= 2;
    }
  },
  {
    id: "scholar",
    icon: "🏆",
    title: { uz: "Bilimdon", ru: "Знаток", en: "Dedicated Scholar" },
    desc: { uz: "5 ta darsni muvaffaqiyatli yakunlang", ru: "Завершите 5 уроков", en: "Complete 5 lessons" },
    check: (user) => user.completedLessons.length >= 5
  }
];
