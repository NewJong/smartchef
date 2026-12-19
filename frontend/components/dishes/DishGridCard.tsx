import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity } from 'react-native';
import FavoriteButton from '@/components/Buttons/FavoriteButton';
import { DishCardProps } from '@/components/dishes/cardProps';
import DishMeta from '@/components/dishes/DishMeta';
import { colors, shadow } from '@/constants/theme';
import { getImageUri } from '@/utils/getImageUri';

export default function DishGridCard({
  item,
  onPress,
  onLongPress,
}: DishCardProps) {
  return (
    <TouchableOpacity
      testID="DishCardTouchable"
      style={styles.card}
      onPress={onPress}
      onLongPress={onLongPress}
    >
      <Image
        testID="DishCardImage"
        source={{ uri: getImageUri(item.dish.image) }}
        style={styles.image}
      />
      <FavoriteButton item={item} style={styles.favorite} />
      <Text style={styles.title} numberOfLines={2}>
        {item.dish.name}
      </Text>
      <DishMeta dish={item.dish} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    padding: 12,
    borderRadius: 16,
    backgroundColor: colors.surface,
    ...shadow,
  },
  image: {
    width: '100%',
    aspectRatio: 4 / 3,
    borderRadius: 12,
    backgroundColor: colors.surfaceMuted,
  },
  favorite: {
    position: 'absolute',
    top: 18,
    right: 18,
  },
  title: {
    minHeight: 40,
    marginVertical: 8,
    fontSize: 15,
    lineHeight: 20,
    fontWeight: 'bold',
    color: colors.text,
  },
});
