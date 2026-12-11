import { describe, expect, it } from "vitest";
import { menuItems } from "@/data/demo";
import { menuExtras } from "@/data/menu-extras";
import { menuInfo } from "@/data/menu-info";
import { translator } from "@/i18n";
import { isHappyHour } from "@/lib/happy-hour";
import { filterMenu, formatPortion } from "@/lib/menu-search";

const items = menuItems.map((item) => ({
  ...item,
  ...menuInfo[item.name],
  ...menuExtras[item.name],
}));
const ru = translator("ru");
const names = (query: string, tag = "", t = ru) =>
  filterMenu(items, query, tag, t).map((item) => item.name);

describe("поиск по меню", () => {
  it("ищет по названию, ингредиенту и разделу", () => {
    expect(names("тирамису")).toEqual(["Тирамису"]);
    expect(names("маскарпоне")).toContain("Тирамису");
    expect(names("безалкогольное игристое")).toHaveLength(4);
  });

  it("ищет на языке гостя", () => {
    expect(names("lamb", "", translator("en"))).toContain("Каре ягнёнка");
  });

  it("фильтрует по метке", () => {
    expect(names("", "vegetarian")).toContain("Салат с бурратой");
    expect(names("", "vegetarian")).not.toContain("Стейк рибай");
  });

  it("у каждой позиции есть порция, а совет шефа есть в меню", () => {
    for (const item of items) {
      expect(item.portion, item.name).toBeTruthy();
      if (item.pairing) {
        expect(menuItems.map((other) => other.name)).toContain(item.pairing);
      }
    }
  });

  it("переводит единицы порции", () => {
    expect(formatPortion("180 г", translator("en"))).toBe("180 g");
    expect(formatPortion("3 × 40 мл", translator("uz"))).toBe("3 × 40 ml");
  });
});

describe("happy hour", () => {
  // 18:30 в Ташкенте — это 13:30 по Гринвичу.
  const evening = new Date("2026-12-11T13:30:00Z");

  it("считает по ташкентскому времени", () => {
    expect(isHappyHour("18:00", "20:00", evening)).toBe(true);
    expect(isHappyHour("19:00", "20:00", evening)).toBe(false);
  });

  it("работает через полночь", () => {
    const night = new Date("2026-12-11T19:30:00Z");
    expect(isHappyHour("23:00", "01:00", night)).toBe(true);
  });
});
