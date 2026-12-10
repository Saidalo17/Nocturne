import type { Locale } from "@/i18n";

export type Section =
  "menu" | "events" | "booking" | "address" | "faq" | "contacts" | "language";

type BotTexts = {
  buttons: Record<Section, string>;
  welcome: string;
  menu: string;
  events: string;
  freeEntry: string;
  entry: string;
  booking: string;
  bookingButton: string;
  faq: string;
  phone: string;
  site: string;
  tooFast: string;
  textOnly: string;
  failed: string;
};

export const chooseLanguage =
  "Выберите язык · Tilni tanlang · Choose a language";

export const botTexts: Record<Locale, BotTexts> = {
  ru: {
    buttons: {
      menu: "🍽 Меню",
      events: "🎷 Афиша",
      booking: "📅 Бронь столика",
      address: "📍 Адрес и часы",
      faq: "❓ Вопросы и ответы",
      contacts: "📞 Контакты",
      language: "🌐 Язык",
    },
    welcome:
      "Добро пожаловать в Nocturne, джаз-бар в Ташкенте. Выберите раздел кнопкой ниже или просто напишите вопрос.",
    menu: "Выберите раздел меню:",
    events: "Ближайшие концерты:",
    freeEntry: "вход свободный",
    entry: "вход",
    booking: "Выберите столик и время, мы перезвоним и подтвердим бронь.",
    bookingButton: "Забронировать столик",
    faq: "Выберите вопрос или напишите свой:",
    phone: "Телефон",
    site: "Сайт",
    tooFast: "Слишком много сообщений. Подождите минуту.",
    textOnly: "Я понимаю только текст. Напишите вопрос словами.",
    failed: "Не получилось ответить. Попробуйте ещё раз.",
  },
  uz: {
    buttons: {
      menu: "🍽 Menyu",
      events: "🎷 Afisha",
      booking: "📅 Stol band qilish",
      address: "📍 Manzil va ish vaqti",
      faq: "❓ Savol-javob",
      contacts: "📞 Aloqa",
      language: "🌐 Til",
    },
    welcome:
      "Toshkentdagi Nocturne jaz-bariga xush kelibsiz. Quyidagi bo‘limni tanlang yoki savolingizni yozing.",
    menu: "Menyu bo‘limini tanlang:",
    events: "Yaqin konsertlar:",
    freeEntry: "kirish bepul",
    entry: "kirish",
    booking:
      "Stol va vaqtni tanlang, biz qo‘ng‘iroq qilib bronni tasdiqlaymiz.",
    bookingButton: "Stol band qilish",
    faq: "Savolni tanlang yoki o‘zingiz yozing:",
    phone: "Telefon",
    site: "Sayt",
    tooFast: "Xabarlar juda ko‘p. Bir daqiqa kuting.",
    textOnly: "Men faqat matnni tushunaman. Savolingizni yozing.",
    failed: "Javob berib bo‘lmadi. Yana urinib ko‘ring.",
  },
  en: {
    buttons: {
      menu: "🍽 Menu",
      events: "🎷 Events",
      booking: "📅 Book a table",
      address: "📍 Address & hours",
      faq: "❓ FAQ",
      contacts: "📞 Contacts",
      language: "🌐 Language",
    },
    welcome:
      "Welcome to Nocturne, a jazz bar in Tashkent. Pick a section below or just type your question.",
    menu: "Choose a menu section:",
    events: "Upcoming concerts:",
    freeEntry: "free entry",
    entry: "entry",
    booking: "Pick a table and time, we will call you back to confirm.",
    bookingButton: "Book a table",
    faq: "Choose a question or type your own:",
    phone: "Phone",
    site: "Website",
    tooFast: "Too many messages. Please wait a minute.",
    textOnly: "I only understand text. Please type your question.",
    failed: "I couldn't answer. Please try again.",
  },
};
