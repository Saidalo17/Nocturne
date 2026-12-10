import { About } from "@/components/About";
import { Assistant } from "@/components/Assistant";
import { Booking } from "@/components/Booking";
import { Events } from "@/components/Events";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { MenuSection } from "@/components/MenuSection";
import { Motion } from "@/components/Motion";

export default function HomePage() {
  return (
    <Motion>
      <Header />
      <main>
        <Hero />
        <MenuSection />
        <Events />
        <About />
        <Booking />
      </main>
      <footer className="px-5 pt-8 pb-24 text-center text-haze">
        Nocturne, Ташкент
      </footer>
      <Assistant />
    </Motion>
  );
}
