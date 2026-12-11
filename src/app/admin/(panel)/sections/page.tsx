import { ActionForm } from "@/components/admin/ActionForm";
import { Field, TextArea } from "@/components/admin/Field";
import { ImageField } from "@/components/admin/ImageField";
import { requireAdmin } from "@/lib/auth";
import { getSection } from "@/lib/content";
import {
  getPath,
  sections,
  type Section,
  type SectionKey,
} from "@/lib/sections";
import { saveSection } from "../../content-actions";

function RowFields({
  section,
  row,
  index,
}: {
  section: Section;
  row: unknown;
  index: number;
}) {
  return section.fields.map((field) => {
    const key = `r${index}.${field.path}`;
    const value = getPath(row, field.path);
    const text = value === undefined ? "" : String(value);
    if (field.kind === "check") {
      return (
        <label key={key} className="flex items-center gap-2">
          <input type="checkbox" name={key} defaultChecked={value === true} />
          {field.label}
        </label>
      );
    }
    if (field.kind === "image") {
      return (
        <ImageField
          key={key}
          label={field.label}
          name={key}
          defaultValue={text}
        />
      );
    }
    if (field.kind === "area") {
      return (
        <TextArea
          key={key}
          label={field.label}
          name={key}
          defaultValue={text}
        />
      );
    }
    return (
      <Field
        key={key}
        label={field.label}
        name={key}
        type={field.kind === "number" ? "number" : "text"}
        min={0}
        defaultValue={text}
      />
    );
  });
}

export default async function SectionsPage() {
  await requireAdmin();
  const keys = Object.keys(sections) as SectionKey[];
  const content = await Promise.all(keys.map((key) => getSection(key)));

  return (
    <>
      <h1 className="text-4xl">Разделы сайта</h1>
      <p className="mt-3 text-haze">
        Новые тексты показываются на всех языках так, как вы их написали.
        Загружайте по одному фото за раз.
      </p>
      {keys.map((key, keyIndex) => {
        const section: Section = sections[key];
        const rows: unknown[] = section.template
          ? [...content[keyIndex], undefined]
          : content[keyIndex];
        return (
          <details key={key} className="mt-6 border-b border-brass/30">
            <summary className="cursor-pointer py-3 text-2xl">
              {section.title}
            </summary>
            {section.hint && <p className="mb-4 text-haze">{section.hint}</p>}
            {section.template && (
              <p className="mb-4 text-haze">
                Чтобы удалить строку, очистите все её поля.
              </p>
            )}
            <div className="pb-6">
              <ActionForm
                // После сохранения форма перечитывает значения из базы.
                key={JSON.stringify(content[keyIndex])}
                action={saveSection.bind(null, key)}
                submitLabel="Сохранить раздел"
              >
                <input type="hidden" name="rows" value={rows.length} />
                {rows.map((row, index) => (
                  <fieldset
                    key={index}
                    className="space-y-3 border-b border-brass/30 pb-5"
                  >
                    <legend className="pt-2 text-brass">
                      {section.rowNames?.[index] ??
                        (row ? `Строка ${index + 1}` : "Новая строка")}
                    </legend>
                    <RowFields section={section} row={row} index={index} />
                  </fieldset>
                ))}
              </ActionForm>
            </div>
          </details>
        );
      })}
    </>
  );
}
