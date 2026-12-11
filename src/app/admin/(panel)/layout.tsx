import Link from "next/link";
import type { ReactNode } from "react";
import { requireAdmin } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { logout } from "../auth-actions";

const links = [
  { href: "/admin", label: "Обзор" },
  { href: "/admin/feedback", label: "Заявки" },
  { href: "/admin/content", label: "Контент" },
  { href: "/admin/sections", label: "Разделы" },
  { href: "/admin/knowledge-base", label: "База знаний" },
  { href: "/admin/messages", label: "Сообщения" },
  { href: "/admin/analytics", label: "Аналитика" },
];

export default async function PanelLayout({
  children,
}: {
  children: ReactNode;
}) {
  await requireAdmin();

  return (
    <>
      <header className="bg-night">
        <nav
          aria-label="Разделы админки"
          className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 gap-y-2 px-5 py-4"
        >
          <Link href="/" className="font-display text-2xl">
            Nocturne
          </Link>
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-brass">
              {link.label}
            </Link>
          ))}
          <form action={logout} className="ml-auto">
            <button type="submit" className="text-brass underline">
              Выйти
            </button>
          </form>
        </nav>
      </header>
      <main className="mx-auto max-w-5xl px-5 py-10">
        {getDb() ? (
          children
        ) : (
          <p className="text-lg">
            База данных не подключена: задайте DATABASE_URL в файле .env.
          </p>
        )}
      </main>
    </>
  );
}
