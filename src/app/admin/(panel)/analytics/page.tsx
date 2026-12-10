import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { getDb } from "@/lib/db";

type Row = { message: string; count: number };

function Top({ title, rows }: { title: string; rows: Row[] }) {
  return (
    <div className="mt-10">
      <h2 className="mb-3 text-2xl">{title}</h2>
      <ol>
        {rows.map((row) => (
          <li
            key={row.message}
            className="flex justify-between gap-4 border-b border-brass/30 py-2"
          >
            <span>{row.message}</span>
            <span className="shrink-0 text-brass">{row.count}</span>
          </li>
        ))}
        {rows.length === 0 && <li className="text-haze">Пока пусто.</li>}
      </ol>
    </div>
  );
}

/** Считает одинаковые сообщения без учёта регистра. */
function top(messages: string[], limit = 10): Row[] {
  const counts = new Map<string, number>();
  for (const message of messages) {
    const key = message.trim().toLowerCase();
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return [...counts]
    .map(([message, count]) => ({ message, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
}

export default async function AnalyticsPage() {
  await requireAdmin();
  const db = getDb();
  if (!db) return null;

  const [rows, pending] = await Promise.all([
    // Для небольшого бара хватает последних двух тысяч сообщений.
    db.knowledgeBaseAnalytics.findMany({
      orderBy: { createdAt: "desc" },
      take: 2000,
      select: { message: true, matchType: true },
    }),
    db.knowledgeBaseEntry.count({ where: { status: "PENDING" } }),
  ]);
  const unanswered = rows.filter((row) => row.matchType === "NONE");
  const ai = rows.filter((row) => row.matchType === "AI");
  const fromBase = rows.length - unanswered.length - ai.length;
  // Короткие сообщения мимо базы обычно приветствия, которых в ней не хватает.
  const shortMisses = [...unanswered, ...ai].filter(
    (row) => row.message.trim().split(/\s+/).length <= 3,
  );

  return (
    <>
      <h1 className="text-4xl">Аналитика</h1>
      <dl className="mt-8 grid gap-4 sm:grid-cols-4">
        {[
          ["Ответов из базы", fromBase],
          ["Ответов от AI", ai.length],
          ["Без ответа", unanswered.length],
          ["Ждут проверки", pending],
        ].map(([label, value]) => (
          <div
            key={label}
            className="rounded-xl border border-brass/50 bg-stage p-5"
          >
            <dt className="text-haze">{label}</dt>
            <dd className="font-display text-4xl text-brass">{value}</dd>
          </div>
        ))}
      </dl>
      {pending > 0 && (
        <p className="mt-4">
          <Link
            href="/admin/knowledge-base?status=PENDING"
            className="text-brass underline"
          >
            Проверить ответы AI
          </Link>
        </p>
      )}
      <Top
        title="Популярные вопросы"
        rows={top(rows.map((row) => row.message))}
      />
      <Top
        title="Остались без ответа"
        rows={top(unanswered.map((row) => row.message))}
      />
      <Top
        title="Чаще всего уходят к AI"
        rows={top(ai.map((row) => row.message))}
      />
      <Top
        title="Нераспознанные приветствия и короткие фразы"
        rows={top(shortMisses.map((row) => row.message))}
      />
    </>
  );
}
