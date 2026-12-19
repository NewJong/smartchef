import React, { useState } from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import CategorySelectorButtons from '@/components/Buttons/CategorySelectorButtons';
import SortButton from '@/components/Buttons/SortButton';
import DishGrid from '@/components/dishes/DishGrid';
import Content from '@/components/ui/Content';
import ScreenModal from '@/components/ui/ScreenModal';
import StatusMessage from '@/components/ui/StatusMessage';
import { useCategoryFilter } from '@/hooks/useCategoryFilter';
import { useDishModal } from '@/hooks/useDishModal';
import { DishWithIngredients } from '@/interfaces/DishWithIngredients';
import { ModalProps } from '@/interfaces/ModalProps';
import { SortOption, sortDishes } from '@/utils/sortDishes';

interface Props extends ModalProps {
  title: string;
  dishes: DishWithIngredients[];
  initialSort?: SortOption;
  loading?: boolean;
  message?: string | null;
}

export default function DishListModal({
  visible,
  onClose,
  title,
  dishes,
  initialSort = 'calories_desc',
  loading,
  message,
}: Props) {
  const [sort, setSort] = useState(initialSort);
  const { filtered, categoryProps } = useCategoryFilter(dishes);
  const { openDish, dishModal } = useDishModal();

  return (
    <ScreenModal
      visible={visible}
      onClose={onClose}
      title={title}
      left={<SortButton value={sort} onChange={setSort} />}
    >
      <ScrollView>
        <Content style={styles.content}>
          {dishes.length === 0 ? (
            <StatusMessage loading={loading} text={message} />
          ) : (
            <>
              <CategorySelectorButtons {...categoryProps} />
              <DishGrid items={sortDishes(filtered, sort)} onPress={openDish} />
            </>
          )}
        </Content>
      </ScrollView>
      {dishModal}
    </ScreenModal>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: 20,
    paddingBottom: 32,
  },
});
