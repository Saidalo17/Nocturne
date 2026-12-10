import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { translator } from "@/i18n";
import { content } from "@/i18n/content";
import { ui } from "@/i18n/ui";
import { formatEventDate, formatSum } from "@/lib/format";

function files(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return files(path);
    return path.endsWith(".tsx") ? [path] : [];
  });
}

describe("переводы", () => {
  it("есть для каждой надписи в компонентах", () => {
    const used = [...files("src/components"), ...files("src/app/[lang]")]
      .map((path) => readFileSync(path, "utf8"))
      .flatMap((source) => [...source.matchAll(/\bt\(\s*"([^"]+)"/g)])
      .map((match) => match[1])
      .filter((text) => /[а-яё]/i.test(text));

    expect(used.length).toBeGreaterThan(50);
    expect(used.filter((text) => !ui[text] && !content[text])).toEqual([]);
  });

  it("подставляют значения", () => {
    expect(translator("en")("Вход {price}", { price: "100" })).toBe(
      "Entry 100",
    );
    expect(translator("ru")("Вход {price}", { price: "100" })).toBe("Вход 100");
  });

  it("форматируют цены и даты", () => {
    expect(formatSum(85000, "uz").replace(/\s/g, " ")).toBe("85 000 so‘m");
    expect(formatEventDate("2026-12-18T20:00:00+05:00", "uz")).toEqual({
      date: "juma, 18-dekabr",
      time: "20:00",
    });
    expect(formatEventDate("2026-12-18T20:00:00+05:00", "en").date).toContain(
      "December",
    );
  });
});
