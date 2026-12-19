import React, { useState } from 'react';
import { Animated, StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import Tappable from '@/components/ui/Tappable';
import { colors, radius } from '@/constants/theme';
import { useGlide } from '@/hooks/useGlide';

const INSET = 4;

interface Props<T extends string> {
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
}

export default function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
}: Props<T>) {
  const [width, setWidth] = useState(0);
  const segment = Math.max(width - INSET * 2, 0) / options.length;
  const translateX = useGlide(options.indexOf(value) * segment);

  return (
    <View
      style={styles.container}
      onLayout={({ nativeEvent }) => setWidth(nativeEvent.layout.width)}
    >
      <Animated.View
        style={[
          styles.indicator,
          { width: segment, transform: [{ translateX }] },
        ]}
      />
      {options.map(option => (
        <Tappable
          key={option}
          accessibilityRole="radio"
          aria-checked={option === value}
          style={styles.segment}
          onPress={() => onChange(option)}
        >
          <ThemedText
            type="label"
            color={option === value ? colors.surface : colors.text}
          >
            {option}
          </ThemedText>
        </Tappable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignSelf: 'stretch',
    padding: INSET,
    borderRadius: radius.control,
    backgroundColor: colors.tint,
  },
  indicator: {
    position: 'absolute',
    top: INSET,
    bottom: INSET,
    left: INSET,
    borderRadius: radius.control - INSET,
    backgroundColor: colors.text,
  },
  segment: {
    flex: 1,
    minHeight: 42,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
