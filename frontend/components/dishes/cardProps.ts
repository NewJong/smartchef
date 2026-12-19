import { DishWithIngredients } from '@/interfaces/DishWithIngredients';

export interface DishCardProps {
  item: DishWithIngredients;
  onPress: () => void;
  onLongPress?: () => void;
}
