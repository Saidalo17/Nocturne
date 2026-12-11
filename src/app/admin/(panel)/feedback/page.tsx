import Link from "next/link";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { requireAdmin } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { formatPhone } from "@/lib/format";
import {
  deleteFeedback,
  resendFeedback,
  setBookingStatus,
} from "../../feedback-actions";

const date = new Intl.DateTimeFormat("ru-RU", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Tashkent",
});

const statuses = {
  NEW: "ждёт подтверждения",
  CONFIRMED: "подтверждена",
  CANCELLED: "отменена, стол свободен",
};

const filters = [
  { value: undefined, label: "Все" },
  { value: "BOOKING", label: "Брони" },
  { value: "FEEDBACK", label: "Сообщения" },
] as const;

export default async function FeedbackPage({
  searchParams,
}: {
  searchParams: Promise<{ kind?: string }>;
}) {
  await requireAdmin();
  const db = getDb();
  if (!db) return null;

  const { kind } = await searchParams;
  const current = filters.find((item) => item.value === kind)?.value;
  const items = await db.feedback.findMany({
    where: { kind: current },
    orderBy: { createdAt: "desc" },
    take: 100,
    include: { booking: true },
  });

  return (
    <>
      <h1 className="text-4xl">Заявки с сайта</h1>
      <p className="mt-4 flex gap-5">
        {filters.map((filter) => (
          <Link
            key={filter.label}
            href={filter.value ? `?kind=${filter.value}` : "/admin/feedback"}
            aria-current={filter.value === current ? "page" : undefined}
            className="text-brass aria-[current=page]:underline"
          >
            {filter.label}
          </Link>
        ))}
      </p>
      <ul className="mt-6">
        {items.map((item) => (
          <li key={item.id} className="border-b border-brass/30 py-4">
            <p className="text-lg">
              {item.kind === "BOOKING" ? "Бронь" : "Сообщение"}: {item.name},{" "}
              <a href={`tel:${item.phone}`} className="text-brass underline">
                {formatPhone(item.phone)}
              </a>
            </p>
            <p className="mt-1 whitespace-pre-line">{item.text}</p>
            <p className="mt-1 text-sm text-haze">
              {date.format(item.createdAt)} ·{" "}
              {item.sentToTelegram
                ? "отправлено в Telegram"
                : "в Telegram не дошло"}
            </p>
            {item.booking && (
              <div className="mt-2 flex flex-wrap items-center gap-4">
                <span>Бронь {statuses[item.booking.status]}</span>
                {item.booking.status === "NEW" && (
                  <form
                    action={setBookingStatus.bind(
                      null,
                      item.booking.id,
                      "CONFIRMED",
                    )}
                  >
                    <button type="submit" className="text-brass underline">
                      Подтвердить
                    </button>
                  </form>
                )}
                {item.booking.status !== "CANCELLED" && (
                  <form
                    action={setBookingStatus.bind(
                      null,
                      item.booking.id,
                      "CANCELLED",
                    )}
                  >
                    <button type="submit" className="text-brass underline">
                      Отменить бронь
                    </button>
                  </form>
                )}
              </div>
            )}
            {!item.sentToTelegram && (
              <form action={resendFeedback.bind(null, item.id)}>
                <button type="submit" className="mt-2 text-brass underline">
                  Отправить в Telegram
                </button>
              </form>
            )}
            <DeleteButton
              action={deleteFeedback.bind(null, item.id)}
              what={item.name}
            />
          </li>
        ))}
        {items.length === 0 && <li className="text-haze">Заявок пока нет.</li>}
      </ul>
    </>
  );
}
