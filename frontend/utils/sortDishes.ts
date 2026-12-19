import { Dish } from '@/interfaces/Dish';

type SortField = 'calories' | 'time' | 'created';
export type SortOption = `${SortField}_${'asc' | 'desc'}`;

const sortValue: Record<SortField, (dish: Dish) => number> = {
  calories: dish => dish.calories,
  time: dish => dish.preparation_time,
  created: dish => Date.parse(dish.created_at),
};

export const sortDishes = <T extends { dish: Dish }>(
  items: T[],
  option: SortOption,
): T[] => {
  const [field, direction] = option.split('_') as [SortField, 'asc' | 'desc'];
  const getValue = sortValue[field];
  const sign = direction === 'asc' ? 1 : -1;
  return [...items].sort(
    (a, b) => sign * (getValue(a.dish) - getValue(b.dish)),
  );
};
