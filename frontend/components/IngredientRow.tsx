import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors, shadow } from '@/constants/theme';
import { Ingredient } from '@/interfaces/Ingredient';
import { getImageUri } from '@/utils/getImageUri';

interface Props {
  ingredient: Pick<Ingredient, 'name' | 'image'>;
  selected?: boolean;
  onPress?: () => void;
}

export default function IngredientRow({
  ingredient,
  selected,
  onPress,
  children,
}: React.PropsWithChildren<Props>) {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      disabled={!onPress}
      onPress={onPress}
      style={[styles.row, selected && styles.selected]}
    >
      <View style={styles.imageWrapper}>
        <Image
          source={{ uri: getImageUri(ingredient.image) }}
          style={styles.image}
        />
      </View>
      <Text style={styles.name}>{ingredient.name}</Text>
      {children}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 16,
    backgroundColor: colors.surface,
    ...shadow,
  },
  selected: {
    backgroundColor: colors.selected,
  },
  imageWrapper: {
    padding: 6,
    borderRadius: 12,
    backgroundColor: colors.surfaceMuted,
  },
  image: {
    width: 44,
    height: 44,
    borderRadius: 8,
  },
  name: {
    flex: 1,
    fontSize: 17,
    fontWeight: 'bold',
    color: colors.text,
  },
});
