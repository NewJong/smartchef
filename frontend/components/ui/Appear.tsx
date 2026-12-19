import React from 'react';
import { Animated, StyleProp, ViewStyle } from 'react-native';
import { useGlide } from '@/hooks/useGlide';

interface Props {
  offset?: number;
  delay?: number;
  duration?: number;
  style?: StyleProp<ViewStyle>;
}

export default function Appear({
  offset = 10,
  delay,
  duration = 320,
  style,
  children,
}: React.PropsWithChildren<Props>) {
  const progress = useGlide(1, { from: 0, delay, duration });
  const translateY = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [offset, 0],
  });

  return (
    <Animated.View
      style={[style, { opacity: progress, transform: [{ translateY }] }]}
    >
      {children}
    </Animated.View>
  );
}
