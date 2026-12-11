import { describe, expect, it } from "vitest";
import { menuItems } from "@/data/demo";
import { priceAnswer, pricesAreKnown, sumsIn } from "@/lib/assistant/prices";
import { formatSum } from "@/lib/format";

const plain = (text: string | null) => text?.replace(/\s/g, " ");

describe("цены в ответах ассистента", () => {
  it.each([
    ["Сколько стоит тирамису?", "RU", "Тирамису: 60 000 сум."],
    ["Tiramisu qancha turadi?", "UZ_LATN", "Tiramisu: 60 000 so‘m."],
    ["How much is Take Five?", "EN", "Take Five: 89 000 UZS."],
  ] as const)("берутся из меню: %s", (question, language, answer) => {
    expect(plain(priceAnswer(question, menuItems, language))).toBe(answer);
  });

  it("после изменения цены в меню называется новая", () => {
    const menu = [{ ...menuItems[0], priceSum: 130000 }];

    expect(plain(priceAnswer("цена Тартар из говядины", menu, "RU"))).toContain(
      "130 000",
    );
  });

  it("не отвечают на вопросы не о цене", () => {
    expect(priceAnswer("Тирамису с кофе?", menuItems, "RU")).toBeNull();
  });

  it("читаются в разных написаниях", () => {
    expect(sumsIn(`${formatSum(60000)} или 85 тыс. сум, 45,000 UZS`)).toEqual([
      60000, 85000, 45000,
    ]);
  });

  it("выдуманная цена отклоняется", () => {
    const data = `Тирамису: ${formatSum(60000)}`;

    expect(pricesAreKnown("Тирамису стоит 60 000 сум", data)).toBe(true);
    expect(pricesAreKnown("Тирамису стоит 40 000 сум", data)).toBe(false);
  });
});
