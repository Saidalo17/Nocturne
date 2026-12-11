import Image from "next/image";
import Link from "next/link";
import { BOT_URL } from "@/data/demo";
import { getI18n } from "@/i18n/server";
import { getContacts } from "@/lib/content";
import { LanguageSwitcher } from "./LanguageSwitcher";

export async function Footer() {
  const { t } = getI18n();
  const { demo } = await getContacts();

  return (
    <footer className="px-5 pt-16 pb-24 text-center text-haze">
      <div className="mx-auto max-w-xl rounded-2xl border border-brass/60 bg-stage/80 p-8">
        <h2 className="text-3xl">{t("Nocturne в Telegram")}</h2>
        <p className="mt-3">
          {t(
            "Задайте вопрос, посмотрите меню и афишу или забронируйте стол прямо в боте.",
          )}
        </p>
        <a
          href={BOT_URL}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-brass px-7 py-3 font-semibold text-night transition-transform hover:-translate-y-0.5"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5">
            <path
              fill="currentColor"
              d="M21.9 4.3 18.6 19.8c-.2 1.1-.9 1.4-1.8.9l-5-3.7-2.4 2.3c-.3.3-.5.5-1 .5l.4-5.1 9.3-8.4c.4-.4-.1-.6-.6-.2L6 13.3 1 11.7c-1.1-.3-1.1-1.1.2-1.6L20.5 2.7c.9-.3 1.7.2 1.4 1.6Z"
            />
          </svg>
          {t("Открыть бота")}
        </a>
      </div>
      <Image
        src="/logo/logo-vertical.svg"
        alt="Nocturne"
        width={180}
        height={160}
        unoptimized
        className="mx-auto mt-12 h-auto w-44"
      />
      <LanguageSwitcher className="mt-8 justify-center" />
      <p className="mt-4">
        {t("Nocturne, Ташкент")}{" "}
        <Link href="/secret" aria-label={t("Секретное меню")} className="px-2">
          ♪
        </Link>
      </p>
      {demo && (
        <p className="mx-auto mt-4 max-w-md text-sm">
          {t(
            "Это демонстрационный проект: адрес, телефон, афиша и цены вымышленные.",
          )}
        </p>
      )}
    </footer>
  );
}
