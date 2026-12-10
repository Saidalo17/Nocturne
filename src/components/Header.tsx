const links = [
  { href: "#menu", label: "Меню" },
  { href: "#events", label: "Афиша" },
  { href: "#about", label: "О баре" },
  { href: "#booking", label: "Бронь" },
];

export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-30 bg-night/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
        <a href="#" className="font-display text-2xl max-sm:sr-only">
          Nocturne
        </a>
        <nav aria-label="Разделы сайта">
          <ul className="flex gap-5 text-sm sm:gap-8 sm:text-base">
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="hover:text-brass">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
