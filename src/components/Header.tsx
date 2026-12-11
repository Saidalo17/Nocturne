import { LanguageSwitcher } from "./LanguageSwitcher";
import { getI18n } from "@/i18n/server";
import Image from "next/image";
import Link from "next/link";

const links = [
  { href: "/#about", label: "О нас" },
  { href: "/#events", label: "Афиша" },
  { href: "/menu", label: "Меню" },
  { href: "/#atmosphere", label: "Атмосфера" },
  { href: "/#booking", label: "Бронь" },
  { href: "/#address", label: "Контакты" },
];

export function Header() {
  const { t } = getI18n();
  return (
    <header className="fixed inset-x-0 top-0 z-30 bg-night/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-5 py-2.5 sm:flex-nowrap sm:py-4">
        <Link
          href="/"
          className="flex items-center gap-2 font-display text-2xl"
        >
          <Image
            src="/logo/emblem.svg"
            alt=""
            width={36}
            height={36}
            unoptimized
          />
          Nocturne
        </Link>
        <nav
          aria-label={t("Разделы сайта")}
          className="min-w-0 overflow-x-auto [scrollbar-width:none] max-sm:order-last max-sm:w-full"
        >
          <ul className="flex gap-2.5 text-xs whitespace-nowrap sm:gap-4 sm:text-sm lg:gap-6 lg:text-base">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="inline-block py-1 hover:text-brass"
                >
                  {t(link.label)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <LanguageSwitcher />
      </div>
    </header>
  );
}
