import { useMemo, useState } from 'react';
import { Dish } from '@/interfaces/Dish';

const ALL = 'All';

interface Options {
  withAll?: boolean;
  initial?: string;
}

const toKey = (category: string) => category.trim().toLowerCase();

export function useCategoryFilter<T extends { dish: Dish }>(
  items: T[],
  { withAll = true, initial = ALL }: Options = {},
) {
  const [selected, setSelectedCategory] = useState(initial);

  const categories = useMemo(() => {
    const unique = new Map<string, string>();
    items.forEach(({ dish }) => {
      const key = toKey(dish.category);
      if (!unique.has(key)) unique.set(key, dish.category);
    });
    return [...(withAll ? [ALL] : []), ...unique.values()];
  }, [items, withAll]);

  const selectedCategory = categories.includes(selected)
    ? selected
    : (categories[0] ?? selected);

  const filtered = useMemo(
    () =>
      selectedCategory === ALL
        ? items
        : items.filter(
            ({ dish }) => toKey(dish.category) === toKey(selectedCategory),
          ),
    [items, selectedCategory],
  );

  return {
    filtered,
    categoryProps: { categories, selectedCategory, setSelectedCategory },
  };
}
