import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { colors } from '@/constants/theme';
import { Dish } from '@/interfaces/Dish';
import { formatMinutes } from '@/utils/format';

interface Props {
  dish: Dish;
  type?: 'small' | 'label';
  color?: string;
}

export default function DishMeta({
  dish,
  type = 'small',
  color = colors.textMuted,
}: Props) {
  return (
    <View style={styles.row}>
      <ThemedText type={type} color={color}>
        {formatMinutes(dish.preparation_time)}
      </ThemedText>
      <ThemedText type={type} color={color}>
        {dish.calories} kcal
      </ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: 14,
  },
});
