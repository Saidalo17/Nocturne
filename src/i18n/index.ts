// Три языка сайта и бота. Ключ перевода — русский текст.
import { compositionTranslations } from "@/data/menu-info";
import { content } from "./content";
import { ui } from "./ui";

export const locales = ["ru", "uz", "en"] as const;

export type Locale = (typeof locales)[number];

export const localeNames: Record<Locale, string> = {
  ru: "Русский",
  uz: "O‘zbekcha",
  en: "English",
};

export const LOCALE_COOKIE = "nocturne_lang";

export function isLocale(value: unknown): value is Locale {
  return locales.includes(value as Locale);
}

export type Translate = (
  text: string,
  values?: Record<string, string | number>,
) => string;

/** Переводит текст и подставляет значения вместо {имя}. */
export function translator(locale: Locale): Translate {
  return (text, values) => {
    const pair =
      locale === "ru"
        ? undefined
        : (ui[text] ?? content[text] ?? compositionTranslations[text]);
    const result = pair ? pair[locale === "uz" ? 0 : 1] : text;
    return values
      ? result.replace(/\{(\w+)\}/g, (match, key) =>
          String(values[key] ?? match),
        )
      : result;
  };
}
