import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import CartIngredientsSlider from '@/components/CartIngredientsSlider';
import RecipeGenerator from '@/components/RecipeGenerator';
import Content from '@/components/ui/Content';
import IconButton from '@/components/ui/IconButton';
import ScreenModal from '@/components/ui/ScreenModal';
import StatusMessage from '@/components/ui/StatusMessage';
import { colors } from '@/constants/theme';
import { useAuth } from '@/hooks/useAuth';
import { useCart } from '@/hooks/useCart';
import { ModalProps } from '@/interfaces/ModalProps';
import { pluralize } from '@/utils/pluralize';

export default function CartModal({ visible, onClose }: ModalProps) {
  const { user } = useAuth();
  const { items, loading, error, changeQuantity, clear } = useCart(visible);
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  const toggleSelected = (id: number) =>
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(other => other !== id) : [...prev, id],
    );

  const selected = items.filter(item =>
    selectedIds.includes(item.ingredient.id),
  );
  const recipeItems = selected.length > 0 ? selected : items;
  const emptyText = user
    ? 'Your cart is empty. Open a dish and tap "Add All to Cart".'
    : 'Log in on the Account tab to use your cart.';

  return (
    <ScreenModal visible={visible} onClose={onClose} title="Cart">
      <ScrollView keyboardShouldPersistTaps="handled">
        <Content style={styles.content}>
          {error && <StatusMessage text={error} />}
          {items.length === 0 ? (
            !error && <StatusMessage loading={loading} text={emptyText} />
          ) : (
            <>
              <View style={styles.summary}>
                <Text style={styles.count}>
                  {pluralize(items.length, 'item')}
                </Text>
                <IconButton
                  icon="trash-bin-outline"
                  label="Clear cart"
                  size={20}
                  onPress={clear}
                />
              </View>
              <CartIngredientsSlider
                items={items}
                selectedIds={selectedIds}
                onSelect={toggleSelected}
                onChangeQuantity={changeQuantity}
              />
              <RecipeGenerator
                ingredients={recipeItems.map(item => item.ingredient.name)}
                onGenerated={() => setSelectedIds([])}
              />
            </>
          )}
        </Content>
      </ScrollView>
    </ScreenModal>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: 16,
    paddingBottom: 32,
  },
  summary: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  count: {
    fontSize: 16,
    color: colors.text,
  },
});
