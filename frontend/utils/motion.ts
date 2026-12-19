import { AccessibilityInfo, Platform } from 'react-native';

export const motion = { reduced: false };

export const nativeDriver = Platform.OS !== 'web';

const setReduced = (reduced: boolean) => {
  motion.reduced = reduced;
};

AccessibilityInfo.isReduceMotionEnabled().then(setReduced);
AccessibilityInfo.addEventListener('reduceMotionChanged', setReduced);
