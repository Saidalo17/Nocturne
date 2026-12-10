import Link from "next/link";
import { menuItems, menuSections } from "@/data/demo";
import { formatSum } from "@/lib/format";

/** На главной только часть меню: по три позиции из раздела, без фото. */
export function MenuTeaser() {
  return (
    <section id="menu" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-24">
      <h2 className="text-5xl md:text-6xl">Меню</h2>
      <div className="mt-10 grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
        {menuSections.map((section) => (
          <div key={section.id}>
            <h3 className="text-3xl text-brass">{section.title}</h3>
            <ul className="mt-4">
              {menuItems
                .filter((item) => item.section === section.id)
                .slice(0, 3)
                .map((item) => (
                  <li
                    key={item.name}
                    className="flex items-baseline justify-between gap-4 border-b border-paper/15 py-3"
                  >
                    <span className="text-lg">{item.name}</span>
                    <span className="shrink-0 font-semibold text-brass tabular-nums">
                      {formatSum(item.priceSum)}
                    </span>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>
      <Link
        href="/menu"
        className="mt-12 inline-block rounded-full bg-brass px-7 py-3 font-semibold text-night"
      >
        Открыть всё меню
      </Link>
    </section>
  );
}
