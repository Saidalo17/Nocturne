// Разбор формы раздела в список строк.
import { FormError } from "./form";
import { setPath, type Row, type Section } from "./sections";

type ReadImage = (data: FormData, name: string) => Promise<string>;

export async function parseSection(
  section: Section,
  data: FormData,
  readImage: ReadImage,
): Promise<Row[]> {
  const count = Math.min(Number(data.get("rows")) || 0, 100);
  const rows: Row[] = [];
  for (let index = 0; index < count; index++) {
    const row = structuredClone(section.template ?? {});
    const empty: string[] = [];
    let filled = false;
    for (const field of section.fields) {
      const key = `r${index}.${field.path}`;
      if (field.kind === "check") {
        setPath(row, field.path, data.get(key) === "on");
        continue;
      }
      const raw =
        field.kind === "image"
          ? await readImage(data, key)
          : String(data.get(key) ?? "").trim();
      if (!raw) {
        empty.push(field.label);
        continue;
      }
      filled = true;
      if (field.kind === "number") {
        const value = Number(raw);
        if (!Number.isInteger(value) || value < 0 || value > 1_000_000_000) {
          throw new FormError(`«${field.label}»: введите целое число.`);
        }
        setPath(row, field.path, value);
      } else {
        if (field.kind === "image" && !raw.startsWith("/")) {
          throw new FormError("Путь к фото должен начинаться с «/».");
        }
        setPath(row, field.path, raw.slice(0, 500));
      }
    }
    // Полностью очищенная строка удаляется, а у новой просто не заполнена.
    if (!filled && section.template) continue;
    if (empty.length) {
      throw new FormError(`Строка ${index + 1}: заполните «${empty[0]}».`);
    }
    rows.push(row);
  }
  if (rows.length === 0) throw new FormError("Нужна хотя бы одна строка.");
  return rows;
}
