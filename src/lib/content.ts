// Контент сайта: из базы, а пока она не подключена, из демо-данных.
import { cache } from "react";
import * as demo from "@/data/demo";
import type { BarEvent, MenuItem, MenuSectionId } from "@/data/demo";
import { menuExtras } from "@/data/menu-extras";
import { menuInfo } from "@/data/menu-info";
import { getDb } from "./db";
import { sections, type SectionKey, type SectionRow } from "./sections";

export const getMenuItems = cache(async (): Promise<MenuItem[]> => {
  const db = getDb();
  if (!db) {
    return demo.menuItems.map((item) => ({
      ...item,
      ...menuInfo[item.name],
      ...menuExtras[item.name],
    }));
  }
  const rows = await db.menuItem.findMany({
    where: { isVisible: true },
    orderBy: { position: "asc" },
  });
  return rows.map((row) => ({
    name: row.name,
    description: row.description,
    priceSum: row.priceSum,
    composition: row.composition,
    allergens: row.allergens,
    portion: row.portion,
    tags: row.tags,
    pairing: row.pairing,
    isAvailable: row.isAvailable,
    section: row.section as MenuSectionId,
    image: row.image,
  }));
});

export type ListedEvent = BarEvent & { id: number; details: string };

export const getEvents = cache(async (): Promise<ListedEvent[]> => {
  const db = getDb();
  if (!db) {
    return demo.events.map((event, index) => ({
      ...event,
      id: index + 1,
      details: "",
    }));
  }
  const rows = await db.event.findMany({
    where: { isVisible: true },
    orderBy: { startsAt: "asc" },
  });
  return rows.map((row) => ({
    id: row.id,
    details: row.details,
    title: row.title,
    description: row.description,
    startsAt: row.startsAt.toISOString(),
    coverSum: row.coverSum,
    image: row.image,
  }));
});

async function readContent<T>(key: string, fallback: T): Promise<T> {
  const row = await getDb()?.siteContent.findUnique({
    where: { key_locale: { key, locale: "RU" } },
  });
  return row ? (row.value as T) : fallback;
}

export const getContacts = cache(async () => {
  const saved = await readContent("contacts", demo.contacts);
  // В старых записях отметки о демо-данных ещё нет.
  return { ...demo.contacts, ...saved };
});

export const getTexts = cache(() => readContent("texts", demo.texts));

export const getFaq = cache(() => readContent("faq", demo.faq));

export function getSection<K extends SectionKey>(key: K) {
  return readContent(key, sections[key].defaults as SectionRow<K>[]);
}

/** Коктейли с ценами из меню, чтобы они не расходились. */
export async function getCocktails() {
  const [drinks, menu] = await Promise.all([
    getSection("cocktails"),
    getMenuItems(),
  ]);
  return drinks.map((drink) => ({
    ...drink,
    priceSum:
      menu.find((item) => item.name === drink.name)?.priceSum ?? drink.priceSum,
  }));
}
