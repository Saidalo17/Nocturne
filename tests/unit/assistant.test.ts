import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { answerMessage } from "@/lib/assistant/answer";

const db = vi.hoisted(() => ({
  knowledgeBaseEntry: { findFirst: vi.fn(), create: vi.fn() },
  knowledgeBaseAnalytics: { create: vi.fn() },
}));

vi.mock("@/lib/db", () => ({ getDb: () => db }));
vi.mock("@/lib/content", () => ({ getMenuItems: async () => [] }));
vi.mock("@/lib/kb/store", () => ({ publishedEntries: async () => [] }));
vi.mock("@/lib/assistant/prompt", () => ({ buildPrompt: async () => "" }));

const reply = (body: object, status = 200) =>
  new Response(JSON.stringify(body), { status });

describe("вопрос, которого нет в базе", () => {
  beforeEach(() => {
    vi.stubEnv("GEMINI_API_KEY", "test");
    vi.stubEnv("GROQ_API_KEY", "test");
    db.knowledgeBaseEntry.create.mockResolvedValue({ id: 7 });
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
    vi.clearAllMocks();
  });

  it("уходит в AI, а ответ сохраняется без публикации", async () => {
    vi.stubGlobal("fetch", async () =>
      reply({ candidates: [{ content: { parts: [{ text: "Ответ AI" }] } }] }),
    );

    expect(await answerMessage("Есть ли парковка?")).toEqual({
      text: "Ответ AI",
      source: "ai",
    });
    expect(db.knowledgeBaseEntry.create).toHaveBeenCalledWith({
      data: expect.objectContaining({ status: "PENDING", source: "AI" }),
    });
  });

  it("берёт Groq, если Gemini недоступен", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    vi.stubGlobal("fetch", async (url: string) =>
      url.includes("groq")
        ? reply({ choices: [{ message: { content: "Ответ Groq" } }] })
        : reply({}, 503),
    );

    expect((await answerMessage("Есть ли парковка?")).text).toBe("Ответ Groq");
  });
});
