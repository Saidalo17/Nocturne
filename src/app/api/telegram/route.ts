import { handleUpdate, type Update } from "@/lib/bot/handle";
import { webhookSecret } from "@/lib/telegram";

export async function POST(request: Request) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const secret = request.headers.get("x-telegram-bot-api-secret-token");
  if (!token || secret !== webhookSecret(token)) {
    return new Response(null, { status: 403 });
  }

  const update = (await request.json().catch(() => null)) as Update | null;
  try {
    if (update) await handleUpdate(update, new URL(request.url).origin);
  } catch (error) {
    // Отвечаем 200 в любом случае, иначе Telegram будет слать то же снова.
    console.error("telegram:", error);
  }
  return new Response(null, { status: 200 });
}
