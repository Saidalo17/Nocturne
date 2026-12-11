// Дополняет меню в базе, не затирая то, что изменили в админке.
import { menuItems } from "../src/data/demo";
import { menuExtras } from "../src/data/menu-extras";
import { menuInfo } from "../src/data/menu-info";
import type { PrismaClient } from "../src/generated/prisma/client";

// То, что появилось в меню после первого заполнения базы.
const addedSections = ["sparkling-zero", "wine-zero"];
const addedNames = ["Шоколадно-фисташковый торт"];

// Где лежали прежние стандартные фото. Этих файлов в проекте больше нет.
function oldPaths(image: string): string[] {
  const file = image.split("/").pop()!.replace(".webp", "");
  return [
    `/menu/${file}.jpg`,
    `/menu/noir/${file}.webp`,
    `/menu/dark/${file}.webp`,
  ];
}

// Старые стандартные фото заменяются новыми. Загруженные в админке остаются.
async function replaceOldPhotos(db: PrismaClient): Promise<void> {
  const renamed = new Map<string, string>();
  for (const { image } of menuItems) {
    const old = oldPaths(image);
    for (const path of old) renamed.set(path, image);
    await db.menuItem.updateMany({
      where: { image: { in: old } },
      data: { image },
    });
  }
  // Коктейли и секретное меню из админки хранят пути внутри JSON.
  for (const { key, locale, value } of await db.siteContent.findMany()) {
    const before = JSON.stringify(value);
    const after = before.replace(
      /\/menu\/[a-z0-9/-]+\.(?:jpg|webp)/g,
      (path) => renamed.get(path) ?? path,
    );
    if (after === before) continue;
    await db.siteContent.update({
      where: { key_locale: { key, locale } },
      data: { value: JSON.parse(after) },
    });
  }
}

export async function syncMenu(db: PrismaClient): Promise<void> {
  for (const [position, item] of menuItems.entries()) {
    if (
      !addedSections.includes(item.section) &&
      !addedNames.includes(item.name)
    ) {
      continue;
    }
    const exists = await db.menuItem.findFirst({ where: { name: item.name } });
    if (!exists) await db.menuItem.create({ data: { ...item, position } });
  }
  await replaceOldPhotos(db);
  // Подробности дописываются только туда, где их ещё никто не заполнил.
  for (const [name, info] of Object.entries(menuInfo)) {
    await db.menuItem.updateMany({
      where: { name, composition: "", allergens: { isEmpty: true } },
      data: info,
    });
  }
  for (const [name, extra] of Object.entries(menuExtras)) {
    await db.menuItem.updateMany({
      where: { name, portion: "" },
      data: extra,
    });
  }
}
