import React from 'react';
import DishCard from '@/components/dishes/DishCard';
import Grid from '@/components/ui/Grid';
import Skeleton from '@/components/ui/Skeleton';
import { DISH_COLUMNS } from '@/constants/layout';
import { DishWithIngredients } from '@/interfaces/DishWithIngredients';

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
    <Grid columns={DISH_COLUMNS}>
      {items.map(item => (
        <DishCard
          key={getKey(item)}
          item={item}
          onPress={() => onPress(item)}
          onLongPress={onLongPress && (() => onLongPress(item))}
        />
      ))}
    </Grid>
  );
}

export function DishGridSkeleton({ count }: { count: number }) {
  return (
    <Grid columns={DISH_COLUMNS}>
      {Array.from({ length: count }, (_, index) => (
        <Skeleton key={index} style={{ aspectRatio: 0.8 }} />
      ))}
    </Grid>
  );
}
