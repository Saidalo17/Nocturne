// Фото, загруженные из админки. Лежат в базе: у Vercel нет своего диска.
import { getDb } from "./db";
import { FormError } from "./form";

const MAX_BYTES = 3 * 1024 * 1024;

/** Тип по первым байтам файла: имени и заголовку от браузера не доверяем. */
export function imageType(bytes: Uint8Array): string | null {
  const starts = (...head: number[]) =>
    head.every((byte, index) => bytes[index] === byte);
  if (starts(0xff, 0xd8, 0xff)) return "image/jpeg";
  if (starts(0x89, 0x50, 0x4e, 0x47)) return "image/png";
  const webp = String.fromCharCode(...bytes.slice(8, 12)) === "WEBP";
  return starts(0x52, 0x49, 0x46, 0x46) && webp ? "image/webp" : null;
}

/**
 * Путь к фото из формы: загруженный файл важнее, иначе то, что в поле.
 */
export async function formImage(data: FormData, name: string): Promise<string> {
  const file = data.get(`${name}__file`);
  if (!(file instanceof File) || file.size === 0) {
    return String(data.get(name) ?? "").trim();
  }
  if (file.size > MAX_BYTES) throw new FormError("Фото больше 3 МБ.");
  const bytes = new Uint8Array(await file.arrayBuffer());
  const type = imageType(bytes);
  if (!type) throw new FormError("Нужно фото JPG, PNG или WebP.");
  const db = getDb();
  if (!db) throw new FormError("База данных не подключена.");
  const { id } = await db.image.create({
    data: { type, data: bytes },
    select: { id: true },
  });
  return `/api/images/${id}`;
}
