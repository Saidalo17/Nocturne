import type { Locale } from "@/i18n";

const NBSP = " ";

const currency: Record<Locale, string> = {
  ru: "сум",
  uz: "so‘m",
  en: "UZS",
};

/** 85000 -> "85 000 сум" */
export function formatSum(amount: number, locale: Locale = "ru"): string {
  const digits = Math.round(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, NBSP);
  return `${digits}${NBSP}${currency[locale]}`;
}

/** Оставляет до 9 цифр номера после кода страны 998. */
function localDigits(input: string): string {
  const digits = input.replace(/\D/g, "");
  return (digits.startsWith("998") ? digits.slice(3) : digits).slice(0, 9);
}

/** "901234567" -> "+998 90 123-45-67"; работает и для неполного ввода. */
export function formatPhone(input: string): string {
  const d = localDigits(input);
  let result = "+998";
  if (d.length > 0) result += ` ${d.slice(0, 2)}`;
  if (d.length > 2) result += ` ${d.slice(2, 5)}`;
  if (d.length > 5) result += `-${d.slice(5, 7)}`;
  if (d.length > 7) result += `-${d.slice(7, 9)}`;
  return result;
}

export function isFullPhone(input: string): boolean {
  return localDigits(input).length === 9;
}

const TIME_ZONE = "Asia/Tashkent";

// Узбекские названия заданы вручную: не во всех браузерах они есть в Intl.
const uzWeekdays = [
  "yakshanba",
  "dushanba",
  "seshanba",
  "chorshanba",
  "payshanba",
  "juma",
  "shanba",
];
const uzMonths = [
  "yanvar",
  "fevral",
  "mart",
  "aprel",
  "may",
  "iyun",
  "iyul",
  "avgust",
  "sentabr",
  "oktabr",
  "noyabr",
  "dekabr",
];

/** "пятница, 18 декабря" на нужном языке. */
export function formatDay(value: Date, locale: Locale = "ru"): string {
  if (locale === "uz") {
    // Ташкент всегда UTC+5, перевода часов нет.
    const local = new Date(value.getTime() + 5 * 60 * 60 * 1000);
    return `${uzWeekdays[local.getUTCDay()]}, ${local.getUTCDate()}-${uzMonths[local.getUTCMonth()]}`;
  }
  return new Intl.DateTimeFormat(locale === "ru" ? "ru-RU" : "en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    timeZone: TIME_ZONE,
  }).format(value);
}

const eventTime = new Intl.DateTimeFormat("ru-RU", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: TIME_ZONE,
});

export function formatEventDate(
  iso: string,
  locale: Locale = "ru",
): { date: string; time: string } {
  const value = new Date(iso);
  return { date: formatDay(value, locale), time: eventTime.format(value) };
}
