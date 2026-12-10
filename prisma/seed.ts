// Переносит демо-контент в пустую базу. Существующие записи не трогает,
// чтобы повторный запуск не затёр правки из админки.
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { contacts, events, faq, menuItems, texts } from "../src/data/demo";
import { PrismaClient } from "../src/generated/prisma/client";

const db = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

async function main() {
  if ((await db.menuItem.count()) === 0) {
    await db.menuItem.createMany({
      data: menuItems.map((item, position) => ({ ...item, position })),
    });
  }
  if ((await db.event.count()) === 0) {
    await db.event.createMany({
      data: events.map((event) => ({
        ...event,
        startsAt: new Date(event.startsAt),
      })),
    });
  }
  for (const [key, value] of Object.entries({ contacts, faq, texts })) {
    await db.siteContent.upsert({
      where: { key_locale: { key, locale: "RU" } },
      create: { key, value },
      update: {},
    });
  }
  console.log(
    `Готово: блюд ${await db.menuItem.count()}, концертов ${await db.event.count()}.`,
  );
}

main().finally(() => db.$disconnect());
