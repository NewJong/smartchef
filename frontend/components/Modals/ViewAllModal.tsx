import React from 'react';
import DishListModal from '@/components/Modals/DishListModal';
import { useDishes } from '@/hooks/useDishes';
import { ModalProps } from '@/interfaces/ModalProps';
import { SortOption } from '@/utils/sortDishes';

interface Props extends ModalProps {
  sort?: SortOption;
}

export default function ViewAllModal({
  sort = 'calories_asc',
  ...modalProps
}: Props) {
  const { dishes, loading, error } = useDishes();
  return (
    <DishListModal
      {...modalProps}
      title="All dishes"
      dishes={dishes}
      initialSort={sort}
      loading={loading}
      message={error}
    />
  );
}
