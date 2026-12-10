"use client";

import { motion } from "motion/react";

export function About() {
  return (
    <section
      id="about"
      className="deco mx-auto grid max-w-6xl scroll-mt-20 items-center gap-12 px-5 py-24 md:grid-cols-2"
    >
      <div>
        <h2 className="text-5xl md:text-6xl">О нас</h2>
        <p className="mt-6 max-w-prose text-lg leading-relaxed text-haze">
          Небольшой зал, сцена в двух шагах от столиков и бармены, которые
          знают, когда говорить тише. Музыканты начинают в восемь вечера, а
          после полуночи сцена открыта для джема.
        </p>
      </div>
      {/* Пластинка крутится медленно: 33 оборота были бы слишком навязчивы. */}
      <motion.div
        aria-hidden="true"
        className="mx-auto aspect-square w-full max-w-sm rounded-full"
        style={{
          background:
            "radial-gradient(circle, var(--color-night) 0 2%, var(--color-brass) 2.5% 17%, transparent 17.5%), repeating-radial-gradient(circle, #031611 0 3px, #14352c 4px 5px)",
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 14, ease: "linear", repeat: Infinity }}
      >
        <div className="relative top-[41%] mx-auto w-fit font-display text-night">
          Nocturne
        </div>
      </motion.div>
    </section>
  );
}
