import React, { useState } from 'react';
import { Animated, StyleSheet, useWindowDimensions, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import FavoriteButton from '@/components/Buttons/FavoriteButton';
import DishMeta from '@/components/dishes/DishMeta';
import { ThemedText } from '@/components/ThemedText';
import Appear from '@/components/ui/Appear';
import Button from '@/components/ui/Button';
import Tappable from '@/components/ui/Tappable';
import { colors, radius } from '@/constants/theme';
import { useGlide } from '@/hooks/useGlide';
import { useResponsive } from '@/hooks/useResponsive';
import { DishWithIngredients } from '@/interfaces/DishWithIngredients';
import { getImageUri } from '@/utils/getImageUri';

const MIN_HEIGHT = 340;
const MAX_HEIGHT = 520;
const SCREEN_SHARE = 0.48;

export const useHeroHeight = () => {
  const { height } = useWindowDimensions();
  return Math.min(MAX_HEIGHT, Math.max(MIN_HEIGHT, height * SCREEN_SHARE));
};

interface Props {
  item: DishWithIngredients;
  onOpen: () => void;
  onNext: () => void;
}

export default function HeroDish({ item, onOpen, onNext }: Props) {
  const { isPhone } = useResponsive();
  const height = useHeroHeight();
  const [spins, setSpins] = useState(0);
  const [backdrop, setBackdrop] = useState<string>();
  const turn = useGlide(spins, { duration: 520 });
  const { dish } = item;

  const handleNext = () => {
    setSpins(spins + 1);
    onNext();
  };

  return (
    <View style={[styles.hero, { height }, !isPhone && styles.rounded]}>
      {backdrop && (
        <Animated.Image
          source={{ uri: getImageUri(backdrop) }}
          style={StyleSheet.absoluteFill}
        />
      )}
      <HeroPhoto
        key={dish.id}
        image={dish.image}
        onSettled={() => setBackdrop(dish.image)}
      />
      <LinearGradient
        pointerEvents="none"
        colors={['transparent', 'rgba(10,37,51,0.88)']}
        style={styles.shade}
      />
      <Tappable
        accessibilityLabel={`Open ${dish.name}`}
        onPress={onOpen}
        style={StyleSheet.absoluteFill}
      />
      <View pointerEvents="box-none" style={styles.caption}>
        <Appear key={dish.id} offset={18} duration={420} style={styles.text}>
          <ThemedText type="display" color={colors.onPhoto} numberOfLines={2}>
            {dish.name}
          </ThemedText>
          <DishMeta dish={dish} type="label" color={colors.onPhoto} />
        </Appear>
        <View style={styles.actions}>
          <Button title="See the recipe" variant="light" onPress={onOpen} />
          <Tappable onPress={handleNext} style={styles.next}>
            <Animated.View
              style={{
                transform: [
                  {
                    rotate: turn.interpolate({
                      inputRange: [0, 1],
                      outputRange: ['0deg', '360deg'],
                    }),
                  },
                ],
              }}
            >
              <Ionicons name="refresh" size={20} color={colors.onPhoto} />
            </Animated.View>
            <ThemedText type="label" color={colors.onPhoto}>
              Another idea
            </ThemedText>
          </Tappable>
        </View>
      </View>
      <FavoriteButton item={item} style={styles.favorite} />
    </View>
  );
}

interface HeroPhotoProps {
  image: string;
  onSettled: () => void;
}

function HeroPhoto({ image, onSettled }: HeroPhotoProps) {
  const [loaded, setLoaded] = useState(false);
  const progress = useGlide(loaded ? 1 : 0, { duration: 700 });

  React.useEffect(() => {
    if (!loaded) return;
    const timer = setTimeout(onSettled, 750);
    return () => clearTimeout(timer);
  }, [loaded, onSettled]);

  return (
    <Animated.Image
      source={{ uri: getImageUri(image) }}
      onLoad={() => setLoaded(true)}
      style={[
        StyleSheet.absoluteFill,
        {
          opacity: progress,
          transform: [
            {
              scale: progress.interpolate({
                inputRange: [0, 1],
                outputRange: [1.12, 1],
              }),
            },
          ],
        },
      ]}
    />
  );
}

const styles = StyleSheet.create({
  hero: {
    justifyContent: 'flex-end',
    overflow: 'hidden',
    backgroundColor: colors.text,
  },
  rounded: {
    borderRadius: radius.sheet,
  },
  shade: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '72%',
  },
  caption: {
    gap: 16,
    padding: 20,
  },
  text: {
    gap: 6,
    maxWidth: 560,
  },
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  next: {
    minHeight: 50,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
  },
  favorite: {
    position: 'absolute',
    top: 16,
    right: 16,
  },
});
