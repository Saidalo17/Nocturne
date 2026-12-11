import { initLocale } from "@/i18n/server";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Header } from "@/components/Header";
import { Motion } from "@/components/Motion";
import { Spotlight } from "@/components/Spotlight";
import { getSection } from "@/lib/content";
import { formatSum } from "@/lib/format";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Секретное меню | Nocturne",
  robots: { index: false, follow: false },
};

export default async function SecretPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { locale, t } = await initLocale(params);
  const secretItems = await getSection("secret");
  return (
    <Motion>
      <Header />
      <main className="relative isolate min-h-svh overflow-hidden px-5 pt-32 pb-24">
        <div className="absolute inset-0 -z-10">
          <Spotlight />
        </div>
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-5xl text-brass md:text-6xl">
            {t("Секретное меню")}
          </h1>
          <p className="mt-5 text-lg text-haze">
            {t(
              "Вы нашли его. Назовите бармену любую позицию: в обычном меню их нет.",
            )}
          </p>
        </div>
        <ul className="mx-auto mt-14 max-w-3xl space-y-8">
          {secretItems.map((item) => (
            <li key={item.name} className="flex items-center gap-6">
              <div className="relative size-28 shrink-0 overflow-hidden rounded-full border-2 border-brass">
                <Image
                  src={item.image}
                  alt={t(item.name)}
                  fill
                  sizes="112px"
                  className="object-cover"
                />
              </div>
              <div>
                <h2 className="text-3xl">{t(item.name)}</h2>
                <p className="mt-1 text-haze">{t(item.description)}</p>
                <p className="mt-2 font-semibold text-brass">
                  {formatSum(item.priceSum, locale)}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-16 text-center">
          <Link href="/" className="underline hover:text-brass">
            {t("Вернуться в зал")}
          </Link>
        </p>
      </main>
    </Motion>
  );
}
