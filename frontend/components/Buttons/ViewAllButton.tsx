import React, { useState } from 'react';
import { TouchableOpacity } from 'react-native';
import ViewAllModal from '@/components/Modals/ViewAllModal';
import { ThemedText } from '@/components/ThemedText';
import { SortOption } from '@/utils/sortDishes';

export default function ViewAllButton({ sort }: { sort?: SortOption }) {
  const [visible, setVisible] = useState(false);

  return (
    <>
      <TouchableOpacity onPress={() => setVisible(true)}>
        <ThemedText type="action">View all</ThemedText>
      </TouchableOpacity>
      <ViewAllModal
        visible={visible}
        onClose={() => setVisible(false)}
        sort={sort}
      />
    </>
  );
}
