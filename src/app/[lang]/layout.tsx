import type { Metadata } from "next";
import type { ReactNode } from "react";
import { isLocale, locales, translator } from "@/i18n";
import { LocaleProvider } from "@/i18n/client";
import { initLocale } from "@/i18n/server";

type Props = { params: Promise<{ lang: string }> };

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const t = translator(isLocale(lang) ? lang : "ru");
  const title = t("Nocturne, джаз-бар и ресторан в Ташкенте");
  const description = t(
    "Живой джаз по вечерам, кухня и коктейли. Меню, афиша и бронирование столов.",
  );
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      siteName: "Nocturne",
      images: ["/art/saxophonist.webp"],
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function LocaleLayout({
  params,
  children,
}: Props & { children: ReactNode }) {
  const { locale } = await initLocale(params);

  return (
    <div lang={locale} className="contents">
      <LocaleProvider locale={locale}>{children}</LocaleProvider>
    </div>
  );
}
