"use client";

import { useI18n } from "@/i18n/client";
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import {
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
  type MouseEvent,
  type PointerEvent,
  type Ref,
} from "react";
import { playString } from "@/lib/pluck";

const HEIGHT = 200;

// Строй контрабаса (ми, ля, ре, соль) на октаву выше, чтобы было слышно
// и на динамиках ноутбука. Чем толще струна, тем ниже нота.
const strings = [
  { y: 35, thickness: 4, frequency: 82.41 },
  { y: 80, thickness: 3, frequency: 110 },
  { y: 122, thickness: 2, frequency: 146.83 },
  { y: 162, thickness: 1.25, frequency: 196 },
];

type Handle = { vibrate: () => void };

type StringProps = {
  y: number;
  thickness: number;
  delay: number;
  ref: Ref<Handle>;
};

/** Струна контрабаса: дрожит при загрузке и когда по ней проводят. */
function BassString({ y, thickness, delay, ref }: StringProps) {
  const bend = useMotionValue(0);
  const path = useTransform(bend, (v) => `M0 ${y} Q 600 ${y + v} 1200 ${y}`);
  const reduced = useReducedMotion();

  const vibrate = useCallback(() => {
    if (reduced) return;
    bend.set(34);
    animate(bend, 0, {
      type: "spring",
      stiffness: 700,
      damping: 7,
      mass: 0.7,
    });
  }, [bend, reduced]);

  useImperativeHandle(ref, () => ({ vibrate }), [vibrate]);

  useEffect(() => {
    const timer = window.setTimeout(vibrate, delay);
    return () => window.clearTimeout(timer);
  }, [delay, vibrate]);

  return (
    <motion.path
      d={path}
      fill="none"
      stroke="var(--color-brass)"
      strokeWidth={thickness}
      vectorEffect="non-scaling-stroke"
    />
  );
}

export function Strings() {
  const { t } = useI18n();
  const handles = useRef<(Handle | null)[]>([]);
  const lastY = useRef<number | null>(null);
  const [soundOn, setSoundOn] = useState(false);

  /** Высота указателя в координатах рисунка. */
  function position(event: MouseEvent<SVGSVGElement>): number {
    const box = event.currentTarget.getBoundingClientRect();
    return ((event.clientY - box.top) / box.height) * HEIGHT;
  }

  function pluck(index: number) {
    handles.current[index]?.vibrate();
    if (playString(strings[index].frequency)) setSoundOn(true);
  }

  // Сравниваем с прошлой позицией, чтобы быстрое движение не «перепрыгнуло»
  // струну.
  function handleMove(event: PointerEvent<SVGSVGElement>) {
    const current = position(event);
    const previous = lastY.current;
    lastY.current = current;
    if (previous === null) return;
    strings.forEach(({ y }, index) => {
      if (previous < y !== current < y) pluck(index);
    });
  }

  /** Клик или касание играет ближайшую струну. */
  function handleClick(event: MouseEvent<SVGSVGElement>) {
    const at = position(event);
    const distances = strings.map(({ y }) => Math.abs(y - at));
    pluck(distances.indexOf(Math.min(...distances)));
  }

  return (
    <div>
      <svg
        viewBox={`0 0 1200 ${HEIGHT}`}
        preserveAspectRatio="none"
        className="h-40 w-full cursor-pointer touch-pan-y md:h-52"
        aria-hidden="true"
        data-testid="strings"
        onPointerEnter={(e) => (lastY.current = position(e))}
        onPointerMove={handleMove}
        onPointerLeave={(e) => {
          handleMove(e);
          lastY.current = null;
        }}
        onClick={handleClick}
      >
        {strings.map((item, index) => (
          <BassString
            key={item.y}
            ref={(handle) => {
              handles.current[index] = handle;
            }}
            y={item.y}
            thickness={item.thickness}
            delay={500 + index * 150}
          />
        ))}
      </svg>
      <p className="mx-auto mb-4 w-full max-w-6xl px-5 text-right text-sm text-haze">
        {t(
          soundOn
            ? "Проведите по струнам"
            : "Нажмите на струну, чтобы включить звук",
        )}
      </p>
    </div>
  );
}
