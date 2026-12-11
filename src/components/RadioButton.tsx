"use client";

import { useSyncExternalStore } from "react";
import { isRadioPlaying, SONG, subscribeRadio, toggleRadio } from "@/lib/radio";

export function useRadio() {
  return useSyncExternalStore(subscribeRadio, isRadioPlaying, () => false);
}

/** Кнопка музыки, всегда доступная в левом нижнем углу. */
export function RadioButton() {
  const playing = useRadio();

  return (
    <button
      type="button"
      onClick={toggleRadio}
      aria-pressed={playing}
      className="fixed bottom-3 left-3 z-40 flex items-center justify-center gap-2 rounded-full border border-brass bg-night/90 text-sm font-semibold text-brass backdrop-blur max-sm:size-11 sm:bottom-4 sm:left-4 sm:px-4 sm:py-3"
    >
      <span aria-hidden="true">{playing ? "❚❚" : "▶"}</span>
      {/* На телефоне остаётся значок, чтобы кнопка не закрывала текст. */}
      <span lang="en" className="max-sm:sr-only">
        {SONG.title}
      </span>
    </button>
  );
}
