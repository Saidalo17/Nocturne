// Разбор заявок с сайта: бронь столика и обратная связь.
import { formatPhone, isFullPhone } from "./format";

export type GuestRequest = {
  kind: "BOOKING" | "FEEDBACK";
  name: string;
  phone: string;
  text: string;
};

function field(body: Record<string, unknown>, name: string, max: number) {
  const value = body[name];
  return typeof value === "string" || typeof value === "number"
    ? String(value).trim().slice(0, max)
    : "";
}

/** Возвращает заявку или текст ошибки для гостя. */
export function parseRequest(input: unknown): GuestRequest | string {
  const body = (input ?? {}) as Record<string, unknown>;
  const name = field(body, "name", 60);
  const rawPhone = field(body, "phone", 30);
  if (!name) return "Укажите имя.";
  if (!isFullPhone(rawPhone)) {
    return "Введите номер полностью: +998 и ещё 9 цифр.";
  }
  const phone = formatPhone(rawPhone).replace(/[^+\d]/g, "");

  if (body.kind === "BOOKING") {
    const date = field(body, "date", 10);
    const time = field(body, "time", 5);
    const guests = Number(field(body, "guests", 3));
    const table = Number(field(body, "table", 3));
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d{2}:\d{2}$/.test(time)) {
      return "Укажите дату и время.";
    }
    if (!Number.isInteger(guests) || guests < 1 || guests > 40) {
      return "Гостей может быть от 1 до 40.";
    }
    if (!Number.isInteger(table) || table < 1) return "Выберите столик.";
    const comment = field(body, "comment", 1000);
    const text = [
      `Дата: ${date.split("-").reverse().join(".")} в ${time}`,
      `Стол ${table}, гостей: ${guests}`,
      comment && `Комментарий: ${comment}`,
    ]
      .filter(Boolean)
      .join("\n");
    return { kind: "BOOKING", name, phone, text };
  }

  if (body.kind === "FEEDBACK") {
    const text = field(body, "text", 1000);
    if (!text) return "Напишите сообщение.";
    return { kind: "FEEDBACK", name, phone, text };
  }
  return "Неизвестный тип заявки.";
}

export function requestMessage(request: GuestRequest): string {
  const title =
    request.kind === "BOOKING" ? "Новая бронь" : "Сообщение с сайта";
  return `${title}\n${request.name}, ${formatPhone(request.phone)}\n${request.text}`;
}
