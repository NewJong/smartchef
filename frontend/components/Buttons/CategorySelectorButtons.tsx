import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { colors } from '@/constants/theme';
import { useResponsive } from '@/hooks/useResponsive';

interface Props {
  categories: string[];
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
}

export default function CategorySelectorButtons({
  categories,
  selectedCategory,
  setSelectedCategory,
}: Props) {
  const { isPhone, gutter } = useResponsive();

  const buttons = categories.map(category => {
    const selected = category === selectedCategory;
    return (
      <TouchableOpacity
        key={category}
        style={[styles.button, selected && styles.selectedButton]}
        onPress={() => setSelectedCategory(category)}
      >
        <Text style={[styles.text, selected && styles.selectedText]}>
          {category}
        </Text>
      </TouchableOpacity>
    );
  });

  if (!isPhone) {
    return <View style={[styles.buttons, styles.wrapped]}>{buttons}</View>;
  }

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={[styles.scroll, { marginHorizontal: -gutter }]}
      contentContainerStyle={[styles.buttons, { paddingHorizontal: gutter }]}
    >
      {buttons}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: {
    flexGrow: 0,
  },
  buttons: {
    flexDirection: 'row',
    gap: 10,
  },
  wrapped: {
    flexWrap: 'wrap',
  },
  button: {
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 40,
    backgroundColor: colors.surface,
  },
  selectedButton: {
    backgroundColor: colors.primary,
  },
  text: {
    fontSize: 16,
    fontWeight: '500',
    color: colors.text,
  },
  selectedText: {
    color: 'white',
  },
});
