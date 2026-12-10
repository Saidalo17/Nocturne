import { About } from "@/components/About";
import { Assistant } from "@/components/Assistant";
import { Booking } from "@/components/Booking";
import { CircularCarousel } from "@/components/CircularCarousel";
import { Events } from "@/components/Events";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Address } from "@/components/Address";
import { Faq } from "@/components/Faq";
import { MenuTeaser } from "@/components/MenuTeaser";
import { Motion } from "@/components/Motion";
import { menuItems } from "@/data/demo";

const carouselItems = menuItems.map((item) => ({
  src: item.image,
  alt: item.name,
}));

export default function HomePage() {
  return (
    <Motion>
      <Header />
      <main>
        <div className="h-80 pt-16 sm:h-96">
          <CircularCarousel
            items={carouselItems}
            cardWidth={200}
            gap={25}
            tilt={-5}
            perspective={2500}
            speed={8}
            direction="left"
            momentum={0.6}
            depthFade={0.55}
            cornerRadius={12}
          />
        </div>
        <Hero />
        <MenuTeaser />
        <Events />
        <About />
        <Address />
        <Faq />
        <Booking />
      </main>
      <footer className="px-5 pt-8 pb-24 text-center text-haze">
        Nocturne, Ташкент
      </footer>
      <Assistant />
    </Motion>
  );
}
