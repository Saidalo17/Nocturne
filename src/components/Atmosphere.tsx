"use client";

import { useI18n } from "@/i18n/client";
import { motion } from "motion/react";
import Image from "next/image";
import { useRef, useState } from "react";
import type { gallery as defaultGallery } from "@/data/demo";
import { SectionTitle } from "./SectionTitle";

/** Фотогалерея зала. Нажатие открывает снимок крупно. */
export function Atmosphere({ gallery }: { gallery: typeof defaultGallery }) {
  const { t } = useI18n();
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState(gallery[0]);

  function open(photo: (typeof gallery)[number]) {
    setSelected(photo);
    dialog.current?.showModal();
  }

  return (
    <section id="atmosphere" className="scroll-mt-16 bg-night/70 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle
          title={t("Атмосфера")}
          lead={t(
            "Зал, сцена, свечи на столиках и вечера, которые заканчиваются позже, чем планировали.",
          )}
        />
        <ul className="mt-12 grid grid-flow-row-dense auto-rows-44 grid-cols-2 gap-4 md:auto-rows-56 md:grid-cols-4">
          {gallery.map((photo, index) => (
            <motion.li
              key={photo.image}
              className={photo.wide ? "col-span-2" : ""}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: (index % 4) * 0.1, duration: 0.6 }}
            >
              <button
                type="button"
                onClick={() => open(photo)}
                aria-label={t("Открыть фото: {name}", {
                  name: t(photo.caption),
                })}
                className="group relative block size-full overflow-hidden rounded-lg"
              >
                <Image
                  src={photo.image}
                  alt=""
                  fill
                  sizes="(max-width: 768px) 100vw, 560px"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </button>
            </motion.li>
          ))}
        </ul>
      </div>
      <dialog
        ref={dialog}
        onClick={() => dialog.current?.close()}
        aria-label={t(selected.caption)}
        className="m-auto w-[min(56rem,92vw)] rounded-xl bg-night p-3 text-paper backdrop:bg-night/90"
      >
        <div className="relative aspect-4/3">
          <Image
            src={selected.image}
            alt={t(selected.caption)}
            fill
            sizes="900px"
            className="rounded-lg object-cover"
          />
        </div>
        <div className="flex items-center justify-between gap-4 px-2 pt-3">
          <p>{t(selected.caption)}</p>
          <button type="button" className="font-semibold text-brass">
            {t("Закрыть")}
          </button>
        </div>
      </dialog>
    </section>
  );
}
