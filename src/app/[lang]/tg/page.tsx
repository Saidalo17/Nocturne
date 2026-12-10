import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { initLocale } from "@/i18n/server";
import type { Metadata } from "next";
import { Assistant } from "@/components/Assistant";
import { Booking } from "@/components/Booking";
import { Events } from "@/components/Events";
import { Feedback } from "@/components/Feedback";
import { TelegramInit } from "@/components/TelegramInit";
import { menuSections } from "@/data/demo";
import { getContacts, getMenuItems } from "@/lib/content";
import { formatSum } from "@/lib/format";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Nocturne в Telegram",
  robots: { index: false },
};

const links = [
  { href: "#booking", label: "Бронь" },
  { href: "#menu", label: "Меню" },
  { href: "#events", label: "Афиша" },
  { href: "#feedback", label: "Написать" },
];

export default async function TelegramPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { locale, t } = await initLocale(params);
  const [menu, contacts] = await Promise.all([getMenuItems(), getContacts()]);

  return (
    <>
      <TelegramInit />
      <header className="px-5 pt-8 text-center">
        <LanguageSwitcher className="mb-4 justify-center" />
        <h1 className="text-5xl">Nocturne</h1>
        <p className="mt-2 text-haze">{t(contacts.hours)}</p>
        <nav aria-label={t("Разделы")} className="mt-6 grid grid-cols-4 gap-2">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full border border-brass/60 py-2 text-sm text-brass"
            >
              {t(link.label)}
            </a>
          ))}
        </nav>
      </header>
      <main>
        <Booking phone={contacts.phone} />
        <section id="menu" className="mx-auto max-w-2xl scroll-mt-4 px-5 py-16">
          <h2 className="text-center text-4xl">{t("Меню")}</h2>
          {menuSections.map((section) => (
            <details key={section.id} className="mt-4 border-b border-brass/40">
              <summary className="cursor-pointer py-3 text-2xl text-brass">
                {t(section.title)}
              </summary>
              <ul className="pb-3">
                {menu
                  .filter((item) => item.section === section.id)
                  .map((item) => (
                    <li
                      key={item.name}
                      className="flex justify-between gap-4 py-2"
                    >
                      <span>{t(item.name)}</span>
                      <span className="shrink-0 text-brass">
                        {formatSum(item.priceSum, locale)}
                      </span>
                    </li>
                  ))}
              </ul>
            </details>
          ))}
        </section>
        <Events />
        <Feedback />
      </main>
      <Assistant />
    </>
  );
}
