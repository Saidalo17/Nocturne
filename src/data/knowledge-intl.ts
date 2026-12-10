// Вопросы и ответы на английском и узбекском.
import type { Knowledge } from "./knowledge";

export const knowledgeIntl: Knowledge[] = [
  {
    category: "venue",
    language: "EN",
    question: "Where are you located?",
    variants: [
      "What is your address?",
      "Address",
      "Where are you?",
      "How do I get there?",
    ],
    keywords: [
      "your address",
      "where located",
      "how to get",
      "address",
      "located",
    ],
    tags: ["address", "location"],
    answer:
      "We are in Tashkent, 21 Taras Shevchenko Street. There is a map at the bottom of the home page.",
  },
  {
    category: "venue",
    language: "EN",
    question: "What are your opening hours?",
    variants: [
      "Opening hours",
      "When are you open?",
      "What time do you close?",
      "Are you open today?",
    ],
    keywords: [
      "opening hours",
      "what time open",
      "what time close",
      "hours",
      "open",
    ],
    tags: ["hours", "schedule"],
    answer:
      "We are open daily from 18:00 to 02:00. The kitchen takes orders until 01:00.",
  },
  {
    category: "venue",
    language: "EN",
    question: "What is your phone number?",
    variants: ["Phone number", "How can I contact you?", "Can I call you?"],
    keywords: ["phone number", "your phone", "contact you", "phone", "call"],
    tags: ["contacts", "phone"],
    answer: "Call us: +998 90 123-45-67.",
  },
  {
    category: "booking",
    language: "EN",
    question: "How do I book a table?",
    variants: [
      "Book a table",
      "I want to book a table",
      "Reservation",
      "Can I reserve a table?",
    ],
    keywords: [
      "book a table",
      "reserve a table",
      "table booking",
      "reservation",
      "book",
    ],
    tags: ["booking", "table"],
    answer:
      "Send a request in the booking section of our site and we will call you back. Or call +998 90 123-45-67.",
  },
  {
    category: "booking",
    language: "EN",
    question: "Do I need a reservation?",
    variants: ["Can I come without a booking?", "Is booking required?"],
    keywords: [
      "without booking",
      "without reservation",
      "need a reservation",
      "required",
    ],
    tags: ["booking"],
    answer:
      "On Fridays, Saturdays and concert nights it is better to book ahead. On weekdays there are usually free tables.",
  },
  {
    category: "booking",
    language: "EN",
    question: "Can I celebrate my birthday here?",
    variants: ["Birthday party", "I want to celebrate a birthday"],
    keywords: ["birthday party", "my birthday", "birthday", "celebrate"],
    tags: ["party"],
    answer:
      "Yes! A table by the stage, a cake from the chef and a song for you: up to 15 guests, from 1 500 000 UZS.",
  },
  {
    category: "booking",
    language: "EN",
    question: "Can we hold a corporate event?",
    variants: ["Corporate event", "Company party"],
    keywords: ["corporate event", "company party", "corporate", "team"],
    tags: ["party"],
    answer:
      "Of course. Half of the hall, dinner and a quartet all evening: up to 30 guests, from 6 000 000 UZS.",
  },
  {
    category: "booking",
    language: "EN",
    question: "Can I rent the whole venue?",
    variants: ["Private party", "Venue rental"],
    keywords: [
      "rent the venue",
      "whole venue",
      "private party",
      "venue rental",
    ],
    tags: ["party"],
    answer:
      "Yes, all of Nocturne can be yours: stage, bar and musicians, up to 60 guests, from 15 000 000 UZS.",
  },
  {
    category: "menu",
    language: "EN",
    question: "What is on the menu?",
    variants: ["Menu", "Show me the menu", "What food do you have?"],
    keywords: ["on the menu", "what food", "menu", "food", "dishes"],
    tags: ["food"],
    answer:
      "We have food, cocktails, wine, shots, lemonades and desserts. The full menu with photos and prices is on the Menu page.",
  },
  {
    category: "menu",
    language: "EN",
    question: "Do you have vegetarian dishes?",
    variants: ["Vegetarian options", "Anything without meat?"],
    keywords: ["vegetarian dishes", "without meat", "vegetarian"],
    tags: ["food"],
    answer:
      "Without meat or fish: porcini risotto, burrata salad and tomato bruschetta. Please check ingredients with your waiter.",
  },
  {
    category: "menu",
    language: "EN",
    question: "What cocktails do you have?",
    variants: ["Cocktails", "What can I drink?"],
    keywords: ["what cocktails", "cocktails", "drink", "bar"],
    tags: ["drinks"],
    answer:
      "Blue in Green (gin and basil) 95 000 UZS, Round Midnight (bourbon and coffee) 105 000 UZS, Take Five (rum and pineapple) 89 000 UZS.",
  },
  {
    category: "menu",
    language: "EN",
    question: "Do you have wine?",
    variants: ["Wine", "Wine list"],
    keywords: ["wine list", "wine", "glass", "prosecco"],
    tags: ["drinks"],
    answer:
      "By the glass: rosé 75 000, prosecco 78 000, chardonnay 80 000, cabernet sauvignon 85 000, pinot noir 95 000 UZS.",
  },
  {
    category: "menu",
    language: "EN",
    question: "Do you have non-alcoholic drinks?",
    variants: ["Non-alcoholic drinks", "Lemonade", "Something without alcohol"],
    keywords: ["without alcohol", "non alcoholic", "lemonade", "soft drinks"],
    tags: ["drinks"],
    answer:
      "Yes: four lemonades from 38 000 to 48 000 UZS and a pomegranate tonic for 45 000 UZS.",
  },
  {
    category: "menu",
    language: "EN",
    question: "What desserts do you have?",
    variants: ["Desserts", "Something sweet"],
    keywords: ["something sweet", "desserts", "cheesecake", "tiramisu"],
    tags: ["food", "sweet"],
    answer:
      "Crème brûlée 55 000, chocolate tart 58 000, tiramisu 60 000, Basque cheesecake 65 000 UZS.",
  },
  {
    category: "music",
    language: "EN",
    question: "How much is the entrance?",
    variants: [
      "Is there a cover charge?",
      "Ticket price",
      "How much is a ticket?",
    ],
    keywords: [
      "cover charge",
      "ticket price",
      "entrance fee",
      "ticket",
      "entrance",
    ],
    tags: ["tickets"],
    answer:
      "The price depends on the night and is shown in the events list. The open jam is free.",
  },
  {
    category: "music",
    language: "EN",
    question: "What time does the music start?",
    variants: ["When does the concert start?", "Live music time"],
    keywords: ["music start", "concert start", "live music", "what time music"],
    tags: ["music", "concert"],
    answer:
      "Usually at 20:00. The exact time of each concert is in the events list.",
  },
  {
    category: "music",
    language: "EN",
    question: "What concerts are coming up?",
    variants: ["Events", "Who is playing?", "Upcoming concerts"],
    keywords: ["upcoming concerts", "who is playing", "events", "concerts"],
    tags: ["music", "program"],
    answer:
      "See the Events section on our site. Bebop on Fridays and Saturdays, swing on Sundays, bossa nova on Wednesdays.",
  },
  {
    category: "music",
    language: "EN",
    question: "Can I play at the jam session?",
    variants: ["Open jam", "Can I bring my instrument?"],
    keywords: ["jam session", "open jam", "instrument", "jam"],
    tags: ["music", "musicians"],
    answer:
      "Yes. Bring your instrument, the rhythm section is already on stage.",
  },
  {
    category: "venue",
    language: "UZ_LATN",
    question: "Telefon raqamingiz qanday?",
    variants: ["Telefon", "Siz bilan qanday bog‘lansam bo‘ladi?"],
    keywords: ["telefon raqami", "telefon", "bog‘lanish"],
    tags: ["aloqa"],
    answer: "Bizga qo‘ng‘iroq qiling: +998 90 123-45-67.",
  },
  {
    category: "booking",
    language: "UZ_LATN",
    question: "Stol band qilish shartmi?",
    variants: ["Bronsiz kelsa bo‘ladimi?"],
    keywords: ["bronsiz kelish", "band qilish shart", "bronsiz"],
    tags: ["bron"],
    answer:
      "Juma, shanba va konsert kunlari oldindan band qilgan ma’qul. Ish kunlari odatda bo‘sh stollar bor.",
  },
  {
    category: "booking",
    language: "UZ_LATN",
    question: "Tug‘ilgan kunni nishonlasa bo‘ladimi?",
    variants: ["Tug‘ilgan kun"],
    keywords: ["tug‘ilgan kun", "nishonlash"],
    tags: ["bayram"],
    answer:
      "Ha! Sahna yonida stol, oshpazdan tort va qo‘shiq: 15 kishigacha, 1 500 000 so‘mdan.",
  },
  {
    category: "booking",
    language: "UZ_LATN",
    question: "Korporativ o‘tkazsa bo‘ladimi?",
    variants: ["Korporativ", "Butun zalni ijaraga olsa bo‘ladimi?"],
    keywords: ["korporativ tadbir", "zalni ijaraga", "korporativ"],
    tags: ["bayram"],
    answer:
      "Albatta. Korporativ 30 kishigacha 6 000 000 so‘mdan, butun zal 60 kishigacha 15 000 000 so‘mdan.",
  },
  {
    category: "menu",
    language: "UZ_LATN",
    question: "Qanday kokteyllar bor?",
    variants: ["Kokteyllar", "Nima ichsa bo‘ladi?"],
    keywords: ["qanday kokteyl", "kokteyl", "ichimlik"],
    tags: ["ichimliklar"],
    answer:
      "Blue in Green 95 000, Round Midnight 105 000, Take Five 89 000 so‘m.",
  },
  {
    category: "menu",
    language: "UZ_LATN",
    question: "Alkogolsiz ichimliklar bormi?",
    variants: ["Limonad bormi?"],
    keywords: ["alkogolsiz ichimlik", "alkogolsiz", "limonad"],
    tags: ["ichimliklar"],
    answer:
      "Ha: to‘rt xil limonad 38 000 dan 48 000 so‘mgacha va anorli tonik 45 000 so‘m.",
  },
  {
    category: "menu",
    language: "UZ_LATN",
    question: "Qanday shirinliklar bor?",
    variants: ["Shirinliklar", "Desert bormi?"],
    keywords: ["qanday shirinlik", "shirinlik", "desert"],
    tags: ["taom"],
    answer:
      "Krem-bryule 55 000, shokoladli tart 58 000, tiramisu 60 000, chizkeyk 65 000 so‘m.",
  },
  {
    category: "music",
    language: "UZ_LATN",
    question: "Kirish qancha turadi?",
    variants: ["Chipta narxi", "Kirish pullikmi?"],
    keywords: ["kirish narxi", "chipta narxi", "kirish qancha", "chipta"],
    tags: ["chipta"],
    answer:
      "Narx kechaga bog‘liq va afishada ko‘rsatilgan. Ochiq jemga kirish bepul.",
  },
  {
    category: "music",
    language: "UZ_LATN",
    question: "Musiqa soat nechada boshlanadi?",
    variants: ["Konsert qachon boshlanadi?"],
    keywords: ["musiqa boshlanadi", "konsert qachon", "soat nechada"],
    tags: ["musiqa"],
    answer: "Odatda 20:00 da. Har bir konsertning aniq vaqti afishada.",
  },
];
