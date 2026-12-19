import React, { useCallback, useEffect, useRef } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import Tappable from '@/components/ui/Tappable';
import { colors, radius } from '@/constants/theme';
import { useResponsive } from '@/hooks/useResponsive';
import { Category } from '@/utils/dishes';
import { motion } from '@/utils/motion';

const ALL = 'all';

interface Props {
  categories: Category[];
  selected?: string;
  onSelect: (category?: string) => void;
}

export default function CategorySelectorButtons({
  categories,
  selected,
  onSelect,
}: Props) {
  const { isPhone, gutter } = useResponsive();
  const scroll = useRef<ScrollView>(null);
  const positions = useRef<Record<string, number>>({});

  const showSelected = useCallback(() => {
    const x = positions.current[selected ?? ALL] ?? 0;
    scroll.current?.scrollTo({ x: x - gutter, animated: !motion.reduced });
  }, [selected, gutter]);

  useEffect(showSelected, [showSelected]);

  const buttons = [{ key: undefined, label: 'All' }, ...categories].map(
    ({ key, label }) => {
      const active = key === selected;
      return (
        <Tappable
          key={label}
          onLayout={({ nativeEvent }) => {
            positions.current[key ?? ALL] = nativeEvent.layout.x;
            if (active) showSelected();
          }}
          accessibilityRole="radio"
          aria-checked={active}
          style={[styles.button, active && styles.activeButton]}
          onPress={() => onSelect(key)}
        >
          <ThemedText
            type="label"
            color={active ? colors.surface : colors.text}
          >
            {label}
          </ThemedText>
        </Tappable>
      );
    },
  );

  if (!isPhone) {
    return <View style={[styles.buttons, styles.wrapped]}>{buttons}</View>;
  }

  return (
    <ScrollView
      ref={scroll}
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
    gap: 8,
  },
  wrapped: {
    flexWrap: 'wrap',
  },
  button: {
    minHeight: 40,
    justifyContent: 'center',
    paddingHorizontal: 16,
    borderRadius: radius.pill,
    backgroundColor: colors.tint,
  },
  activeButton: {
    backgroundColor: colors.text,
  },
});
