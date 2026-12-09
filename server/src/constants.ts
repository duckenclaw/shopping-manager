/** All shopping data lives under this single shared user ID. */
export const SHARED_USER_ID = 0;

/**
 * Built-in categories, in the order you meet them walking through a Russian
 * supermarket. Each one has a fixed colour on the client (TAG_COLORS); custom
 * categories live in the categories table with a random colour instead.
 */
export const PREDEFINED_TAGS = [
  'Овощи и зелень',
  'Фрукты и ягоды',
  'Молочка и яйца',
  'Мясо и птица',
  'Рыба и морепродукты',
  'Хлеб и выпечка',
  'Крупы и макароны',
  'Консервы',
  'Соусы и масло',
  'Специи',
  'Заморозка',
  'Сладкое',
  'Снеки и орехи',
  'Чай и кофе',
  'Напитки',
  'Алкоголь',
  'Для дома',
  'Гигиена',
  'Аптека и БАДы',
  'Зоотовары',
];

/** Generate a pleasant, saturated random hex color for a custom category. */
export function randomCategoryColor(): string {
  const hue = Math.floor(Math.random() * 360);
  const sat = 55 + Math.floor(Math.random() * 20); // 55–75%
  const light = 45 + Math.floor(Math.random() * 12); // 45–57%
  return hslToHex(hue, sat, light);
}

function hslToHex(h: number, s: number, l: number): string {
  const sf = s / 100;
  const lf = l / 100;
  const c = (1 - Math.abs(2 * lf - 1)) * sf;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = lf - c / 2;
  let r = 0, g = 0, b = 0;
  if (h < 60) { r = c; g = x; }
  else if (h < 120) { r = x; g = c; }
  else if (h < 180) { g = c; b = x; }
  else if (h < 240) { g = x; b = c; }
  else if (h < 300) { r = x; b = c; }
  else { r = c; b = x; }
  const toHex = (v: number) => Math.round((v + m) * 255).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}
