import { defineConfig } from "@playwright/test";

// E2E всегда идут на локальной базе (`npx prisma dev start nocturne`).
// Пустые ключи не дают тестам обращаться к AI и слать сообщения в Telegram.
const database =
  "postgres://postgres:postgres@localhost:51214/template1?sslmode=disable";

export const testPassword = "e2e-test-password";

export default defineConfig({
  testDir: "tests/e2e",
  workers: 1,
  timeout: 60_000,
  reporter: "list",
  // Используется установленный в Windows Edge, отдельный браузер не нужен.
  use: { baseURL: "http://localhost:3055", channel: "msedge" },
  webServer: {
    command:
      "npx prisma migrate deploy && npx prisma db seed && npm run build && npx next start -p 3055",
    url: "http://localhost:3055",
    timeout: 300_000,
    reuseExistingServer: false,
    env: {
      E2E: "1",
      DATABASE_URL: database,
      DIRECT_URL: database,
      ADMIN_PASSWORD: testPassword,
      SESSION_SECRET: "e2e-session-secret-not-for-production",
      GEMINI_API_KEY: "",
      GROQ_API_KEY: "",
      TELEGRAM_BOT_TOKEN: "",
      TELEGRAM_CHAT_ID: "",
    },
  },
});
