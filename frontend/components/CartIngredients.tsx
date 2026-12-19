import React from 'react';
import { StyleSheet, View } from 'react-native';
import CartItem from '@/components/CartItem';
import { ThemedText } from '@/components/ThemedText';
import Accordion from '@/components/ui/Accordion';
import Photo from '@/components/ui/Photo';
import { colors, radius } from '@/constants/theme';
import { useResponsive } from '@/hooks/useResponsive';
import { CartIngredients as CartIngredient } from '@/interfaces/CartIngredients';

const PREVIEW_COUNT = 3;

interface Props {
  items: CartIngredient[];
  selectedIds: number[];
  onSelect: (id: number) => void;
  onChangeQuantity: (id: number, delta: number) => void;
}

export default function CartIngredients({
  items,
  selectedIds,
  onSelect,
  onChangeQuantity,
}: Props) {
  const { isDesktop } = useResponsive();

  return (
    <Accordion
      title="Ingredients"
      hint={
        selectedIds.length > 0
          ? `${selectedIds.length} of ${items.length} chosen`
          : `${items.length} in the cart`
      }
      initiallyOpen={isDesktop}
      preview={
        <View style={styles.preview}>
          {items.slice(0, PREVIEW_COUNT).map(({ ingredient }) => (
            <Photo
              key={ingredient.id}
              image={ingredient.image}
              style={styles.photo}
            />
          ))}
        </View>
      }
    >
      <ThemedText type="small" color={colors.textMuted}>
        Tap the ones the recipe should use.
      </ThemedText>
      {items.map(item => (
        <CartItem
          key={item.ingredient.id}
          item={item}
          selected={selectedIds.includes(item.ingredient.id)}
          onSelect={() => onSelect(item.ingredient.id)}
          onChangeQuantity={delta =>
            onChangeQuantity(item.ingredient.id, delta)
          }
        />
      ))}
    </Accordion>
  );
}

const styles = StyleSheet.create({
  preview: {
    flexDirection: 'row',
    paddingLeft: 12,
  },
  photo: {
    width: 40,
    height: 40,
    marginLeft: -12,
    borderWidth: 2,
    borderColor: colors.surface,
    borderRadius: radius.pill,
  },
});
