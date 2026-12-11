import { initLocale } from "@/i18n/server";
import { Footer } from "@/components/Footer";
import type { Metadata } from "next";
import { Assistant } from "@/components/Assistant";
import { CircularCarousel } from "@/components/CircularCarousel";
import { Curtains } from "@/components/Curtains";
import { HappyHour } from "@/components/HappyHour";
import { Header } from "@/components/Header";
import { MenuSection } from "@/components/MenuSection";
import { MenuTakeaway } from "@/components/MenuTakeaway";
import { Motion } from "@/components/Motion";
import { PrintMenu } from "@/components/PrintMenu";
import { RadioButton } from "@/components/RadioButton";
import { SecretCode } from "@/components/SecretCode";
import { Spotlight } from "@/components/Spotlight";
import { getFaq, getMenuItems, getSection } from "@/lib/content";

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
  const carouselItems = (await getMenuItems()).map((item) => ({
    src: item.image,
    alt: t(item.name),
  }));

  return (
    <Motion>
      <Header />
      <main className="min-h-svh">
        <div className="relative isolate overflow-hidden pt-20 pb-10 text-center">
          <div aria-hidden="true" className="absolute inset-0 -z-10">
            <div className="smoke smoke-stage" />
          </div>
          <div className="absolute inset-0 -z-10">
            <Spotlight />
          </div>
          <div className="absolute inset-0 -z-10">
            <Curtains />
          </div>
          <div className="h-80 sm:h-96">
            <CircularCarousel
              items={carouselItems}
              cardWidth={200}
              gap={25}
              tilt={-5}
              perspective={2500}
              speed={14}
              direction="left"
              momentum={0.6}
              depthFade={0.55}
              cornerRadius={12}
            />
          </div>
          <h1 className="mt-6 text-6xl md:text-8xl">{t("Меню")}</h1>
          <p className="mx-auto mt-4 max-w-md px-5 text-lg text-haze">
            {t("Кухня до часу ночи, бар до последнего гостя. Цены в сумах.")}
          </p>
          {happyHour?.enabled && (
            <div className="px-5">
              <HappyHour
                from={happyHour.from}
                to={happyHour.to}
                text={happyHour.text}
              />
            </div>
          )}
        </div>
        <div aria-hidden="true" className="bulbs" />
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
