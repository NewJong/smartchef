import React from 'react';
import DishGridCard from '@/components/dishes/DishGridCard';
import Grid from '@/components/ui/Grid';
import { DishWithIngredients } from '@/interfaces/DishWithIngredients';

const COLUMNS = { phone: 2, tablet: 3, desktop: 5 };

interface Props<T> {
  items: T[];
  getKey?: (item: T) => number;
  onPress: (item: T) => void;
  onLongPress?: (item: T) => void;
}

export default function DishGrid<T extends DishWithIngredients>({
  items,
  getKey = item => item.dish.id,
  onPress,
  onLongPress,
}: Props<T>) {
  return (
    <Grid columns={COLUMNS}>
      {items.map(item => (
        <DishGridCard
          key={getKey(item)}
          item={item}
          onPress={() => onPress(item)}
          onLongPress={onLongPress && (() => onLongPress(item))}
        />
      ))}
    </Grid>
  );
}
