import { events } from "@/data/demo";
import { formatEventDate, formatSum } from "@/lib/format";
import { SectionTitle } from "./SectionTitle";

export function Events() {
  return (
    <section id="events" className="deco scroll-mt-16 bg-velvet/85 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle title="Афиша" />
        <ol className="mt-10">
          {events.map((event) => {
            const { date, time } = formatEventDate(event.startsAt);
            return (
              <li
                key={event.startsAt}
                className="grid gap-2 border-t border-paper/25 py-7 md:grid-cols-[14rem_1fr_auto] md:gap-8"
              >
                <p className="text-paper">
                  <time dateTime={event.startsAt}>
                    {date}, {time}
                  </time>
                </p>
                <div>
                  <h3 className="text-3xl">{event.title}</h3>
                  <p className="mt-2 text-paper/80">{event.description}</p>
                </div>
                <p className="font-semibold">
                  {event.coverSum === 0
                    ? "Вход свободный"
                    : `Вход ${formatSum(event.coverSum)}`}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
