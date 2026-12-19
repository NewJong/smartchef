import { Ingredient } from './Ingredient';

export interface CartIngredients {
  ingredient: Omit<Ingredient, 'quantity'>;
  quantity: number;
}
