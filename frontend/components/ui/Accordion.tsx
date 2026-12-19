import React, { useState } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ThemedText } from '@/components/ThemedText';
import Tappable from '@/components/ui/Tappable';
import { colors, radius } from '@/constants/theme';
import { useGlide } from '@/hooks/useGlide';
import { useLinger } from '@/hooks/useLinger';

const DURATION = 280;

interface Props {
  title: string;
  hint: string;
  preview?: React.ReactNode;
  initiallyOpen?: boolean;
}

export default function Accordion({
  title,
  hint,
  preview,
  initiallyOpen = false,
  children,
}: React.PropsWithChildren<Props>) {
  const [open, setOpen] = useState(initiallyOpen);
  const [contentHeight, setContentHeight] = useState(0);
  const mounted = useLinger(open, DURATION);
  const turn = useGlide(open ? 1 : 0, { duration: DURATION });
  const height = useGlide(open ? contentHeight : 0, {
    duration: DURATION,
    layout: true,
  });
  const rotate = turn.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  return (
    <View style={styles.container}>
      <Tappable
        accessibilityLabel={`${title}, ${hint}`}
        aria-expanded={open}
        style={styles.header}
        onPress={() => setOpen(!open)}
      >
        <View style={styles.text}>
          <ThemedText type="heading">{title}</ThemedText>
          <ThemedText type="small" color={colors.textMuted}>
            {hint}
          </ThemedText>
        </View>
        {!open && preview}
        <Animated.View style={{ transform: [{ rotate }] }}>
          <Ionicons name="chevron-down" size={22} color={colors.text} />
        </Animated.View>
      </Tappable>
      <Animated.View style={[styles.window, { height }]}>
        {mounted && (
          <View
            style={styles.content}
            onLayout={({ nativeEvent }) =>
              setContentHeight(nativeEvent.layout.height)
            }
          >
            {children}
          </View>
        )}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderWidth: 2,
    borderColor: colors.divider,
    borderRadius: radius.photo,
    backgroundColor: colors.surface,
  },
  header: {
    minHeight: 72,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 10,
    paddingHorizontal: 18,
  },
  text: {
    flex: 1,
  },
  window: {
    overflow: 'hidden',
  },
  content: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingHorizontal: 18,
    paddingBottom: 10,
  },
});
