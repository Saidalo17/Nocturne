import { getI18n } from "@/i18n/server";
import { menuSections } from "@/data/demo";
import { getMenuItems } from "@/lib/content";
import { MenuCard } from "./MenuCard";
import { MenuNav } from "./MenuNav";
import { SectionTitle } from "./SectionTitle";

/** Полное меню с фотографиями. Фон разделов чередуется, как на главной. */
export async function MenuSection() {
  const { t } = getI18n();
  const menuItems = await getMenuItems();

  return (
    <>
      <MenuNav />
      <p className="mx-auto max-w-2xl px-5 py-6 text-center text-haze">
        {t(
          "Если у вас аллергия, скажите официанту до заказа: на кухне и в баре используются орехи, молоко, яйца и глютен.",
        )}
      </p>
      {menuSections.map((section, sectionIndex) => (
        <section
          key={section.id}
          id={section.id}
          className={`deco scroll-mt-32 py-20 ${
            sectionIndex % 2 ? "bg-velvet/80" : "bg-night/50"
          }`}
        >
          <div className="mx-auto max-w-6xl px-5">
            <SectionTitle title={t(section.title)} lead={t(section.lead)} />
            <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {menuItems
                .filter((item) => item.section === section.id)
                .map((item, index) => (
                  <MenuCard
                    key={item.name}
                    item={item}
                    index={index}
                    eager={sectionIndex === 0 && index < 3}
                  />
                ))}
            </ul>
          </div>
        </section>
      ))}
    </>
  );
}
