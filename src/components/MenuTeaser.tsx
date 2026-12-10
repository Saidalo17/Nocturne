import Image from "next/image";
import Link from "next/link";
import { menuItems } from "@/data/demo";

const featured = [
  "/menu/lamb.jpg",
  "/menu/round-midnight.jpg",
  "/menu/tart.jpg",
];

export function MenuTeaser() {
  return (
    <section id="menu" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-24">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="text-5xl md:text-6xl">Меню</h2>
        <Link
          href="/menu"
          className="rounded-full bg-brass px-7 py-3 font-semibold text-night"
        >
          Открыть всё меню
        </Link>
      </div>
      <ul className="mt-10 grid gap-6 sm:grid-cols-3">
        {menuItems
          .filter((item) => featured.includes(item.image))
          .map((item) => (
            <li key={item.name}>
              <Link href="/menu" className="group block">
                <span className="block overflow-hidden rounded-2xl">
                  <Image
                    src={item.image}
                    alt=""
                    width={800}
                    height={600}
                    sizes="(min-width: 640px) 33vw, 100vw"
                    className="aspect-4/3 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </span>
                <span className="mt-3 block font-display text-2xl">
                  {item.name}
                </span>
              </Link>
            </li>
          ))}
      </ul>
    </section>
  );
}
