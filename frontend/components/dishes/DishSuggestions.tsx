import React from 'react';
import DishGrid, { DishGridSkeleton } from '@/components/dishes/DishGrid';
import Section from '@/components/ui/Section';
import { useDishes } from '@/hooks/useDishes';
import { useDishModal } from '@/hooks/useDishModal';
import { useResponsive } from '@/hooks/useResponsive';
import { DishWithIngredients } from '@/interfaces/DishWithIngredients';

const COUNT = { phone: 6, tablet: 6, desktop: 5 };

export type PickDishes = (
  dishes: DishWithIngredients[],
) => DishWithIngredients[];

interface Props {
  title: string;
  pick?: PickDishes;
}

export default function DishSuggestions({
  title,
  pick = dishes => dishes,
}: Props) {
  const { dishes, loading } = useDishes();
  const { openDish, dishModal } = useDishModal();
  const count = useResponsive().select(COUNT);
  const items = pick(dishes).slice(0, count);

  if (!loading && items.length === 0) return null;
  return (
    <Section title={title}>
      {loading ? (
        <DishGridSkeleton count={count} />
      ) : (
        <DishGrid items={items} onPress={openDish} />
      )}
      {dishModal}
    </Section>
  );
}
