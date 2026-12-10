import { initLocale } from "@/i18n/server";
import { Footer } from "@/components/Footer";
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
import { Feedback } from "@/components/Feedback";
import { MenuTeaser } from "@/components/MenuTeaser";
import { Motion } from "@/components/Motion";

import { getContacts, getEvents, getTexts } from "@/lib/content";

// Страница пересобирается раз в минуту, чтобы правки из базы появлялись сами.
export const revalidate = 60;

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  await initLocale(params);
  const [texts, events, contacts] = await Promise.all([
    getTexts(),
    getEvents(),
    getContacts(),
  ]);

  return (
    <Motion>
      <Intro />
      <Header />
      <main>
        <Hero text={texts.hero} />
        <Tonight events={events} />
        <About text={texts.about} />
        <Music />
        <Events />
        <Cocktails />
        <MenuTeaser />
        <Atmosphere />
        <JazzRadio />
        <PrivateEvents />
        <Booking phone={contacts.phone} />
        <Faq />
        <Feedback />
        <Address />
      </main>
      <Footer />
      <SecretCode />
      <RadioButton />
      <Assistant />
    </Motion>
  );
}
