// Уведомления в бота и проверка данных мини-приложения. Только для сервера.
import { createHmac, timingSafeEqual } from "node:crypto";

const DAY_SECONDS = 24 * 60 * 60;

/** Вызывает метод Bot API. false, если не настроено или не получилось. */
export async function callTelegram(
  method: string,
  body: object,
): Promise<boolean> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) return false;
  try {
    const response = await fetch(
      `https://api.telegram.org/bot${token}/${method}`,
      {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(10_000),
      },
    );
    if (!response.ok) console.error("Telegram:", method, response.status);
    return response.ok;
  } catch (error) {
    console.error("Telegram:", method, (error as Error).message);
    return false;
  }
}

/** Отправляет сообщение владельцу. false, если не настроено или не дошло. */
export async function sendToTelegram(text: string): Promise<boolean> {
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!chatId) return false;
  return callTelegram("sendMessage", { chat_id: chatId, text });
}

/** Секрет, по которому сервер узнаёт, что сообщение прислал Telegram. */
export function webhookSecret(token: string): string {
  return createHmac("sha256", token).update("webhook").digest("hex");
}

/**
 * Проверяет подпись `initData`, которую Telegram передаёт мини-приложению.
 * Возвращает имя пользователя или null, если подпись неверна или устарела.
 * https://core.telegram.org/bots/webapps#validating-data-received-via-the-mini-app
 */
export function telegramUser(initData: string, token: string): string | null {
  const params = new URLSearchParams(initData);
  const hash = params.get("hash") ?? "";
  params.delete("hash");
  const checkString = [...params]
    .map(([key, value]) => `${key}=${value}`)
    .sort()
    .join("\n");
  const secret = createHmac("sha256", "WebAppData").update(token).digest();
  const expected = createHmac("sha256", secret).update(checkString).digest();
  const received = Buffer.from(hash, "hex");
  if (
    received.length !== expected.length ||
    !timingSafeEqual(received, expected)
  ) {
    return null;
  }
  const age = Date.now() / 1000 - Number(params.get("auth_date"));
  if (!(age < DAY_SECONDS)) return null;
  try {
    const user = JSON.parse(params.get("user") ?? "{}");
    return user.username ? `@${user.username}` : String(user.first_name ?? "");
  } catch {
    return null;
  }
}
