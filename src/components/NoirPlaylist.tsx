"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/i18n/client";
import { toggleRadio } from "@/lib/radio";
import { useRadio } from "./RadioButton";

const VIDEO =
  "https://www.youtube-nocookie.com/embed/Ln9WaL0HXHc?autoplay=1&rel=0";
const SPOTIFY = "https://open.spotify.com/playlist/7qQKMWOGstOYIxZ3BtVQbL";

/**
 * Плейлист нуарного джаза. Плеер YouTube загружается только по кнопке,
 * чтобы не замедлять меню и не обращаться к чужому сайту без спроса.
 */
export function NoirPlaylist() {
  const { t } = useI18n();
  const radio = useRadio();
  const [open, setOpen] = useState(false);
  const [radioBefore, setRadioBefore] = useState(radio);

  // Включили радио — плейлист закрывается, чтобы музыка не смешивалась.
  if (radio !== radioBefore) {
    setRadioBefore(radio);
    if (radio) setOpen(false);
  }

  useEffect(() => {
    if (open && radio) toggleRadio();
    // Только в момент открытия: дальше за радио следит проверка выше.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  return (
    <section
      aria-labelledby="noir-title"
      className="mx-auto max-w-3xl px-5 pb-10 text-center"
    >
      <div className="border-y border-brass/40 py-8">
        <h2 id="noir-title" lang="en" className="text-3xl md:text-4xl">
          1940&rsquo;s Noir Jazz
        </h2>
        <p className="mt-3 text-haze">
          {t("Музыка к ужину, как в чёрно-белом кино.")}
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            className="rounded-full bg-brass px-6 py-3 font-semibold text-night"
          >
            <span aria-hidden="true">{open ? "❚❚ " : "▶ "}</span>
            {t(open ? "Выключить плейлист" : "Включить плейлист")}
          </button>
          <a
            href={SPOTIFY}
            target="_blank"
            rel="noreferrer"
            className="border-b border-brass/60 py-1 text-sm font-semibold text-brass"
          >
            Spotify ↗
          </a>
        </div>
        {open && (
          <iframe
            src={VIDEO}
            title="1940's Noir Jazz"
            allow="autoplay; encrypted-media; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="mt-6 aspect-video w-full border border-brass/50"
          />
        )}
      </div>
    </section>
  );
}
