import Link from "next/link";
import { ActionForm } from "@/components/admin/ActionForm";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { TextArea } from "@/components/admin/Field";
import { requireAdmin } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { matchNames } from "@/lib/kb/match-names";
import { deleteMessage, saveMessage } from "../../message-actions";

const PAGE_SIZE = 30;

const date = new Intl.DateTimeFormat("ru-RU", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Tashkent",
});

export default async function MessagesPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  await requireAdmin();
  const db = getDb();
  if (!db) return null;

  const page = Math.max(1, Math.floor(Number((await searchParams).page)) || 1);
  const [messages, total] = await Promise.all([
    db.knowledgeBaseAnalytics.findMany({
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * PAGE_SIZE,
      take: PAGE_SIZE,
      include: { entry: true },
    }),
    db.knowledgeBaseAnalytics.count(),
  ]);

  return (
    <>
      <h1 className="text-4xl">Сообщения гостей</h1>
      <p className="mt-3 text-haze">Всего: {total}.</p>
      <ul className="mt-8">
        {messages.map((item) => (
          <li key={item.id} className="border-b border-brass/30 py-4">
            <p className="text-lg">{item.message}</p>
            <p className="mt-1 text-sm text-haze">
              {date.format(item.createdAt)} · {matchNames[item.matchType]}
              {item.entry && (
                <>
                  {" · "}
                  <Link
                    href={`/admin/knowledge-base/${item.entry.id}`}
                    className="text-brass underline"
                  >
                    {item.entry.status === "PENDING"
                      ? "проверить ответ"
                      : "открыть ответ"}
                  </Link>
                </>
              )}
            </p>
            <details className="mt-2">
              <summary className="cursor-pointer text-brass">Изменить</summary>
              <div className="mt-3">
                <ActionForm
                  action={saveMessage.bind(null, item.id)}
                  submitLabel="Сохранить"
                >
                  <TextArea
                    label="Сообщение"
                    name="message"
                    defaultValue={item.message}
                  />
                </ActionForm>
              </div>
            </details>
            <DeleteButton
              action={deleteMessage.bind(null, item.id)}
              what={item.message.slice(0, 30)}
            />
          </li>
        ))}
        {messages.length === 0 && (
          <li className="text-haze">Сообщений пока нет.</li>
        )}
      </ul>
      <p className="mt-6 flex gap-6">
        {page > 1 && (
          <Link href={`?page=${page - 1}`} className="underline">
            Новее
          </Link>
        )}
        {page * PAGE_SIZE < total && (
          <Link href={`?page=${page + 1}`} className="underline">
            Старее
          </Link>
        )}
      </p>
    </>
  );
}
