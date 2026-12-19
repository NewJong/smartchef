import { DishWithIngredients } from './DishWithIngredients';

export interface StatisticsDish extends DishWithIngredients {
  id: number;
  created_at: string;
}
