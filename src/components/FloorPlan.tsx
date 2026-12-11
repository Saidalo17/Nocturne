"use client";

import { useI18n } from "@/i18n/client";
import { tables } from "@/data/demo";

type Props = {
  selected: number | null;
  busy: number[];
  onSelect: (id: number) => void;
};

/** Схема зала: сцена сверху, бар снизу, столики можно выбирать. */
export function FloorPlan({ selected, busy, onSelect }: Props) {
  const { t } = useI18n();
  return (
    <div
      role="group"
      aria-label={t("Схема зала")}
      className="relative aspect-square w-full rounded-xl sm:aspect-4/3 border border-brass/50 bg-night/70"
    >
      <div className="absolute inset-x-[22%] top-0 rounded-b-full border border-t-0 border-brass bg-velvet pt-2 pb-5 text-center font-display text-lg">
        {t("Сцена")}
      </div>
      <div className="absolute inset-x-[30%] bottom-3 rounded-md border border-brass/60 py-1.5 text-center text-sm text-haze">
        {t("Бар")}
      </div>
      {tables.map((table) => (
        <button
          key={table.id}
          type="button"
          aria-pressed={table.id === selected}
          aria-label={
            t("Стол {id}, мест: {seats}, {zone}", {
              id: table.id,
              seats: table.seats,
              zone: t(table.zone),
            }) + (busy.includes(table.id) ? `, ${t("занят")}` : "")
          }
          disabled={busy.includes(table.id)}
          onClick={() => onSelect(table.id)}
          className={`absolute grid aspect-square -translate-1/2 place-items-center border-2 border-brass bg-stage font-semibold transition hover:scale-110 disabled:cursor-not-allowed disabled:border-dashed disabled:border-haze/50 disabled:bg-night disabled:text-haze/50 disabled:line-through disabled:hover:scale-100 aria-pressed:scale-115 aria-pressed:bg-brass aria-pressed:text-night aria-pressed:shadow-[0_0_24px_4px_rgb(197_164_109/0.5)] ${
            table.seats > 4 ? "w-[15%] rounded-xl" : "w-[11%] rounded-full"
          }`}
          style={{ left: `${table.x}%`, top: `${table.y}%` }}
        >
          {table.id}
        </button>
      ))}
    </div>
  );
}
