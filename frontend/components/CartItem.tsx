import React from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import IngredientRow from '@/components/IngredientRow';
import { ThemedText } from '@/components/ThemedText';
import IconButton from '@/components/ui/IconButton';
import { colors, radius } from '@/constants/theme';
import { useBump } from '@/hooks/useBump';
import { CartIngredients } from '@/interfaces/CartIngredients';

interface Props {
  item: CartIngredients;
  selected: boolean;
  onSelect: () => void;
  onChangeQuantity: (delta: number) => void;
}

export default function CartItem({
  item: { ingredient, quantity },
  selected,
  onSelect,
  onChangeQuantity,
}: Props) {
  const scale = useBump(quantity);

  return (
    <IngredientRow
      ingredient={ingredient}
      selected={selected}
      onPress={onSelect}
    >
      <View style={styles.stepper}>
        <IconButton
          icon="remove"
          label={`One less ${ingredient.name}`}
          size={20}
          onPress={() => onChangeQuantity(-1)}
        />
        <Animated.View style={[styles.quantity, { transform: [{ scale }] }]}>
          <ThemedText type="label">{quantity}</ThemedText>
        </Animated.View>
        <IconButton
          icon="add"
          label={`One more ${ingredient.name}`}
          size={20}
          onPress={() => onChangeQuantity(1)}
        />
      </View>
    </IngredientRow>
  );
}

const styles = StyleSheet.create({
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radius.control,
    backgroundColor: colors.tint,
  },
  quantity: {
    minWidth: 28,
    alignItems: 'center',
  },
});
