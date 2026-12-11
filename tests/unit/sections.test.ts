import { describe, expect, it } from "vitest";
import { imageType } from "@/lib/images";
import { parseSection } from "@/lib/section-form";
import { getPath, sections, type Section } from "@/lib/sections";

const noImage = async (data: FormData, name: string) =>
  String(data.get(name) ?? "");

/** Заполняет форму так же, как страница админки. */
function form(section: Section, rows: object[]) {
  const data = new FormData();
  data.set("rows", String(rows.length + 1));
  rows.forEach((row, index) => {
    for (const field of section.fields) {
      const value = getPath(row, field.path);
      if (field.kind === "check") {
        if (value) data.set(`r${index}.${field.path}`, "on");
      } else data.set(`r${index}.${field.path}`, String(value));
    }
  });
  return data;
}

describe("разделы в админке", () => {
  it.each(Object.entries(sections))(
    "%s сохраняется без потерь",
    async (_key, section: Section) => {
      const data = form(section, section.defaults);
      if (!section.template) data.set("rows", String(section.defaults.length));

      expect(await parseSection(section, data, noImage)).toEqual(
        section.defaults,
      );
    },
  );

  it("не принимает строку, заполненную наполовину", async () => {
    const data = new FormData();
    data.set("rows", "1");
    data.set("r0.title", "Только название");

    await expect(
      parseSection(sections.playlist, data, noImage),
    ).rejects.toThrow("Исполнитель");
  });

  it("узнаёт фото по содержимому, а не по имени", () => {
    expect(imageType(new Uint8Array([0xff, 0xd8, 0xff, 0xe0]))).toBe(
      "image/jpeg",
    );
    expect(imageType(new TextEncoder().encode("<svg onload=x>"))).toBeNull();
  });
});
