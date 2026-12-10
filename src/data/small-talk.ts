// Светская беседа. Попадает в базу знаний при сиде и редактируется в админке.
import type { Lang } from "@/lib/kb/text";

export type SmallTalk = {
  kind:
    | "greetings"
    | "how_are_you"
    | "gratitude"
    | "goodbye"
    | "assistant_capabilities"
    | "general_conversation";
  language: Lang;
  phrases: string[];
  answers: string[];
};

export const smallTalk: SmallTalk[] = [
  {
    kind: "greetings",
    language: "RU",
    phrases: [
      "Привет",
      "Здравствуйте",
      "Здравствуй",
      "Доброе утро",
      "Добрый день",
      "Добрый вечер",
      "Приветствую",
      "Приветик",
      "Привет всем",
      "Доброй ночи",
      "Салют",
      "Здрасте",
      "Хай",
      "Ку",
    ],
    answers: [
      "Здравствуйте! Рады видеть вас в Nocturne. Подсказать по меню или афише?",
      "Добро пожаловать в Nocturne! Столик, коктейль или программа вечера?",
      "Здравствуйте! Музыканты настраиваются, а я готов ответить на вопросы.",
    ],
  },
  {
    kind: "how_are_you",
    language: "RU",
    phrases: [
      "Как дела?",
      "Как настроение?",
      "Как ты?",
      "Как поживаете?",
      "Как у вас дела?",
      "Как твои дела?",
      "Как жизнь?",
      "Что нового?",
      "Как сам?",
      "Привет, как дела?",
      "Здравствуйте, как дела?",
      "Добрый вечер, как дела?",
    ],
    answers: [
      "Отлично, в зале сегодня хорошо свингует. А у вас как вечер?",
      "Настроение джазовое. Чем сделать ваш вечер лучше?",
      "Прекрасно, спасибо! Уже присматриваете столик?",
    ],
  },
  {
    kind: "gratitude",
    language: "RU",
    phrases: [
      "Спасибо",
      "Благодарю",
      "Большое спасибо",
      "Спасибо большое",
      "Спс",
      "Отлично, спасибо",
      "Понял, спасибо",
    ],
    answers: [
      "Всегда пожалуйста!",
      "Рад помочь. Ждём вас в Nocturne.",
      "Пожалуйста! Пусть вечер будет красивым.",
    ],
  },
  {
    kind: "goodbye",
    language: "RU",
    phrases: [
      "Пока",
      "До свидания",
      "До встречи",
      "Всего доброго",
      "Пока-пока",
      "До завтра",
      "Хорошего вечера",
    ],
    answers: [
      "До встречи в Nocturne!",
      "Хорошего вечера! Будем ждать.",
      "До свидания. Саксофон передаёт привет.",
    ],
  },
  {
    kind: "assistant_capabilities",
    language: "RU",
    phrases: [
      "Что ты умеешь?",
      "Чем можешь помочь?",
      "Что вы умеете?",
      "Чем можете помочь?",
      "Помоги",
    ],
    answers: [
      "Расскажу про меню и цены, афишу, адрес, часы работы и бронь столиков.",
      "Помогу выбрать вечер, напиток или столик. Спрашивайте!",
    ],
  },
  {
    kind: "general_conversation",
    language: "RU",
    phrases: ["Кто ты?", "Ты бот?", "Ты человек?"],
    answers: [
      "Я виртуальный помощник Nocturne. Отвечаю на вопросы о баре.",
      "Я ассистент этого джаз-бара, не человек, но про меню знаю всё.",
    ],
  },
  {
    kind: "greetings",
    language: "UZ_LATN",
    phrases: [
      "Salom",
      "Assalomu alaykum",
      "Xayrli tong",
      "Xayrli kun",
      "Xayrli kech",
    ],
    answers: [
      "Assalomu alaykum! Nocturne’ga xush kelibsiz. Menyu yoki afisha bo‘yicha yordam beraymi?",
      "Salom! Sizni ko‘rganimizdan xursandmiz. Nima qiziqtiradi?",
    ],
  },
  {
    kind: "how_are_you",
    language: "UZ_LATN",
    phrases: ["Qalaysiz?", "Yaxshimisiz?", "Ishlar qalay?"],
    answers: [
      "Rahmat, juda yaxshi! Bugun zalda jaz yangrayapti. O‘zingiz qalaysiz?",
    ],
  },
  {
    kind: "gratitude",
    language: "UZ_LATN",
    phrases: ["Rahmat", "Katta rahmat", "Tashakkur"],
    answers: ["Arzimaydi! Sizni Nocturne’da kutamiz.", "Doim xizmatingizda!"],
  },
  {
    kind: "goodbye",
    language: "UZ_LATN",
    phrases: ["Xayr", "Ko‘rishguncha", "Sog‘ bo‘ling"],
    answers: ["Ko‘rishguncha! Nocturne’da kutamiz."],
  },
  {
    kind: "assistant_capabilities",
    language: "UZ_LATN",
    phrases: ["Nima qila olasiz?", "Qanday yordam bera olasiz?"],
    answers: [
      "Menyu va narxlar, afisha, manzil, ish vaqti va stol band qilish haqida aytib beraman.",
    ],
  },
  {
    kind: "greetings",
    language: "UZ_CYRL",
    phrases: ["Салом", "Ассалому алайкум", "Хайрли кун", "Хайрли кеч"],
    answers: [
      "Ассалому алайкум! Nocturne’га хуш келибсиз. Қандай ёрдам бера оламан?",
    ],
  },
  {
    kind: "how_are_you",
    language: "UZ_CYRL",
    phrases: ["Қалайсиз?", "Яхшимисиз?"],
    answers: ["Раҳмат, жуда яхши! Ўзингиз қалайсиз?"],
  },
  {
    kind: "gratitude",
    language: "UZ_CYRL",
    phrases: ["Раҳмат", "Катта раҳмат"],
    answers: ["Арзимайди! Сизни Nocturne’да кутамиз."],
  },
  {
    kind: "goodbye",
    language: "UZ_CYRL",
    phrases: ["Хайр", "Кўришгунча"],
    answers: ["Кўришгунча!"],
  },
  {
    kind: "greetings",
    language: "EN",
    phrases: ["Hello", "Hi", "Good evening", "Good morning"],
    answers: ["Welcome to Nocturne! How can I help you tonight?"],
  },
  {
    kind: "gratitude",
    language: "EN",
    phrases: ["Thank you", "Thanks"],
    answers: ["You're very welcome!"],
  },
  {
    kind: "how_are_you",
    language: "EN",
    phrases: ["How are you?", "How are you doing?", "How is it going?"],
    answers: ["Great, the room is swinging tonight. How are you?"],
  },
  {
    kind: "goodbye",
    language: "EN",
    phrases: ["Bye", "Goodbye", "See you"],
    answers: ["See you at Nocturne!"],
  },
  {
    kind: "assistant_capabilities",
    language: "EN",
    phrases: ["What can you do?", "Help", "How can you help?"],
    answers: [
      "I can tell you about the menu and prices, events, our address, opening hours and booking.",
    ],
  },
  {
    kind: "assistant_capabilities",
    language: "UZ_CYRL",
    phrases: ["Нима қила оласиз?", "Қандай ёрдам бера оласиз?"],
    answers: [
      "Меню ва нархлар, афиша, манзил, иш вақти ва стол банд қилиш ҳақида айтиб бераман.",
    ],
  },
];
