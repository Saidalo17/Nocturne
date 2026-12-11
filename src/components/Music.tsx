"use client";

import { useI18n } from "@/i18n/client";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import type * as demo from "@/data/demo";
import { SectionTitle } from "./SectionTitle";
import { Strings } from "./Strings";

/** Музыкальная концепция: три инструмента, направления джаза и струны. */
type Props = {
  instruments: typeof demo.instruments;
  jazzStyles: typeof demo.jazzStyles;
};

export function Music({ instruments, jazzStyles }: Props) {
  const { t } = useI18n();
  const [active, setActive] = useState(0);
  const style = jazzStyles[active] ?? jazzStyles[0];

  return (
    <section id="music" className="scroll-mt-16 bg-night/60 pt-24 pb-12">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle
          title={t("Наш джаз")}
          lead={t("Три голоса, на которых держится вечер в Nocturne.")}
        />
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {instruments.map((item, index) => (
            <motion.li
              key={item.name}
              className="group relative aspect-3/4 overflow-hidden rounded-xl"
              initial={{ opacity: 0, y: 48 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.7 }}
            >
              <Image
                src={item.image}
                alt={t(item.name)}
                fill
                sizes="(max-width: 768px) 100vw, 360px"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-night via-night/85 to-transparent p-5 pt-20">
                <h3 className="text-3xl text-brass">{t(item.name)}</h3>
                <p className="mt-2 text-paper/90">{t(item.text)}</p>
              </div>
            </motion.li>
          ))}
        </ul>

        <h3 className="mt-16 text-3xl">{t("Что у нас звучит")}</h3>
        <div className="mt-5 flex flex-wrap gap-3">
          {jazzStyles.map((item, index) => (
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
        <div aria-live="polite" className="mt-5 min-h-24">
          <AnimatePresence mode="wait">
            <motion.p
              key={style.name}
              className="max-w-2xl text-lg text-haze"
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
            >
              {t(style.text)}{" "}
              <span className="text-brass">{t(style.when)}</span>
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
      <Strings />
    </section>
  );
}
