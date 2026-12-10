// Порядок ответа: база знаний, затем AI, затем честное «не знаю».
import { smallTalk } from "@/data/small-talk";
import { getContacts, getFaq } from "@/lib/content";
import { getDb } from "@/lib/db";
import { formatPhone } from "@/lib/format";
import { search, type SearchEntry } from "@/lib/kb/search";
import { publishedEntries } from "@/lib/kb/store";
import { detectLanguage, normalize, type Lang } from "@/lib/kb/text";
import { askAI } from "./ai";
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

/** Без базы данных отвечаем на приветствия и частые вопросы с сайта. */
async function builtInEntries(): Promise<SearchEntry[]> {
  const faq = await getFaq();
  const base = { tags: [], category: null };
  return [
    ...smallTalk.map((item, index) => ({
      ...base,
      id: -index - 1,
      question: item.phrases[0],
      variants: item.phrases.slice(1),
      keywords: [],
      language: item.language,
      answer: item.answers.join("\n---\n"),
    })),
    ...faq.map((item, index) => ({
      ...base,
      id: -1000 - index,
      question: item.question,
      variants: [],
      keywords: [],
      language: "RU" as const,
      answer: item.answer,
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
  const entries = db ? await publishedEntries(db) : await builtInEntries();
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

  const generated = await askAI(await buildPrompt(language), message);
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
