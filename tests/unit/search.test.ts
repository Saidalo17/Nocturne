import { describe, expect, it } from "vitest";
import { knowledge } from "@/data/knowledge";
import { knowledgeIntl } from "@/data/knowledge-intl";
import { smallTalk } from "@/data/small-talk";
import { search, type SearchEntry } from "@/lib/kb/search";
import { detectLanguage } from "@/lib/kb/text";

const entries: SearchEntry[] = [
  ...[...knowledge, ...knowledgeIntl].map((item, index) => ({
    ...item,
    id: index + 1,
  })),
  ...smallTalk.map((item, index) => ({
    id: 1000 + index,
    question: item.phrases[0],
    variants: item.phrases.slice(1),
    keywords: [],
    tags: [item.kind],
    category: null,
    language: item.language,
    answer: item.answers[0],
  })),
];

const questionFor = (message: string) =>
  search(message, entries)?.entry.question;

describe("поиск в базе знаний", () => {
  it("находит по основному вопросу", () => {
    expect(search("Где вы находитесь?", entries)?.matchType).toBe("EXACT");
  });

  it("находит по другой формулировке", () => {
    const found = search("Как вас найти?", entries);
    expect(found?.matchType).toBe("VARIANT");
    expect(found?.entry.question).toBe("Где вы находитесь?");
  });

  it("находит по ключевым словам", () => {
    const found = search("хочу забронировать столик на пятницу", entries);
    expect(found?.matchType).toBe("KEYWORD");
    expect(found?.entry.question).toBe("Как забронировать стол?");
  });

  it("учитывает тег вместе с ключевым словом", () => {
    const entry: SearchEntry = {
      id: 1,
      question: "Можно ли с питомцем?",
      answer: "Нет.",
      language: "RU",
      variants: [],
      keywords: ["собака"],
      tags: ["животные"],
      category: null,
    };
    const found = search("у меня собака, как у вас животные", [entry]);
    expect(found?.matchType).toBe("KEYWORD");
    expect(found?.reason).toContain("животные");
  });

  it.each([
    ["Привет", "Привет"],
    ["Добрый вечер", "Привет"],
    ["Как дела?", "Как дела?"],
    ["привет, как дела", "Как дела?"],
    ["Спасибо", "Спасибо"],
    ["До свидания", "Пока"],
    ["Что ты умеешь?", "Что ты умеешь?"],
  ])("отвечает на обычную фразу «%s»", (message, question) => {
    expect(questionFor(message)).toBe(question);
  });

  it.each([
    ["превет", "Привет"],
    ["спсибо", "Спасибо"],
    ["подскажите ваш адрес пожалуйста", "Где вы находитесь?"],
    ["какой у вас график работы", "Во сколько вы работаете?"],
  ])("понимает опечатки и разговорную речь: «%s»", (message, question) => {
    expect(questionFor(message)).toBe(question);
  });

  it.each([
    ["salom", "UZ_LATN"],
    ["manzilingiz qayerda", "UZ_LATN"],
    ["ish vaqti qanday", "UZ_LATN"],
    ["манзилингиз қаерда", "UZ_CYRL"],
    ["где вы находитесь", "RU"],
    ["where are you located", "EN"],
    ["what are your opening hours", "EN"],
    ["I want to book a table", "EN"],
    ["how are you", "EN"],
    ["kirish qancha turadi", "UZ_LATN"],
    ["qanday kokteyllar bor", "UZ_LATN"],
  ])("отвечает на языке сообщения: «%s»", (message, language) => {
    expect(search(message, entries)?.entry.language).toBe(language);
  });

  it("определяет английский", () => {
    expect(detectLanguage("where are you")).toBe("EN");
  });

  it.each(["музыка", "есть ли у вас парковка", "сколько стоит такси"])(
    "не угадывает ответ на «%s»",
    (message) => {
      expect(search(message, entries)).toBeNull();
    },
  );
});
