// Демонстрационный контент. На этапе 3 переедет в базу данных.

export type MenuSectionId =
  | "kitchen"
  | "bar"
  | "wine"
  | "sparkling-zero"
  | "wine-zero"
  | "shots"
  | "lemonade"
  | "dessert";

export type MenuItem = {
  name: string;
  description: string;
  priceSum: number;
  section: MenuSectionId;
  image: string;
  composition?: string;
  allergens?: string[];
  portion?: string;
  tags?: string[];
  /** Название напитка, который шеф советует к блюду. */
  pairing?: string;
  isAvailable?: boolean;
};

export const menuSections: {
  id: MenuSectionId;
  title: string;
  lead: string;
}[] = [
  { id: "kitchen", title: "Кухня", lead: "Ужин, который не мешает слушать." },
  { id: "bar", title: "Бар", lead: "Коктейли с именами джазовых стандартов." },
  { id: "wine", title: "Вино", lead: "Бокалами, чтобы попробовать разное." },
  {
    id: "sparkling-zero",
    title: "Безалкогольное игристое",
    lead: "Пузырьки шампанского без алкоголя.",
  },
  {
    id: "wine-zero",
    title: "Безалкогольное вино",
    lead: "Всё от вина, кроме градуса.",
  },
  { id: "shots", title: "Шоты", lead: "Для тостов между отделениями." },
  { id: "lemonade", title: "Лимонады", lead: "Холодные и без алкоголя." },
  { id: "dessert", title: "Десерты", lead: "На бис." },
];

export const menuItems: MenuItem[] = [
  {
    section: "kitchen",
    name: "Тартар из говядины",
    image: "/menu/premium/tartare.webp",
    description: "Каперсы, желток, тост на сливочном масле",
    priceSum: 115000,
  },
  {
    section: "kitchen",
    name: "Каре ягнёнка",
    image: "/menu/premium/lamb.webp",
    description: "Печёный баклажан, гранатовый соус",
    priceSum: 215000,
  },
  {
    section: "kitchen",
    name: "Ризотто с белыми грибами",
    image: "/menu/premium/risotto.webp",
    description: "Пармезан, тимьяновое масло",
    priceSum: 98000,
  },
  {
    section: "kitchen",
    name: "Сибас на гриле",
    image: "/menu/premium/seabass.webp",
    description: "Фенхель, лимон, зелёное масло",
    priceSum: 175000,
  },
  {
    section: "bar",
    name: "Blue in Green",
    image: "/menu/premium/blue-in-green.webp",
    description: "Джин, базилик, лайм, зелёный шартрез",
    priceSum: 95000,
  },
  {
    section: "bar",
    name: "Round Midnight",
    image: "/menu/premium/round-midnight.webp",
    description: "Бурбон, кофейный ликёр, апельсиновый биттер",
    priceSum: 105000,
  },
  {
    section: "bar",
    name: "Take Five",
    image: "/menu/premium/take-five.webp",
    description: "Ром, ананас, пять специй",
    priceSum: 89000,
  },
  {
    section: "bar",
    name: "Гранатовый тоник",
    image: "/menu/premium/pomegranate.webp",
    description: "Без алкоголя: гранат, розмарин, тоник",
    priceSum: 45000,
  },
  {
    section: "dessert",
    name: "Баскский чизкейк",
    image: "/menu/premium/cheesecake.webp",
    description: "Инжир и мёд",
    priceSum: 65000,
  },
  {
    section: "dessert",
    name: "Шоколадный тарт",
    image: "/menu/premium/tart.webp",
    description: "Морская соль, сливки",
    priceSum: 58000,
  },
  {
    section: "kitchen",
    name: "Стейк рибай",
    image: "/menu/premium/steak.webp",
    description: "Спаржа, морковь, перечный соус",
    priceSum: 245000,
  },
  {
    section: "kitchen",
    name: "Паста с креветками",
    image: "/menu/premium/pasta.webp",
    description: "Томаты черри, чеснок, петрушка",
    priceSum: 125000,
  },
  {
    section: "kitchen",
    name: "Салат с бурратой",
    image: "/menu/premium/burrata.webp",
    description: "Спелые томаты, базилик, оливковое масло",
    priceSum: 92000,
  },
  {
    section: "kitchen",
    name: "Брускетта с томатами",
    image: "/menu/premium/bruschetta.webp",
    description: "Хлеб на закваске, моцарелла, базилик",
    priceSum: 62000,
  },
  {
    section: "wine",
    name: "Каберне Совиньон",
    image: "/menu/premium/cabernet.webp",
    description: "Красное сухое, бокал 150 мл",
    priceSum: 85000,
  },
  {
    section: "wine",
    name: "Пино Нуар",
    image: "/menu/premium/pinot-noir.webp",
    description: "Красное сухое, бокал 150 мл",
    priceSum: 95000,
  },
  {
    section: "wine",
    name: "Шардоне",
    image: "/menu/premium/chardonnay.webp",
    description: "Белое сухое, бокал 150 мл",
    priceSum: 80000,
  },
  {
    section: "wine",
    name: "Розе",
    image: "/menu/premium/rose-wine.webp",
    description: "Розовое сухое, бокал 150 мл",
    priceSum: 75000,
  },
  {
    section: "wine",
    name: "Просекко",
    image: "/menu/premium/prosecco.webp",
    description: "Игристое брют, бокал 125 мл",
    priceSum: 78000,
  },
  {
    section: "dessert",
    name: "Тирамису",
    image: "/menu/premium/tiramisu.webp",
    description: "Маскарпоне, эспрессо, какао",
    priceSum: 60000,
  },
  {
    section: "dessert",
    name: "Крем-брюле",
    image: "/menu/premium/creme-brulee.webp",
    description: "Ваниль, малина, мята",
    priceSum: 55000,
  },
  {
    section: "shots",
    name: "Текила с лаймом",
    image: "/menu/premium/shot-tequila.webp",
    description: "Серебряная текила, соль, лайм, 40 мл",
    priceSum: 55000,
  },
  {
    section: "shots",
    name: "Лимонный сет",
    image: "/menu/premium/shot-lemon.webp",
    description: "Три шота с лимоном и солёной кромкой",
    priceSum: 135000,
  },
  {
    section: "shots",
    name: "Сет настоек",
    image: "/menu/premium/shot-set.webp",
    description: "Три домашние настойки на выбор бармена",
    priceSum: 120000,
  },
  {
    section: "shots",
    name: "Слоёный сет",
    image: "/menu/premium/shot-orange.webp",
    description: "Три разноцветных коктейля с апельсином",
    priceSum: 150000,
  },
  {
    section: "lemonade",
    name: "Классический лимонад",
    image: "/menu/premium/lemonade-classic.webp",
    description: "Лимон, сахарный сироп, содовая, 400 мл",
    priceSum: 38000,
  },
  {
    section: "lemonade",
    name: "Клубничный лимонад",
    image: "/menu/premium/lemonade-strawberry.webp",
    description: "Свежая клубника и мята, 400 мл",
    priceSum: 45000,
  },
  {
    section: "lemonade",
    name: "Мята и лайм",
    image: "/menu/premium/lemonade-mint.webp",
    description: "Лайм, мята, содовая, 400 мл",
    priceSum: 42000,
  },
  {
    section: "lemonade",
    name: "Манговый лимонад",
    image: "/menu/premium/lemonade-mango.webp",
    description: "Манго, лайм, колотый лёд, 400 мл",
    priceSum: 48000,
  },
  {
    section: "sparkling-zero",
    name: "French Bloom Le Blanc",
    image: "/menu/premium/french-bloom.webp",
    description: "Органическое игристое из Шардоне, Франция",
    priceSum: 120000,
  },
  {
    section: "sparkling-zero",
    name: "Noughty Sparkling Chardonnay",
    image: "/menu/premium/noughty.webp",
    description: "Сухое игристое: зелёное яблоко и цитрус",
    priceSum: 85000,
  },
  {
    section: "sparkling-zero",
    name: "Freixenet 0.0 Sparkling Rosé",
    image: "/menu/premium/freixenet.webp",
    description: "Розовое игристое из Испании с красными ягодами",
    priceSum: 70000,
  },
  {
    section: "sparkling-zero",
    name: "Pierre Zéro Sparkling Muscat",
    image: "/menu/premium/pierre-zero.webp",
    description: "Мягкое сладкое игристое: персик и цветы",
    priceSum: 65000,
  },
  {
    section: "wine-zero",
    name: "Lussory Premium Tempranillo",
    image: "/menu/premium/lussory.webp",
    description: "Красное из Темпранильо, Испания: спелая вишня",
    priceSum: 75000,
  },
  {
    section: "wine-zero",
    name: "Ariel Cabernet Sauvignon",
    image: "/menu/premium/ariel.webp",
    description: "Красное из Каберне с нотами дуба и смородины",
    priceSum: 80000,
  },
  {
    section: "wine-zero",
    name: "McGuigan Zero Sauvignon Blanc",
    image: "/menu/premium/mcguigan.webp",
    description: "Белое из Австралии: лайм и маракуйя",
    priceSum: 60000,
  },
  {
    section: "wine-zero",
    name: "Lautus Rosé",
    image: "/menu/premium/lautus.webp",
    description: "Розовое из Южной Африки: клубника и арбуз",
    priceSum: 78000,
  },
  {
    section: "dessert",
    name: "Шоколадно-фисташковый торт",
    image: "/menu/premium/pistachio-cake.webp",
    description: "Тёмный шоколад, фисташки, свежая малина",
    priceSum: 72000,
  },
];

export type BarEvent = {
  title: string;
  description: string;
  startsAt: string;
  coverSum: number;
  image: string;
};

export const events: BarEvent[] = [
  {
    title: "Квартет «Чорсу»",
    description: "Хард-боп и темы узбекских композиторов",
    startsAt: "2026-12-18T20:00:00+05:00",
    coverSum: 120000,
    image: "/art/event-band.webp",
  },
  {
    title: "Вечер вокала",
    description: "Стандарты из репертуара Эллы Фицджеральд",
    startsAt: "2026-12-19T20:30:00+05:00",
    coverSum: 100000,
    image: "/art/event-vocal.webp",
  },
  {
    title: "Открытый джем",
    description: "Приносите инструмент, ритм-секция уже на сцене",
    startsAt: "2026-12-23T21:00:00+05:00",
    coverSum: 0,
    image: "/art/event-jam.webp",
  },
  {
    title: "Новогодняя ночь",
    description: "Биг-бенд, ужин из пяти подач",
    startsAt: "2026-12-31T21:00:00+05:00",
    coverSum: 850000,
    image: "/art/event-night.webp",
  },
];

export const contacts = {
  address: "Ташкент, улица Тараса Шевченко, 21",
  phone: "+998901234567",
  hours: "Ежедневно с 18:00 до 02:00",
  // Пока true, сайт предупреждает, что адрес, телефон и афиша вымышлены.
  demo: true,
};

export const faq: { question: string; answer: string }[] = [
  {
    question: "Нужно ли бронировать стол?",
    answer:
      "В пятницу, субботу и на концерты лучше забронировать заранее. В будни свободные столы обычно есть.",
  },
  {
    question: "Сколько стоит вход?",
    answer:
      "Цена зависит от вечера и указана в афише. На открытый джем вход свободный.",
  },
  {
    question: "Во сколько начинается музыка?",
    answer: "Обычно в 20:00. Точное время каждого концерта есть в афише.",
  },
  {
    question: "Есть ли напитки без алкоголя?",
    answer: "Да: четыре вида лимонада и гранатовый тоник с розмарином.",
  },
  {
    question: "Можно ли прийти поиграть на джеме?",
    answer: "Да. Приносите инструмент, ритм-секция уже на сцене.",
  },
];

export const instruments = [
  {
    name: "Саксофон",
    text: "Ведёт мелодию и разговаривает с залом. Его слышно ещё с улицы.",
    image: "/art/card-sax.webp",
  },
  {
    name: "Фортепиано",
    text: "Задаёт гармонию. В тихие вечера играет в одиночку.",
    image: "/art/card-piano.webp",
  },
  {
    name: "Контрабас",
    text: "Держит ритм шагающим басом, под который хочется остаться ещё.",
    image: "/art/card-bass.webp",
  },
];

export const jazzStyles = [
  {
    name: "Свинг",
    text: "Танцевальный джаз тридцатых с упругим ритмом.",
    when: "По воскресеньям.",
  },
  {
    name: "Бибоп",
    text: "Быстрые темы и смелые импровизации, музыка для внимательного слушателя.",
    when: "По пятницам и субботам.",
  },
  {
    name: "Кул-джаз",
    text: "Спокойный, прохладный звук, под который удобно разговаривать.",
    when: "По вторникам.",
  },
  {
    name: "Босса-нова",
    text: "Бразильский ритм, мягкая гитара и голос вполсилы.",
    when: "По средам.",
  },
];

// Обычная программа по дням недели, начиная с воскресенья.
export const weeklyProgram = [
  {
    time: "19:00",
    title: "Воскресный свинг",
    description: "Трио играет стандарты тридцатых",
  },
  {
    time: "20:00",
    title: "Вечер пластинок",
    description: "Слушаем классические альбомы целиком",
  },
  {
    time: "20:00",
    title: "Кул-джаз у рояля",
    description: "Фортепиано соло и приглушённый свет",
  },
  {
    time: "20:00",
    title: "Босса-нова",
    description: "Голос, гитара и перкуссия",
  },
  {
    time: "20:00",
    title: "Дуэт: контрабас и саксофон",
    description: "Камерный вечер без микрофонов",
  },
  {
    time: "20:30",
    title: "Пятничный квартет",
    description: "Бибоп в двух отделениях",
  },
  {
    time: "20:30",
    title: "Субботний квинтет",
    description: "Большая программа, а после полуночи джем",
  },
];

export const cocktails = [
  {
    name: "Blue in Green",
    image: "/menu/premium/blue-in-green.webp",
    taste: "Свежий и травяной: джин, базилик, лайм и зелёный шартрез.",
    notes: [
      { label: "Крепость", level: 3 },
      { label: "Сладость", level: 2 },
      { label: "Кислинка", level: 4 },
    ],
    priceSum: 95000,
  },
  {
    name: "Round Midnight",
    image: "/menu/premium/round-midnight.webp",
    taste: "Тёмный и глубокий: бурбон, кофейный ликёр и апельсиновый биттер.",
    notes: [
      { label: "Крепость", level: 5 },
      { label: "Сладость", level: 3 },
      { label: "Кислинка", level: 1 },
    ],
    priceSum: 105000,
  },
  {
    name: "Take Five",
    image: "/menu/premium/take-five.webp",
    taste: "Тёплый и пряный: ром, ананас и пять специй.",
    notes: [
      { label: "Крепость", level: 3 },
      { label: "Сладость", level: 4 },
      { label: "Кислинка", level: 2 },
    ],
    priceSum: 89000,
  },
  {
    name: "Гранатовый тоник",
    image: "/menu/premium/pomegranate.webp",
    taste: "Без алкоголя: терпкий гранат, розмарин и горчинка тоника.",
    notes: [
      { label: "Крепость", level: 0 },
      { label: "Сладость", level: 2 },
      { label: "Кислинка", level: 3 },
    ],
    priceSum: 45000,
  },
];

export const gallery = [
  { image: "/art/club.webp", caption: "Квинтет на сцене", wide: true },
  { image: "/art/bar.webp", caption: "За барной стойкой", wide: true },
  { image: "/art/lounge.webp", caption: "Кресла у окна", wide: true },
  { image: "/art/rooftop.webp", caption: "Терраса над городом", wide: false },
  { image: "/art/card-bass.webp", caption: "Контрабас в деле", wide: false },
  { image: "/art/lady.webp", caption: "Вечер в клубе", wide: true },
  { image: "/art/saxophonist.webp", caption: "Соло на саксофоне", wide: true },
];

export const playlist = [
  { title: "So What", artist: "Miles Davis" },
  { title: "Take Five", artist: "The Dave Brubeck Quartet" },
  { title: "Round Midnight", artist: "Thelonious Monk" },
  { title: "My Favorite Things", artist: "John Coltrane" },
  { title: "The Girl from Ipanema", artist: "Stan Getz, João Gilberto" },
  { title: "Feeling Good", artist: "Nina Simone" },
];

export const privateEvents = [
  {
    title: "День рождения",
    text: "Стол у сцены, торт от шефа и песня для именинника.",
    guests: "до 15 гостей",
    fromSum: 1500000,
  },
  {
    title: "Свидание",
    text: "Тихий столик, свечи, цветы и мелодия на ваш выбор.",
    guests: "на двоих",
    fromSum: 450000,
  },
  {
    title: "Корпоратив",
    text: "Половина зала, фуршет или ужин и квартет на весь вечер.",
    guests: "до 30 гостей",
    fromSum: 6000000,
  },
  {
    title: "Частная вечеринка",
    text: "Весь Nocturne только ваш: сцена, бар и музыканты.",
    guests: "до 60 гостей",
    fromSum: 15000000,
  },
];

// Координаты в процентах от схемы зала.
export const tables = [
  { id: 1, seats: 2, x: 20, y: 34, zone: "у сцены" },
  { id: 2, seats: 2, x: 40, y: 38, zone: "у сцены" },
  { id: 3, seats: 2, x: 60, y: 38, zone: "у сцены" },
  { id: 4, seats: 2, x: 80, y: 34, zone: "у сцены" },
  { id: 5, seats: 4, x: 12, y: 58, zone: "в центре зала" },
  { id: 6, seats: 4, x: 37, y: 62, zone: "в центре зала" },
  { id: 7, seats: 4, x: 63, y: 62, zone: "в центре зала" },
  { id: 8, seats: 4, x: 88, y: 58, zone: "в центре зала" },
  { id: 9, seats: 8, x: 13, y: 84, zone: "диван в углу" },
  { id: 10, seats: 8, x: 87, y: 84, zone: "диван в углу" },
  { id: 11, seats: 2, x: 9, y: 13, zone: "у окна" },
  { id: 12, seats: 2, x: 91, y: 13, zone: "у окна" },
  { id: 13, seats: 4, x: 28, y: 74, zone: "у бара" },
  { id: 14, seats: 4, x: 50, y: 73, zone: "у бара" },
  { id: 15, seats: 4, x: 72, y: 74, zone: "у бара" },
];

export const secretItems = [
  {
    name: "После полуночи",
    image: "/menu/premium/round-midnight.webp",
    description: "Выдержанный бурбон, дым вишнёвого дерева, горький шоколад",
    priceSum: 145000,
  },
  {
    name: "Соло саксофониста",
    image: "/menu/premium/take-five.webp",
    description: "То, что бармен наливает музыкантам после второго отделения",
    priceSum: 120000,
  },
  {
    name: "Десерт шефа",
    image: "/menu/premium/tiramisu.webp",
    description: "Каждый вечер новый, состав не раскрываем",
    priceSum: 85000,
  },
];

export const texts = {
  hero: "Джаз-бар и ресторан в Ташкенте. Живая музыка по вечерам, кухня до часу ночи.",
  about:
    "Nocturne начался с простой мысли: в Ташкенте должно быть место, где джаз слушают за ужином, вполголоса и до самой ночи. Небольшой зал, сцена в двух шагах от столиков и бармены, которые знают, когда говорить тише.",
};

export const BOT_URL = "https://t.me/NocturneJazzBar_bot";

/** Предложение по времени на странице меню. */
export const happyHour = [
  {
    enabled: true,
    from: "18:00",
    to: "20:00",
    text: "Второй лимонад или коктейль в подарок",
  },
];
