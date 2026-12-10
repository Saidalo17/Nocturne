import { About } from "@/components/About";
import { Assistant } from "@/components/Assistant";
import { Atmosphere } from "@/components/Atmosphere";
import { Booking } from "@/components/Booking";
import { Cocktails } from "@/components/Cocktails";
import { JazzRadio } from "@/components/JazzRadio";
import { RadioButton } from "@/components/RadioButton";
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
        <Cocktails />
        <MenuTeaser />
        <Atmosphere />
        <JazzRadio />
        <Address />
        <Faq />
        <Booking />
      </main>
      <footer className="px-5 pt-8 pb-24 text-center text-haze">
        Nocturne, Ташкент
      </footer>
      <RadioButton />
      <Assistant />
    </Motion>
  );
}
