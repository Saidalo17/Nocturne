"use client";

import { motion } from "motion/react";

type Props = { title: string; lead?: string };

const draw = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: { pathLength: 1, opacity: 1 },
};

/** Заголовок раздела с золотой линией ар-деко, которая прорисовывается. */
export function SectionTitle({ title, lead }: Props) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 240 24"
        className="mb-5 h-6 w-60 fill-none stroke-brass"
      >
        {[
          "M104 12H0",
          "M136 12h104",
          "M120 1l11 11-11 11-11-11z",
          "M120 7l5 5-5 5-5-5z",
          "M96 6H40",
          "M144 18h56",
        ].map((d) => (
          <motion.path
            key={d}
            d={d}
            variants={draw}
            transition={{ duration: 1.1, ease: "easeInOut" }}
          />
        ))}
      </svg>
      <motion.h2
        className="text-[clamp(1.8rem,9vw,3rem)] md:text-6xl"
        variants={{
          hidden: { opacity: 0, y: 28 },
          visible: { opacity: 1, y: 0 },
        }}
        transition={{ duration: 0.7 }}
      >
        {title}
      </motion.h2>
      {lead && (
        <motion.p
          className="mt-5 max-w-prose text-lg leading-relaxed opacity-80"
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 0.85, y: 0 },
          }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          {lead}
        </motion.p>
      )}
    </motion.div>
  );
}
