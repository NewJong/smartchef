import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { DishCardProps } from '@/components/dishes/cardProps';
import { colors, shadow } from '@/constants/theme';
import { getImageUri } from '@/utils/getImageUri';

export default function DishMiniCard({
  item: { dish },
  onPress,
}: DishCardProps) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={{ uri: getImageUri(dish.image) }} style={styles.image} />
      <Text style={styles.title} numberOfLines={1}>
        {dish.name}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 8,
    borderRadius: 12,
    backgroundColor: colors.surface,
    ...shadow,
  },
  image: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: 10,
    backgroundColor: colors.surfaceMuted,
  },
  title: {
    marginTop: 8,
    fontSize: 14,
    color: colors.text,
  },
});
