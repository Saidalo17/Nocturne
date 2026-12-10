// Многоуровневый поиск ответа: точный вопрос, варианты, опечатки,
// ключевые слова с тегами. Ниже порога ответ не выдаётся (идём к AI).
import { detectLanguage, normalize, type Lang } from "./text";

export type SearchEntry = {
  id: number;
  question: string;
  answer: string;
  language: Lang;
  variants: string[];
  keywords: string[];
  tags: string[];
  category: string | null;
};

export type MatchKind = "EXACT" | "VARIANT" | "KEYWORD";

export type SearchResult = {
  entry: SearchEntry;
  matchType: MatchKind;
  confidence: number;
  reason: string;
};

export const THRESHOLD = 0.65;

/** Расстояние Левенштейна: сколько букв надо поправить. */
function distance(a: string, b: string): number {
  let previous = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const current = [i];
    for (let j = 1; j <= b.length; j++) {
      current[j] = Math.min(
        previous[j] + 1,
        current[j - 1] + 1,
        previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
    }
    previous = current;
  }
  return previous[b.length];
}

function similarity(a: string, b: string): number {
  const length = Math.max(a.length, b.length);
  return length ? 1 - distance(a, b) / length : 0;
}

/** Слова совпадают, если равны или различаются только окончанием. */
function sameWord(a: string, b: string): boolean {
  if (a === b) return true;
  const stem = Math.min(a.length, b.length) - 2;
  return stem >= 4 && a.slice(0, stem) === b.slice(0, stem);
}

/** Есть ли в сообщении все слова фразы. */
function contains(words: string[], phrase: string): boolean {
  const parts = normalize(phrase).split(" ").filter(Boolean);
  return (
    parts.length > 0 &&
    parts.every((part) => words.some((word) => sameWord(word, part)))
  );
}

function scoreEntry(message: string, entry: SearchEntry): SearchResult | null {
  const result = (
    matchType: MatchKind,
    confidence: number,
    reason: string,
  ): SearchResult => ({ entry, matchType, confidence, reason });

  if (normalize(entry.question) === message) {
    return result("EXACT", 1, "Совпал основной вопрос.");
  }
  const variant = entry.variants.find((item) => normalize(item) === message);
  if (variant) {
    return result("VARIANT", 0.95, `Совпала формулировка «${variant}».`);
  }

  let closest = { text: "", score: 0 };
  for (const text of [entry.question, ...entry.variants]) {
    const score = similarity(message, normalize(text));
    if (score > closest.score) closest = { text, score };
  }
  if (closest.score >= 0.8) {
    return result(
      "VARIANT",
      closest.score * 0.9,
      `Похоже на «${closest.text}» (возможна опечатка).`,
    );
  }

  const words = message.split(" ");
  const keywords = entry.keywords.filter((item) => contains(words, item));
  const tags = [...entry.tags, entry.category ?? ""].filter(
    (item) => item && contains(words, item),
  );
  const signals = new Set([...keywords, ...tags].map(normalize));
  const hasPhrase = keywords.some((item) => normalize(item).includes(" "));
  // Одно общее слово не считается: нужны два признака или целая фраза.
  if (keywords.length && (signals.size >= 2 || hasPhrase)) {
    return result(
      "KEYWORD",
      Math.min(0.6 + 0.08 * signals.size + (hasPhrase ? 0.05 : 0), 0.88),
      `Ключевые слова и теги: ${[...signals].join(", ")}.`,
    );
  }
  return null;
}

/**
 * Ищет среди опубликованных записей на языке сообщения. Если на этом языке
 * ничего нет, ответ на другом языке не подставляется.
 */
export function search(
  input: string,
  entries: SearchEntry[],
): SearchResult | null {
  const message = normalize(input);
  if (!message) return null;
  const language = detectLanguage(input);

  let best: SearchResult | null = null;
  for (const entry of entries) {
    const found = scoreEntry(message, entry);
    // Точная формулировка засчитывается на любом языке: короткие слова
    // вроде «salom» язык определяют ненадёжно.
    if (!found || (entry.language !== language && found.confidence < 0.95)) {
      continue;
    }
    const better =
      !best ||
      found.confidence > best.confidence ||
      (found.confidence === best.confidence && entry.language === language);
    if (better) best = found;
  }
  return best && best.confidence >= THRESHOLD ? best : null;
}
