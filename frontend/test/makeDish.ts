import { Dish } from '@/interfaces/Dish';
import { DishWithIngredients } from '@/interfaces/DishWithIngredients';
import { Ingredient } from '@/interfaces/Ingredient';

export const makeIngredient = (id: number, name = 'Salt'): Ingredient => ({
  id,
  name,
  image: 'aW1hZ2U=',
  quantity: 1,
});

export const makeDish = (
  dish: Partial<Dish> = {},
  ingredients: Ingredient[] = [],
): DishWithIngredients => ({
  dish: {
    id: 1,
    preparation_time: 45,
    calories: 300,
    fats: 10,
    carbs: 30,
    proteins: 20,
    name: 'Dish',
    image: 'aW1hZ2U=',
    category: 'Lunch',
    created_at: '2026-01-01T00:00:00Z',
    instruction: 'Cook it.',
    ...dish,
  },
  ingredients,
});
