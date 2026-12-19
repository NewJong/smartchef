import { useState } from 'react';
import DishModal from '@/components/Modals/DishModal';
import { DishWithIngredients } from '@/interfaces/DishWithIngredients';

export function useDishModal(onClosed?: () => void) {
  const [selected, setSelected] = useState<DishWithIngredients | null>(null);

  const close = () => {
    setSelected(null);
    onClosed?.();
  };

  return {
    openDish: (item: DishWithIngredients) => setSelected(item),
    dishModal: selected && <DishModal item={selected} onClose={close} />,
  };
}
