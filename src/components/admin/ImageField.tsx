import { Field } from "./Field";

type Props = { label: string; name: string; defaultValue?: string };

/** Фото: можно загрузить с компьютера или оставить путь к уже имеющемуся. */
export function ImageField({ label, name, defaultValue }: Props) {
  return (
    <div className="space-y-2">
      {/* Превью берётся напрямую: это админка, оптимизация не нужна. */}
      {defaultValue && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={defaultValue}
          alt=""
          className="size-20 rounded-md object-cover"
        />
      )}
      <Field label={label} name={name} defaultValue={defaultValue} />
      <label className="block">
        <span className="mb-1 block text-sm text-haze">
          Загрузить новое фото (JPG, PNG, WebP до 3 МБ)
        </span>
        <input
          type="file"
          name={`${name}__file`}
          accept="image/jpeg,image/png,image/webp"
          className="block w-full text-sm"
        />
      </label>
    </div>
  );
}
