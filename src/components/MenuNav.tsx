"use client";

import { useI18n } from "@/i18n/client";
import { useEffect, useState } from "react";
import type { menuSections } from "@/data/demo";

/** Липкая панель разделов: подсвечивает тот, что сейчас на экране. */
export function MenuNav({ sections }: { sections: typeof menuSections }) {
  const { t } = useI18n();
  const [active, setActive] = useState("");
  const ids = sections.map((section) => section.id).join(" ");
  const current = sections.some((section) => section.id === active)
    ? active
    : sections[0]?.id;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          setActive(entry.target.id);
          // Раздел остаётся в адресе, чтобы смена языка вернула сюда же.
          window.history.replaceState(null, "", `#${entry.target.id}`);
        }
      },
      // Активным считается раздел, пересекающий середину экрана.
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const id of ids.split(" ")) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [ids]);

  if (!sections.length) return null;

  return (
    <nav
      aria-label={t("Разделы меню")}
      className="sticky top-20 z-20 border-y border-brass/40 bg-night/90 backdrop-blur sm:top-16"
    >
      <ul className="mx-auto flex max-w-6xl gap-3 overflow-x-auto px-5 py-3 whitespace-nowrap md:justify-center-safe">
        {sections.map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              aria-current={section.id === current ? "true" : undefined}
              className="block rounded-full border border-brass/60 px-5 py-2 font-semibold transition-colors hover:border-brass aria-current:bg-brass aria-current:text-night"
            >
              {t(section.title)}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
