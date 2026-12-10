"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { FormError, text } from "@/lib/form";
import type { FormState } from "./form-state";

export async function saveMessage(
  id: number,
  _state: FormState,
  data: FormData,
): Promise<FormState> {
  await requireAdmin();
  try {
    await getDb()?.knowledgeBaseAnalytics.update({
      where: { id },
      data: { message: text(data, "message", "Сообщение", 500) },
    });
  } catch (error) {
    if (error instanceof FormError) return { error: error.message };
    throw error;
  }
  revalidatePath("/admin/messages");
  return { message: "Сохранено." };
}

export async function deleteMessage(id: number): Promise<void> {
  await requireAdmin();
  await getDb()?.knowledgeBaseAnalytics.delete({ where: { id } });
  revalidatePath("/admin/messages");
}
