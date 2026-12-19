import {
  filterDishes,
  getCategories,
  getMeal,
  suggestByIngredients,
  suggestSimilar,
} from '@/utils/dishes';
import { DishWithIngredients } from '@/interfaces/DishWithIngredients';
import { makeDish, makeIngredient } from '../makeDish';

const tomato = makeIngredient(1, 'Tomato');
const egg = makeIngredient(2, 'Egg');

const dishes = [
  makeDish({ id: 1, name: 'Shakshuka', category: 'Lunch' }, [tomato, egg]),
  makeDish(
    { id: 2, name: 'Omelette', category: 'lunch ', preparation_time: 10 },
    [egg],
  ),
  makeDish({ id: 3, name: 'Brownie', category: 'Dessert' }),
];

const ids = (items: DishWithIngredients[]) => items.map(({ dish }) => dish.id);

describe('dishes utils', () => {
  it('merges categories that differ only in case or spaces', () => {
    expect(getCategories(dishes)).toEqual([
      { key: 'lunch', label: 'Lunch', count: 2 },
      { key: 'dessert', label: 'Dessert', count: 1 },
    ]);
  });

  it('searches by dish name and by ingredient', () => {
    expect(ids(filterDishes(dishes, { text: ' BROWN ' }))).toEqual([3]);
    expect(ids(filterDishes(dishes, { text: 'tomato' }))).toEqual([1]);
  });

  it('combines category and time filters', () => {
    expect(
      ids(filterDishes(dishes, { category: 'lunch', maxTime: 15 })),
    ).toEqual([2]);
  });

  it('suggests the same category first and skips the liked dishes', () => {
    expect(ids(suggestSimilar(dishes, [dishes[0]]))).toEqual([2, 3]);
  });

  it('ranks dishes by how many ingredients are in the cart', () => {
    const cart = [tomato, egg].map(ingredient => ({ ingredient, quantity: 1 }));
    expect(ids(suggestByIngredients(dishes, cart))).toEqual([1, 2]);
  });

  it.each([
    [2, 'Fancy a late bite?'],
    [8, 'What’s for breakfast?'],
    [13, 'What’s for lunch?'],
    [19, 'What’s for dinner?'],
    [23, 'Fancy a late bite?'],
  ])('asks about the right meal at %i:00', (hour, question) => {
    expect(getMeal(hour).question).toBe(question);
  });
});
