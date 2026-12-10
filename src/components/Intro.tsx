"use client";

import { useI18n } from "@/i18n/client";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState, useSyncExternalStore } from "react";

const KEY = "nocturne:entered";
const lines = ["The night is young.", "The jazz is alive."];

const subscribe = () => () => {};
// Заставка не нужна, если гостя ведут сразу к разделу (?to= из бота).
const wasEntered = () =>
  sessionStorage.getItem(KEY) === "1" ||
  new URLSearchParams(window.location.search).has("to");

/**
 * Заставка при первом заходе: фраза на чёрном, затем сквозь неё проступает
 * видео сцены и появляется кнопка входа. Повторно в той же вкладке не видна.
 */
export function Intro() {
  const { t } = useI18n();
  const seen = useSyncExternalStore(subscribe, wasEntered, () => false);
  const [entered, setEntered] = useState(false);
  const visible = !seen && !entered;

  useEffect(() => {
    if (!visible) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [visible]);

  function enter() {
    sessionStorage.setItem(KEY, "1");
    setEntered(true);
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={t("Вход на сайт Nocturne")}
          className="fixed inset-0 z-[60]"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9 }}
          onKeyDown={(e) => e.key === "Escape" && enter()}
        >
          <div aria-hidden="true" className="absolute inset-0 bg-night" />
          <motion.video
            aria-hidden="true"
            className="absolute inset-0 size-full object-cover"
            src="/video/stage.mp4"
            autoPlay
            muted
            loop
            playsInline
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            transition={{ delay: 2.4, duration: 2 }}
          />
          <p
            lang="en"
            className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center font-display text-[clamp(2.2rem,6.5vw,5.5rem)] leading-tight"
          >
            {lines.map((line, index) => (
              <motion.span
                key={line}
                initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ delay: 0.3 + index * 1.1, duration: 1.2 }}
              >
                {line}
              </motion.span>
            ))}
          </p>
          <motion.button
            type="button"
            lang="en"
            autoFocus
            onClick={enter}
            className="absolute right-6 bottom-8 rounded-full border border-brass bg-night/70 px-7 py-3 font-semibold tracking-wide text-brass uppercase transition-colors hover:bg-brass hover:text-night max-sm:left-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.6, duration: 1 }}
          >
            Enter the Experience
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
