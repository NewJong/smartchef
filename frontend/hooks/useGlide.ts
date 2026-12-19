import { useEffect, useRef } from 'react';
import { Animated, Easing } from 'react-native';
import { motion, nativeDriver } from '@/utils/motion';

interface Options {
  from?: number;
  duration?: number;
  delay?: number;
  layout?: boolean;
}

export function useGlide(
  target: number,
  { from = target, duration = 240, delay = 0, layout = false }: Options = {},
) {
  const value = useRef(new Animated.Value(from)).current;
  const settledAt = useRef<number | null>(from);

  useEffect(() => {
    if (settledAt.current === target) return;
    settledAt.current = null;

    const animation = Animated.timing(value, {
      toValue: target,
      duration: motion.reduced ? 0 : duration,
      delay: motion.reduced ? 0 : delay,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: nativeDriver && !layout,
    });
    animation.start(({ finished }) => {
      if (finished) settledAt.current = target;
    });
    return () => animation.stop();
  }, [value, target, duration, delay, layout]);

  return value;
}
