import Image from "next/image";
import { menuItems, menuSections } from "@/data/demo";
import { formatSum } from "@/lib/format";

/** Полное меню с фотографиями. */
export function MenuSection() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-28 pb-24">
      <h1 className="text-6xl md:text-8xl">Меню</h1>
      <nav aria-label="Разделы меню" className="mt-8 flex flex-wrap gap-3">
        {menuSections.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            className="rounded-full border border-brass px-5 py-2 font-semibold hover:bg-brass hover:text-night"
          >
            {section.title}
          </a>
        ))}
      </nav>
      {menuSections.map((section, sectionIndex) => (
        <section
          key={section.id}
          id={section.id}
          className="scroll-mt-20 pt-16"
        >
          <h2 className="text-4xl text-brass md:text-5xl">{section.title}</h2>
          <ul className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {menuItems
              .filter((item) => item.section === section.id)
              .map((item, index) => (
                <li key={item.name}>
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={800}
                    height={600}
                    loading={sectionIndex === 0 && index < 3 ? "eager" : "lazy"}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="aspect-4/3 w-full rounded-2xl object-cover"
                  />
                  <h3 className="mt-4 text-2xl">{item.name}</h3>
                  <p className="mt-1 text-haze">{item.description}</p>
                  <p className="mt-2 text-lg font-semibold text-brass tabular-nums">
                    {formatSum(item.priceSum)}
                  </p>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
