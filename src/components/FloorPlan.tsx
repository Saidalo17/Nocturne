"use client";

import { tables } from "@/data/demo";

type Props = { selected: number | null; onSelect: (id: number) => void };

/** Схема зала: сцена сверху, бар снизу, столики можно выбирать. */
export function FloorPlan({ selected, onSelect }: Props) {
  return (
    <div
      role="group"
      aria-label="Схема зала"
      className="relative aspect-4/3 w-full rounded-xl border border-brass/50 bg-night/70"
    >
      <div className="absolute inset-x-[22%] top-0 rounded-b-full border border-t-0 border-brass bg-velvet pt-2 pb-5 text-center font-display text-lg">
        Сцена
      </div>
      <div className="absolute inset-x-[30%] bottom-3 rounded-md border border-brass/60 py-1.5 text-center text-sm text-haze">
        Бар
      </div>
      {tables.map((table) => (
        <button
          key={table.id}
          type="button"
          aria-pressed={table.id === selected}
          aria-label={`Стол ${table.id}, мест: ${table.seats}, ${table.zone}`}
          onClick={() => onSelect(table.id)}
          className={`absolute grid aspect-square -translate-1/2 place-items-center border-2 border-brass bg-stage font-semibold transition hover:scale-110 aria-pressed:scale-115 aria-pressed:bg-brass aria-pressed:text-night aria-pressed:shadow-[0_0_24px_4px_rgb(197_164_109/0.5)] ${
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
