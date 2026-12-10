import { getDb } from "@/lib/db";
import { allowAttempt } from "@/lib/rate-limit";
import { parseRequest, requestMessage } from "@/lib/requests";
import { sendToTelegram, telegramUser } from "@/lib/telegram";

const fail = (error: string, status: number) =>
  Response.json({ error }, { status });

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for") ?? "local";
  if (!allowAttempt(`request:${ip}`, 5, 10 * 60_000)) {
    return fail("Слишком много заявок. Позвоните нам.", 429);
  }

  const parsed = parseRequest(await request.json().catch(() => null));
  if (typeof parsed === "string") return fail(parsed, 400);

  // Мини-приложение присылает подписанные данные пользователя Telegram.
  const initData = request.headers.get("x-telegram-init-data");
  if (initData) {
    const token = process.env.TELEGRAM_BOT_TOKEN;
    const user = token ? telegramUser(initData, token) : null;
    if (user === null) {
      return fail("Откройте приложение из Telegram заново.", 403);
    }
    parsed.text += `\nTelegram: ${user}`;
  }

  // Сначала база, потом Telegram: сбой бота не должен терять заявку.
  const db = getDb();
  let id: number | undefined;
  try {
    id = (await db?.feedback.create({ data: parsed }))?.id;
  } catch (error) {
    console.error("requests:", error);
  }
  const sent = await sendToTelegram(requestMessage(parsed));
  if (id && sent) {
    await db?.feedback
      .update({ where: { id }, data: { sentToTelegram: true } })
      .catch((error) => console.error("requests:", error));
  }
  if (!id && !sent) {
    return fail("Не получилось отправить. Позвоните нам.", 503);
  }
  return Response.json({ ok: true });
}
