// Правила бронирования: стол занимают на два часа.
export const bookingTimes = [
  "18:00",
  "19:00",
  "20:00",
  "21:00",
  "22:00",
  "23:00",
];

const VISIT_HOURS = 2;

/** Часы, которые занимает бронь. По ним база не даёт занять стол дважды. */
export function slotHours(time: string): number[] {
  const start = Number(time.slice(0, 2));
  return Array.from({ length: VISIT_HOURS }, (_, index) => start + index);
}

/** Сегодняшняя дата в Ташкенте, ГГГГ-ММ-ДД. */
export function tashkentToday(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Tashkent",
  }).format(now);
}
