// Запросы к AI: сначала Gemini, при неудаче Groq. Ключи берутся из .env.

const TIMEOUT_MS = 15_000;

async function postJson(
  url: string,
  headers: Record<string, string>,
  body: object,
) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json", ...headers },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}

async function gemini(system: string, question: string): Promise<string> {
  const model = process.env.GEMINI_MODEL || "gemini-3.1-flash-lite";
  const data = await postJson(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
    { "x-goog-api-key": process.env.GEMINI_API_KEY! },
    {
      systemInstruction: { parts: [{ text: system }] },
      contents: [{ role: "user", parts: [{ text: question }] }],
      generationConfig: { maxOutputTokens: 1024 },
    },
  );
  const parts: { text?: string; thought?: boolean }[] =
    data.candidates?.[0]?.content?.parts ?? [];
  return parts
    .filter((part) => !part.thought)
    .map((part) => part.text ?? "")
    .join("");
}

async function groq(system: string, question: string): Promise<string> {
  const data = await postJson(
    "https://api.groq.com/openai/v1/chat/completions",
    { authorization: `Bearer ${process.env.GROQ_API_KEY}` },
    {
      model: process.env.GROQ_MODEL || "openai/gpt-oss-20b",
      messages: [
        { role: "system", content: system },
        { role: "user", content: question },
      ],
      max_completion_tokens: 1024,
    },
  );
  return data.choices?.[0]?.message?.content ?? "";
}

/** Ответ AI или null, если ни один сервис не настроен или не ответил. */
export async function askAI(
  system: string,
  question: string,
): Promise<string | null> {
  const providers = [
    { name: "Gemini", key: process.env.GEMINI_API_KEY, ask: gemini },
    { name: "Groq", key: process.env.GROQ_API_KEY, ask: groq },
  ];
  for (const provider of providers) {
    if (!provider.key) continue;
    try {
      const answer = (await provider.ask(system, question)).trim();
      if (answer) return answer;
      console.error(`${provider.name}: пустой ответ`);
    } catch (error) {
      console.error(`${provider.name}:`, (error as Error).message);
    }
  }
  return null;
}
