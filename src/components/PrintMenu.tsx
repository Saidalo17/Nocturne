import { menuSections } from "@/data/demo";
import { allergenNames } from "@/data/menu-info";
import { getI18n } from "@/i18n/server";
import { getMenuItems } from "@/lib/content";
import { formatSum } from "@/lib/format";
import { formatPortion } from "@/lib/menu-search";

/** Меню для печати и PDF: только текст. На экране не видно. */
export async function PrintMenu() {
  const { locale, t } = getI18n();
  const items = (await getMenuItems()).filter(
    (item) => item.isAvailable !== false,
  );

  return (
    <div className="print-menu hidden print:block">
      <p className="text-3xl font-bold">Nocturne · {t("Меню")}</p>
      {menuSections.map((section) => (
        <div key={section.id} className="mt-5">
          <p className="border-b border-black pb-1 text-xl font-bold">
            {t(section.title)}
          </p>
          <ul>
            {items
              .filter((item) => item.section === section.id)
              .map((item) => (
                <li key={item.name} className="mt-2 break-inside-avoid">
                  <div className="flex justify-between gap-4 font-semibold">
                    <span>
                      {t(item.name)}
                      {item.portion
                        ? `, ${formatPortion(item.portion, t)}`
                        : ""}
                    </span>
                    <span>{formatSum(item.priceSum, locale)}</span>
                  </div>
                  <p className="text-sm">
                    {t(item.composition || item.description)}
                    {item.allergens?.length
                      ? `. ${t("Аллергены")}: ${item.allergens
                          .map((id) => t(allergenNames[id] ?? id))
                          .join(", ")}`
                      : ""}
                  </p>
                </li>
              ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
