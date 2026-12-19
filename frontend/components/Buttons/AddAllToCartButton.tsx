import React from 'react';
import Button from '@/components/ui/Button';
import { colors } from '@/constants/theme';
import { useAsyncAction } from '@/hooks/useAsyncAction';
import { Ingredient } from '@/interfaces/Ingredient';
import { fetchData } from '@/utils/fetchData';

const VIEW = {
  idle: { title: 'Add All to Cart', color: colors.primary },
  pending: { title: 'Adding...', color: colors.primary },
  done: { title: 'Added ✓', color: colors.success },
  failed: { title: 'Could not add', color: colors.danger },
};

interface Props {
  ingredients: Ingredient[];
}

export default function AddAllToCartButton({ ingredients }: Props) {
  const { status, run } = useAsyncAction(async () => {
    for (const { id, quantity } of ingredients) {
      await fetchData('cart/add-ingredients', 'POST', {
        ingredient_id: id,
        quantity: Math.ceil(quantity) || 1,
      });
    }
  }, 'Error adding ingredients to cart:');

  return (
    <Button {...VIEW[status]} onPress={run} disabled={status !== 'idle'} />
  );
}
