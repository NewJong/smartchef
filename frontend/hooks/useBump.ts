import { useEffect, useRef } from 'react';
import { Animated } from 'react-native';
import { motion, nativeDriver } from '@/utils/motion';

export function useBump(trigger: unknown) {
  const scale = useRef(new Animated.Value(1)).current;
  const previous = useRef(trigger);

  useEffect(() => {
    if (previous.current === trigger) return;
    previous.current = trigger;
    if (motion.reduced) return;

    scale.setValue(0.6);
    Animated.spring(scale, {
      toValue: 1,
      friction: 4,
      tension: 160,
      useNativeDriver: nativeDriver,
    }).start();
  }, [scale, trigger]);

  return scale;
}
