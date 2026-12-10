// Бот: выбор языка, разделы кнопками, на остальное отвечает ассистент.
import { menuSections } from "@/data/demo";
import {
  isLocale,
  localeNames,
  locales,
  translator,
  type Locale,
} from "@/i18n";
import { answerMessage } from "@/lib/assistant/answer";
import { getContacts, getEvents, getFaq, getMenuItems } from "@/lib/content";
import { getDb } from "@/lib/db";
import { formatEventDate, formatPhone, formatSum } from "@/lib/format";
import { allowAttempt } from "@/lib/rate-limit";
import { callTelegram } from "@/lib/telegram";
import { botTexts, chooseLanguage, type Section } from "./texts";

type Chat = { id: number; type: string };

export type Update = {
  message?: {
    chat: Chat;
    text?: string;
    from?: { language_code?: string };
  };
  callback_query?: { id: string; data?: string; message?: { chat: Chat } };
};

const say = (chatId: number, text: string, markup?: object) =>
  callTelegram("sendMessage", {
    chat_id: chatId,
    text,
    reply_markup: markup,
  });

async function savedLanguage(chatId: number): Promise<Locale | null> {
  const user = await getDb()?.telegramUser.findUnique({
    where: { chatId: String(chatId) },
  });
  return isLocale(user?.language) ? user.language : null;
}

async function saveLanguage(chatId: number, language: Locale) {
  await getDb()?.telegramUser.upsert({
    where: { chatId: String(chatId) },
    create: { chatId: String(chatId), language },
    update: { language },
  });
}

/** Постоянные кнопки разделов под полем ввода. */
function keyboard(locale: Locale) {
  const b = botTexts[locale].buttons;
  return {
    keyboard: [
      [b.menu, b.events],
      [b.booking, b.address],
      [b.faq, b.contacts],
      [b.language],
    ].map((row) => row.map((text) => ({ text }))),
    resize_keyboard: true,
    is_persistent: true,
  };
}

const askLanguage = (chatId: number) =>
  say(chatId, chooseLanguage, {
    inline_keyboard: [
      locales.map((locale) => ({
        text: localeNames[locale],
        callback_data: `lang:${locale}`,
      })),
    ],
  });

/** Какой кнопке раздела соответствует текст, на любом из языков. */
function sectionFor(text: string): Section | null {
  for (const locale of locales) {
    const found = Object.entries(botTexts[locale].buttons).find(
      ([, label]) => label === text,
    );
    if (found) return found[0] as Section;
  }
  return null;
}

const commands: Record<string, Section> = {
  "/menu": "menu",
  "/events": "events",
  "/booking": "booking",
  "/language": "language",
};

async function showSection(
  chatId: number,
  section: Section,
  locale: Locale,
  site: string,
) {
  const words = botTexts[locale];
  const t = translator(locale);

  if (section === "language") return askLanguage(chatId);

  if (section === "menu") {
    return say(chatId, words.menu, {
      inline_keyboard: menuSections.map((item) => [
        { text: t(item.title), callback_data: `menu:${item.id}` },
      ]),
    });
  }

  if (section === "events") {
    const events = await getEvents();
    const list = events.map((event) => {
      const { date, time } = formatEventDate(event.startsAt, locale);
      const price = event.coverSum
        ? `${words.entry} ${formatSum(event.coverSum, locale)}`
        : words.freeEntry;
      return `🎷 ${t(event.title)}\n${date}, ${time}\n${t(event.description)}\n${price}`;
    });
    return say(chatId, [words.events, ...list].join("\n\n"));
  }

  if (section === "booking") {
    return say(chatId, words.booking, {
      inline_keyboard: [
        [
          {
            text: words.bookingButton,
            web_app: { url: `${site}/tg?lang=${locale}&to=booking` },
          },
        ],
      ],
    });
  }

  if (section === "faq") {
    const faq = await getFaq();
    return say(chatId, words.faq, {
      inline_keyboard: faq.map((item, index) => [
        { text: t(item.question), callback_data: `faq:${index}` },
      ]),
    });
  }

  const contacts = await getContacts();
  if (section === "address") {
    return say(chatId, `📍 ${t(contacts.address)}\n🕕 ${t(contacts.hours)}`);
  }
  return say(
    chatId,
    `${words.phone}: ${formatPhone(contacts.phone)}\n${words.site}: ${site}/?lang=${locale}`,
  );
}

async function handleButton(
  chatId: number,
  data: string,
  locale: Locale,
  site: string,
) {
  const [kind, value] = data.split(":");
  const t = translator(locale);

  if (kind === "lang" && isLocale(value)) {
    await saveLanguage(chatId, value);
    // Кнопка меню слева от поля ввода открывает приложение на том же языке.
    await callTelegram("setChatMenuButton", {
      chat_id: chatId,
      menu_button: {
        type: "web_app",
        text: botTexts[value].buttons.booking.slice(3),
        web_app: { url: `${site}/tg?lang=${value}` },
      },
    });
    await say(chatId, botTexts[value].welcome, keyboard(value));
    // Частые вопросы видны сразу, без лишних нажатий.
    return showSection(chatId, "faq", value, site);
  }

  if (kind === "menu") {
    const section = menuSections.find((item) => item.id === value);
    if (!section) return;
    const items = (await getMenuItems()).filter(
      (item) => item.section === section.id,
    );
    const lines = items.map(
      (item) =>
        `• ${t(item.name)} — ${formatSum(item.priceSum, locale)}\n  ${t(item.description)}`,
    );
    return say(chatId, [t(section.title).toUpperCase(), ...lines].join("\n\n"));
  }

  if (kind === "faq") {
    const item = (await getFaq())[Number(value)];
    if (item) return say(chatId, `${t(item.question)}\n\n${t(item.answer)}`);
  }
}

/** Обрабатывает одно событие от Telegram. `site` — адрес сайта. */
export async function handleUpdate(update: Update, site: string) {
  const button = update.callback_query;
  const chat = button?.message?.chat ?? update.message?.chat;
  // В группах бот молчит, чтобы не отвечать на чужие разговоры.
  if (!chat || chat.type !== "private") return;

  if (button) {
    await callTelegram("answerCallbackQuery", {
      callback_query_id: button.id,
    });
  }
  const saved = await savedLanguage(chat.id);
  const code = update.message?.from?.language_code ?? "";
  const locale = saved ?? (isLocale(code) ? code : "ru");

  if (!allowAttempt(`tg:${chat.id}`, 20, 60_000)) {
    return say(chat.id, botTexts[locale].tooFast);
  }
  if (button) return handleButton(chat.id, button.data ?? "", locale, site);

  const text = update.message?.text?.trim();
  if (!text) return say(chat.id, botTexts[locale].textOnly);
  if (text.startsWith("/start")) return askLanguage(chat.id);

  const section = commands[text] ?? sectionFor(text);
  if (section) return showSection(chat.id, section, locale, site);

  await callTelegram("sendChatAction", { chat_id: chat.id, action: "typing" });
  try {
    const reply = await answerMessage(text.slice(0, 500));
    return say(chat.id, reply.text, keyboard(locale));
  } catch (error) {
    console.error("bot:", error);
    return say(chat.id, botTexts[locale].failed);
  }
}
