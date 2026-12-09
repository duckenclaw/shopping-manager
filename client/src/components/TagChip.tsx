/** Must list every name in TAGS (types.ts) and the server's PREDEFINED_TAGS. */
export const TAG_COLORS: Record<string, string> = {
  'Овощи и зелень': '#3fa34d',
  'Фрукты и ягоды': '#d14b8f',
  'Молочка и яйца': '#4a90b8',
  'Мясо и птица': '#c0392b',
  'Рыба и морепродукты': '#2a9d8f',
  'Хлеб и выпечка': '#c8873a',
  'Крупы и макароны': '#9c7b4f',
  'Консервы': '#6d8b3a',
  'Соусы и масло': '#e67e22',
  'Специи': '#b5482a',
  'Заморозка': '#3b6fd4',
  'Сладкое': '#b36ac9',
  'Снеки и орехи': '#d4a017',
  'Чай и кофе': '#6b4f3a',
  'Напитки': '#1e9bd7',
  'Алкоголь': '#8e2a5c',
  'Для дома': '#7d8597',
  'Гигиена': '#4fb3a6',
  'Аптека и БАДы': '#e05d5d',
  'Зоотовары': '#7a5cc4',
};

export const DEFAULT_TAG_COLOR = '#6b7280';

export type CategoryColorMap = Record<string, string>;

export function getTagColor(tag: string | null | undefined, categoryColors?: CategoryColorMap) {
  if (!tag) return DEFAULT_TAG_COLOR;
  return TAG_COLORS[tag] ?? categoryColors?.[tag] ?? DEFAULT_TAG_COLOR;
}

export function TagChip({
  tag,
  selected,
  onClick,
  categoryColors,
}: {
  tag: string;
  selected?: boolean;
  onClick?: () => void;
  categoryColors?: CategoryColorMap;
}) {
  const color = getTagColor(tag, categoryColors);
  return (
    <button
      type="button"
      onClick={onClick}
      className={`tag-chip${selected ? ' tag-chip--selected' : ''}${onClick ? ' tag-chip--clickable' : ''}`}
      style={{ '--tag-color': color } as React.CSSProperties}
    >
      {tag}
    </button>
  );
}
