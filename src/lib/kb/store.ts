import type { PrismaClient } from "@/generated/prisma/client";
import type { SearchEntry } from "./search";

/** Только опубликованные записи: черновики и ответы «на проверке» не выдаются. */
export async function publishedEntries(
  db: PrismaClient,
): Promise<SearchEntry[]> {
  const rows = await db.knowledgeBaseEntry.findMany({
    where: { status: "PUBLISHED" },
    include: { variants: true, keywords: true, tags: true, category: true },
  });
  return rows.map((row) => ({
    id: row.id,
    question: row.question,
    answer: row.answer,
    language: row.language,
    variants: row.variants.map((item) => item.text),
    keywords: row.keywords.map((item) => item.value),
    tags: row.tags.map((item) => item.name),
    category: row.category?.name ?? null,
  }));
}
