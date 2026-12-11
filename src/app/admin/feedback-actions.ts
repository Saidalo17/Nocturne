"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { requestMessage } from "@/lib/requests";
import { sendToTelegram } from "@/lib/telegram";

export async function resendFeedback(id: number): Promise<void> {
  await requireAdmin();
  const db = getDb();
  const item = await db?.feedback.findUnique({ where: { id } });
  if (item && (await sendToTelegram(requestMessage(item)))) {
    await db?.feedback.update({
      where: { id },
      data: { sentToTelegram: true },
    });
  }
  revalidatePath("/admin/feedback");
}

/** Отмена освобождает стол: его часы снова можно бронировать. */
export async function setBookingStatus(
  id: number,
  status: "CONFIRMED" | "CANCELLED",
): Promise<void> {
  await requireAdmin();
  await getDb()?.booking.update({
    where: { id },
    data: {
      status,
      ...(status === "CANCELLED" && { slots: { deleteMany: {} } }),
    },
  });
  revalidatePath("/admin/feedback");
}

export async function deleteFeedback(id: number): Promise<void> {
  await requireAdmin();
  await getDb()?.feedback.delete({ where: { id } });
  revalidatePath("/admin/feedback");
}
