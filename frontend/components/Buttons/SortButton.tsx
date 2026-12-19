import React, { useRef, useState } from 'react';
import { Modal, Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ThemedText } from '@/components/ThemedText';
import Appear from '@/components/ui/Appear';
import Tappable from '@/components/ui/Tappable';
import { colors, floating, radius } from '@/constants/theme';
import { useResponsive } from '@/hooks/useResponsive';
import { SORT_LABELS, SortOption } from '@/utils/sortDishes';

const MENU_WIDTH = 220;
const SCREEN_MARGIN = 12;

const OPTIONS = Object.keys(SORT_LABELS) as SortOption[];

interface Props {
  value: SortOption;
  onChange: (option: SortOption) => void;
}

export default function SortButton({ value, onChange }: Props) {
  const { width } = useResponsive();
  const anchor = useRef<View>(null);
  const [position, setPosition] = useState<{ top: number; left: number }>();

  const close = () => setPosition(undefined);
  const open = () =>
    anchor.current?.measureInWindow((x, y, _, height) =>
      setPosition({
        top: y + height + 4,
        left: Math.min(x, width - MENU_WIDTH - SCREEN_MARGIN),
      }),
    );

  return (
    <View ref={anchor} collapsable={false}>
      <Tappable
        accessibilityLabel={`Sort dishes, now ${SORT_LABELS[value]}`}
        onPress={open}
        style={styles.trigger}
      >
        <ThemedText type="label" color={colors.primary}>
          {SORT_LABELS[value]}
        </ThemedText>
        <Ionicons name="chevron-down" size={16} color={colors.primary} />
      </Tappable>
      <Modal visible={!!position} transparent onRequestClose={close}>
        <Pressable
          accessibilityLabel="Close sort menu"
          style={StyleSheet.absoluteFill}
          onPress={close}
        />
        <Appear
          offset={-8}
          duration={180}
          style={[styles.menu, floating, position]}
        >
          {OPTIONS.map(option => (
            <Tappable
              key={option}
              accessibilityRole="radio"
              aria-checked={option === value}
              style={styles.option}
              onPress={() => {
                onChange(option);
                close();
              }}
            >
              <ThemedText style={styles.label}>
                {SORT_LABELS[option]}
              </ThemedText>
              {option === value && (
                <Ionicons name="checkmark" size={20} color={colors.primary} />
              )}
            </Tappable>
          ))}
        </Appear>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  trigger: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  menu: {
    position: 'absolute',
    width: MENU_WIDTH,
    paddingVertical: 8,
    borderRadius: radius.photo,
    backgroundColor: colors.surface,
  },
  option: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  label: {
    flex: 1,
  },
});
