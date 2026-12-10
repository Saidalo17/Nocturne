"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";
import { translator, type Locale } from "./index";

const LocaleContext = createContext<Locale>("ru");

export function LocaleProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  return <LocaleContext value={locale}>{children}</LocaleContext>;
}

export function useI18n() {
  const locale = useContext(LocaleContext);
  return useMemo(() => ({ locale, t: translator(locale) }), [locale]);
}
