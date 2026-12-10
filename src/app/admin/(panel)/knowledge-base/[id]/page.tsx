import { notFound } from "next/navigation";
import { ActionForm } from "@/components/admin/ActionForm";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { EntryFields } from "@/components/admin/EntryFields";
import { requireAdmin } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { deleteEntry, saveEntry } from "../../../kb-actions";

const date = new Intl.DateTimeFormat("ru-RU", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Tashkent",
});

export default async function EntryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();
  const db = getDb();
  const id = Number((await params).id);
  if (!db || !Number.isInteger(id)) notFound();

  const [entry, categories] = await Promise.all([
    db.knowledgeBaseEntry.findUnique({
      where: { id },
      include: { variants: true, keywords: true, tags: true, category: true },
    }),
    db.knowledgeBaseCategory.findMany(),
  ]);
  if (!entry) notFound();

  return (
    <>
      <h1 className="text-4xl">Редактирование ответа</h1>
      <p className="mt-2 mb-8 text-haze">
        Источник: {entry.source === "AI" ? "AI" : "администратор"}. Создан{" "}
        {date.format(entry.createdAt)}, изменён {date.format(entry.updatedAt)}.
      </p>
      <ActionForm action={saveEntry.bind(null, id)} submitLabel="Сохранить">
        <EntryFields
          categories={categories.map((item) => item.name)}
          entry={{
            question: entry.question,
            answer: entry.answer,
            language: entry.language,
            status: entry.status,
            category: entry.category?.name ?? "",
            variants: entry.variants.map((item) => item.text),
            keywords: entry.keywords.map((item) => item.value),
            tags: entry.tags.map((item) => item.name),
          }}
        />
      </ActionForm>
      <DeleteButton action={deleteEntry.bind(null, id)} what={entry.question} />
    </>
  );
}
