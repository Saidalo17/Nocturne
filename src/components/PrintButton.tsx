"use client";

/** Открывает окно печати, где меню можно сохранить как PDF. */
export function PrintButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="rounded-full bg-brass px-6 py-3 font-semibold text-night"
    >
      {label}
    </button>
  );
}
