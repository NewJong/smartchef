import React, { useState } from 'react';
import {
  Animated,
  Pressable,
  PressableProps,
  StyleProp,
  ViewStyle,
} from 'react-native';
import { useGlide } from '@/hooks/useGlide';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface Props extends Omit<PressableProps, 'style' | 'children'> {
  style?: StyleProp<ViewStyle>;
  children?: React.ReactNode;
}

export default function Tappable({ style, ...rest }: Props) {
  const [pressed, setPressed] = useState(false);
  const scale = useGlide(pressed ? 0.96 : 1, { duration: 140 });

  return (
    <AnimatedPressable
      accessibilityRole="button"
      {...rest}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      style={[style, { transform: [{ scale }] }]}
    />
  );
}
