const NBSP = " ";

/** 85000 -> "85 000 сум" */
export function formatSum(amount: number): string {
  const digits = Math.round(amount)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, NBSP);
  return `${digits}${NBSP}сум`;
}

/** Оставляет до 9 цифр номера после кода страны 998. */
function localDigits(input: string): string {
  const digits = input.replace(/\D/g, "");
  return (digits.startsWith("998") ? digits.slice(3) : digits).slice(0, 9);
}

/** "901234567" -> "+998 90 123-45-67"; работает и для неполного ввода. */
export function formatPhone(input: string): string {
  const d = localDigits(input);
  let result = "+998";
  if (d.length > 0) result += ` ${d.slice(0, 2)}`;
  if (d.length > 2) result += ` ${d.slice(2, 5)}`;
  if (d.length > 5) result += `-${d.slice(5, 7)}`;
  if (d.length > 7) result += `-${d.slice(7, 9)}`;
  return result;
}

export function isFullPhone(input: string): boolean {
  return localDigits(input).length === 9;
}

const eventDate = new Intl.DateTimeFormat("ru-RU", {
  weekday: "long",
  day: "numeric",
  month: "long",
  timeZone: "Asia/Tashkent",
});

const eventTime = new Intl.DateTimeFormat("ru-RU", {
  hour: "2-digit",
  minute: "2-digit",
  timeZone: "Asia/Tashkent",
});

export function formatEventDate(iso: string): { date: string; time: string } {
  const value = new Date(iso);
  return { date: eventDate.format(value), time: eventTime.format(value) };
}
