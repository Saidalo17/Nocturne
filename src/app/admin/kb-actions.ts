"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { FormError, list, text } from "@/lib/form";
import { languageNames, normalize, type Lang } from "@/lib/kb/text";
import type { FormState } from "./form-state";

const statuses = ["DRAFT", "PENDING", "PUBLISHED"] as const;

export async function saveEntry(
  id: number | null,
  _state: FormState,
  data: FormData,
): Promise<FormState> {
  await requireAdmin();
  const db = getDb();
  if (!db) return { error: "База данных не подключена." };

  try {
    const question = text(data, "question", "Основной вопрос", 300);
    const language = String(data.get("language")) as Lang;
    const status = statuses.find((item) => item === data.get("status"));
    if (!(language in languageNames) || !status) {
      throw new FormError("Выберите язык и статус.");
    }
    const categoryName = String(data.get("category") ?? "").trim();
    const category = categoryName
      ? await db.knowledgeBaseCategory.upsert({
          where: { slug: normalize(categoryName).replace(/ /g, "-") },
          create: {
            slug: normalize(categoryName).replace(/ /g, "-"),
            name: categoryName,
          },
          update: {},
        })
      : null;

    const variants = list(data, "variants", /\n/).map((value) => ({
      text: value,
      normalizedText: normalize(value),
    }));
    const keywords = list(data, "keywords", /[,\n]/).map((value) => ({
      value: value.toLowerCase(),
    }));
    const tags = list(data, "tags", /[,\n]/).map((value) => {
      const name = value.toLowerCase();
      return { where: { name }, create: { name } };
    });
    const values = {
      question,
      normalizedQuestion: normalize(question),
      answer: text(data, "answer", "Ответ", 4000),
      language,
      status,
      categoryId: category?.id ?? null,
    };

    if (id === null) {
      await db.knowledgeBaseEntry.create({
        data: {
          ...values,
          variants: { create: variants },
          keywords: { create: keywords },
          tags: { connectOrCreate: tags },
        },
      });
    } else {
      await db.knowledgeBaseEntry.update({
        where: { id },
        data: {
          ...values,
          variants: { deleteMany: {}, create: variants },
          keywords: { deleteMany: {}, create: keywords },
          tags: { set: [], connectOrCreate: tags },
        },
      });
    }
  } catch (error) {
    if (error instanceof FormError) return { error: error.message };
    throw error;
  }

  revalidatePath("/admin/knowledge-base");
  if (id === null) redirect("/admin/knowledge-base");
  return { message: "Сохранено." };
}

export async function deleteEntry(id: number): Promise<void> {
  await requireAdmin();
  await getDb()?.knowledgeBaseEntry.delete({ where: { id } });
  revalidatePath("/admin/knowledge-base");
  redirect("/admin/knowledge-base");
}
