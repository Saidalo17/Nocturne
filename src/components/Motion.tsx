"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

/** Отключает анимации тем, кто просил об этом в настройках системы. */
export function Motion({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
