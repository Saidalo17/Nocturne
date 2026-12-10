// Демонстрационный контент. На этапе 3 переедет в базу данных.

export type MenuSectionId = "kitchen" | "bar" | "dessert";

export type MenuItem = {
  name: string;
  description: string;
  priceSum: number;
  section: MenuSectionId;
};

export const menuSections: { id: MenuSectionId; title: string }[] = [
  { id: "kitchen", title: "Кухня" },
  { id: "bar", title: "Бар" },
  { id: "dessert", title: "Десерты" },
];

export const menuItems: MenuItem[] = [
  {
    section: "kitchen",
    name: "Тартар из говядины",
    description: "Каперсы, желток, тост на сливочном масле",
    priceSum: 115000,
  },
  {
    section: "kitchen",
    name: "Каре ягнёнка",
    description: "Печёный баклажан, гранатовый соус",
    priceSum: 215000,
  },
  {
    section: "kitchen",
    name: "Ризотто с белыми грибами",
    description: "Пармезан, тимьяновое масло",
    priceSum: 98000,
  },
  {
    section: "kitchen",
    name: "Сибас на гриле",
    description: "Фенхель, лимон, зелёное масло",
    priceSum: 175000,
  },
  {
    section: "bar",
    name: "Blue in Green",
    description: "Джин, базилик, лайм, зелёный шартрез",
    priceSum: 95000,
  },
  {
    section: "bar",
    name: "Round Midnight",
    description: "Бурбон, кофейный ликёр, апельсиновый биттер",
    priceSum: 105000,
  },
  {
    section: "bar",
    name: "Take Five",
    description: "Ром, ананас, пять специй",
    priceSum: 89000,
  },
  {
    section: "bar",
    name: "Гранатовый тоник",
    description: "Без алкоголя: гранат, розмарин, тоник",
    priceSum: 45000,
  },
  {
    section: "dessert",
    name: "Баскский чизкейк",
    description: "Инжир и мёд",
    priceSum: 65000,
  },
  {
    section: "dessert",
    name: "Шоколадный тарт",
    description: "Морская соль, сливки",
    priceSum: 58000,
  },
];

export type BarEvent = {
  title: string;
  description: string;
  startsAt: string;
  coverSum: number;
};

export const events: BarEvent[] = [
  {
    title: "Квартет «Чорсу»",
    description: "Хард-боп и темы узбекских композиторов",
    startsAt: "2026-12-18T20:00:00+05:00",
    coverSum: 120000,
  },
  {
    title: "Вечер вокала",
    description: "Стандарты из репертуара Эллы Фицджеральд",
    startsAt: "2026-12-19T20:30:00+05:00",
    coverSum: 100000,
  },
  {
    title: "Открытый джем",
    description: "Приносите инструмент, ритм-секция уже на сцене",
    startsAt: "2026-12-23T21:00:00+05:00",
    coverSum: 0,
  },
  {
    title: "Новогодняя ночь",
    description: "Биг-бенд, ужин из пяти подач",
    startsAt: "2026-12-31T21:00:00+05:00",
    coverSum: 850000,
  },
];

export const contacts = {
  address: "Ташкент, улица Тараса Шевченко, 21",
  phone: "+998901234567",
  hours: "Ежедневно с 18:00 до 02:00",
};
