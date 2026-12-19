import React, { useEffect, useRef } from 'react';
import { Animated, StyleProp, StyleSheet, ViewStyle } from 'react-native';
import { colors, radius } from '@/constants/theme';
import { motion, nativeDriver } from '@/utils/motion';

const pulse = (value: Animated.Value, toValue: number) =>
  Animated.timing(value, {
    toValue,
    duration: 700,
    useNativeDriver: nativeDriver,
  });

export default function Skeleton({ style }: { style?: StyleProp<ViewStyle> }) {
  const opacity = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    if (motion.reduced) return;
    const animation = Animated.loop(
      Animated.sequence([pulse(opacity, 0.45), pulse(opacity, 1)]),
    );
    animation.start();
    return () => animation.stop();
  }, [opacity]);

  return <Animated.View style={[styles.block, style, { opacity }]} />;
}

const styles = StyleSheet.create({
  block: {
    borderRadius: radius.photo,
    backgroundColor: colors.tint,
  },
});
