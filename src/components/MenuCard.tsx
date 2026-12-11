"use client";

import { useI18n } from "@/i18n/client";
import { motion } from "motion/react";
import Image from "next/image";
import type { MenuItem } from "@/data/demo";
import { allergenNames } from "@/data/menu-info";
import { formatSum } from "@/lib/format";
import { formatPortion } from "@/lib/menu-search";
import { MenuTags } from "./MenuTags";

type Props = {
  item: MenuItem;
  index: number;
  eager: boolean;
  onOpen: () => void;
};

/** Блюдо в золотой рамке-арке, как афиша в стиле ар-деко. */
export function MenuCard({ item, index, eager, onOpen }: Props) {
  const { locale, t } = useI18n();
  const unavailable = item.isAvailable === false;
  return (
    <motion.li
      className="group flex flex-col rounded-t-[10rem] rounded-b-2xl border border-brass/50 bg-night/70 p-3 transition-colors hover:border-brass hover:shadow-[0_0_40px_-8px_rgb(197_164_109/0.55)]"
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: (index % 3) * 0.12, duration: 0.7 }}
    >
      {/* Фото тоже открывает подробности; для клавиатуры есть кнопка ниже. */}
      <div
        onClick={onOpen}
        className="relative aspect-square cursor-pointer overflow-hidden rounded-t-[9.25rem] rounded-b-lg"
      >
        <Image
          src={item.image}
          alt={t(item.name)}
          fill
          loading={eager ? "eager" : "lazy"}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className={`object-cover transition-transform duration-700 group-hover:scale-110 ${
            unavailable ? "opacity-40 grayscale" : ""
          }`}
        />
        {unavailable && (
          <p className="absolute inset-x-0 bottom-4 mx-auto w-fit rounded-full bg-night px-4 py-1 text-sm font-semibold">
            {t("Временно нет")}
          </p>
        )}
      </div>
      <div className="flex flex-1 flex-col items-center px-3 pt-5 pb-3 text-center">
        <MenuTags tags={item.tags} />
        <h3 className="mt-2 text-2xl">{t(item.name)}</h3>
        <p className="mt-2 text-haze">{t(item.description)}</p>
        {item.composition && (
          <p className="mt-3 text-sm text-paper/80">
            <span className="text-brass">{t("Состав")}:</span>{" "}
            {t(item.composition)}
          </p>
        )}
        {!!item.allergens?.length && (
          <p className="mt-2 text-sm text-paper/80">
            <span className="text-copper">{t("Аллергены")}:</span>{" "}
            {item.allergens.map((id) => t(allergenNames[id] ?? id)).join(", ")}
          </p>
        )}
        <div className="mt-auto flex w-full items-center gap-3 pt-4">
          <span aria-hidden="true" className="h-px flex-1 bg-brass/50" />
          <p className="font-display text-xl text-brass tabular-nums">
            {formatSum(item.priceSum, locale)}
          </p>
          <span aria-hidden="true" className="h-px flex-1 bg-brass/50" />
        </div>
        {item.portion && (
          <p className="mt-1 text-sm text-haze">
            {formatPortion(item.portion, t)}
          </p>
        )}
        <button
          type="button"
          onClick={onOpen}
          aria-label={`${t("Подробнее")}: ${t(item.name)}`}
          className="mt-3 rounded-full border border-brass px-6 py-2 font-semibold transition-colors hover:bg-brass hover:text-night"
        >
          {t("Подробнее")}
        </button>
      </div>
    </motion.li>
  );
}
