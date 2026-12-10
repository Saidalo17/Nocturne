"use client";

import { useSyncExternalStore } from "react";
import { weeklyProgram, type BarEvent } from "@/data/demo";
import { formatEventDate } from "@/lib/format";
import { BookButton } from "./BookButton";

const dayFormat = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Tashkent",
});
const labelFormat = new Intl.DateTimeFormat("ru-RU", {
  weekday: "long",
  day: "numeric",
  month: "long",
  timeZone: "Asia/Tashkent",
});

const subscribe = () => () => {};
const getToday = () => dayFormat.format(new Date());

/** Программа на сегодня по ташкентскому времени. */
export function Tonight({ events }: { events: BarEvent[] }) {
  // На сервере даты нет: страница собирается заранее, а «сегодня» у гостя своё.
  const today = useSyncExternalStore(subscribe, getToday, () => "");

  const noon = today ? new Date(`${today}T12:00:00+05:00`) : null;
  const special = events.find(
    (event) => dayFormat.format(new Date(event.startsAt)) === today,
  );
  const program = special
    ? { ...special, time: formatEventDate(special.startsAt).time }
    : noon && weeklyProgram[noon.getUTCDay()];

  return (
    <section
      id="tonight"
      aria-labelledby="tonight-title"
      className="bg-stage/90"
    >
      <div aria-hidden="true" className="bulbs" />
      <div className="mx-auto flex min-h-40 max-w-6xl flex-col gap-5 px-5 py-8 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 id="tonight-title" lang="en" className="text-2xl text-brass">
            Tonight at Nocturne
          </h2>
          <p className="mt-1 text-haze">{noon && labelFormat.format(noon)}</p>
        </div>
        {program && (
          <>
            <div className="md:max-w-md">
              <p className="font-display text-3xl">
                {program.time} · {program.title}
              </p>
              <p className="mt-1 text-haze">{program.description}</p>
            </div>
            <BookButton
              note={`Сегодня: «${program.title}»`}
              label="Прийти сегодня"
              className="self-start md:self-auto"
            />
          </>
        )}
      </div>
      <div aria-hidden="true" className="bulbs" />
    </section>
  );
}
