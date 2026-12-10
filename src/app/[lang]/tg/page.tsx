import type { Metadata } from "next";
import { HomeContent } from "@/components/HomeContent";
import { TelegramInit } from "@/components/TelegramInit";
import { initLocale } from "@/i18n/server";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Nocturne в Telegram",
  robots: { index: false },
};

export default async function TelegramPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  await initLocale(params);

  return (
    <>
      <TelegramInit />
      <HomeContent />
    </>
  );
}
