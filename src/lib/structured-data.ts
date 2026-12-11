// Описание ресторана для поисковиков (schema.org).
import { SITE_URL } from "./site";

type Contacts = { address: string; phone: string; demo?: boolean };

type Show = {
  id: number;
  title: string;
  description: string;
  startsAt: string;
  coverSum: number;
  image: string;
};

/** Пока данные демонстрационные, адрес и телефон поисковикам не сообщаем. */
export function restaurantData(contacts: Contacts, events: Show[]) {
  const real = contacts.demo === false;
  return {
    "@context": "https://schema.org",
    "@type": ["Restaurant", "BarOrPub"],
    name: "Nocturne",
    url: SITE_URL,
    image: `${SITE_URL}/art/saxophonist.webp`,
    logo: `${SITE_URL}/logo/avatar.png`,
    servesCuisine: "European",
    priceRange: "$$",
    currenciesAccepted: "UZS",
    acceptsReservations: true,
    hasMenu: `${SITE_URL}/menu`,
    ...(real && {
      telephone: contacts.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: contacts.address,
        addressLocality: "Ташкент",
        addressCountry: "UZ",
      },
      event: events.map((event) => ({
        "@type": "MusicEvent",
        name: event.title,
        description: event.description,
        startDate: event.startsAt,
        url: `${SITE_URL}/events/${event.id}`,
        image: `${SITE_URL}${event.image}`,
        offers: {
          "@type": "Offer",
          price: event.coverSum,
          priceCurrency: "UZS",
        },
      })),
    }),
  };
}

/** Символ «<» экранируется, чтобы текст из админки не закрыл тег script. */
export function jsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
