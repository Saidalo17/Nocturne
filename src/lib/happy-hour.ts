/** Идёт ли сейчас счастливый час по ташкентскому времени ("18:00"). */
export function isHappyHour(from: string, to: string, now: Date): boolean {
  const time = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    timeZone: "Asia/Tashkent",
  }).format(now);
  const start = from.padStart(5, "0");
  const end = to.padStart(5, "0");
  // Предложение может переходить через полночь, например с 23:00 до 01:00.
  return start <= end
    ? time >= start && time < end
    : time >= start || time < end;
}
