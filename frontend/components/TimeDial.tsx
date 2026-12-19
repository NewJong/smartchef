import React, { useMemo, useState } from 'react';
import { Animated, PanResponder, StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import Tappable from '@/components/ui/Tappable';
import { colors, radius } from '@/constants/theme';
import { useGlide } from '@/hooks/useGlide';

const HOUR = 60;
const TICK_MINUTES = 2.5;
const STOP_MINUTES = 15;
const LABEL_WIDTH = 84;
const COMPACT_WIDTH = 320;
const INSET = LABEL_WIDTH / 2;

export const ANY_TIME = HOUR;

const STOPS = [15, 30, 45, ANY_TIME];
const TICKS = Array.from(
  { length: HOUR / TICK_MINUTES + 1 },
  (_, index) => index * TICK_MINUTES,
);

const nearestStop = (minutes: number) =>
  STOPS.reduce((best, stop) =>
    Math.abs(stop - minutes) < Math.abs(best - minutes) ? stop : best,
  );

interface Props {
  value: number;
  onChange: (minutes: number) => void;
}

export default function TimeDial({ value, onChange }: Props) {
  const [width, setWidth] = useState(0);
  const track = Math.max(width - INSET * 2, 0);
  const toX = (minutes: number) => INSET + (minutes / HOUR) * track;
  const getLabel = (stop: number) => {
    if (stop === ANY_TIME) return 'No rush';
    return width < COMPACT_WIDTH ? `${stop}` : `${stop} min`;
  };
  const needle = useGlide(toX(value), { duration: 320 });

  const { panHandlers } = useMemo(() => {
    const start = INSET + (value / HOUR) * track;
    return PanResponder.create({
      onMoveShouldSetPanResponder: (_, { dx, dy }) =>
        Math.abs(dx) > 6 && Math.abs(dx) > Math.abs(dy),
      onPanResponderRelease: (_, { dx }) =>
        onChange(nearestStop(((start + dx - INSET) / track) * HOUR)),
    });
  }, [value, track, onChange]);

  return (
    <View
      {...panHandlers}
      testID="TimeDial"
      style={styles.dial}
      onLayout={({ nativeEvent }) => setWidth(nativeEvent.layout.width)}
    >
      {track > 0 && (
        <>
          {TICKS.map(minutes => (
            <View
              key={minutes}
              style={[
                styles.tick,
                minutes % STOP_MINUTES === 0 && styles.majorTick,
                minutes <= value && styles.woundTick,
                { left: toX(minutes) - 1 },
              ]}
            />
          ))}
          <Animated.View
            style={[styles.needle, { transform: [{ translateX: needle }] }]}
          >
            <View style={styles.knob} />
          </Animated.View>
          {STOPS.map(stop => (
            <Tappable
              key={stop}
              accessibilityLabel={
                stop === ANY_TIME ? 'Any time' : `Up to ${stop} minutes`
              }
              accessibilityRole="radio"
              aria-checked={stop === value}
              onPress={() => onChange(stop)}
              style={[styles.stop, { left: toX(stop) - INSET }]}
            >
              <ThemedText
                type={stop === value ? 'label' : 'small'}
                color={stop === value ? colors.text : colors.textMuted}
              >
                {getLabel(stop)}
              </ThemedText>
            </Tappable>
          ))}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  dial: {
    height: 92,
    borderRadius: radius.photo,
    backgroundColor: colors.tint,
    overflow: 'hidden',
  },
  tick: {
    position: 'absolute',
    top: 0,
    width: 2,
    height: 14,
    backgroundColor: colors.textMuted,
    opacity: 0.35,
  },
  majorTick: {
    height: 26,
  },
  woundTick: {
    backgroundColor: colors.text,
    opacity: 1,
  },
  needle: {
    position: 'absolute',
    top: 0,
    left: -3,
    width: 6,
    height: 40,
    alignItems: 'center',
    backgroundColor: colors.yolk,
  },
  knob: {
    position: 'absolute',
    bottom: -8,
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.yolk,
  },
  stop: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: LABEL_WIDTH,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 12,
  },
});
