"use server";

import { revalidatePath } from "next/cache";
import { menuSections } from "@/data/demo";
import { tagNames } from "@/data/menu-extras";
import { allergenNames } from "@/data/menu-info";
import { requireAdmin } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { FormError, sum, text } from "@/lib/form";
import { formatPhone, isFullPhone } from "@/lib/format";
import { formImage } from "@/lib/images";
import { parseSection } from "@/lib/section-form";
import { sections, type SectionKey } from "@/lib/sections";
import type { FormState } from "./form-state";

async function adminDb() {
  await requireAdmin();
  const db = getDb();
  if (!db) throw new FormError("База данных не подключена.");
  return db;
}

function publish() {
  // Все языковые версии страниц.
  revalidatePath("/[lang]", "layout");
  revalidatePath("/admin/content");
  revalidatePath("/admin/sections");
}

async function image(data: FormData) {
  const path = await formImage(data, "image");
  if (!path.startsWith("/")) {
    throw new FormError("Загрузите фото или укажите путь, начиная с «/».");
  }
  return path;
}

/** Выполняет сохранение и превращает ошибки проверки в сообщение формы. */
async function save(work: () => Promise<void>): Promise<FormState> {
  try {
    await work();
  } catch (error) {
    if (error instanceof FormError) return { error: error.message };
    throw error;
  }
  publish();
  return { message: "Сохранено." };
}

export async function saveMenuItem(
  id: number | null,
  _state: FormState,
  data: FormData,
): Promise<FormState> {
  const db = await adminDb();
  return save(async () => {
    const section = text(data, "section", "Раздел");
    if (!menuSections.some((item) => item.id === section)) {
      throw new FormError("Неизвестный раздел меню.");
    }
    const values = {
      section,
      name: text(data, "name", "Название", 80),
      description: text(data, "description", "Описание", 200),
      priceSum: sum(data, "priceSum", "Цена"),
      composition: String(data.get("composition") ?? "")
        .trim()
        .slice(0, 500),
      allergens: data
        .getAll("allergens")
        .map(String)
        .filter((id) => id in allergenNames),
      portion: String(data.get("portion") ?? "")
        .trim()
        .slice(0, 30),
      pairing: String(data.get("pairing") ?? "")
        .trim()
        .slice(0, 80),
      tags: data
        .getAll("tags")
        .map(String)
        .filter((tag) => tag in tagNames),
      isAvailable: data.get("isAvailable") === "on",
      image: await image(data),
      isVisible: data.get("isVisible") === "on",
    };
    if (id === null) {
      const last = await db.menuItem.aggregate({ _max: { position: true } });
      await db.menuItem.create({
        data: { ...values, position: (last._max.position ?? 0) + 1 },
      });
    } else {
      await db.menuItem.update({ where: { id }, data: values });
    }
  });
}

export async function deleteMenuItem(id: number): Promise<void> {
  const db = await adminDb();
  await db.menuItem.delete({ where: { id } });
  publish();
}

export async function saveEvent(
  id: number | null,
  _state: FormState,
  data: FormData,
): Promise<FormState> {
  const db = await adminDb();
  return save(async () => {
    // Поле даты приходит без пояса: считаем, что это ташкентское время.
    const startsAt = new Date(`${text(data, "startsAt", "Дата")}:00+05:00`);
    if (Number.isNaN(startsAt.getTime())) {
      throw new FormError("Проверьте дату концерта.");
    }
    const values = {
      title: text(data, "title", "Название", 80),
      description: text(data, "description", "Описание", 200),
      details: String(data.get("details") ?? "")
        .trim()
        .slice(0, 2000),
      startsAt,
      coverSum: sum(data, "coverSum", "Цена входа"),
      image: await image(data),
      isVisible: data.get("isVisible") === "on",
    };
    if (id === null) await db.event.create({ data: values });
    else await db.event.update({ where: { id }, data: values });
  });
}

export async function deleteEvent(id: number): Promise<void> {
  const db = await adminDb();
  await db.event.delete({ where: { id } });
  publish();
}

async function writeContent(key: string, value: object) {
  const db = await adminDb();
  await db.siteContent.upsert({
    where: { key_locale: { key, locale: "RU" } },
    create: { key, value },
    update: { value },
  });
}

export async function saveContacts(
  _state: FormState,
  data: FormData,
): Promise<FormState> {
  await requireAdmin();
  return save(async () => {
    const phone = text(data, "phone", "Телефон", 20);
    if (!isFullPhone(phone)) {
      throw new FormError("Телефон: +998 и ещё 9 цифр.");
    }
    await writeContent("contacts", {
      address: text(data, "address", "Адрес", 200),
      phone: formatPhone(phone).replace(/[^+\d]/g, ""),
      hours: text(data, "hours", "Часы работы", 100),
      demo: data.get("demo") === "on",
    });
  });
}

export async function saveTexts(
  _state: FormState,
  data: FormData,
): Promise<FormState> {
  await requireAdmin();
  return save(async () => {
    await writeContent("texts", {
      hero: text(data, "hero", "Текст на первом экране", 200),
      about: text(data, "about", "Текст «О нас»", 1000),
    });
  });
}

export async function saveFaq(
  _state: FormState,
  data: FormData,
): Promise<FormState> {
  await requireAdmin();
  return save(async () => {
    const answers = data.getAll("answer").map((value) => String(value).trim());
    const items = data
      .getAll("question")
      .map((value, index) => ({
        question: String(value).trim(),
        answer: answers[index] ?? "",
      }))
      .filter((item) => item.question || item.answer);
    if (items.some((item) => !item.question || !item.answer)) {
      throw new FormError("У каждого вопроса должен быть ответ.");
    }
    await writeContent("faq", items);
  });
}

export async function saveSection(
  key: SectionKey,
  _state: FormState,
  data: FormData,
): Promise<FormState> {
  await requireAdmin();
  return save(async () => {
    if (!(key in sections)) throw new FormError("Неизвестный раздел.");
    await writeContent(key, await parseSection(sections[key], data, formImage));
  });
}
