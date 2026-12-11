// Разделы сайта, которые редактируются в админке списком одинаковых строк.
import * as demo from "@/data/demo";

export type SectionField = {
  /** Путь внутри строки, например "notes.0.level". */
  path: string;
  label: string;
  kind?: "area" | "number" | "image" | "check";
};

export type Row = Record<string, unknown>;

export type Section = {
  title: string;
  hint?: string;
  fields: SectionField[];
  defaults: Row[];
  /** Заготовка новой строки. Без неё строки нельзя добавлять и удалять. */
  template?: Row;
  rowNames?: string[];
};

const name: SectionField = { path: "name", label: "Название" };
const title: SectionField = { path: "title", label: "Название" };
const image: SectionField = { path: "image", label: "Фото", kind: "image" };
const price: SectionField = {
  path: "priceSum",
  label: "Цена, сум",
  kind: "number",
};
const description: SectionField = {
  path: "description",
  label: "Описание",
  kind: "area",
};

export const sections = {
  happyhour: {
    title: "Happy Hour в меню",
    hint: "Время пишите в виде 18:00. Снимите галочку, чтобы убрать предложение.",
    fields: [
      { path: "enabled", label: "Показывать на сайте", kind: "check" },
      { path: "from", label: "С какого времени" },
      { path: "to", label: "До какого времени" },
      { path: "text", label: "Что предлагаем" },
    ],
    defaults: demo.happyHour,
  },
  weekly: {
    title: "Программа по дням недели",
    hint: "Показывается в блоке «Сегодня», если на этот день нет концерта в афише.",
    rowNames: [
      "Воскресенье",
      "Понедельник",
      "Вторник",
      "Среда",
      "Четверг",
      "Пятница",
      "Суббота",
    ],
    fields: [{ path: "time", label: "Время" }, title, description],
    defaults: demo.weeklyProgram,
  },
  cocktails: {
    title: "Авторские коктейли",
    hint: "Если коктейль с таким названием есть в меню, цена берётся из меню. Шкалы — от 0 до 5.",
    fields: [
      name,
      image,
      { path: "taste", label: "Вкус", kind: "area" },
      { path: "notes.0.level", label: "Крепость", kind: "number" },
      { path: "notes.1.level", label: "Сладость", kind: "number" },
      { path: "notes.2.level", label: "Кислинка", kind: "number" },
      price,
    ],
    defaults: demo.cocktails,
    template: {
      notes: [
        { label: "Крепость" },
        { label: "Сладость" },
        { label: "Кислинка" },
      ],
    },
  },
  private: {
    title: "Частные вечера",
    fields: [
      title,
      { path: "text", label: "Описание", kind: "area" },
      { path: "guests", label: "Сколько гостей" },
      { path: "fromSum", label: "Цена от, сум", kind: "number" },
    ],
    defaults: demo.privateEvents,
    template: {},
  },
  gallery: {
    title: "Фотогалерея «Атмосфера»",
    fields: [
      image,
      { path: "caption", label: "Подпись" },
      { path: "wide", label: "Широкое фото", kind: "check" },
    ],
    defaults: demo.gallery,
    template: {},
  },
  instruments: {
    title: "Наш джаз: инструменты",
    fields: [name, { path: "text", label: "Описание", kind: "area" }, image],
    defaults: demo.instruments,
    template: {},
  },
  styles: {
    title: "Наш джаз: направления",
    fields: [
      name,
      { path: "text", label: "Описание", kind: "area" },
      { path: "when", label: "Когда звучит" },
    ],
    defaults: demo.jazzStyles,
    template: {},
  },
  playlist: {
    title: "Плейлист",
    fields: [title, { path: "artist", label: "Исполнитель" }],
    defaults: demo.playlist,
    template: {},
  },
  secret: {
    title: "Секретное меню",
    fields: [name, image, description, price],
    defaults: demo.secretItems,
    template: {},
  },
} satisfies Record<string, Section>;

export type SectionKey = keyof typeof sections;

export type SectionRow<K extends SectionKey> =
  (typeof sections)[K]["defaults"][number];

export function getPath(row: unknown, path: string): unknown {
  return path
    .split(".")
    .reduce<unknown>((value, key) => (value as Row | undefined)?.[key], row);
}

export function setPath(row: Row, path: string, value: unknown): void {
  const keys = path.split(".");
  const last = keys.pop()!;
  let target = row;
  for (const key of keys) target = (target[key] ??= {}) as Row;
  target[last] = value;
}
