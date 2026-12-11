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

import {
  getCocktails,
  getContacts,
  getEvents,
  getFaq,
  getSection,
  getTexts,
} from "@/lib/content";
import { jsonLd, restaurantData } from "@/lib/structured-data";

/** Весь сайт: показывается на главной и в мини-приложении Telegram. */
export async function HomeContent() {
  const [texts, events, contacts, faq] = await Promise.all([
    getTexts(),
    getEvents(),
    getContacts(),
    getFaq(),
  ]);
  const [weekly, cocktails, gallery, instruments, jazzStyles, playlist] =
    await Promise.all([
      getSection("weekly"),
      getCocktails(),
      getSection("gallery"),
      getSection("instruments"),
      getSection("styles"),
      getSection("playlist"),
    ]);

  return (
    <Motion>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(restaurantData(contacts, events)),
        }}
      />
      <Intro />
      <Header />
      <main>
        <Hero text={texts.hero} />
        <Tonight events={events} weekly={weekly} />
        <About text={texts.about} />
        <Music instruments={instruments} jazzStyles={jazzStyles} />
        <Events />
        <Cocktails cocktails={cocktails} />
        <MenuTeaser />
        <Atmosphere gallery={gallery} />
        <JazzRadio playlist={playlist} />
        <PrivateEvents />
        <Booking phone={contacts.phone} />
        <Faq />
        <Feedback />
        <Address />
      </main>
      <Footer />
      <SecretCode />
      <RadioButton />
      <Assistant faq={faq} />
    </Motion>
  );
}
