import Link from "next/link";
import { statusNames } from "@/components/admin/EntryFields";
import { requireAdmin } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { search } from "@/lib/kb/search";
import { publishedEntries } from "@/lib/kb/store";
import { detectLanguage, languageNames, type Lang } from "@/lib/kb/text";

type Params = Record<string, string | undefined>;

function Select({
  name,
  label,
  value,
  options,
}: {
  name: string;
  label: string;
  value?: string;
  options: [string, string][];
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm text-haze">{label}</span>
      <select
        name={name}
        defaultValue={value ?? ""}
        className="field scheme-dark"
      >
        <option value="">Все</option>
        {options.map(([key, title]) => (
          <option key={key} value={key}>
            {title}
          </option>
        ))}
      </select>
    </label>
  );
}

export default async function KnowledgeBasePage({
  searchParams,
}: {
  searchParams: Promise<Params>;
}) {
  await requireAdmin();
  const db = getDb();
  if (!db) return null;

  const { q, status, language, category, tag, sort, test } = await searchParams;
  const contains = { contains: q ?? "", mode: "insensitive" as const };

  const [entries, categories, tags, published, pending] = await Promise.all([
    db.knowledgeBaseEntry.findMany({
      where: {
        ...(q && {
          OR: [
            { question: contains },
            { answer: contains },
            { keywords: { some: { value: contains } } },
          ],
        }),
        ...(status && { status: status as keyof typeof statusNames }),
        ...(language && { language: language as Lang }),
        ...(category && { category: { slug: category } }),
        ...(tag && { tags: { some: { name: tag } } }),
      },
      orderBy: { [sort === "created" ? "createdAt" : "updatedAt"]: "desc" },
      include: { category: true, tags: true },
    }),
    db.knowledgeBaseCategory.findMany({ orderBy: { name: "asc" } }),
    db.knowledgeBaseTag.findMany({ orderBy: { name: "asc" } }),
    db.knowledgeBaseEntry.count({ where: { status: "PUBLISHED" } }),
    db.knowledgeBaseEntry.count({ where: { status: "PENDING" } }),
  ]);
  const found = test ? search(test, await publishedEntries(db)) : null;

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-4xl">База знаний</h1>
        <Link
          href="/admin/knowledge-base/new"
          className="rounded-full bg-brass px-6 py-2.5 font-semibold text-night"
        >
          Добавить ответ
        </Link>
      </div>
      <p className="mt-3 text-haze">
        Опубликовано: {published}. На проверке: {pending}.
      </p>

      <form className="mt-8 rounded-xl border border-brass/50 bg-stage p-5">
        <label className="block">
          <span className="mb-1 block font-semibold">Проверка поиска</span>
          <input
            name="test"
            defaultValue={test}
            placeholder="Напишите сообщение, как гость"
            className="field"
          />
        </label>
        <button type="submit" className="mt-3 text-brass underline">
          Проверить
        </button>
        {test && (
          <div role="status" className="mt-3">
            <p className="text-haze">
              Язык сообщения: {languageNames[detectLanguage(test)]}.
            </p>
            {found ? (
              <>
                <p className="mt-1">
                  Выбран ответ на вопрос «
                  <Link
                    href={`/admin/knowledge-base/${found.entry.id}`}
                    className="text-brass underline"
                  >
                    {found.entry.question}
                  </Link>
                  ». {found.reason} Уверенность{" "}
                  {Math.round(found.confidence * 100)}%.
                </p>
                <p className="mt-2 border-l-2 border-brass pl-3">
                  {found.entry.answer}
                </p>
              </>
            ) : (
              <p className="mt-1">
                Подходящего ответа в базе нет: вопрос уйдёт к AI.
              </p>
            )}
          </div>
        )}
      </form>

      <form className="mt-8 grid gap-3 sm:grid-cols-3">
        <label className="block sm:col-span-3">
          <span className="mb-1 block text-sm text-haze">
            Поиск по вопросу, ответу и ключевым словам
          </span>
          <input name="q" defaultValue={q} className="field" />
        </label>
        <Select
          name="status"
          label="Статус"
          value={status}
          options={Object.entries(statusNames)}
        />
        <Select
          name="language"
          label="Язык"
          value={language}
          options={Object.entries(languageNames)}
        />
        <Select
          name="category"
          label="Категория"
          value={category}
          options={categories.map((item) => [item.slug, item.name])}
        />
        <Select
          name="tag"
          label="Тег"
          value={tag}
          options={tags.map((item) => [item.name, item.name])}
        />
        <Select
          name="sort"
          label="Сортировка по дате"
          value={sort}
          options={[
            ["updated", "изменения"],
            ["created", "создания"],
          ]}
        />
        <button
          type="submit"
          className="self-end rounded-full border border-brass px-6 py-3 font-semibold"
        >
          Показать
        </button>
      </form>

      <ul className="mt-8">
        {entries.map((entry) => (
          <li key={entry.id} className="border-b border-brass/30 py-4">
            <Link
              href={`/admin/knowledge-base/${entry.id}`}
              className="text-lg font-semibold hover:text-brass"
            >
              {entry.question}
            </Link>
            <p className="mt-1 text-sm text-haze">
              {[
                statusNames[entry.status],
                languageNames[entry.language],
                entry.category?.name,
                entry.source === "AI" ? "от AI" : null,
                ...entry.tags.map((item) => `#${item.name}`),
              ]
                .filter(Boolean)
                .join(" · ")}
            </p>
          </li>
        ))}
        {entries.length === 0 && <li className="text-haze">Записей нет.</li>}
      </ul>
    </>
  );
}
