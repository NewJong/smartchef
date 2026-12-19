import React, { useRef, useState } from 'react';
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import IconButton from '@/components/ui/IconButton';
import { colors, shadow } from '@/constants/theme';
import { useResponsive } from '@/hooks/useResponsive';
import { SortOption } from '@/utils/sortDishes';

const MENU_WIDTH = 180;
const SCREEN_MARGIN = 12;

const OPTIONS: { label: string; value: SortOption }[] = [
  { label: 'Calories ↓', value: 'calories_desc' },
  { label: 'Calories ↑', value: 'calories_asc' },
  { label: 'Cooking time ↓', value: 'time_desc' },
  { label: 'Cooking time ↑', value: 'time_asc' },
  { label: 'New dishes', value: 'created_desc' },
  { label: 'Old dishes', value: 'created_asc' },
];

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
      <IconButton icon="filter-sharp" label="Sort dishes" onPress={open} />
      <Modal visible={!!position} transparent onRequestClose={close}>
        <Pressable style={StyleSheet.absoluteFill} onPress={close} />
        <View style={[styles.menu, position]}>
          {OPTIONS.map(option => (
            <TouchableOpacity
              key={option.value}
              style={[
                styles.option,
                option.value === value && styles.selectedOption,
              ]}
              onPress={() => {
                onChange(option.value);
                close();
              }}
            >
              <Text style={styles.label}>{option.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  menu: {
    position: 'absolute',
    width: MENU_WIDTH,
    paddingVertical: 8,
    borderRadius: 12,
    backgroundColor: colors.surface,
    ...shadow,
  },
  option: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  selectedOption: {
    backgroundColor: colors.selected,
  },
  label: {
    fontSize: 16,
    color: colors.text,
  },
});
