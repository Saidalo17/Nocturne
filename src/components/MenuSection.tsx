"use client";

import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import { menuItems, menuSections, type MenuSectionId } from "@/data/demo";
import { formatSum } from "@/lib/format";

export function MenuSection() {
  const [active, setActive] = useState<MenuSectionId>("kitchen");

  return (
    <section className="mx-auto max-w-6xl px-5 pt-28 pb-24">
      <h1 className="text-6xl md:text-8xl">Меню</h1>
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
          className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25 }}
        >
          {menuItems
            .filter((item) => item.section === active)
            .map((item, index) => (
              <li key={item.name}>
                <Image
                  loading={index < 3 ? "eager" : "lazy"}
                  src={item.image}
                  alt={item.name}
                  width={800}
                  height={600}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="aspect-4/3 w-full rounded-2xl object-cover"
                />
                <h2 className="mt-4 text-2xl">{item.name}</h2>
                <p className="mt-1 text-haze">{item.description}</p>
                <p className="mt-2 text-lg font-semibold text-brass tabular-nums">
                  {formatSum(item.priceSum)}
                </p>
              </li>
            ))}
        </motion.ul>
      </AnimatePresence>
    </section>
  );
}
