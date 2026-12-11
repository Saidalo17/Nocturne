"use client";

import { useState } from "react";
import { menuSections, type MenuItem } from "@/data/demo";
import { useI18n } from "@/i18n/client";
import { filterMenu, largeCards, menuFilters } from "@/lib/menu-search";
import { MenuCard } from "./MenuCard";
import { MenuNav } from "./MenuNav";
import { QuickView } from "./QuickView";
import { SectionTitle } from "./SectionTitle";

/** Меню с поиском, фильтрами и быстрым просмотром блюда. */
export function MenuBrowser({ items }: { items: MenuItem[] }) {
  const { t } = useI18n();
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState("");
  const [open, setOpen] = useState<string | null>(null);

  const found = filterMenu(items, query, tag, t);
  const sections = menuSections.filter((section) =>
    found.some((item) => item.section === section.id),
  );
  const selected = items.find((item) => item.name === open);
  const searching = query.trim() !== "" || tag !== "";

  return (
    <>
      <div className="mx-auto max-w-3xl px-5 py-6">
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          aria-label={t("Поиск по меню")}
          placeholder={t("Название, ингредиент или раздел")}
          className="field"
        />
        <div
          role="group"
          aria-label={t("Фильтры меню")}
          className="mt-4 flex flex-wrap justify-center gap-2"
        >
          {menuFilters.map((filter) => (
            <button
              key={filter.id}
              type="button"
              aria-pressed={filter.id === tag}
              onClick={() => setTag(filter.id)}
              className="rounded-full border border-brass/60 px-4 py-1.5 text-sm font-semibold aria-pressed:bg-brass aria-pressed:text-night"
            >
              {t(filter.title)}
            </button>
          ))}
        </div>
        <p role="status" className="mt-4 text-center text-haze">
          {searching &&
            (found.length
              ? t("Найдено позиций: {count}", { count: found.length })
              : t("Ничего не нашлось. Попробуйте другое слово."))}
        </p>
      </div>
      <MenuNav sections={sections} />
      <p className="mx-auto max-w-2xl px-5 py-6 text-center text-haze">
        {t(
          "Если у вас аллергия, скажите официанту до заказа: на кухне и в баре используются орехи, молоко, яйца и глютен.",
        )}
      </p>
      {sections.map((section, sectionIndex) => {
        const dishes = found.filter((item) => item.section === section.id);
        const large = largeCards(dishes.length);
        return (
          <section
            key={section.id}
            id={section.id}
            className="scroll-mt-32 py-20"
          >
            <div className="mx-auto max-w-6xl px-5">
              <SectionTitle title={t(section.title)} lead={t(section.lead)} />
              <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-6 lg:gap-8">
                {dishes.map((item, index) => (
                  <MenuCard
                    key={item.name}
                    item={item}
                    index={index}
                    large={index < large}
                    eager={sectionIndex === 0 && index < 2}
                    onOpen={() => setOpen(item.name)}
                  />
                ))}
              </ul>
            </div>
          </section>
        );
      })}
      {selected && (
        <QuickView
          item={selected}
          pairing={items.find((item) => item.name === selected.pairing)}
          onSelect={setOpen}
          onClose={() => setOpen(null)}
        />
      )}
    </>
  );
}
