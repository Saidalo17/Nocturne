import { ActionForm } from "@/components/admin/ActionForm";
import { EntryFields } from "@/components/admin/EntryFields";
import { requireAdmin } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { saveEntry } from "../../../kb-actions";

export default async function NewEntryPage() {
  await requireAdmin();
  const categories = (await getDb()?.knowledgeBaseCategory.findMany()) ?? [];

  return (
    <>
      <h1 className="mb-8 text-4xl">Новый ответ</h1>
      <ActionForm action={saveEntry.bind(null, null)} submitLabel="Добавить">
        <EntryFields categories={categories.map((item) => item.name)} />
      </ActionForm>
    </>
  );
}
