// Дополняет меню в базе, не затирая то, что изменили в админке.
import { menuItems } from "../src/data/demo";
import { menuExtras } from "../src/data/menu-extras";
import { menuInfo } from "../src/data/menu-info";
import type { PrismaClient } from "../src/generated/prisma/client";

const added = ["sparkling-zero", "wine-zero"];

export async function syncMenu(db: PrismaClient): Promise<void> {
  // Разделы, появившиеся позже, добавляются в уже заполненную базу.
  for (const [position, item] of menuItems.entries()) {
    if (!added.includes(item.section)) continue;
    const exists = await db.menuItem.findFirst({ where: { name: item.name } });
    if (!exists) await db.menuItem.create({ data: { ...item, position } });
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
