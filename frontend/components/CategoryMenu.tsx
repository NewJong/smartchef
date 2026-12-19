import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import Tappable from '@/components/ui/Tappable';
import { colors } from '@/constants/theme';
import { Category } from '@/utils/dishes';

interface Props {
  categories: Category[];
  onSelect: (category: string) => void;
}

export default function CategoryMenu({ categories, onSelect }: Props) {
  return (
    <View style={styles.menu}>
      {categories.map(({ key, label, count }) => (
        <Tappable
          key={key}
          accessibilityLabel={`${label}, ${count}`}
          style={styles.item}
          onPress={() => onSelect(key)}
        >
          <ThemedText type="title" color={colors.primary}>
            {label}
          </ThemedText>
          <ThemedText type="small" color={colors.textMuted}>
            {count}
          </ThemedText>
        </Tappable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  menu: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: 22,
  },
  item: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
});
