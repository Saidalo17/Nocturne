"use client";

import { useI18n } from "@/i18n/client";
import { AnimatePresence, motion } from "motion/react";
import {
  useEffect,
  useState,
  useSyncExternalStore,
  type FormEvent,
} from "react";
import { tables } from "@/data/demo";
import { BOOK_EVENT } from "@/lib/booking";
import { formatDay, formatPhone, isFullPhone } from "@/lib/format";
import { bookingTimes, tashkentToday } from "@/lib/reservations";
import { sendRequest } from "@/lib/send-request";
import { FloorPlan } from "./FloorPlan";
import { SectionTitle } from "./SectionTitle";

type Ticket = {
  name: string;
  date: string;
  time: string;
  guests: string;
  table: number;
};

const subscribe = () => () => {};
const getToday = () => tashkentToday();

type Props = {
  phone: string;
  /** На странице концерта дата, время и повод уже заполнены. */
  visit?: { date: string; time: string; note: string };
};

export function Booking({ phone: barPhone, visit }: Props) {
  const { locale, t } = useI18n();
  // Нельзя бронировать на прошедшую дату.
  const today = useSyncExternalStore(subscribe, getToday, () => "");
  const [table, setTable] = useState<number | null>(null);
  const [phone, setPhone] = useState("+998");
  const [comment, setComment] = useState(visit?.note ?? "");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [date, setDate] = useState(visit?.date ?? "");
  const [time, setTime] = useState(visit?.time ?? "20:00");
  const [taken, setTaken] = useState({ when: "", tables: [] as number[] });
  // Увеличивается после отправки, чтобы перечитать занятость.
  const [version, setVersion] = useState(0);
  const chosen = tables.find((item) => item.id === table);
  const busy = taken.when === `${date} ${time}` ? taken.tables : [];
  const chosenBusy = table !== null && busy.includes(table);

  useEffect(() => {
    if (!date) return;
    let stale = false;
    fetch(`/api/availability?date=${date}&time=${time}`)
      .then((response) => (response.ok ? response.json() : { busy: [] }))
      .then((body: { busy: number[] }) => {
        if (!stale) setTaken({ when: `${date} ${time}`, tables: body.busy });
      })
      // Без связи схема остаётся свободной: сервер всё равно проверит.
      .catch(() => {});
    return () => {
      stale = true;
    };
  }, [date, time, version]);

  // Кнопки «Забронировать» в афише и других разделах подставляют повод.
  useEffect(() => {
    function prefill(event: Event) {
      setComment((event as CustomEvent<string>).detail);
      setTicket(null);
    }
    window.addEventListener(BOOK_EVENT, prefill);
    return () => window.removeEventListener(BOOK_EVENT, prefill);
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (table === null) return setError("Выберите столик на схеме зала.");
    if (chosenBusy) {
      return setError("Этот стол на это время уже занят. Выберите другой.");
    }
    if (!isFullPhone(phone)) {
      return setError("Введите номер полностью: +998 и ещё 9 цифр.");
    }
    const data = new FormData(event.currentTarget);
    setError("");
    setSending(true);
    const problem = await sendRequest({
      ...Object.fromEntries(data),
      kind: "BOOKING",
      table,
    });
    setSending(false);
    setVersion((value) => value + 1);
    if (problem) return setError(problem);
    setTicket({
      name: String(data.get("name")),
      date: String(data.get("date")),
      time: String(data.get("time")),
      guests: String(data.get("guests")),
      table,
    });
  }

  return (
    <section id="booking" className="deco scroll-mt-16 bg-stage/80 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle
          title={t("Бронь столика")}
          lead={t("Выберите место на схеме и расскажите, когда вас ждать.")}
        />
        <div className="mt-12 grid items-start gap-12 md:grid-cols-2">
          <div>
            <FloorPlan
              selected={chosenBusy ? null : table}
              busy={busy}
              onSelect={(id) => {
                setTable(id);
                setError("");
                setTicket(null);
              }}
            />
            <p aria-live="polite" className="mt-4 min-h-6 text-haze">
              {chosenBusy
                ? t("Этот стол на это время уже занят. Выберите другой.")
                : chosen
                  ? t("Стол {id}: мест {seats}, {zone}.", {
                      id: chosen.id,
                      seats: chosen.seats,
                      zone: t(chosen.zone),
                    })
                  : t("Столик пока не выбран.")}
            </p>
          </div>

          <AnimatePresence mode="wait">
            {ticket ? (
              <motion.div
                key="ticket"
                role="status"
                className="rounded-2xl border-2 border-brass bg-paper p-8 text-center text-night shadow-2xl"
                initial={{ opacity: 0, rotateX: -80, y: 40 }}
                animate={{ opacity: 1, rotateX: 0, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ type: "spring", damping: 14, stiffness: 90 }}
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 64 64"
                  className="mx-auto size-20 fill-none stroke-velvet stroke-3"
                >
                  <motion.circle
                    cx="32"
                    cy="32"
                    r="29"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                  />
                  <motion.path
                    d="M19 33l9 9 18-20"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: 1, duration: 0.5 }}
                  />
                </svg>
                <h3 className="mt-5 text-3xl text-velvet">
                  {t("{name}, заявка принята", { name: ticket.name })}
                </h3>
                <p className="mt-3 text-lg">
                  {t("{date} в {time}, стол {table}, гостей: {guests}", {
                    date: formatDay(new Date(ticket.date), locale),
                    time: ticket.time,
                    table: ticket.table,
                    guests: ticket.guests,
                  })}
                </p>
                <p className="mt-5 border-t border-dashed border-night/40 pt-5">
                  {t(
                    "Мы перезвоним и подтвердим бронь. Если планы изменятся, позвоните нам:",
                  )}
                </p>
                <a
                  href={`tel:${barPhone}`}
                  className="mt-4 inline-block rounded-full bg-night px-7 py-3 font-semibold text-paper"
                >
                  {formatPhone(barPhone)}
                </a>
                <button
                  type="button"
                  onClick={() => setTicket(null)}
                  className="mt-4 block w-full font-semibold underline"
                >
                  {t("Новая бронь")}
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                className="grid grid-cols-2 gap-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <label className="col-span-2 block sm:col-span-1">
                  <span className="mb-1 block">{t("Дата")}</span>
                  <input
                    name="date"
                    type="date"
                    min={today}
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="field scheme-dark"
                  />
                </label>
                <label className="block">
                  <span className="mb-1 block">{t("Время")}</span>
                  <select
                    name="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="field scheme-dark"
                  >
                    {bookingTimes.map((value) => (
                      <option key={value}>{value}</option>
                    ))}
                  </select>
                </label>
                <label className="block sm:col-span-2">
                  <span className="mb-1 block">{t("Гостей")}</span>
                  <input
                    name="guests"
                    type="number"
                    min={1}
                    max={40}
                    defaultValue={2}
                    required
                    className="field"
                  />
                </label>
                <label className="col-span-2 block sm:col-span-1">
                  <span className="mb-1 block">{t("Имя")}</span>
                  <input
                    name="name"
                    required
                    maxLength={60}
                    className="field"
                  />
                </label>
                <label className="col-span-2 block sm:col-span-1">
                  <span className="mb-1 block">{t("Телефон")}</span>
                  <input
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(formatPhone(e.target.value))}
                    className="field"
                  />
                </label>
                <label className="col-span-2 block">
                  <span className="mb-1 block">{t("Комментарий")}</span>
                  <textarea
                    name="comment"
                    rows={3}
                    maxLength={1000}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder={t("День рождения, нужен тихий угол")}
                    className="field"
                  />
                </label>
                <button
                  type="submit"
                  disabled={sending}
                  className="col-span-2 rounded-full bg-brass px-8 py-3 font-semibold text-night disabled:opacity-60"
                >
                  {t(sending ? "Отправляем…" : "Забронировать")}
                </button>
                <p role="alert" className="col-span-2 min-h-6 text-brass">
                  {t(error)}
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
