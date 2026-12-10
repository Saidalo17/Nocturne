import { getI18n } from "@/i18n/server";
import Link from "next/link";
import { menuSections } from "@/data/demo";
import { getMenuItems } from "@/lib/content";
import { formatSum } from "@/lib/format";
import { SectionTitle } from "./SectionTitle";

/** На главной только часть меню: по три позиции из раздела, без фото. */
export async function MenuTeaser() {
  const { locale, t } = getI18n();
  const menuItems = await getMenuItems();

  return (
    <section id="menu" className="deco scroll-mt-16 bg-stage/80 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionTitle
          title={t("Меню")}
          lead={t("Коротко о главном. Всё с фото внутри.")}
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {menuSections.map((section) => (
            <div
              key={section.id}
              className="rounded-t-[3rem] rounded-b-xl border border-brass/50 bg-night/70 p-6 outline-1 -outline-offset-8 outline-brass/25 transition-colors hover:border-brass"
            >
              <h3 className="text-center text-3xl text-brass">
                <Link href={`/menu#${section.id}`} className="hover:underline">
                  {t(section.title)}
                </Link>
              </h3>
              <ul className="mt-4">
                {menuItems
                  .filter((item) => item.section === section.id)
                  .slice(0, 3)
                  .map((item) => (
                    <li key={item.name} className="flex items-end gap-2 py-2.5">
                      <span>{t(item.name)}</span>
                      <span
                        aria-hidden="true"
                        className="mb-1.5 min-w-4 flex-1 border-b border-dotted border-brass/60"
                      />
                      <span className="shrink-0 font-semibold text-brass tabular-nums">
                        {formatSum(item.priceSum, locale)}
                      </span>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link
            href="/menu"
            className="inline-block rounded-full bg-brass px-7 py-3 font-semibold text-night transition-transform hover:-translate-y-0.5"
          >
            {t("Открыть всё меню")}
          </Link>
        </div>
      </div>
    </section>
  );
}
