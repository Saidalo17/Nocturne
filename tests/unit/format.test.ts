import { createHmac } from "node:crypto";
import { describe, expect, it } from "vitest";
import { formatPhone, formatSum, isFullPhone } from "@/lib/format";
import { parseRequest } from "@/lib/requests";
import { telegramUser } from "@/lib/telegram";

describe("форматы Узбекистана", () => {
  it("цены в сумах", () => {
    expect(formatSum(85000).replace(/\s/g, " ")).toBe("85 000 сум");
    expect(formatSum(1500000).replace(/\s/g, " ")).toBe("1 500 000 сум");
  });

  it("номера +998", () => {
    expect(formatPhone("901234567")).toBe("+998 90 123-45-67");
    expect(formatPhone("+998901234567")).toBe("+998 90 123-45-67");
    expect(isFullPhone("+998 90 123")).toBe(false);
  });
});

describe("заявки гостей", () => {
  const base = { name: "Али", phone: "+998 90 123-45-67" };

  it("собирает бронь", () => {
    const booking = parseRequest({
      ...base,
      kind: "BOOKING",
      date: "2026-12-20",
      time: "20:00",
      guests: "2",
      table: 3,
    });
    expect(booking).toMatchObject({
      phone: "+998901234567",
      text: "Дата: 20.12.2026 в 20:00\nСтол 3, гостей: 2",
    });
  });

  it("отклоняет неполный номер и пустое сообщение", () => {
    expect(parseRequest({ ...base, phone: "123", kind: "FEEDBACK" })).toContain(
      "+998",
    );
    expect(parseRequest({ ...base, kind: "FEEDBACK", text: " " })).toBe(
      "Напишите сообщение.",
    );
  });
});

describe("подпись Telegram", () => {
  const token = "123:test";
  const sign = (authDate: number) => {
    const user = JSON.stringify({ username: "guest" });
    const secret = createHmac("sha256", "WebAppData").update(token).digest();
    const hash = createHmac("sha256", secret)
      .update(`auth_date=${authDate}\nuser=${user}`)
      .digest("hex");
    return new URLSearchParams({
      auth_date: String(authDate),
      user,
      hash,
    }).toString();
  };
  const now = Math.floor(Date.now() / 1000);

  it("принимает настоящую", () => {
    expect(telegramUser(sign(now), token)).toBe("@guest");
  });

  it("отклоняет чужую и устаревшую", () => {
    expect(telegramUser(sign(now), "456:other")).toBeNull();
    expect(telegramUser(sign(now - 2 * 86400), token)).toBeNull();
  });
});
