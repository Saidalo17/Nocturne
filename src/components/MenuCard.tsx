"use client";

import { useI18n } from "@/i18n/client";
import { motion } from "motion/react";
import Image from "next/image";
import type { PointerEvent } from "react";
import type { MenuItem } from "@/data/demo";
import { allergenNames } from "@/data/menu-info";
import { formatSum } from "@/lib/format";
import { formatPortion } from "@/lib/menu-search";
import { MenuTags } from "./MenuTags";

type Props = {
  item: MenuItem;
  index: number;
  /** Крупная карточка занимает половину ряда. */
  large: boolean;
  eager: boolean;
  onOpen: () => void;
};

const line = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7 } },
};

const photo = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: { opacity: 1, scale: 1, transition: { duration: 1.1 } },
};

/** Передаёт положение курсора в CSS, не перерисовывая карточку. */
function moveLight(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse") return;
  const card = event.currentTarget;
  const box = card.getBoundingClientRect();
  card.style.setProperty("--x", `${event.clientX - box.left}px`);
  card.style.setProperty("--y", `${event.clientY - box.top}px`);
}

/** Блюдо: крупное фото, под ним название, описание и цена. */
export function MenuCard({ item, index, large, eager, onOpen }: Props) {
  const { locale, t } = useI18n();
  const unavailable = item.isAvailable === false;
  return (
    <motion.li
      className={large ? "lg:col-span-3" : "lg:col-span-2"}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delayChildren: (index % 3) * 0.12, staggerChildren: 0.1 }}
    >
      <article
        onPointerMove={moveLight}
        className="dish flex h-full flex-col p-3"
      >
        {/* Фото тоже открывает подробности; для клавиатуры есть кнопка ниже. */}
        <motion.div
          variants={photo}
          onClick={onOpen}
          className={`relative aspect-4/3 cursor-pointer overflow-hidden ${
            large ? "" : "lg:aspect-4/5"
          }`}
        >
          <Image
            src={item.image}
            alt={t(item.name)}
            fill
            loading={eager ? "eager" : "lazy"}
            sizes={
              large
                ? "(min-width: 1024px) 50vw, (min-width: 640px) 50vw, 100vw"
                : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            }
            className={`object-cover ${unavailable ? "opacity-40 grayscale" : ""}`}
          />
          {unavailable && (
            <p className="absolute inset-x-0 bottom-4 mx-auto w-fit bg-night px-4 py-1 text-sm font-semibold">
              {t("Временно нет")}
            </p>
          )}
        </motion.div>
        <div className="flex flex-1 flex-col px-2 pt-5 pb-2">
          <motion.div variants={line}>
            <MenuTags tags={item.tags} />
            <h3 className={`mt-3 ${large ? "text-3xl" : "text-2xl"}`}>
              {t(item.name)}
            </h3>
          </motion.div>
          <motion.div variants={line}>
            <p className="mt-2 leading-relaxed text-haze">
              {t(item.description)}
            </p>
            {!!item.allergens?.length && (
              <p className="mt-2 text-sm text-haze">
                <span className="text-copper">{t("Аллергены")}:</span>{" "}
                {item.allergens
                  .map((id) => t(allergenNames[id] ?? id))
                  .join(", ")}
              </p>
            )}
          </motion.div>
          <motion.div variants={line} className="mt-auto pt-5">
            <div className="flex items-baseline gap-3">
              {item.portion && (
                <p className="text-sm text-haze">
                  {formatPortion(item.portion, t)}
                </p>
              )}
              <span aria-hidden="true" className="h-px flex-1 bg-brass/35" />
              <p className="font-display text-xl text-brass tabular-nums">
                {formatSum(item.priceSum, locale)}
              </p>
            </div>
            <button
              type="button"
              onClick={onOpen}
              aria-label={`${t("Подробнее")}: ${t(item.name)}`}
              className="relative z-10 mt-3 border-b border-brass/60 py-1 text-sm font-semibold tracking-widest text-brass uppercase transition-colors hover:border-paper hover:text-paper"
            >
              {t("Подробнее")}
            </button>
          </motion.div>
        </div>
      </article>
    </motion.li>
  );
}
