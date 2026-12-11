// Состав и аллергены демо-меню. Перед открытием их должен проверить шеф.

export const allergenNames: Record<string, string> = {
  gluten: "глютен",
  milk: "молоко",
  eggs: "яйца",
  fish: "рыба",
  shellfish: "морепродукты",
  nuts: "орехи",
  sulphites: "сульфиты",
  celery: "сельдерей",
  mustard: "горчица",
};

type Info = [allergens: string, ru: string, uz: string, en: string];

const wine: Info = [
  "sulphites",
  "Виноградное вино",
  "Uzum vinosi",
  "Grape wine",
];

const stillZero: Info = [
  "sulphites",
  "Виноградное вино, из которого убрали алкоголь (остаётся не больше 0,5%)",
  "Alkogoli chiqarilgan uzum vinosi (0,5% dan oshmaydi)",
  "Grape wine with the alcohol removed (no more than 0.5% left)",
];

const sparklingZero: Info = [
  "sulphites",
  "Игристое виноградное вино без алкоголя (не больше 0,5%)",
  "Alkogolsiz gazli uzum vinosi (0,5% dan oshmaydi)",
  "Alcohol-free sparkling grape wine (no more than 0.5%)",
];

const items: Record<string, Info> = {
  "Шоколадно-фисташковый торт": [
    "gluten milk eggs nuts",
    "Тёмный шоколад, сливки, яйца, мука, фисташки, малина, мята",
    "Qora shokolad, qaymoq, tuxum, un, pista, malina, yalpiz",
    "Dark chocolate, cream, eggs, flour, pistachios, raspberry, mint",
  ],
  "French Bloom Le Blanc": sparklingZero,
  "Noughty Sparkling Chardonnay": sparklingZero,
  "Freixenet 0.0 Sparkling Rosé": sparklingZero,
  "Pierre Zéro Sparkling Muscat": sparklingZero,
  "Lussory Premium Tempranillo": stillZero,
  "Ariel Cabernet Sauvignon": stillZero,
  "McGuigan Zero Sauvignon Blanc": stillZero,
  "Lautus Rosé": stillZero,
  "Тартар из говядины": [
    "gluten milk eggs mustard",
    "Говяжья вырезка, каперсы, лук-шалот, горчица, яичный желток, хлеб, сливочное масло",
    "Mol go‘shti filesi, kapers, shalot piyozi, xantal, tuxum sarig‘i, non, sariyog‘",
    "Beef tenderloin, capers, shallot, mustard, egg yolk, bread, butter",
  ],
  "Каре ягнёнка": [
    "",
    "Каре ягнёнка, баклажан, гранатовый сок, чеснок, оливковое масло",
    "Qo‘zi qovurg‘asi, baqlajon, anor sharbati, sarimsoq, zaytun moyi",
    "Rack of lamb, aubergine, pomegranate juice, garlic, olive oil",
  ],
  "Ризотто с белыми грибами": [
    "milk celery sulphites",
    "Рис арборио, белые грибы, бульон, белое вино, пармезан, сливочное масло, тимьян",
    "Arborio guruchi, oq qo‘ziqorin, qaynatma sho‘rva, oq vino, parmezan, sariyog‘, tog‘ jambili",
    "Arborio rice, porcini, stock, white wine, parmesan, butter, thyme",
  ],
  "Сибас на гриле": [
    "fish",
    "Сибас, фенхель, лимон, петрушка, оливковое масло",
    "Sibas balig‘i, arpabodiyon, limon, petrushka, zaytun moyi",
    "Sea bass, fennel, lemon, parsley, olive oil",
  ],
  "Стейк рибай": [
    "milk",
    "Говяжий рибай, спаржа, морковь, сливки, чёрный перец, сливочное масло",
    "Mol go‘shti ribayi, sarsabil, sabzi, qaymoq, qora murch, sariyog‘",
    "Beef ribeye, asparagus, carrot, cream, black pepper, butter",
  ],
  "Паста с креветками": [
    "gluten shellfish",
    "Паста из твёрдой пшеницы, креветки, томаты черри, чеснок, петрушка, оливковое масло",
    "Qattiq bug‘doy pastasi, krevetka, cherri pomidor, sarimsoq, petrushka, zaytun moyi",
    "Durum wheat pasta, prawns, cherry tomatoes, garlic, parsley, olive oil",
  ],
  "Салат с бурратой": [
    "milk",
    "Буррата, томаты, базилик, оливковое масло, морская соль",
    "Burrata, pomidor, rayhon, zaytun moyi, dengiz tuzi",
    "Burrata, tomatoes, basil, olive oil, sea salt",
  ],
  "Брускетта с томатами": [
    "gluten milk",
    "Хлеб на закваске, томаты, моцарелла, базилик, оливковое масло",
    "Xamirturushli non, pomidor, motsarella, rayhon, zaytun moyi",
    "Sourdough bread, tomatoes, mozzarella, basil, olive oil",
  ],
  "Blue in Green": [
    "",
    "Джин, зелёный шартрез, сок лайма, базилик, сахарный сироп",
    "Jin, yashil shartrez, laym sharbati, rayhon, shakar siropi",
    "Gin, green Chartreuse, lime juice, basil, sugar syrup",
  ],
  "Round Midnight": [
    "",
    "Бурбон, кофейный ликёр, апельсиновый биттер",
    "Burbon, qahva likyori, apelsin bitteri",
    "Bourbon, coffee liqueur, orange bitters",
  ],
  "Take Five": [
    "",
    "Тёмный ром, ананасовый сок, лайм, сироп из пяти специй",
    "Qora rom, ananas sharbati, laym, besh ziravorli sirop",
    "Dark rum, pineapple juice, lime, five-spice syrup",
  ],
  "Гранатовый тоник": [
    "",
    "Гранатовый сок, розмарин, тоник, лёд",
    "Anor sharbati, rozmarin, tonik, muz",
    "Pomegranate juice, rosemary, tonic, ice",
  ],
  "Каберне Совиньон": wine,
  "Пино Нуар": wine,
  Шардоне: wine,
  Розе: wine,
  Просекко: wine,
  "Баскский чизкейк": [
    "milk eggs gluten",
    "Сливочный сыр, сливки, яйца, мука, сахар, инжир, мёд",
    "Qaymoqli pishloq, qaymoq, tuxum, un, shakar, anjir, asal",
    "Cream cheese, cream, eggs, flour, sugar, fig, honey",
  ],
  "Шоколадный тарт": [
    "gluten milk eggs",
    "Тёмный шоколад, сливки, сливочное масло, яйца, мука, морская соль",
    "Qora shokolad, qaymoq, sariyog‘, tuxum, un, dengiz tuzi",
    "Dark chocolate, cream, butter, eggs, flour, sea salt",
  ],
  Тирамису: [
    "gluten milk eggs",
    "Маскарпоне, яйца, сахар, печенье савоярди, эспрессо, какао",
    "Maskarpone, tuxum, shakar, savoyardi pechenyesi, espresso, kakao",
    "Mascarpone, eggs, sugar, ladyfingers, espresso, cocoa",
  ],
  "Крем-брюле": [
    "milk eggs",
    "Сливки, яичные желтки, сахар, ваниль, малина, мята",
    "Qaymoq, tuxum sarig‘i, shakar, vanil, malina, yalpiz",
    "Cream, egg yolks, sugar, vanilla, raspberry, mint",
  ],
  "Текила с лаймом": [
    "",
    "Серебряная текила, лайм, соль",
    "Kumush tekila, laym, tuz",
    "Silver tequila, lime, salt",
  ],
  "Лимонный сет": [
    "",
    "Водка, лимонный сок, сахарный сироп, соль",
    "Aroq, limon sharbati, shakar siropi, tuz",
    "Vodka, lemon juice, sugar syrup, salt",
  ],
  "Сет настоек": [
    "nuts",
    "Настойки на ягодах, травах и орехах. Спросите бармена о сегодняшних",
    "Rezavor, giyoh va yong‘oqli nastoykalar. Bugungisini barmendan so‘rang",
    "Berry, herb and nut infusions. Ask the bartender what's pouring today",
  ],
  "Слоёный сет": [
    "",
    "Апельсиновый ликёр, водка, гренадин, апельсиновый сок",
    "Apelsin likyori, aroq, grenadin, apelsin sharbati",
    "Orange liqueur, vodka, grenadine, orange juice",
  ],
  "Классический лимонад": [
    "",
    "Лимонный сок, сахарный сироп, содовая, лёд",
    "Limon sharbati, shakar siropi, gazli suv, muz",
    "Lemon juice, sugar syrup, soda, ice",
  ],
  "Клубничный лимонад": [
    "",
    "Клубника, мята, лимонный сок, сахарный сироп, содовая",
    "Qulupnay, yalpiz, limon sharbati, shakar siropi, gazli suv",
    "Strawberry, mint, lemon juice, sugar syrup, soda",
  ],
  "Мята и лайм": [
    "",
    "Лайм, мята, тростниковый сахар, содовая, лёд",
    "Laym, yalpiz, qamish shakari, gazli suv, muz",
    "Lime, mint, cane sugar, soda, ice",
  ],
  "Манговый лимонад": [
    "",
    "Пюре манго, лайм, содовая, колотый лёд",
    "Mango pyuresi, laym, gazli suv, maydalangan muz",
    "Mango purée, lime, soda, crushed ice",
  ],
};

export const menuInfo = Object.fromEntries(
  Object.entries(items).map(([name, [allergens, composition]]) => [
    name,
    { composition, allergens: allergens.split(" ").filter(Boolean) },
  ]),
);

/** Переводы состава: русский -> [узбекский, английский]. */
export const compositionTranslations = Object.fromEntries(
  Object.values(items).map(([, ru, uz, en]) => [
    ru,
    [uz, en] as [string, string],
  ]),
);
