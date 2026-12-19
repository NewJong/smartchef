import React from 'react';
import { Animated, StyleProp, StyleSheet, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Tappable from '@/components/ui/Tappable';
import { colors, radius } from '@/constants/theme';
import { useAuth } from '@/hooks/useAuth';
import { useBump } from '@/hooks/useBump';
import { useFavorites } from '@/hooks/useFavorites';
import { DishWithIngredients } from '@/interfaces/DishWithIngredients';

interface Props {
  item: DishWithIngredients;
  style?: StyleProp<ViewStyle>;
}

export default function FavoriteButton({ item, style }: Props) {
  const { user } = useAuth();
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorite = isFavorite(item.dish.id);
  const scale = useBump(favorite);
  if (!user) return null;

  return (
    <Tappable
      accessibilityLabel={
        favorite ? 'Remove from favorites' : 'Add to favorites'
      }
      onPress={() => toggleFavorite(item)}
      style={[styles.button, style]}
    >
      <Animated.View style={{ transform: [{ scale }] }}>
        <Ionicons
          name={favorite ? 'heart' : 'heart-outline'}
          size={20}
          color={favorite ? colors.yolk : colors.onPhoto}
        />
      </Animated.View>
    </Tappable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 40,
    height: 40,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.scrim,
  },
});
