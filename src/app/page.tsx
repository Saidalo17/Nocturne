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
import { getContacts, getEvents } from "@/lib/content";

// Страница пересобирается раз в минуту, чтобы правки из базы появлялись сами.
export const revalidate = 60;

export default async function HomePage() {
  const [events, contacts] = await Promise.all([getEvents(), getContacts()]);

  return (
    <Motion>
      <Intro />
      <Header />
      <main>
        <Hero />
        <Tonight events={events} />
        <About />
        <Music />
        <Events />
        <Cocktails />
        <MenuTeaser />
        <Atmosphere />
        <JazzRadio />
        <PrivateEvents />
        <Booking phone={contacts.phone} />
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
