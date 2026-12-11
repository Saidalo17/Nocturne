import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Assistant } from "@/components/Assistant";
import { Booking } from "@/components/Booking";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Motion } from "@/components/Motion";
import { initLocale } from "@/i18n/server";
import { getContacts, getEvents, getFaq } from "@/lib/content";
import { formatEventDate, formatSum } from "@/lib/format";
import { eventVisit } from "@/lib/reservations";

type Props = { params: Promise<{ lang: string; id: string }> };

export const revalidate = 60;

// Страницы собираются при первом заходе: концерты добавляют в админке.
export function generateStaticParams() {
  return [];
}

async function findEvent(id: string) {
  return (await getEvents()).find((event) => String(event.id) === id);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { t } = await initLocale(params);
  const event = await findEvent((await params).id);
  if (!event) return {};
  const title = `${t(event.title)} | Nocturne`;
  const description = t(event.description);
  return {
    title,
    description,
    openGraph: { title, description, images: [event.image] },
  };
}

export default async function EventPage({ params }: Props) {
  const { locale, t } = await initLocale(params);
  const event = await findEvent((await params).id);
  if (!event) notFound();

  const [contacts, faq] = await Promise.all([getContacts(), getFaq()]);
  const { date, time } = formatEventDate(event.startsAt, locale);

  return (
    <Motion>
      <Header />
      <main>
        <article className="mx-auto grid max-w-5xl gap-10 px-5 py-16 md:grid-cols-2">
          <div className="relative aspect-4/5 overflow-hidden rounded-t-full border border-brass/60">
            <Image
              src={event.image}
              alt={t(event.title)}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 480px"
              className="object-cover"
            />
          </div>
          <div className="self-center">
            <p className="text-brass">
              <time dateTime={event.startsAt}>
                {date}, {time}
              </time>
            </p>
            <h1 className="mt-2 text-5xl">{t(event.title)}</h1>
            <p className="mt-5 text-lg">{t(event.description)}</p>
            {event.details && (
              <p className="mt-4 whitespace-pre-line text-paper/80">
                {t(event.details)}
              </p>
            )}
            <p className="mt-6 text-xl font-semibold">
              {event.coverSum === 0
                ? t("Вход свободный")
                : t("Вход {price}", {
                    price: formatSum(event.coverSum, locale),
                  })}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href="#booking"
                className="rounded-full bg-brass px-7 py-3 font-semibold text-night"
              >
                {t("Забронировать столик")}
              </a>
              <Link href="/#events" className="text-brass underline">
                {t("Вся афиша")}
              </Link>
            </div>
          </div>
        </article>
        <Booking
          phone={contacts.phone}
          visit={{
            ...eventVisit(event.startsAt),
            note: t("Концерт «{title}», {date}", {
              title: t(event.title),
              date,
            }),
          }}
        />
      </main>
      <Footer />
      <Assistant faq={faq} />
    </Motion>
  );
}
