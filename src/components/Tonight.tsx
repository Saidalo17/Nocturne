"use client";

import { useI18n } from "@/i18n/client";
import { useSyncExternalStore } from "react";
import type { BarEvent, weeklyProgram } from "@/data/demo";
import { formatDay, formatEventDate } from "@/lib/format";
import { BookButton } from "./BookButton";

const dayFormat = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Tashkent",
});
const subscribe = () => () => {};
const getToday = () => dayFormat.format(new Date());

/** Программа на сегодня по ташкентскому времени. */
type Props = { events: BarEvent[]; weekly: typeof weeklyProgram };

export function Tonight({ events, weekly }: Props) {
  const { locale, t } = useI18n();
  // На сервере даты нет: страница собирается заранее, а «сегодня» у гостя своё.
  const today = useSyncExternalStore(subscribe, getToday, () => "");

  const noon = today ? new Date(`${today}T12:00:00+05:00`) : null;
  const special = events.find(
    (event) => dayFormat.format(new Date(event.startsAt)) === today,
  );
  const program = special
    ? { ...special, time: formatEventDate(special.startsAt).time }
    : noon && weekly[noon.getUTCDay()];

  return (
    <section
      id="tonight"
      aria-labelledby="tonight-title"
      className="bg-stage/70"
    >
      <div aria-hidden="true" className="bulbs" />
      <div className="mx-auto flex min-h-40 max-w-6xl flex-col gap-5 px-5 py-8 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 id="tonight-title" lang="en" className="text-2xl text-brass">
            Tonight at Nocturne
          </h2>
          <p className="mt-1 text-haze">{noon && formatDay(noon, locale)}</p>
        </div>
        {program && (
          <>
            <div className="md:max-w-md">
              <p className="font-display text-3xl">
                {program.time} · {t(program.title)}
              </p>
              <p className="mt-1 text-haze">{t(program.description)}</p>
            </div>
            <BookButton
              note={t("Сегодня: «{title}»", { title: t(program.title) })}
              label={t("Прийти сегодня")}
              className="self-start md:self-auto"
            />
          </>
        )}
      </div>
      <div aria-hidden="true" className="bulbs" />
    </section>
  );
}
