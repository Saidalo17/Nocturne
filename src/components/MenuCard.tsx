"use client";

import { useI18n } from "@/i18n/client";
import { motion } from "motion/react";
import Image from "next/image";
import type { MenuItem } from "@/data/demo";
import { allergenNames } from "@/data/menu-info";
import { formatSum } from "@/lib/format";

type Props = { item: MenuItem; index: number; eager: boolean };

/** Блюдо в золотой рамке-арке, как афиша в стиле ар-деко. */
export function MenuCard({ item, index, eager }: Props) {
  const { locale, t } = useI18n();
  return (
    <motion.li
      className="group flex flex-col rounded-t-[10rem] rounded-b-2xl border border-brass/50 bg-night/70 p-3 transition-colors hover:border-brass hover:shadow-[0_0_40px_-8px_rgb(197_164_109/0.55)]"
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: (index % 3) * 0.12, duration: 0.7 }}
    >
      <div className="relative aspect-square overflow-hidden rounded-t-[9.25rem] rounded-b-lg">
        <Image
          src={item.image}
          alt={t(item.name)}
          fill
          loading={eager ? "eager" : "lazy"}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
      </div>
      <div className="flex flex-1 flex-col items-center px-3 pt-5 pb-3 text-center">
        <h3 className="text-2xl">{t(item.name)}</h3>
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
      </div>
    </motion.li>
  );
}
