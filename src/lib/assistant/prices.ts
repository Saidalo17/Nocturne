// Цены ассистент берёт только из актуальных данных, а не из головы.
import type { MenuItem } from "@/data/demo";
import { translator, type Locale } from "@/i18n";
import { formatSum } from "@/lib/format";
import { normalize, type Lang } from "@/lib/kb/text";

const asksPrice =
  /сколько|цена|стоит|стоимость|почем|канча|қанча|нарх|qancha|narx|turadi|price|cost|how much/;

const localeOf: Record<Lang, Locale> = {
  RU: "ru",
  UZ_LATN: "uz",
  UZ_CYRL: "uz",
  EN: "en",
};

/**
 * Вопрос о цене конкретной позиции: отвечаем прямо из меню, чтобы после
 * изменения цены в админке ассистент не называл старую.
 */
export function priceAnswer(
  message: string,
  menu: MenuItem[],
  language: Lang,
): string | null {
  const question = normalize(message);
  if (!asksPrice.test(question)) return null;
  const locale = localeOf[language];
  const t = translator(locale);
  const found = menu.filter((item) =>
    [item.name, t(item.name)].some((name) =>
      ` ${question} `.includes(` ${normalize(name)} `),
    ),
  );
  if (found.length === 0) return null;
  return found
    .map((item) => `${t(item.name)}: ${formatSum(item.priceSum, locale)}.`)
    .join("\n");
}

const money =
  /(\d(?:[\d\s.,]*\d)?)\s*(тыс[а-я.]*|минг|ming|thousand|k)?\s*(?:сум|сўм|so['‘’ʻ]?m|soum|sum|uzs)/giu;

/** Все суммы, названные в тексте. */
export function sumsIn(text: string): number[] {
  return [...text.matchAll(money)].map(
    ([, digits, thousands]) =>
      Number(digits.replace(/\D/g, "")) * (thousands ? 1000 : 1),
  );
}

/** true, если каждая цена из ответа есть в данных, которые видел AI. */
export function pricesAreKnown(answer: string, data: string): boolean {
  const known = new Set(sumsIn(data));
  return sumsIn(answer).every((sum) => known.has(sum));
}
