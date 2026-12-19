import React, { useState } from 'react';
import { Animated, Pressable, StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { colors } from '@/constants/theme';
import { useGlide } from '@/hooks/useGlide';
import { Dish } from '@/interfaces/Dish';
import { formatDay, formatNumber } from '@/utils/format';
import { DayTotal, niceCeil } from '@/utils/statistics';

const PLOT_HEIGHT = 160;
const MAX_DAY_LABELS = 7;

const MACROS = [
  { label: 'Protein', field: 'proteins', color: '#0087a0' },
  { label: 'Fat', field: 'fats', color: '#e39a12' },
  { label: 'Carbs', field: 'carbs', color: '#b8476b' },
] as const;

export function CaloriesChart({ days }: { days: DayTotal[] }) {
  const peak = days.reduce((best, day) =>
    day.calories >= best.calories ? day : best,
  );
  const [selected, setSelected] = useState<string>();
  const active = days.find(({ day }) => day === selected) ?? peak;
  const max = niceCeil(peak.calories);
  const labelStep = Math.ceil(days.length / MAX_DAY_LABELS);

  return (
    <View style={styles.chart}>
      <View>
        <ThemedText type="heading">
          {formatNumber(active.calories)} kcal
        </ThemedText>
        <ThemedText type="small" color={colors.textMuted}>
          {active === peak && !selected
            ? `Highest day, ${formatDay(active.day)}`
            : formatDay(active.day)}
        </ThemedText>
      </View>
      <View>
        {[max, max / 2, 0].map(tick => (
          <View
            key={tick}
            pointerEvents="none"
            style={[styles.gridline, { top: PLOT_HEIGHT * (1 - tick / max) }]}
          >
            <ThemedText type="small" color={colors.textMuted}>
              {formatNumber(tick)}
            </ThemedText>
          </View>
        ))}
        <View style={styles.plot}>
          {days.map((day, index) => (
            <Pressable
              key={day.day}
              accessibilityLabel={`${formatDay(day.day)}, ${formatNumber(day.calories)} kcal`}
              onPress={() => setSelected(day.day)}
              onHoverIn={() => setSelected(day.day)}
              style={styles.slot}
            >
              <View style={styles.barArea}>
                <Bar
                  height={(day.calories / max) * PLOT_HEIGHT}
                  delay={index * (240 / days.length)}
                  active={day === active}
                />
              </View>
              {index % labelStep === 0 && (
                <ThemedText
                  type="small"
                  color={day === active ? colors.text : colors.textMuted}
                  style={styles.dayLabel}
                >
                  {formatDay(day.day)}
                </ThemedText>
              )}
            </Pressable>
          ))}
        </View>
      </View>
    </View>
  );
}

interface BarProps {
  height: number;
  delay: number;
  active: boolean;
}

function Bar({ height, delay, active }: BarProps) {
  const animated = useGlide(height, {
    from: 0,
    duration: 420,
    delay,
    layout: true,
  });
  return (
    <Animated.View
      style={[styles.bar, active && styles.activeBar, { height: animated }]}
    />
  );
}

export function MacrosChart({ dishes }: { dishes: Dish[] }) {
  const reveal = useGlide(1, { from: 0, duration: 520, layout: true });
  const parts = MACROS.map(macro => ({
    ...macro,
    grams: dishes.reduce((sum, dish) => sum + dish[macro.field], 0),
  }));
  const width = reveal.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  return (
    <View style={styles.macros}>
      <Animated.View style={[styles.stack, { width }]}>
        {parts
          .filter(({ grams }) => grams > 0)
          .map(({ label, color, grams }) => (
            <View
              key={label}
              style={{ flexGrow: grams, backgroundColor: color }}
            />
          ))}
      </Animated.View>
      <View style={styles.legend}>
        {parts.map(({ label, color, grams }) => (
          <View key={label} style={styles.legendItem}>
            <View style={[styles.swatch, { backgroundColor: color }]} />
            <ThemedText type="small">{label}</ThemedText>
            <ThemedText type="label">{formatNumber(grams)} g</ThemedText>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  chart: {
    gap: 12,
  },
  gridline: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'flex-end',
    borderTopWidth: 1,
    borderTopColor: colors.divider,
  },
  plot: {
    flexDirection: 'row',
    paddingRight: 52,
  },
  slot: {
    flex: 1,
    alignItems: 'center',
    height: PLOT_HEIGHT + 26,
  },
  barArea: {
    width: '100%',
    height: PLOT_HEIGHT,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingHorizontal: 1,
  },
  bar: {
    width: '100%',
    maxWidth: 24,
    borderTopLeftRadius: 4,
    borderTopRightRadius: 4,
    backgroundColor: colors.primary,
    opacity: 0.45,
  },
  activeBar: {
    opacity: 1,
  },
  dayLabel: {
    width: 60,
    paddingTop: 6,
    textAlign: 'center',
  },
  macros: {
    gap: 14,
  },
  stack: {
    height: 24,
    flexDirection: 'row',
    gap: 2,
    borderRadius: 4,
    overflow: 'hidden',
  },
  legend: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: 24,
    rowGap: 6,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  swatch: {
    width: 12,
    height: 12,
    borderRadius: 3,
  },
});
