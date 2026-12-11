import { menuSections, type MenuItem } from "@/data/demo";
import { allergenNames } from "@/data/menu-info";
import { Field, TextArea } from "./Field";

type Props = { item?: MenuItem & { isVisible: boolean } };

export function MenuItemFields({ item }: Props) {
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="Название"
          name="name"
          defaultValue={item?.name}
          required
        />
        <label className="block">
          <span className="mb-1 block text-sm text-haze">Раздел</span>
          <select
            name="section"
            defaultValue={item?.section ?? menuSections[0].id}
            className="field scheme-dark"
          >
            {menuSections.map((section) => (
              <option key={section.id} value={section.id}>
                {section.title}
              </option>
            ))}
          </select>
        </label>
        <Field
          label="Цена, сум"
          name="priceSum"
          type="number"
          min={0}
          step={1000}
          defaultValue={item?.priceSum}
          required
        />
        <Field
          label="Фото (путь или имя файла из public)"
          name="image"
          defaultValue={item?.image ?? "/menu/tartare.jpg"}
          required
        />
      </div>
      <TextArea
        label="Описание"
        name="description"
        defaultValue={item?.description}
        required
      />
      <TextArea
        label="Состав"
        name="composition"
        defaultValue={item?.composition}
      />
      <fieldset>
        <legend className="mb-2 text-sm text-haze">Аллергены</legend>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          {Object.entries(allergenNames).map(([id, name]) => (
            <label key={id} className="flex items-center gap-2">
              <input
                type="checkbox"
                name="allergens"
                value={id}
                defaultChecked={item?.allergens?.includes(id)}
              />
              {name}
            </label>
          ))}
        </div>
      </fieldset>
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          name="isVisible"
          defaultChecked={item?.isVisible ?? true}
        />
        Показывать на сайте
      </label>
    </>
  );
}
