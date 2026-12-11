// Порядок ответа: база знаний, затем AI, затем честное «не знаю».
import { knowledge } from "@/data/knowledge";
import { knowledgeIntl } from "@/data/knowledge-intl";
import { smallTalk } from "@/data/small-talk";
import { getContacts, getMenuItems } from "@/lib/content";
import { getDb } from "@/lib/db";
import { formatPhone } from "@/lib/format";
import { search, type SearchEntry } from "@/lib/kb/search";
import { publishedEntries } from "@/lib/kb/store";
import { detectLanguage, normalize, type Lang } from "@/lib/kb/text";
import { askAI } from "./ai";
import { priceAnswer, pricesAreKnown } from "./prices";
import { buildPrompt } from "./prompt";

export type Reply = {
  text: string;
  source: "knowledge" | "ai" | "none";
};

const dontKnow: Record<Lang, (phone: string) => string> = {
  RU: (phone) => `На это я пока не знаю ответа. Позвоните нам: ${phone}`,
  UZ_LATN: (phone) =>
    `Bunga hozircha javob bera olmayman. Bizga qo‘ng‘iroq qiling: ${phone}`,
  UZ_CYRL: (phone) =>
    `Бунга ҳозирча жавоб бера олмайман. Бизга қўнғироқ қилинг: ${phone}`,
  EN: (phone) => `I don't know that yet. Please call us: ${phone}`,
};

/** Без базы данных отвечаем стартовым набором вопросов. */
function builtInEntries(): SearchEntry[] {
  return [
    ...smallTalk.map((item, index) => ({
      id: -index - 1,
      question: item.phrases[0],
      variants: item.phrases.slice(1),
      keywords: [],
      tags: [],
      category: null,
      language: item.language,
      answer: item.answers.join("\n---\n"),
    })),
    ...[...knowledge, ...knowledgeIntl].map((item, index) => ({
      ...item,
      id: -1000 - index,
    })),
  ];
}

/** Если в ответе несколько вариантов через «---», берём случайный. */
function pickVariant(answer: string): string {
  const options = answer.split(/\n\s*---\s*\n/);
  return options[Math.floor(Math.random() * options.length)].trim();
}

export async function answerMessage(message: string): Promise<Reply> {
  const db = getDb();
  const language = detectLanguage(message);
  const price = priceAnswer(message, await getMenuItems(), language);
  if (price) {
    await db?.knowledgeBaseAnalytics.create({
      data: { message, language, matchType: "EXACT", confidence: 1 },
    });
    return { text: price, source: "knowledge" };
  }

  const entries = db ? await publishedEntries(db) : builtInEntries();
  const found = search(message, entries);

  if (found) {
    await db?.knowledgeBaseAnalytics.create({
      data: {
        message,
        language: found.entry.language,
        matchType: found.matchType,
        confidence: found.confidence,
        entryId: found.entry.id,
      },
    });
    return { text: pickVariant(found.entry.answer), source: "knowledge" };
  }

  const prompt = await buildPrompt(language);
  let generated = await askAI(prompt, message);
  // Ответ с ценой, которой нет в данных, гостю не показываем.
  if (generated && !pricesAreKnown(generated, prompt)) {
    console.error("assistant: AI назвал неизвестную цену:", generated);
    generated = null;
  }
  let entryId: number | undefined;

  // Ответ AI сохраняется «на проверке» и не выдаётся из базы, пока
  // администратор его не опубликует.
  if (db && generated) {
    const normalizedQuestion = normalize(message);
    const existing = await db.knowledgeBaseEntry.findFirst({
      where: { normalizedQuestion, language },
    });
    entryId =
      existing?.id ??
      (
        await db.knowledgeBaseEntry.create({
          data: {
            question: message,
            normalizedQuestion,
            answer: generated,
            language,
            status: "PENDING",
            source: "AI",
          },
        })
      ).id;
  }
  await db?.knowledgeBaseAnalytics.create({
    data: {
      message,
      language,
      matchType: generated ? "AI" : "NONE",
      entryId,
    },
  });

  if (generated) return { text: generated, source: "ai" };
  const { phone } = await getContacts();
  return { text: dontKnow[language](formatPhone(phone)), source: "none" };
}
