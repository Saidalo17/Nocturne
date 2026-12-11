"use client";

import { useI18n } from "@/i18n/client";
import { motion, useReducedMotion } from "motion/react";
import { getImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";
import { NeonSign } from "./NeonSign";

const letters = Array.from("Nocturne");

export function Hero({ text }: { text: string }) {
  const { t } = useI18n();
  const video = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();
  const [playing, setPlaying] = useState(false);

  // Видео грузится после самой страницы, а до этого видна картина.
  // Тем, кто отключил анимации или экономит трафик, она и остаётся.
  useEffect(() => {
    const element = video.current;
    if (!element) return;
    const { connection } = navigator as { connection?: { saveData?: boolean } };
    if (reduced || connection?.saveData) {
      element.pause();
      return;
    }
    const start = () => {
      if (!element.getAttribute("src")) element.src = "/video/hero.mp4";
      // Браузер может запретить автозапуск: тогда остаётся картина.
      element.play().catch(() => {});
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, [reduced]);

  // Широкому экрану нужна горизонтальная картина, телефону вертикальная.
  const picture = { alt: "", sizes: "100vw", quality: 75 };
  const wide = getImageProps({
    ...picture,
    src: "/art/saxophonist.webp",
    width: 1280,
    height: 853,
  }).props;
  const tall = getImageProps({
    ...picture,
    src: "/art/rooftop.webp",
    width: 585,
    height: 1280,
  }).props;

  return (
    <section className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden pt-24 pb-16">
      <picture>
        <source
          media="(min-width: 768px)"
          srcSet={wide.srcSet}
          sizes={wide.sizes}
        />
        <img
          {...tall}
          alt=""
          loading="eager"
          fetchPriority="high"
          className="absolute inset-0 -z-20 size-full object-cover object-[50%_30%] md:object-top"
        />
      </picture>
      <video
        ref={video}
        aria-hidden="true"
        className={`absolute inset-0 -z-20 size-full object-cover transition-opacity duration-1000 ${
          playing ? "" : "opacity-0"
        }`}
        preload="none"
        muted
        loop
        playsInline
        onPlaying={() => setPlaying(true)}
      />
      {/* Затемнение только внизу, под названием и кнопками. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,var(--color-night)_3%,rgb(16_13_13/0.8)_28%,rgb(16_13_13/0.1)_58%,transparent)]"
      />
      <div className="absolute top-32 right-[10vw] sm:top-40">
        <NeonSign />
      </div>
      <div className="mx-auto w-full max-w-6xl px-5">
        <h1
          aria-label="Nocturne"
          className="font-display text-[clamp(4rem,17vw,13rem)] leading-none"
        >
          {letters.map((letter, index) => (
            <motion.span
              key={index}
              aria-hidden="true"
              className="inline-block"
              initial={{ opacity: 0, y: 60, rotate: 8 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ delay: index * 0.07, type: "spring", damping: 14 }}
            >
              {letter}
            </motion.span>
          ))}
        </h1>
        <div className="mt-6 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p className="max-w-md text-xl leading-relaxed">{t(text)}</p>
          <div className="flex flex-wrap gap-3">
            <a
              href="#booking"
              className="rounded-full bg-brass px-7 py-3 font-semibold text-night transition-transform hover:-translate-y-0.5"
            >
              {t("Забронировать стол")}
            </a>
            <a
              href="#events"
              className="rounded-full border border-brass px-7 py-3 font-semibold transition-colors hover:border-brass"
            >
              {t("Смотреть афишу")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
