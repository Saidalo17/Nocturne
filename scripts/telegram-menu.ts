// Ставит в боте кнопку, открывающую мини-приложение.
// Запуск: npm run tg:menu -- https://ваш-сайт
import { config } from "dotenv";

config({ path: [".env.local", ".env"], quiet: true });

async function main() {
  const site = process.argv[2];
  const token = process.env.TELEGRAM_BOT_TOKEN;
  if (!token) throw new Error("Нет TELEGRAM_BOT_TOKEN в .env.local");
  if (!site?.startsWith("https://")) {
    throw new Error("Укажите адрес сайта, начинающийся с https://");
  }
  const url = new URL("/tg", site).href;
  const response = await fetch(
    `https://api.telegram.org/bot${token}/setChatMenuButton`,
    {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        menu_button: {
          type: "web_app",
          text: "Открыть",
          web_app: { url },
        },
      }),
    },
  );
  const result = await response.json();
  if (!result.ok) throw new Error(result.description);
  console.log("Кнопка меню ведёт на", url);
}

main().catch((error: Error) => {
  console.error(error.message);
  process.exitCode = 1;
});
