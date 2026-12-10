"use client";

import { LOCALE_COOKIE, localeNames, locales, type Locale } from "@/i18n";
import { useI18n } from "@/i18n/client";

function choose(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
  // Полная перезагрузка без ?lang=, чтобы параметр не перебил выбор.
  window.location.replace(window.location.pathname + window.location.hash);
}

export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { locale, t } = useI18n();

  return (
    <div
      role="group"
      aria-label={t("Язык сайта")}
      className={`flex shrink-0 gap-1 text-xs font-semibold ${className}`}
    >
      {locales.map((item) => (
        <button
          key={item}
          type="button"
          lang={item}
          title={localeNames[item]}
          aria-pressed={item === locale}
          onClick={() => choose(item)}
          className="rounded-full px-1.5 py-1 uppercase hover:text-brass aria-pressed:bg-brass aria-pressed:text-night sm:px-2"
        >
          {item}
        </button>
      ))}
    </div>
  );
}
