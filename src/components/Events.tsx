import Image from "next/image";
import { events } from "@/data/demo";
import { formatEventDate, formatSum } from "@/lib/format";
import { BookButton } from "./BookButton";
import { SectionTitle } from "./SectionTitle";

export function Events() {
  return (
    <section id="events" className="deco scroll-mt-16 bg-velvet/85 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle title="Афиша" lead="Ближайшие живые выступления." />
        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {events.map((event) => {
            const { date, time } = formatEventDate(event.startsAt);
            return (
              <li key={event.startsAt} className="flex flex-col">
                <div
                  data-explore
                  className="group relative aspect-4/5 overflow-hidden rounded-t-full border border-brass/60"
                >
                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 270px"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <p className="mt-4 text-sm text-brass">
                  <time dateTime={event.startsAt}>
                    {date}, {time}
                  </time>
                </p>
                <h3 className="mt-1 text-2xl">{event.title}</h3>
                <p className="mt-2 text-paper/80">{event.description}</p>
                <p className="mt-3 mb-4 font-semibold">
                  {event.coverSum === 0
                    ? "Вход свободный"
                    : `Вход ${formatSum(event.coverSum)}`}
                </p>
                <BookButton
                  note={`Концерт «${event.title}», ${date}`}
                  label="Забронировать столик"
                  className="mt-auto"
                />
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
