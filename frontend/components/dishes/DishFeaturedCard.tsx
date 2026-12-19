import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { DishCardProps } from '@/components/dishes/cardProps';
import DishMeta from '@/components/dishes/DishMeta';
import { colors, shadow } from '@/constants/theme';
import { getImageUri } from '@/utils/getImageUri';

export default function DishFeaturedCard({
  item: { dish },
  onPress,
}: DishCardProps) {
  return (
    <TouchableOpacity onPress={onPress}>
      <LinearGradient
        colors={['#70b9be', '#4aa7ac', '#1f7a7a']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.card}
      >
        <Image source={{ uri: getImageUri(dish.image) }} style={styles.image} />
        <View style={styles.info}>
          <Text style={styles.title} numberOfLines={1}>
            {dish.name}
          </Text>
          <DishMeta
            dish={dish}
            color={colors.surface}
            itemStyle={styles.chip}
          />
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    padding: 16,
    borderRadius: 16,
    ...shadow,
  },
  image: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 2,
    borderColor: colors.surface,
    backgroundColor: colors.surface,
  },
  info: {
    flex: 1,
    gap: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.surface,
  },
  chip: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
});
