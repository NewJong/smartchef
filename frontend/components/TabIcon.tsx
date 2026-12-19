import React from 'react';
import { Animated, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ThemedText } from '@/components/ThemedText';
import { IconName } from '@/components/ui/IconButton';
import { colors, radius } from '@/constants/theme';
import { useBump } from '@/hooks/useBump';
import { useGlide } from '@/hooks/useGlide';

interface Props {
  icon: 'home' | 'search' | 'cart' | 'person';
  focused: boolean;
  color: string;
  badge?: number;
}

export default function TabIcon({ icon, focused, color, badge = 0 }: Props) {
  const lift = useGlide(focused ? 1.12 : 1, { duration: 200 });
  const bump = useBump(badge);
  const name: IconName = focused ? icon : `${icon}-outline`;

  return (
    <Animated.View style={{ transform: [{ scale: lift }] }}>
      <Ionicons name={name} size={26} color={color} />
      {badge > 0 && (
        <Animated.View style={[styles.badge, { transform: [{ scale: bump }] }]}>
          <ThemedText style={styles.count}>{badge}</ThemedText>
        </Animated.View>
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  badge: {
    position: 'absolute',
    top: -4,
    left: 15,
    minWidth: 18,
    height: 18,
    paddingHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.pill,
    backgroundColor: colors.yolk,
  },
  count: {
    fontSize: 12,
    lineHeight: 16,
  },
});
