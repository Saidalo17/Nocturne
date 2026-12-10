// Чтение полей формы с проверкой. Ошибку показываем администратору.

export class FormError extends Error {}

export function text(data: FormData, name: string, label: string, max = 2000) {
  const value = String(data.get(name) ?? "").trim();
  if (!value) throw new FormError(`Заполните поле «${label}».`);
  if (value.length > max) {
    throw new FormError(`«${label}»: не больше ${max} символов.`);
  }
  return value;
}

export function sum(data: FormData, name: string, label: string) {
  const value = Number(data.get(name));
  if (!Number.isInteger(value) || value < 0 || value > 1_000_000_000) {
    throw new FormError(`«${label}»: введите целую сумму в сумах.`);
  }
  return value;
}

/** Строки или значения через запятую в список без пустых и повторов. */
export function list(data: FormData, name: string, separator: RegExp) {
  const parts = String(data.get(name) ?? "")
    .split(separator)
    .map((part) => part.trim())
    .filter(Boolean);
  return [...new Set(parts)];
}
