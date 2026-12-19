import { useState } from 'react';
import DishModal from '@/components/Modals/DishModal';
import { DishWithIngredients } from '@/interfaces/DishWithIngredients';

export function useDishModal(onClosed?: () => void) {
  const [selected, setSelected] = useState<DishWithIngredients | null>(null);
  const [visible, setVisible] = useState(false);

  const openDish = (item: DishWithIngredients) => {
    setSelected(item);
    setVisible(true);
  };

  const close = () => {
    setVisible(false);
    onClosed?.();
  };

  return {
    openDish,
    dishModal: selected && (
      <DishModal
        key={selected.dish.id}
        item={selected}
        visible={visible}
        onClose={close}
      />
    ),
  };
}
