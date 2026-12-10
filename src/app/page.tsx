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
import { PrivateEvents } from "@/components/PrivateEvents";
import { SecretCode } from "@/components/SecretCode";
import { Tonight } from "@/components/Tonight";
import { Address } from "@/components/Address";
import { Faq } from "@/components/Faq";
import { MenuTeaser } from "@/components/MenuTeaser";
import { Motion } from "@/components/Motion";
import Link from "next/link";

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
        <PrivateEvents />
        <Booking />
        <Faq />
        <Address />
      </main>
      <footer className="px-5 pt-8 pb-24 text-center text-haze">
        Nocturne, Ташкент{" "}
        <Link href="/secret" aria-label="Секретное меню" className="px-2">
          ♪
        </Link>
      </footer>
      <SecretCode />
      <RadioButton />
      <Assistant />
    </Motion>
  );
}
