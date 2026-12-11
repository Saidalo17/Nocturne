"use client";

import { useEffect, useRef, useState } from "react";
import { toggleRadio } from "@/lib/radio";
import { useRadio } from "./RadioButton";

const FILE = "/music/spill-your-time.mp3";

/** Плеер любимого трека. Появляется, когда файл с музыкой лежит на сайте. */
export function TrackPlayer() {
  const audio = useRef<HTMLAudioElement>(null);
  const radio = useRadio();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    fetch(FILE, { method: "HEAD" })
      .then((response) => setReady(response.ok))
      .catch(() => {});
  }, []);

  // Радио и трек не должны играть одновременно.
  useEffect(() => {
    if (radio) audio.current?.pause();
  }, [radio]);

  if (!ready) return null;

  return (
    <figure className="mx-auto mt-10 max-w-80 border-y border-brass/40 py-5 text-center">
      <figcaption lang="en" className="font-display text-2xl text-brass">
        Spill Your Time
      </figcaption>
      <audio
        ref={audio}
        src={FILE}
        controls
        preload="none"
        aria-label="Spill Your Time"
        onPlay={() => {
          if (radio) toggleRadio();
        }}
        className="mt-3 w-full scheme-dark"
      />
    </figure>
  );
}
