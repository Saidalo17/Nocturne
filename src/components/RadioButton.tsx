"use client";

import { useSyncExternalStore } from "react";
import { isRadioPlaying, subscribeRadio, toggleRadio } from "@/lib/radio";

export function useRadio() {
  return useSyncExternalStore(subscribeRadio, isRadioPlaying, () => false);
}

/** Кнопка радио, всегда доступная в левом нижнем углу. */
export function RadioButton() {
  const playing = useRadio();

  return (
    <button
      type="button"
      onClick={toggleRadio}
      aria-pressed={playing}
      className="fixed bottom-4 left-4 z-40 flex items-center gap-2 rounded-full border border-brass bg-night/90 px-4 py-3 text-sm font-semibold text-brass backdrop-blur"
    >
      <span aria-hidden="true">{playing ? "❚❚" : "▶"}</span>
      <span lang="en">Jazz Radio</span>
    </button>
  );
}
