import { getI18n } from "@/i18n/server";
import Image from "next/image";
import Link from "next/link";
import { getEvents } from "@/lib/content";
import { formatEventDate, formatSum } from "@/lib/format";
import { BookButton } from "./BookButton";
import { SectionTitle } from "./SectionTitle";

export async function Events() {
  const { locale, t } = getI18n();
  const events = await getEvents();

  return (
    <section id="events" className="deco scroll-mt-16 bg-velvet/85 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle
          title={t("Афиша")}
          lead={t("Ближайшие живые выступления.")}
        />
        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {events.map((event) => {
            const { date, time } = formatEventDate(event.startsAt, locale);
            return (
              <li key={event.id} className="flex flex-col">
                <Link
                  href={`/events/${event.id}`}
                  tabIndex={-1}
                  aria-hidden="true"
                  className="group relative block aspect-4/5 overflow-hidden rounded-t-full border border-brass/60"
                >
                  <Image
                    src={event.image}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 270px"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </Link>
                <p className="mt-4 text-sm text-brass">
                  <time dateTime={event.startsAt}>
                    {date}, {time}
                  </time>
                </p>
                <h3 className="mt-1 text-2xl">
                  <Link
                    href={`/events/${event.id}`}
                    className="underline-offset-4 hover:underline"
                  >
                    {t(event.title)}
                  </Link>
                </h3>
                <p className="mt-2 text-paper/80">{t(event.description)}</p>
                <p className="mt-3 mb-4 font-semibold">
                  {event.coverSum === 0
                    ? t("Вход свободный")
                    : t("Вход {price}", {
                        price: formatSum(event.coverSum, locale),
                      })}
                </p>
                <BookButton
                  note={t("Концерт «{title}», {date}", {
                    title: t(event.title),
                    date,
                  })}
                  label={t("Забронировать столик")}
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
