// Переносит демо-контент в пустую базу. Существующие записи не трогает,
// чтобы повторный запуск не затёр правки из админки.
import { config } from "dotenv";
import { PrismaPg } from "@prisma/adapter-pg";
import { contacts, events, faq, menuItems, texts } from "../src/data/demo";
import { knowledge, knowledgeCategories } from "../src/data/knowledge";
import { knowledgeIntl } from "../src/data/knowledge-intl";
import { menuInfo } from "../src/data/menu-info";
import { smallTalk } from "../src/data/small-talk";
import { PrismaClient } from "../src/generated/prisma/client";
import { normalize } from "../src/lib/kb/text";

config({ path: [".env.local", ".env"], quiet: true });

const db = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

async function seedSmallTalk() {
  const category = await db.knowledgeBaseCategory.upsert({
    where: { slug: "small-talk" },
    create: { slug: "small-talk", name: "small_talk" },
    update: {},
  });
  for (const item of smallTalk) {
    const [question, ...variants] = item.phrases;
    const exists = await db.knowledgeBaseEntry.findFirst({
      where: {
        normalizedQuestion: normalize(question),
        language: item.language,
      },
    });
    if (exists) continue;
    await db.knowledgeBaseEntry.create({
      data: {
        question,
        normalizedQuestion: normalize(question),
        answer: item.answers.join("\n---\n"),
        language: item.language,
        status: "PUBLISHED",
        categoryId: category.id,
        variants: {
          create: variants.map((text) => ({
            text,
            normalizedText: normalize(text),
          })),
        },
        tags: {
          connectOrCreate: {
            where: { name: item.kind },
            create: { name: item.kind },
          },
        },
      },
    });
  }
}

/** Добавляет только те вопросы, которых в базе ещё нет. */
async function seedKnowledge() {
  for (const item of [...knowledge, ...knowledgeIntl]) {
    const normalizedQuestion = normalize(item.question);
    const exists = await db.knowledgeBaseEntry.findFirst({
      where: { normalizedQuestion, language: item.language },
    });
    if (exists) continue;

    await db.knowledgeBaseEntry.create({
      data: {
        question: item.question,
        normalizedQuestion,
        answer: item.answer,
        language: item.language,
        status: "PUBLISHED",
        category: {
          connectOrCreate: {
            where: { slug: item.category },
            create: {
              slug: item.category,
              name: knowledgeCategories[item.category],
            },
          },
        },
        variants: {
          create: item.variants.map((text) => ({
            text,
            normalizedText: normalize(text),
          })),
        },
        keywords: { create: item.keywords.map((value) => ({ value })) },
        tags: {
          connectOrCreate: item.tags.map((name) => ({
            where: { name },
            create: { name },
          })),
        },
      },
    });
  }
}

async function main() {
  await seedSmallTalk();
  await seedKnowledge();
  if ((await db.menuItem.count()) === 0) {
    await db.menuItem.createMany({
      data: menuItems.map((item, position) => ({ ...item, position })),
    });
  }
  // Состав и аллергены дописываются только туда, где их ещё никто не заполнил.
  for (const [name, info] of Object.entries(menuInfo)) {
    await db.menuItem.updateMany({
      where: { name, composition: "", allergens: { isEmpty: true } },
      data: info,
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
