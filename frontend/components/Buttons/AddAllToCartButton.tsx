import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import Button from '@/components/ui/Button';
import { useAsyncAction } from '@/hooks/useAsyncAction';
import { useCart } from '@/hooks/useCart';
import { Ingredient } from '@/interfaces/Ingredient';

const VIEW = {
  idle: { title: 'Add all to cart', icon: 'cart-outline' },
  pending: { title: 'Adding to cart' },
  done: { title: 'Added to cart', icon: 'checkmark' },
  failed: { title: 'Could not add', variant: 'danger' },
} as const;

interface Props {
  ingredients: Ingredient[];
  style?: StyleProp<ViewStyle>;
}

export default function AddAllToCartButton({ ingredients, style }: Props) {
  const { addIngredients } = useCart();
  const { status, run } = useAsyncAction(
    () => addIngredients(ingredients),
    'Error adding ingredients to cart:',
  );

  return (
    <Button
      {...VIEW[status]}
      onPress={run}
      disabled={status !== 'idle'}
      dimmed={false}
      style={style}
    />
  );
}
