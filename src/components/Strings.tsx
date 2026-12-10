"use client";

import { animate, motion, useMotionValue, useTransform } from "motion/react";
import { useReducedMotion } from "motion/react";
import { useCallback, useEffect } from "react";

type StringProps = { y: number; thickness: number; delay: number };

/** Струна контрабаса: дрожит при загрузке и когда по ней проводят курсором. */
function BassString({ y, thickness, delay }: StringProps) {
  const bend = useMotionValue(0);
  const path = useTransform(bend, (v) => `M0 ${y} Q 600 ${y + v} 1200 ${y}`);
  const reduced = useReducedMotion();

  const pluck = useCallback(
    (wait = 0) => {
      if (reduced) return;
      bend.set(34);
      animate(bend, 0, {
        type: "spring",
        stiffness: 700,
        damping: 7,
        mass: 0.7,
        delay: wait,
      });
    },
    [bend, reduced],
  );

  useEffect(() => {
    const timer = window.setTimeout(() => pluck(), delay);
    return () => window.clearTimeout(timer);
  }, [delay, pluck]);

  return (
    <g onPointerEnter={() => pluck()}>
      <motion.path
        d={path}
        fill="none"
        stroke="var(--color-brass)"
        strokeWidth={thickness}
        vectorEffect="non-scaling-stroke"
      />
      <rect x="0" y={y - 14} width="1200" height="28" fill="transparent" />
    </g>
  );
}

export function Strings() {
  return (
    <svg
      viewBox="0 0 1200 200"
      preserveAspectRatio="none"
      className="h-40 w-full md:h-52"
      aria-hidden="true"
    >
      <BassString y={35} thickness={4} delay={500} />
      <BassString y={80} thickness={3} delay={650} />
      <BassString y={122} thickness={2} delay={800} />
      <BassString y={162} thickness={1.25} delay={950} />
    </svg>
  );
}
