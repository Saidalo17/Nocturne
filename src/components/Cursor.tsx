"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState, useSyncExternalStore } from "react";

const QUERY = "(pointer: fine) and (prefers-reduced-motion: no-preference)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

/**
 * Золотое свечение за курсором. Над элементами с data-explore разрастается
 * в круг с надписью. Системный курсор остаётся на месте.
 */
export function Cursor() {
  const enabled = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 500, damping: 40, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 500, damping: 40, mass: 0.5 });
  const [explore, setExplore] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    function move(event: PointerEvent) {
      x.set(event.clientX);
      y.set(event.clientY);
      const target = event.target as Element;
      setExplore(Boolean(target.closest("[data-explore]")));
    }
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[70]"
      style={{ x: springX, y: springY }}
    >
      <motion.div
        lang="en"
        className="grid -translate-1/2 place-items-center rounded-full border border-brass text-xs font-semibold tracking-widest text-night uppercase shadow-[0_0_28px_8px_rgb(197_164_109/0.35)]"
        animate={{
          width: explore ? 84 : 26,
          height: explore ? 84 : 26,
          backgroundColor: explore
            ? "rgb(197 164 109 / 0.92)"
            : "rgb(197 164 109 / 0.12)",
        }}
      >
        {explore && "Explore"}
      </motion.div>
    </motion.div>
  );
}
