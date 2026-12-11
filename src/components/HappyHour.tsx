"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/client";
import { isHappyHour } from "@/lib/happy-hour";

type Props = { from: string; to: string; text: string };

/** Предложение по времени. Пока оно действует, это отмечено отдельно. */
export function HappyHour({ from, to, text }: Props) {
  const { t } = useI18n();
  const [active, setActive] = useState(false);

  useEffect(() => {
    const check = () => setActive(isHappyHour(from, to, new Date()));
    // Первая проверка после отрисовки: сервер не знает, который час у гостя.
    const first = setTimeout(check, 0);
    const timer = setInterval(check, 60_000);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
    };
  }, [from, to]);

  return (
    <aside
      aria-label="Happy Hour"
      className="mx-auto mt-8 max-w-2xl rounded-2xl border border-copper bg-velvet/60 px-6 py-5 text-center"
    >
      <p className="font-display text-2xl text-brass">Happy Hour</p>
      <p className="mt-1 text-lg">{t(text)}</p>
      <p className="mt-1 text-haze">
        {t("Каждый день с {from} до {to}", { from, to })}
      </p>
      {active && (
        <p className="mt-2 font-semibold text-neon">{t("Сейчас действует")}</p>
      )}
    </aside>
  );
}
