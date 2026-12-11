import { initLocale } from "@/i18n/server";
import { Footer } from "@/components/Footer";
import type { Metadata } from "next";
import Image from "next/image";
import { Assistant } from "@/components/Assistant";
import { HappyHour } from "@/components/HappyHour";
import { Header } from "@/components/Header";
import { MenuSection } from "@/components/MenuSection";
import { MenuTakeaway } from "@/components/MenuTakeaway";
import { Motion } from "@/components/Motion";
import { NoirPlaylist } from "@/components/NoirPlaylist";
import { PrintMenu } from "@/components/PrintMenu";
import { RadioButton } from "@/components/RadioButton";
import { SecretCode } from "@/components/SecretCode";
import { getFaq, getSection } from "@/lib/content";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { t } = await initLocale(params);
  return {
    title: `${t("Меню")} | Nocturne`,
    description: t("Кухня, коктейли и десерты Nocturne с ценами в сумах."),
  };
}

export const revalidate = 60;

export default async function MenuPage({ params }: Props) {
  const { t } = await initLocale(params);
  const faq = await getFaq();
  const [happyHour] = await getSection("happyhour");

  return (
    <Motion>
      <Header />
      <main className="menu-ambience min-h-svh">
        <div className="mx-auto grid max-w-6xl items-center gap-6 px-5 pt-28 pb-14 md:grid-cols-2 md:gap-12 md:pt-32">
          <div className="menu-intro text-center md:text-left">
            <p
              lang="en"
              className="text-sm font-semibold tracking-[0.4em] text-brass uppercase"
            >
              Jazz &amp; Dining
            </p>
            <h1 className="mt-4 text-6xl md:text-8xl">{t("Меню")}</h1>
            <div aria-hidden="true" className="deco-rule mt-6" />
            <p className="mx-auto mt-6 max-w-md text-lg leading-relaxed text-haze md:mx-0">
              {t("Кухня до часу ночи, бар до последнего гостя. Цены в сумах.")}
            </p>
            {happyHour?.enabled && (
              <HappyHour
                from={happyHour.from}
                to={happyHour.to}
                text={happyHour.text}
              />
            )}
          </div>
          <div className="menu-photo relative mx-auto aspect-square w-full max-w-xl">
            <Image
              src="/menu/hero.webp"
              alt=""
              fill
              loading="eager"
              fetchPriority="high"
              sizes="(min-width: 768px) 36rem, 100vw"
              className="object-cover"
            />
          </div>
        </div>
        <NoirPlaylist />
        <MenuSection />
        <MenuTakeaway />
        <PrintMenu />
      </main>
      <Footer />
      <SecretCode />
      <RadioButton />
      <Assistant faq={faq} />
    </Motion>
  );
}
