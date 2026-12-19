import React from 'react';
import { StyleSheet, View } from 'react-native';
import FavoriteButton from '@/components/Buttons/FavoriteButton';
import DishMeta from '@/components/dishes/DishMeta';
import { ThemedText } from '@/components/ThemedText';
import Photo from '@/components/ui/Photo';
import Tappable from '@/components/ui/Tappable';
import { radius } from '@/constants/theme';
import { DishWithIngredients } from '@/interfaces/DishWithIngredients';

interface Props {
  item: DishWithIngredients;
  onPress: () => void;
  onLongPress?: () => void;
}

export default function DishCard({ item, onPress, onLongPress }: Props) {
  return (
    <View>
      <Tappable
        testID="DishCardTouchable"
        accessibilityLabel={item.dish.name}
        style={styles.card}
        onPress={onPress}
        onLongPress={onLongPress}
      >
        <Photo
          testID="DishCardImage"
          image={item.dish.image}
          style={styles.photo}
        />
        <View>
          <ThemedText type="label" numberOfLines={2}>
            {item.dish.name}
          </ThemedText>
          <DishMeta dish={item.dish} />
        </View>
      </Tappable>
      <FavoriteButton item={item} style={styles.favorite} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: 10,
  },
  photo: {
    width: '100%',
    aspectRatio: 1,
    borderRadius: radius.photo,
  },
  favorite: {
    position: 'absolute',
    top: 8,
    right: 8,
  },
});
