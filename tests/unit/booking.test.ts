import { describe, expect, it } from "vitest";
import { parseRequest } from "@/lib/requests";
import { eventVisit, slotHours, tashkentToday } from "@/lib/reservations";

const booking = {
  kind: "BOOKING",
  name: "Анна",
  phone: "+998901112233",
  date: "2099-01-15",
  time: "20:00",
  guests: 2,
  table: 3,
};

describe("бронирование", () => {
  it("занимает стол на два часа", () => {
    expect(slotHours("20:00")).toEqual([20, 21]);
  });

  it("считает дату по Ташкенту", () => {
    expect(tashkentToday(new Date("2026-12-10T20:00:00Z"))).toBe("2026-12-11");
  });

  it("подставляет дату и час концерта", () => {
    expect(eventVisit("2026-12-19T15:30:00Z")).toEqual({
      date: "2026-12-19",
      time: "20:00",
    });
  });

  it("принимает правильную заявку", () => {
    expect(parseRequest(booking)).toMatchObject({
      booking: { tableId: 3, date: "2099-01-15", time: "20:00" },
    });
  });

  it.each([
    [{ date: "2020-01-01" }, "Эта дата уже прошла."],
    [{ time: "10:00" }, "Укажите дату и время."],
    [{ table: 99 }, "Выберите столик."],
  ])("отклоняет %o", (change, error) => {
    expect(parseRequest({ ...booking, ...change })).toBe(error);
  });

  it("не сажает компанию за маленький стол", () => {
    expect(parseRequest({ ...booking, guests: 6 })).toContain("не хватит мест");
  });
});
