"use client";

import { useI18n } from "@/i18n/client";
import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { menuSections } from "@/data/demo";

/** Липкая панель разделов: золотая черта переезжает к тому, что на экране. */
export function MenuNav({ sections }: { sections: typeof menuSections }) {
  const { t } = useI18n();
  const [active, setActive] = useState("");
  const list = useRef<HTMLUListElement>(null);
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

  // На телефоне список сам подвигается, чтобы активный раздел был виден.
  useEffect(() => {
    const element = list.current;
    const link = element?.querySelector<HTMLElement>("[aria-current]");
    if (!element || !link) return;
    element.scrollTo({
      left: link.offsetLeft - (element.clientWidth - link.offsetWidth) / 2,
      behavior: "smooth",
    });
  }, [current]);

  if (!sections.length) return null;

  return (
    <nav
      aria-label={t("Разделы меню")}
      className="sticky top-20 z-20 border-y border-brass/30 bg-night/95 sm:top-16"
    >
      <ul
        ref={list}
        className="relative mx-auto flex max-w-6xl gap-7 overflow-x-auto px-5 whitespace-nowrap md:justify-center-safe"
      >
        {sections.map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              aria-current={section.id === current ? "true" : undefined}
              className="relative block py-4 text-sm font-semibold tracking-widest text-haze uppercase transition-colors hover:text-paper aria-current:text-brass"
            >
              {t(section.title)}
              {section.id === current && (
                <motion.span
                  layoutId="menu-underline"
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-1.5 h-px bg-brass"
                />
              )}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
