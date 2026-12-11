"use client";

import { useI18n } from "@/i18n/client";
import Image from "next/image";
import type { playlist as defaultPlaylist } from "@/data/demo";
import { toggleRadio } from "@/lib/radio";
import { useRadio } from "./RadioButton";
import { SectionTitle } from "./SectionTitle";
import { TrackPlayer } from "./TrackPlayer";

const spotify = (query: string) =>
  `https://open.spotify.com/search/${encodeURIComponent(query)}`;

/** Музыкальный блок: вращающаяся пластинка, плеер и плейлист заведения. */
export function JazzRadio({ playlist }: { playlist: typeof defaultPlaylist }) {
  const { t } = useI18n();
  const playing = useRadio();

  return (
    <section id="radio" className="deco scroll-mt-16 bg-stage/60 py-24">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 md:grid-cols-2">
        <div>
          <SectionTitle
            title="Jazz Radio"
            lead={t(
              "Включите фон, пока листаете сайт. Импровизация рождается прямо в браузере и не повторяется.",
            )}
          />

          <div className="relative mx-auto mt-10 aspect-square w-full max-w-80">
            <div
              aria-hidden="true"
              className="vinyl absolute inset-0 rounded-full"
              style={{ animationPlayState: playing ? "running" : "paused" }}
            >
              <div className="absolute inset-[33%] overflow-hidden rounded-full border-4 border-brass">
                <Image
                  src="/saxophone.jpg"
                  alt=""
                  fill
                  sizes="110px"
                  className="object-cover"
                />
              </div>
              <div className="absolute inset-[48.5%] rounded-full bg-paper" />
            </div>
            {/* Звукосниматель опускается на пластинку, когда играет музыка. */}
            <div
              aria-hidden="true"
              className="absolute -top-2 right-4 h-1/2 w-1.5 origin-top rounded-full bg-brass shadow-lg transition-transform duration-700"
              style={{ transform: `rotate(${playing ? 28 : -4}deg)` }}
            />
          </div>

          <button
            type="button"
            onClick={toggleRadio}
            className="mx-auto mt-8 block rounded-full bg-brass px-8 py-3 font-semibold text-night"
          >
            {t(playing ? "Поставить на паузу" : "Включить радио")}
          </button>
          <TrackPlayer />
        </div>

        <div>
          <h3 lang="en" className="text-3xl text-brass">
            Our Playlist
          </h3>
          <p className="mt-2 text-haze">
            {t("Пластинки, которые звучат у нас между выступлениями.")}
          </p>
          <ol className="mt-6">
            {playlist.map((track) => (
              <li key={track.title} className="border-t border-brass/50">
                <a
                  href={spotify(`${track.title} ${track.artist}`)}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between gap-4 py-4"
                >
                  <span>
                    <span
                      lang="en"
                      className="block font-display text-xl group-hover:text-brass"
                    >
                      {track.title}
                    </span>
                    <span lang="en" className="text-haze">
                      {track.artist}
                    </span>
                  </span>
                  <span className="shrink-0 text-sm text-brass">Spotify ↗</span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
