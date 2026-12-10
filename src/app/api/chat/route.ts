import { answerMessage } from "@/lib/assistant/answer";
import { allowAttempt } from "@/lib/rate-limit";

const MAX_LENGTH = 500;

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for") ?? "local";
  if (!allowAttempt(`chat:${ip}`, 15, 60_000)) {
    return Response.json(
      { error: "Слишком много сообщений. Подождите минуту." },
      { status: 429 },
    );
  }

  const body: unknown = await request.json().catch(() => null);
  const raw = (body as { message?: unknown } | null)?.message;
  const message = typeof raw === "string" ? raw.trim() : "";
  if (!message || message.length > MAX_LENGTH) {
    return Response.json(
      { error: `Напишите сообщение до ${MAX_LENGTH} символов.` },
      { status: 400 },
    );
  }

  try {
    const { text } = await answerMessage(message);
    return Response.json({ reply: text });
  } catch (error) {
    console.error("chat:", error);
    return Response.json(
      { error: "Не получилось ответить. Попробуйте ещё раз." },
      { status: 500 },
    );
  }
}
