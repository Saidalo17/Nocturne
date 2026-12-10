import Link from "next/link";

const links = [
  { href: "/menu", label: "Меню" },
  { href: "/#about", label: "О нас" },
  { href: "/#address", label: "Адрес" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#booking", label: "Бронь" },
];

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-30 bg-night/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
        <Link href="/" className="font-display text-2xl max-sm:sr-only">
          Nocturne
        </Link>
        <nav aria-label="Разделы сайта">
          <ul className="flex gap-5 text-sm sm:gap-8 sm:text-base">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-brass">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
