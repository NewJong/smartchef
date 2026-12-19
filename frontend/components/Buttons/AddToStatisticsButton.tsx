import React from 'react';
import { TouchableOpacity } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { useAsyncAction } from '@/hooks/useAsyncAction';
import { fetchData } from '@/utils/fetchData';

const TITLE = {
  idle: 'Add to Statistics',
  pending: 'Adding...',
  done: 'Added ✓',
  failed: 'Could not add',
};

export default function AddToStatisticsButton({ dishId }: { dishId: number }) {
  const { status, run } = useAsyncAction(
    () => fetchData('statistics/add', 'POST', { dish_id: dishId }),
    'Error adding dish to statistics:',
  );

  return (
    <TouchableOpacity onPress={run} disabled={status !== 'idle'}>
      <ThemedText type="action">{TITLE[status]}</ThemedText>
    </TouchableOpacity>
  );
}
