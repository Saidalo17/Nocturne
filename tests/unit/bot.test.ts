import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { handleUpdate } from "@/lib/bot/handle";
import { botTexts, chooseLanguage } from "@/lib/bot/texts";

type Call = { method: string; body: Record<string, unknown> };
const calls: Call[] = [];
const site = "https://example.test";

const message = (text: string, id = 1) => ({
  message: { chat: { id, type: "private" }, text },
});
const press = (data: string, id = 1) => ({
  callback_query: {
    id: "q",
    data,
    message: { chat: { id, type: "private" } },
  },
});
const sent = () => calls.filter((call) => call.method === "sendMessage");

describe("бот", () => {
  beforeEach(() => {
    calls.length = 0;
    vi.stubEnv("DATABASE_URL", "");
    vi.stubEnv("TELEGRAM_BOT_TOKEN", "123:test");
    vi.stubEnv("GEMINI_API_KEY", "");
    vi.stubEnv("GROQ_API_KEY", "");
    vi.stubGlobal("fetch", async (url: string, init: { body: string }) => {
      calls.push({
        method: url.split("/").pop()!,
        body: JSON.parse(init.body),
      });
      return new Response("{}");
    });
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("на /start предлагает три языка", async () => {
    await handleUpdate(message("/start"), site);
    expect(sent()[0].body.text).toBe(chooseLanguage);
    expect(JSON.stringify(sent()[0].body)).toContain("lang:en");
  });

  it.each(["ru", "uz", "en"] as const)(
    "после выбора языка %s показывает разделы",
    async (locale) => {
      await handleUpdate(press(`lang:${locale}`), site);
      expect(sent()[0].body.text).toBe(botTexts[locale].welcome);
      expect(JSON.stringify(sent()[0].body)).toContain(
        botTexts[locale].buttons.menu,
      );
      expect(sent()[1].body.text).toBe(botTexts[locale].faq);
      expect(JSON.stringify(sent()[1].body)).toContain("faq:0");
    },
  );

  it("показывает раздел меню на выбранном языке", async () => {
    await handleUpdate(press("menu:kitchen"), site);
    expect(sent()[0].body.text).toContain("Стейк рибай");
  });

  it("даёт кнопку брони, открывающую мини-приложение", async () => {
    await handleUpdate(message(botTexts.en.buttons.booking), site);
    expect(JSON.stringify(sent()[0].body)).toContain(`${site}/tg?lang=`);
  });

  it.each([
    ["где вы находитесь", "Тараса Шевченко"],
    ["where are you located", "Taras Shevchenko Street"],
    ["manzilingiz qayerda", "Toshkentda"],
  ])("отвечает на вопрос «%s»", async (question, expected) => {
    await handleUpdate(message(question, 2), site);
    expect(sent()[0].body.text).toContain(expected);
  });

  it("молчит в группах", async () => {
    await handleUpdate(
      { message: { chat: { id: 3, type: "group" }, text: "привет" } },
      site,
    );
    expect(calls).toEqual([]);
  });
});
