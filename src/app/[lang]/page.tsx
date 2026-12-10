import { HomeContent } from "@/components/HomeContent";
import { initLocale } from "@/i18n/server";

// Страница пересобирается раз в минуту, чтобы правки из базы появлялись сами.
export const revalidate = 60;

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  await initLocale(params);

  return <HomeContent />;
}
