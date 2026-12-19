import { CartIngredients } from '@/interfaces/CartIngredients';
import { Dish } from '@/interfaces/Dish';
import { DishWithIngredients } from '@/interfaces/DishWithIngredients';

export interface Category {
  key: string;
  label: string;
  count: number;
}

export interface DishFilter {
  text?: string;
  category?: string;
  maxTime?: number;
}

const MEALS = [
  {
    from: 22,
    question: 'Fancy a late bite?',
    categories: ['fingerfood', 'appetizers', 'dessert'],
  },
  {
    from: 17,
    question: 'What’s for dinner?',
    categories: ['main course', 'lunch', 'soups', 'salads', 'vegetarian'],
  },
  {
    from: 11,
    question: 'What’s for lunch?',
    categories: ['soups', 'salads', 'lunch', 'fitness'],
  },
  {
    from: 5,
    question: 'What’s for breakfast?',
    categories: ['morning meal', 'bakery'],
  },
];

export const getMeal = (hour: number) =>
  MEALS.find(({ from }) => hour >= from) ?? MEALS[0];

const toKey = (category: string) => category.trim().toLowerCase();

const toLabel = (key: string) => key.charAt(0).toUpperCase() + key.slice(1);

export const getCategories = (items: { dish: Dish }[]): Category[] => {
  const counts = new Map<string, number>();
  items.forEach(({ dish }) => {
    const key = toKey(dish.category);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  });
  return [...counts]
    .map(([key, count]) => ({ key, label: toLabel(key), count }))
    .sort((a, b) => b.count - a.count);
};

export const inCategories = <T extends { dish: Dish }>(
  items: T[],
  categories: string[],
) => items.filter(({ dish }) => categories.includes(toKey(dish.category)));

const matchesText = (item: DishWithIngredients, text: string) =>
  [item.dish.name, ...item.ingredients.map(({ name }) => name)].some(name =>
    name.toLowerCase().includes(text),
  );

export const filterDishes = <T extends DishWithIngredients>(
  items: T[],
  { text = '', category, maxTime }: DishFilter,
) => {
  const query = text.trim().toLowerCase();
  return items.filter(
    item =>
      (!category || toKey(item.dish.category) === category) &&
      (!maxTime || item.dish.preparation_time <= maxTime) &&
      (!query || matchesText(item, query)),
  );
};

export const suggestSimilar = (
  dishes: DishWithIngredients[],
  likes: DishWithIngredients[],
) => {
  const likedIds = new Set(likes.map(({ dish }) => dish.id));
  const likedCategories = likes.map(({ dish }) => toKey(dish.category));
  const fresh = dishes.filter(({ dish }) => !likedIds.has(dish.id));
  const similar = inCategories(fresh, likedCategories);
  return [...similar, ...fresh.filter(item => !similar.includes(item))];
};

export const suggestByIngredients = (
  dishes: DishWithIngredients[],
  cart: CartIngredients[],
) => {
  const cartIds = new Set(cart.map(({ ingredient }) => ingredient.id));
  const countInCart = ({ ingredients }: DishWithIngredients) =>
    ingredients.filter(({ id }) => cartIds.has(id)).length;
  return dishes
    .map(item => ({ item, matches: countInCart(item) }))
    .filter(({ matches }) => matches > 0)
    .sort((a, b) => b.matches - a.matches)
    .map(({ item }) => item);
};
