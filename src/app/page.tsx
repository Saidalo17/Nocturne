import { About } from "@/components/About";
import { Assistant } from "@/components/Assistant";
import { Booking } from "@/components/Booking";
import { Events } from "@/components/Events";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Intro } from "@/components/Intro";
import { Music } from "@/components/Music";
import { Tonight } from "@/components/Tonight";
import { Address } from "@/components/Address";
import { Faq } from "@/components/Faq";
import { MenuTeaser } from "@/components/MenuTeaser";
import { Motion } from "@/components/Motion";

export default function HomePage() {
  return (
    <Motion>
      <Intro />
      <Header />
      <main>
        <Hero />
        <Tonight />
        <About />
        <Music />
        <Events />
        <MenuTeaser />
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
