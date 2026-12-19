import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import FavoriteButton from '@/components/Buttons/FavoriteButton';
import { DishCardProps } from '@/components/dishes/cardProps';
import DishMeta from '@/components/dishes/DishMeta';
import { colors, shadow } from '@/constants/theme';
import { getImageUri } from '@/utils/getImageUri';

export default function DishRowCard({ item, onPress }: DishCardProps) {
  const { dish } = item;
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <Image source={{ uri: getImageUri(dish.image) }} style={styles.image} />
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>
          {dish.name}
        </Text>
        <DishMeta dish={dish} timeOnly />
      </View>
      <FavoriteButton item={item} style={styles.favorite} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    borderRadius: 20,
    backgroundColor: colors.surface,
    ...shadow,
  },
  image: {
    width: 96,
    height: 80,
    borderRadius: 10,
    backgroundColor: colors.surfaceMuted,
  },
  info: {
    flex: 1,
    gap: 4,
  },
  title: {
    fontSize: 17,
    lineHeight: 22,
    fontWeight: 'bold',
    color: colors.text,
  },
  favorite: {
    backgroundColor: colors.text,
  },
});
