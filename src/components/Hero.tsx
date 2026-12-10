"use client";

import { motion } from "motion/react";
import { Strings } from "./Strings";

const letters = Array.from("Nocturne");

export function Hero() {
  return (
    <section className="relative isolate flex min-h-svh flex-col justify-center overflow-hidden pt-24 pb-12">
      <motion.div
        aria-hidden="true"
        className="absolute -top-[12vmin] -right-[18vmin] -z-10 size-[75vmin] rounded-full bg-velvet"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", damping: 18, stiffness: 70 }}
      />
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
      </div>
      <Strings />
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 md:flex-row md:items-end md:justify-between">
        <p className="max-w-md text-xl leading-relaxed text-haze">
          Джаз-бар и ресторан в Ташкенте. Живая музыка по вечерам, кухня до часу
          ночи.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href="#booking"
            className="rounded-full bg-brass px-7 py-3 font-semibold text-night transition-transform hover:-translate-y-0.5"
          >
            Забронировать стол
          </a>
          <a
            href="#events"
            className="rounded-full border border-paper/40 px-7 py-3 font-semibold transition-colors hover:border-brass"
          >
            Смотреть афишу
          </a>
        </div>
      </div>
    </section>
  );
}
