import React from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import Button from '@/components/ui/Button';
import { useAsyncAction } from '@/hooks/useAsyncAction';
import { fetchData } from '@/utils/fetchData';

const VIEW = {
  idle: { title: 'I cooked this' },
  pending: { title: 'Saving' },
  done: { title: 'Saved', icon: 'checkmark' },
  failed: { title: 'Could not save' },
} as const;

interface Props {
  dishId: number;
  style?: StyleProp<ViewStyle>;
}

export default function AddToStatisticsButton({ dishId, style }: Props) {
  const { status, run } = useAsyncAction(
    () => fetchData('statistics/add', 'POST', { dish_id: dishId }),
    'Error adding dish to statistics:',
  );

  return (
    <Button
      {...VIEW[status]}
      variant="soft"
      onPress={run}
      disabled={status !== 'idle'}
      dimmed={false}
      style={style}
    />
  );
}
