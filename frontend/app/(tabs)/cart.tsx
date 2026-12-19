import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import LoginButton from '@/components/Buttons/LoginButton';
import CartIngredients from '@/components/CartIngredients';
import DishSuggestions, {
  PickDishes,
} from '@/components/dishes/DishSuggestions';
import RecipeGenerator from '@/components/RecipeGenerator';
import Content from '@/components/ui/Content';
import EmptyState from '@/components/ui/EmptyState';
import IconButton from '@/components/ui/IconButton';
import Screen from '@/components/ui/Screen';
import ScreenHeader from '@/components/ui/ScreenHeader';
import Skeleton from '@/components/ui/Skeleton';
import StatusMessage from '@/components/ui/StatusMessage';
import { useAuth } from '@/hooks/useAuth';
import { useCart } from '@/hooks/useCart';
import { useResponsive } from '@/hooks/useResponsive';
import { confirmAction } from '@/utils/confirmAction';
import { filterDishes, suggestByIngredients } from '@/utils/dishes';
import { pluralize } from '@/utils/format';

const pickQuick: PickDishes = dishes => filterDishes(dishes, { maxTime: 30 });

export default function CartScreen() {
  const { user } = useAuth();
  const { isDesktop } = useResponsive();
  const { items, loading, error, changeQuantity, clear } = useCart();
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  const toggleSelected = (id: number) =>
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(other => other !== id) : [...prev, id],
    );

  const selected = items.filter(({ ingredient }) =>
    selectedIds.includes(ingredient.id),
  );
  const recipeItems = selected.length > 0 ? selected : items;

  const renderContent = () => {
    if (!user) {
      return (
        <EmptyState
          title="Invent a recipe from what you have"
          hint="Log in and add ingredients from any dish. The AI chef writes a new recipe from your cart."
          suggestions="Quick ones to start with"
          pick={pickQuick}
        >
          <LoginButton />
        </EmptyState>
      );
    }
    if (items.length === 0 && loading) {
      return <Skeleton style={styles.skeleton} />;
    }
    if (items.length === 0) {
      return (
        <EmptyState
          title="Invent a recipe from what you have"
          hint="Open a dish and press “Add all to cart”. The AI chef writes a new recipe from those ingredients."
          suggestions="Quick ones to start with"
          pick={pickQuick}
        />
      );
    }
    return (
      <>
        <View style={[styles.columns, isDesktop && styles.sideBySide]}>
          <View style={isDesktop && styles.column}>
            <RecipeGenerator
              ingredients={recipeItems.map(({ ingredient }) => ingredient.name)}
              hint={
                selected.length > 0
                  ? `From ${pluralize(selected.length, 'chosen ingredient')}.`
                  : 'From everything in your cart.'
              }
              onGenerated={() => setSelectedIds([])}
            />
          </View>
          <View style={isDesktop && styles.column}>
            <CartIngredients
              items={items}
              selectedIds={selected.map(({ ingredient }) => ingredient.id)}
              onSelect={toggleSelected}
              onChangeQuantity={changeQuantity}
            />
          </View>
        </View>
        <DishSuggestions
          title="Dishes that use these"
          pick={dishes => suggestByIngredients(dishes, items)}
        />
      </>
    );
  };

  return (
    <Screen>
      <ScreenHeader title="Cart">
        {items.length > 0 && (
          <IconButton
            icon="trash-outline"
            label="Clear cart"
            onPress={() =>
              confirmAction(
                `Remove ${pluralize(items.length, 'ingredient')} from the cart?`,
                clear,
              )
            }
          />
        )}
      </ScreenHeader>
      <ScrollView keyboardShouldPersistTaps="handled">
        <Content style={styles.content}>
          {error && <StatusMessage text={error} />}
          {renderContent()}
        </Content>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: 32,
    paddingBottom: 32,
  },
  columns: {
    gap: 16,
  },
  sideBySide: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 40,
  },
  column: {
    flex: 1,
  },
  skeleton: {
    height: 320,
  },
});
