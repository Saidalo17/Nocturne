// Подключает бота к сайту: приём сообщений, команды и кнопка мини-приложения.
// Запуск: npm run tg:setup -- https://ваш-сайт
import { config } from "dotenv";
import { callTelegram, webhookSecret } from "../src/lib/telegram";

config({ path: [".env.local", ".env"], quiet: true });

async function main() {
  const site = process.argv[2]?.replace(/\/$/, "");
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) throw new Error("Нет TELEGRAM_BOT_TOKEN в .env.local");
  if (!site?.startsWith("https://")) {
    throw new Error("Укажите адрес сайта, начинающийся с https://");
  }
  const steps: [string, object][] = [
    [
      "setWebhook",
      {
        url: `${site}/api/telegram`,
        secret_token: webhookSecret(token),
        allowed_updates: ["message", "callback_query"],
      },
    ],
    [
      "setMyCommands",
      {
        commands: [
          { command: "start", description: "Начать / Boshlash / Start" },
          { command: "menu", description: "Меню / Menyu / Menu" },
          { command: "events", description: "Афиша / Afisha / Events" },
          { command: "booking", description: "Бронь / Bron / Booking" },
          { command: "language", description: "Язык / Til / Language" },
        ],
      },
    ],
    [
      "setChatMenuButton",
      {
        menu_button: {
          type: "web_app",
          text: "Открыть",
          web_app: { url: `${site}/tg` },
        },
      },
    ],
  ];
  for (const [method, body] of steps) {
    if (!(await callTelegram(method, body))) {
      throw new Error(`Не получилось: ${method}`);
    }
    console.log("Готово:", method);
  }
}

main().catch((error: Error) => {
  console.error(error.message);
  process.exitCode = 1;
});
