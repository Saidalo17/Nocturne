// Вес порций, метки и напитки, которые шеф советует к блюдам.

export const tagNames: Record<string, string> = {
  chef: "Chef's Choice",
  signature: "Signature",
  vegetarian: "Vegetarian",
  seasonal: "Сезонное",
  bestseller: "Хит",
};

type Extra = [portion: string, tags?: string, pairing?: string];

const items: Record<string, Extra> = {
  "Тартар из говядины": ["180 г", "", "Пино Нуар"],
  "Каре ягнёнка": ["320 г", "chef", "Каберне Совиньон"],
  "Ризотто с белыми грибами": ["300 г", "", "Шардоне"],
  "Сибас на гриле": ["350 г", "chef", "Шардоне"],
  "Стейк рибай": ["300 г", "bestseller", "Каберне Совиньон"],
  "Паста с креветками": ["320 г", "", "Розе"],
  "Салат с бурратой": ["250 г", "vegetarian seasonal", "Просекко"],
  "Брускетта с томатами": [
    "180 г",
    "vegetarian",
    "Freixenet 0.0 Sparkling Rosé",
  ],
  "Blue in Green": ["150 мл", "signature bestseller"],
  "Round Midnight": ["100 мл", "signature"],
  "Take Five": ["200 мл", "signature"],
  "Гранатовый тоник": ["300 мл"],
  "Баскский чизкейк": ["140 г", "vegetarian", "Просекко"],
  "Шоколадный тарт": ["120 г", "", "Lussory Premium Tempranillo"],
  Тирамису: ["150 г", "bestseller", "Round Midnight"],
  "Крем-брюле": ["130 г", "vegetarian", "French Bloom Le Blanc"],
  "Шоколадно-фисташковый торт": [
    "150 г",
    "chef",
    "Lussory Premium Tempranillo",
  ],
  "Каберне Совиньон": ["150 мл"],
  "Пино Нуар": ["150 мл"],
  Шардоне: ["150 мл"],
  Розе: ["150 мл", "seasonal"],
  Просекко: ["125 мл"],
  "French Bloom Le Blanc": ["125 мл", "chef"],
  "Noughty Sparkling Chardonnay": ["125 мл"],
  "Freixenet 0.0 Sparkling Rosé": ["125 мл", "bestseller"],
  "Pierre Zéro Sparkling Muscat": ["125 мл"],
  "Lussory Premium Tempranillo": ["150 мл"],
  "Ariel Cabernet Sauvignon": ["150 мл"],
  "McGuigan Zero Sauvignon Blanc": ["150 мл"],
  "Lautus Rosé": ["150 мл", "seasonal"],
  "Текила с лаймом": ["40 мл"],
  "Лимонный сет": ["3 × 40 мл"],
  "Сет настоек": ["3 × 40 мл", "signature"],
  "Слоёный сет": ["3 × 40 мл"],
  "Классический лимонад": ["400 мл", "bestseller"],
  "Клубничный лимонад": ["400 мл", "seasonal"],
  "Мята и лайм": ["400 мл"],
  "Манговый лимонад": ["400 мл", "seasonal"],
};

export const menuExtras = Object.fromEntries(
  Object.entries(items).map(([name, [portion, tags = "", pairing = ""]]) => [
    name,
    { portion, tags: tags.split(" ").filter(Boolean), pairing },
  ]),
);
