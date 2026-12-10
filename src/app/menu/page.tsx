import type { Metadata } from "next";
import { Assistant } from "@/components/Assistant";
import { CircularCarousel } from "@/components/CircularCarousel";
import { Header } from "@/components/Header";
import { MenuSection } from "@/components/MenuSection";
import { Motion } from "@/components/Motion";
import { menuItems } from "@/data/demo";

export const metadata: Metadata = {
  title: "Меню | Nocturne",
  description: "Кухня, коктейли и десерты Nocturne с ценами в сумах.",
};

const carouselItems = menuItems.map((item) => ({
  src: item.image,
  alt: item.name,
}));

export default function MenuPage() {
  return (
    <Motion>
      <Header />
      <main className="min-h-svh">
        <div className="h-[26rem] pt-16 sm:h-[31rem]">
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
        <MenuSection />
      </main>
      <Assistant />
    </Motion>
  );
}
