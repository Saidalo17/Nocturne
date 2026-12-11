"use client";

import { useI18n } from "@/i18n/client";
import { motion, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import { Curtains } from "./Curtains";
import { NeonSign } from "./NeonSign";
import { Spotlight } from "./Spotlight";

const letters = Array.from("Nocturne");

export function Hero({ text }: { text: string }) {
  const { t } = useI18n();
  const video = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();

  // Видео весит несколько мегабайт, поэтому грузится после самой страницы.
  // Тем, кто отключил анимации или экономит трафик, остаётся кадр.
  useEffect(() => {
    const element = video.current;
    if (!element) return;
    const { connection } = navigator as { connection?: { saveData?: boolean } };
    if (reduced || connection?.saveData) {
      element.pause();
      return;
    }
    const start = () => {
      if (!element.getAttribute("src")) element.src = "/video/stage.mp4";
      // Браузер может запретить автозапуск: тогда остаётся кадр.
      element.play().catch(() => {});
    };
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, [reduced]);

  return (
    <section className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden pt-24 pb-16">
      <video
        ref={video}
        className="absolute inset-0 -z-20 size-full object-cover contrast-115 saturate-125"
        poster="/_next/image?url=%2Fphotos%2Fsax.jpg&w=1080&q=75"
        preload="none"
        muted
        loop
        playsInline
        aria-hidden="true"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_35%,transparent_30%,rgb(16_13_13/0.65)),linear-gradient(to_top,var(--color-night)_4%,rgb(16_13_13/0.5)_45%,rgb(104_45_50/0.25))]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="smoke smoke-stage opacity-50" />
      </div>
      <div className="absolute inset-0 -z-10">
        <Spotlight />
      </div>
      <div className="absolute inset-0 -z-10">
        <Curtains />
      </div>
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
