// Язык текущей страницы для серверных компонентов.
import { notFound } from "next/navigation";
import { cache } from "react";
import { isLocale, translator, type Locale } from "./index";

const store = cache(() => ({ locale: "ru" as Locale }));

/** Вызывается в каждой странице: берёт язык из адреса и запоминает его. */
export async function initLocale(params: Promise<{ lang: string }>) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  store().locale = lang;
  return { locale: lang, t: translator(lang) };
}

export function getI18n() {
  const { locale } = store();
  return { locale, t: translator(locale) };
}
