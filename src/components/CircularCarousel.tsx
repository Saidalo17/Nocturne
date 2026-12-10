"use client";

import { useI18n } from "@/i18n/client";
import { useAnimationFrame, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useRef, type PointerEvent } from "react";

type CircularCarouselProps = {
  items: { src: string; alt: string }[];
  cardWidth?: number;
  gap?: number;
  /** Наклон кольца в градусах. */
  tilt?: number;
  perspective?: number;
  /** Скорость вращения, градусов в секунду. */
  speed?: number;
  direction?: "left" | "right";
  /** Насколько долго кольцо крутится по инерции после броска, от 0 до 1. */
  momentum?: number;
  /** Насколько темнеют дальние карточки, от 0 до 1. */
  depthFade?: number;
  cornerRadius?: number;
};

/**
 * Фотографии по кругу в 3D. Крутится сам, останавливается под курсором,
 * тянется мышью или пальцем, по клику выводит карточку вперёд.
 */
export function CircularCarousel({
  items,
  cardWidth = 220,
  gap = 25,
  tilt = -5,
  perspective = 2500,
  speed = 14,
  direction = "left",
  momentum = 0.6,
  depthFade = 0.55,
  cornerRadius = 12,
}: CircularCarouselProps) {
  const { t } = useI18n();
  const ring = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const angle = useRef(0);
  const velocity = useRef(0);
  const target = useRef<number | null>(null);
  const hovered = useRef(false);
  const drag = useRef<{ x: number; moved: number; card: number } | null>(null);
  const reduced = useReducedMotion();

  const step = 360 / items.length;
  const radius = (items.length * (cardWidth + gap)) / (2 * Math.PI);

  useAnimationFrame((_, delta) => {
    const seconds = Math.min(delta, 50) / 1000;
    if (!drag.current) {
      if (target.current !== null) {
        angle.current += (target.current - angle.current) * 0.08;
        if (Math.abs(target.current - angle.current) < 0.1) {
          target.current = null;
        }
      } else if (Math.abs(velocity.current) > 1) {
        angle.current += velocity.current * seconds;
        velocity.current *= Math.pow(momentum, seconds * 4);
      } else if (!hovered.current && !reduced) {
        angle.current += (direction === "left" ? -speed : speed) * seconds;
      }
    }

    if (!ring.current) return;
    ring.current.style.transform = `translateZ(${-radius}px) rotateX(${tilt}deg) rotateY(${angle.current}deg)`;
    cards.current.forEach((card, index) => {
      if (!card) return;
      // 1 — карточка прямо перед зрителем, -1 — на дальней стороне.
      const facing = Math.cos(((index * step + angle.current) * Math.PI) / 180);
      card.style.filter = `brightness(${1 - (depthFade * (1 - facing)) / 1.4})`;
    });
  });

  function handleDown(event: PointerEvent<HTMLDivElement>) {
    const card = (event.target as HTMLElement).closest("[data-card]");
    drag.current = {
      x: event.clientX,
      moved: 0,
      card: card ? Number(card.getAttribute("data-card")) : -1,
    };
    velocity.current = 0;
    target.current = null;
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function handleMove(event: PointerEvent<HTMLDivElement>) {
    if (!drag.current) return;
    const dx = event.clientX - drag.current.x;
    drag.current.x = event.clientX;
    drag.current.moved += Math.abs(dx);
    const degrees = (dx / radius) * (180 / Math.PI);
    angle.current += degrees;
    velocity.current = degrees * 60;
  }

  function handleUp() {
    const state = drag.current;
    drag.current = null;
    // Почти без движения — это клик: разворачиваем карточку к зрителю.
    if (state && state.moved < 5 && state.card >= 0) {
      const wanted = -state.card * step;
      const turns = Math.round((angle.current - wanted) / 360);
      target.current = wanted + turns * 360;
      velocity.current = 0;
    }
  }

  return (
    <div
      role="group"
      aria-label={t("Фотографии блюд и напитков")}
      className="relative flex size-full cursor-grab touch-pan-y items-center justify-center overflow-hidden select-none active:cursor-grabbing"
      style={{ perspective }}
      onPointerEnter={() => (hovered.current = true)}
      onPointerLeave={() => (hovered.current = false)}
      onPointerDown={handleDown}
      onPointerMove={handleMove}
      onPointerUp={handleUp}
      onPointerCancel={() => (drag.current = null)}
    >
      <div
        ref={ring}
        className="relative aspect-square transform-3d max-sm:scale-75"
        style={{ width: cardWidth }}
      >
        {items.map((item, index) => (
          <div
            key={item.src}
            data-card={index}
            ref={(element) => {
              cards.current[index] = element;
            }}
            className="absolute inset-0 overflow-hidden"
            style={{
              borderRadius: cornerRadius,
              transform: `rotateY(${index * step}deg) translateZ(${radius}px)`,
            }}
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes={`${cardWidth}px`}
              loading="eager"
              draggable={false}
              className="object-cover"
            />
          </div>
        ))}
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,var(--color-night),transparent_18%,transparent_82%,var(--color-night))]"
      />
    </div>
  );
}
