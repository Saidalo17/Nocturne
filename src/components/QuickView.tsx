"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import type { MenuItem } from "@/data/demo";
import { allergenNames } from "@/data/menu-info";
import { useI18n } from "@/i18n/client";
import { formatSum } from "@/lib/format";
import { formatPortion } from "@/lib/menu-search";
import { MenuTags } from "./MenuTags";

type Props = {
  item: MenuItem;
  /** Напиток, который шеф советует, если он есть в меню. */
  pairing?: MenuItem;
  onSelect: (name: string) => void;
  onClose: () => void;
};

/** Окно с большим фото и всеми подробностями о блюде. */
export function QuickView({ item, pairing, onSelect, onClose }: Props) {
  const { locale, t } = useI18n();
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = dialog.current;
    if (element && !element.open) element.showModal();
  }, []);

  // После перехода к напитку окно открывается с начала.
  useEffect(() => {
    dialog.current?.scrollTo(0, 0);
  }, [item.name]);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="quick-view-title"
      onClose={onClose}
      // Щелчок по затемнению вокруг окна закрывает его.
      onClick={(event) => {
        if (event.target === dialog.current) dialog.current.close();
      }}
      className="quick-view m-auto max-h-[90svh] w-[min(60rem,calc(100%-2rem))] overflow-y-auto overscroll-contain border border-brass/60 bg-night text-paper backdrop:bg-black/85"
    >
      <div className="grid md:grid-cols-2">
        <div className="relative aspect-square md:aspect-auto md:min-h-[30rem]">
          <Image
            src={item.image}
            alt={t(item.name)}
            fill
            sizes="(min-width: 768px) 28rem, 100vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col items-start gap-3 p-6 md:p-9">
          <div className="flex w-full items-start justify-between gap-4">
            <h2 id="quick-view-title" className="text-3xl">
              {t(item.name)}
            </h2>
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              aria-label={t("Закрыть")}
              className="size-10 shrink-0 rounded-full border border-brass text-xl"
            >
              ×
            </button>
          </div>
          <MenuTags tags={item.tags} />
          <p className="text-haze">{t(item.description)}</p>
          <p className="font-display text-2xl text-brass tabular-nums">
            {formatSum(item.priceSum, locale)}
          </p>
          {item.isAvailable === false && (
            <p className="font-semibold text-copper">{t("Временно нет")}</p>
          )}
          {item.portion && (
            <p>
              <span className="text-brass">{t("Порция")}:</span>{" "}
              {formatPortion(item.portion, t)}
            </p>
          )}
          {item.composition && (
            <p>
              <span className="text-brass">{t("Состав")}:</span>{" "}
              {t(item.composition)}
            </p>
          )}
          {!!item.allergens?.length && (
            <p>
              <span className="text-copper">{t("Аллергены")}:</span>{" "}
              {item.allergens
                .map((id) => t(allergenNames[id] ?? id))
                .join(", ")}
            </p>
          )}
          {pairing && (
            <div className="w-full border-t border-brass/40 pt-3">
              <p className="text-sm text-haze">{t("Шеф советует к этому")}</p>
              <button
                type="button"
                onClick={() => onSelect(pairing.name)}
                className="mt-2 flex w-full items-center gap-3 text-left hover:text-brass"
              >
                <Image
                  src={pairing.image}
                  alt=""
                  width={56}
                  height={56}
                  className="size-14 rounded-lg object-cover"
                />
                <span className="flex-1 font-semibold">{t(pairing.name)}</span>
                <span className="tabular-nums">
                  {formatSum(pairing.priceSum, locale)}
                </span>
              </button>
            </div>
          )}
          <Link
            href="/#booking"
            className="mt-2 rounded-full bg-brass px-6 py-3 font-semibold text-night"
          >
            {t("Забронировать стол")}
          </Link>
        </div>
      </div>
    </dialog>
  );
}
