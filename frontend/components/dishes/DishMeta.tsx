import React from 'react';
import { StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Dish } from '@/interfaces/Dish';
import { colors } from '@/constants/theme';

interface Props {
  dish: Dish;
  timeOnly?: boolean;
  color?: string;
  itemStyle?: StyleProp<ViewStyle>;
}

export default function DishMeta({
  dish,
  timeOnly,
  color = colors.textMuted,
  itemStyle,
}: Props) {
  const time = {
    icon: 'time-outline',
    text: `${dish.preparation_time} Min`,
  } as const;
  const calories = {
    icon: 'flame-outline',
    text: `${dish.calories} Kcal`,
  } as const;

  return (
    <View style={styles.row}>
      {(timeOnly ? [time] : [calories, time]).map(({ icon, text }) => (
        <View key={icon} style={[styles.item, itemStyle]}>
          <Ionicons name={icon} size={16} color={color} />
          <Text style={[styles.text, { color }]}>{text}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: 12,
    rowGap: 4,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  text: {
    fontSize: 13,
  },
});
