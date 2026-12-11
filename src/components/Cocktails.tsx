"use client";

import { useI18n } from "@/i18n/client";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { cocktails as defaultCocktails } from "@/data/demo";
import { formatSum } from "@/lib/format";
import { SectionTitle } from "./SectionTitle";

/** Авторские коктейли: выбираете название, видите фото и вкус. */
export function Cocktails({
  cocktails,
}: {
  cocktails: typeof defaultCocktails;
}) {
  const { locale, t } = useI18n();
  const [active, setActive] = useState(0);
  const drink = cocktails[active];

  return (
    <section id="cocktails" className="scroll-mt-16 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle
          title={t("Авторские коктейли")}
          lead={t("Названы в честь джазовых стандартов.")}
        />
        <div className="mt-12 grid items-center gap-10 md:grid-cols-2">
          <div className="relative aspect-square overflow-hidden rounded-full border-2 border-brass/70">
            <AnimatePresence initial={false}>
              <motion.div
                key={drink.name}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.15 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Image
                  src={drink.image}
                  alt={t(drink.name)}
                  fill
                  sizes="(max-width: 768px) 100vw, 540px"
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>
          </div>

          <div>
            <div className="flex flex-wrap gap-3">
              {cocktails.map((item, index) => (
                <button
                  key={item.name}
                  type="button"
                  aria-pressed={index === active}
                  onClick={() => setActive(index)}
                  className="rounded-full border border-brass/60 px-5 py-2 font-semibold transition-colors aria-pressed:bg-brass aria-pressed:text-night"
                >
                  {t(item.name)}
                </button>
              ))}
            </div>
            <div aria-live="polite" className="mt-8 min-h-64">
              <h3 className="text-4xl">{t(drink.name)}</h3>
              <p className="mt-3 text-lg text-haze">{t(drink.taste)}</p>
              <dl className="mt-6 space-y-3">
                {drink.notes.map((note) => (
                  <div key={note.label} className="flex items-center gap-4">
                    <dt className="w-28 shrink-0">{t(note.label)}</dt>
                    <dd className="h-1.5 flex-1 rounded-full bg-paper/15">
                      <motion.span
                        className="block h-full rounded-full bg-brass"
                        initial={false}
                        animate={{ width: `${note.level * 20}%` }}
                      />
                      <span className="sr-only">
                        {t("{level} из 5", { level: note.level })}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 font-display text-2xl text-brass">
                {formatSum(drink.priceSum, locale)}
              </p>
            </div>
            <Link href="/menu#bar" className="underline hover:text-brass">
              {t("Весь бар в меню")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
