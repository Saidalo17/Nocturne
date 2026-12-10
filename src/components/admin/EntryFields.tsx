import { languageNames, type Lang } from "@/lib/kb/text";
import { Field, TextArea } from "./Field";

export const statusNames = {
  DRAFT: "Черновик",
  PENDING: "На проверке",
  PUBLISHED: "Опубликован",
};

export type EntryValues = {
  question: string;
  answer: string;
  language: Lang;
  status: keyof typeof statusNames;
  category: string;
  variants: string[];
  keywords: string[];
  tags: string[];
};

type Props = { entry?: EntryValues; categories: string[] };

export function EntryFields({ entry, categories }: Props) {
  return (
    <>
      <Field
        label="Основной вопрос"
        name="question"
        defaultValue={entry?.question}
        required
      />
      <TextArea
        label="Ответ (несколько вариантов разделяйте строкой ---)"
        name="answer"
        rows={5}
        defaultValue={entry?.answer}
        required
      />
      <TextArea
        label="Другие формулировки (каждая с новой строки)"
        name="variants"
        rows={4}
        defaultValue={entry?.variants.join("\n")}
      />
      <Field
        label="Ключевые слова (через запятую)"
        name="keywords"
        defaultValue={entry?.keywords.join(", ")}
      />
      <Field
        label="Теги (через запятую)"
        name="tags"
        defaultValue={entry?.tags.join(", ")}
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <label className="block">
          <span className="mb-1 block text-sm text-haze">Язык</span>
          <select
            name="language"
            defaultValue={entry?.language ?? "RU"}
            className="field scheme-dark"
          >
            {Object.entries(languageNames).map(([value, name]) => (
              <option key={value} value={value}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <Field
          label="Категория"
          name="category"
          list="kb-categories"
          defaultValue={entry?.category}
        />
        <datalist id="kb-categories">
          {categories.map((name) => (
            <option key={name} value={name} />
          ))}
        </datalist>
        <label className="block">
          <span className="mb-1 block text-sm text-haze">Статус</span>
          <select
            name="status"
            defaultValue={entry?.status ?? "PUBLISHED"}
            className="field scheme-dark"
          >
            {Object.entries(statusNames).map(([value, name]) => (
              <option key={value} value={value}>
                {name}
              </option>
            ))}
          </select>
        </label>
      </div>
    </>
  );
}
