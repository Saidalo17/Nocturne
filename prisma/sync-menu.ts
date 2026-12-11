// Дополняет меню в базе, не затирая то, что изменили в админке.
import { menuItems } from "../src/data/demo";
import { menuExtras } from "../src/data/menu-extras";
import { menuInfo } from "../src/data/menu-info";
import type { PrismaClient } from "../src/generated/prisma/client";

// То, что появилось в меню после первого заполнения базы.
const addedSections = ["sparkling-zero", "wine-zero"];
const addedNames = ["Шоколадно-фисташковый торт"];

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
  // Старые стандартные фото заменяются новыми. Загруженные в админке остаются.
  for (const { name, image } of menuItems) {
    const file = image.split("/").pop()!.replace(".webp", "");
    await db.menuItem.updateMany({
      where: {
        name,
        image: { in: [`/menu/${file}.jpg`, `/menu/noir/${file}.webp`] },
      },
      data: { image },
    });
  }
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
