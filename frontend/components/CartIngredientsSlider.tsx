import React, { useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import IngredientRow from '@/components/IngredientRow';
import Grid from '@/components/ui/Grid';
import IconButton from '@/components/ui/IconButton';
import { colors } from '@/constants/theme';
import { useResponsive } from '@/hooks/useResponsive';
import { CartIngredients } from '@/interfaces/CartIngredients';

const PAGE_SIZE = 3;
const COLUMNS = { phone: 1, tablet: 2, desktop: 3 };

interface Props {
  items: CartIngredients[];
  selectedIds: number[];
  onSelect: (ingredientId: number) => void;
  onChangeQuantity: (ingredientId: number, delta: number) => void;
}

const toPages = (items: CartIngredients[]) =>
  Array.from({ length: Math.ceil(items.length / PAGE_SIZE) }, (_, page) =>
    items.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE),
  );

export default function CartIngredientsSlider({
  items,
  selectedIds,
  onSelect,
  onChangeQuantity,
}: Props) {
  const { isPhone, width, gutter } = useResponsive();
  const [pageIndex, setPageIndex] = useState(0);

  const renderItem = ({ ingredient, quantity }: CartIngredients) => (
    <IngredientRow
      key={ingredient.id}
      ingredient={ingredient}
      selected={selectedIds.includes(ingredient.id)}
      onPress={() => onSelect(ingredient.id)}
    >
      <View style={styles.stepper}>
        <IconButton
          icon="remove"
          label={`Less ${ingredient.name}`}
          size={18}
          onPress={() => onChangeQuantity(ingredient.id, -1)}
        />
        <Text style={styles.quantity}>{quantity}</Text>
        <IconButton
          icon="add"
          label={`More ${ingredient.name}`}
          size={18}
          onPress={() => onChangeQuantity(ingredient.id, 1)}
        />
      </View>
    </IngredientRow>
  );

  if (!isPhone) return <Grid columns={COLUMNS}>{items.map(renderItem)}</Grid>;

  const pages = toPages(items);
  const activePage = Math.min(pageIndex, pages.length - 1);

  return (
    <View style={{ marginHorizontal: -gutter }}>
      <FlatList
        data={pages}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(_, index) => `page-${index}`}
        scrollEventThrottle={32}
        onScroll={({ nativeEvent }) =>
          setPageIndex(Math.round(nativeEvent.contentOffset.x / width))
        }
        renderItem={({ item: page }) => (
          <View style={[styles.page, { width, paddingHorizontal: gutter }]}>
            {page.map(renderItem)}
          </View>
        )}
      />
      {pages.length > 1 && (
        <View style={styles.dots}>
          {pages.map((_, index) => (
            <View
              key={index}
              style={[styles.dot, index === activePage && styles.activeDot]}
            />
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    gap: 12,
    paddingVertical: 8,
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  quantity: {
    minWidth: 24,
    textAlign: 'center',
    fontSize: 17,
    fontWeight: '600',
    color: colors.text,
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginTop: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#c9d6dd',
  },
  activeDot: {
    width: 20,
    backgroundColor: colors.primary,
  },
});
