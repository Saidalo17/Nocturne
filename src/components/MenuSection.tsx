"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { menuItems, menuSections, type MenuSectionId } from "@/data/demo";
import { formatSum } from "@/lib/format";

export function MenuSection() {
  const [active, setActive] = useState<MenuSectionId>("kitchen");

  return (
    <section id="menu" className="mx-auto max-w-4xl scroll-mt-20 px-5 py-24">
      <h2 className="text-5xl md:text-6xl">Меню</h2>
      <div className="mt-8 flex gap-2">
        {menuSections.map((section) => (
          <button
            key={section.id}
            type="button"
            aria-pressed={active === section.id}
            onClick={() => setActive(section.id)}
            className="relative rounded-full px-5 py-2 font-semibold aria-pressed:text-night"
          >
            {active === section.id && (
              <motion.span
                layoutId="menu-tab"
                className="absolute inset-0 rounded-full bg-brass"
              />
            )}
            <span className="relative">{section.title}</span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.ul
          key={active}
          className="mt-8"
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -24 }}
          transition={{ duration: 0.2 }}
        >
          {menuItems
            .filter((item) => item.section === active)
            .map((item) => (
              <li
                key={item.name}
                className="flex items-baseline justify-between gap-6 border-b border-paper/15 py-5"
              >
                <div>
                  <h3 className="text-2xl">{item.name}</h3>
                  <p className="mt-1 text-haze">{item.description}</p>
                </div>
                <p className="shrink-0 font-semibold text-brass tabular-nums">
                  {formatSum(item.priceSum)}
                </p>
              </li>
            ))}
        </motion.ul>
      </AnimatePresence>
    </section>
  );
}
