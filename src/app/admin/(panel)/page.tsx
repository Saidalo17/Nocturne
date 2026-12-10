import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { getDb } from "@/lib/db";

export default async function AdminHome() {
  await requireAdmin();
  const db = getDb();
  if (!db) return null;

  const [menu, events, published, pending] = await Promise.all([
    db.menuItem.count(),
    db.event.count(),
    db.knowledgeBaseEntry.count({ where: { status: "PUBLISHED" } }),
    db.knowledgeBaseEntry.count({ where: { status: "PENDING" } }),
  ]);
  const cards = [
    { label: "Позиций в меню", value: menu, href: "/admin/content" },
    { label: "Концертов в афише", value: events, href: "/admin/content" },
    {
      label: "Опубликованных ответов",
      value: published,
      href: "/admin/knowledge-base?status=PUBLISHED",
    },
    {
      label: "Ответов на проверке",
      value: pending,
      href: "/admin/knowledge-base?status=PENDING",
    },
  ];

  return (
    <>
      <h1 className="text-4xl">Обзор</h1>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {cards.map((card) => (
          <li key={card.label}>
            <Link
              href={card.href}
              className="block rounded-xl border border-brass/50 bg-stage p-6 hover:border-brass"
            >
              <span className="block font-display text-5xl text-brass">
                {card.value}
              </span>
              {card.label}
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
