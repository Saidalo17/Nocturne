// Поиск и фильтры меню. Ищем и по переводу, и по русскому оригиналу.
import { menuSections, type MenuItem } from "@/data/demo";
import { allergenNames } from "@/data/menu-info";
import type { Translate } from "@/i18n";

export const menuFilters = [
  { id: "", title: "Всё меню" },
  { id: "chef", title: "Chef's Choice" },
  { id: "signature", title: "Signature" },
  { id: "bestseller", title: "Хит" },
  { id: "vegetarian", title: "Vegetarian" },
  { id: "seasonal", title: "Сезонное" },
];

/** «Ё», регистр и виды апострофа не должны мешать поиску. */
function normalize(text: string): string {
  return text
    .toLowerCase()
    .replaceAll("ё", "е")
    .replace(/[‘’ʻʼ`]/g, "'");
}

export function filterMenu(
  items: MenuItem[],
  query: string,
  tag: string,
  t: Translate,
): MenuItem[] {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  return items.filter((item) => {
    if (tag && !item.tags?.includes(tag)) return false;
    if (!words.length) return true;
    const texts = [
      item.name,
      item.description,
      item.composition ?? "",
      menuSections.find((section) => section.id === item.section)?.title ?? "",
      ...(item.allergens ?? []).map((id) => allergenNames[id] ?? id),
    ];
    const haystack = normalize(
      texts.flatMap((text) => [text, t(text)]).join(" "),
    );
    return words.every((word) => haystack.includes(word));
  });
}

/**
 * Сколько первых карточек раздела сделать крупными (по две в ряд), чтобы
 * остальные встали по три без пустых мест.
 */
export function largeCards(count: number): number {
  if (count === 1) return 1;
  return [0, 4, 2][count % 3];
}

/** "180 г" -> "180 g" на нужном языке. */
export function formatPortion(portion: string, t: Translate): string {
  return portion.replace(/(?<=\s)(г|мл)$/, (unit) => t(unit));
}
