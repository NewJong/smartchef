import React from 'react';
import { StyleProp, StyleSheet, ViewStyle } from 'react-native';
import IconButton from '@/components/ui/IconButton';
import { colors } from '@/constants/theme';
import { useAuth } from '@/hooks/useAuth';
import { useFavorites } from '@/hooks/useFavorites';
import { DishWithIngredients } from '@/interfaces/DishWithIngredients';

interface Props {
  item: DishWithIngredients;
  style?: StyleProp<ViewStyle>;
}

export default function FavoriteButton({ item, style }: Props) {
  const { user } = useAuth();
  const { isFavorite, toggleFavorite } = useFavorites();
  if (!user) return null;

  const favorite = isFavorite(item.dish.id);
  return (
    <IconButton
      icon={favorite ? 'heart' : 'heart-outline'}
      label={favorite ? 'Remove from favorites' : 'Add to favorites'}
      size={20}
      color={colors.primary}
      onPress={() => toggleFavorite(item)}
      style={[styles.button, style]}
    />
  );
}

const styles = StyleSheet.create({
  button: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: colors.surface,
  },
});
