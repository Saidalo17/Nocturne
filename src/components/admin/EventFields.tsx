import { Field, TextArea } from "./Field";
import { ImageField } from "./ImageField";

type Props = {
  event?: {
    title: string;
    description: string;
    details: string;
    startsAt: Date;
    coverSum: number;
    image: string;
    isVisible: boolean;
  };
};

/** Дата в формате поля datetime-local по ташкентскому времени (UTC+5). */
function toLocalInput(date: Date): string {
  return new Date(date.getTime() + 5 * 60 * 60 * 1000)
    .toISOString()
    .slice(0, 16);
}

export function EventFields({ event }: Props) {
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          label="Название"
          name="title"
          defaultValue={event?.title}
          required
        />
        <Field
          label="Дата и время (Ташкент)"
          name="startsAt"
          type="datetime-local"
          defaultValue={event && toLocalInput(event.startsAt)}
          required
        />
        <Field
          label="Вход, сум (0 — бесплатно)"
          name="coverSum"
          type="number"
          min={0}
          step={1000}
          defaultValue={event?.coverSum ?? 0}
          required
        />
        <ImageField
          label="Фото"
          name="image"
          defaultValue={event?.image ?? "/art/event-band.webp"}
        />
      </div>
      <TextArea
        label="Описание"
        name="description"
        defaultValue={event?.description}
        required
      />
      <TextArea
        label="Подробности для страницы концерта (необязательно)"
        name="details"
        rows={5}
        defaultValue={event?.details}
      />
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          name="isVisible"
          defaultChecked={event?.isVisible ?? true}
        />
        Показывать на сайте
      </label>
    </>
  );
}
