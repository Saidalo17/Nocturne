"use client";

import { useEffect, useRef, useState } from "react";

/** 3D-рояль. Three.js загружается, только когда гость подходит к разделу. */
export function Piano() {
  const ref = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;
    let cleanup: (() => void) | undefined;
    let cancelled = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        import("@/lib/piano")
          .then(({ mountPiano }) => {
            if (!cancelled) cleanup = mountPiano(container);
          })
          .catch(() => setFailed(true));
      },
      { rootMargin: "400px" },
    );
    observer.observe(container);

    return () => {
      cancelled = true;
      observer.disconnect();
      cleanup?.();
    };
  }, []);

  return (
    <figure>
      <div
        ref={ref}
        role="img"
        aria-label="Рояль на сцене Nocturne"
        className="mx-auto aspect-square w-full max-w-xl"
      />
      <figcaption className="text-center text-haze">
        {failed
          ? "Не удалось показать 3D-рояль в этом браузере."
          : "Нажмите на клавишу, чтобы услышать ноту."}
      </figcaption>
    </figure>
  );
}
