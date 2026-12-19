import React from 'react';
import { StyleSheet, View } from 'react-native';
import { PieChart } from 'react-native-chart-kit';
import { colors } from '@/constants/theme';
import { useResponsive } from '@/hooks/useResponsive';
import { Dish } from '@/interfaces/Dish';

const MAX_WIDTH = 480;

const SERIES = [
  { name: 'Fats', field: 'fats', color: '#cf9fff' },
  { name: 'Carbs', field: 'carbs', color: '#0984e3' },
  { name: 'Proteins', field: 'proteins', color: '#eee880' },
  { name: 'Calories', field: 'calories', color: '#90ee90' },
  { name: 'Minutes', field: 'preparation_time', color: '#ffdbbb' },
] as const;

export default function StatisticsChart({ dishes }: { dishes: Dish[] }) {
  const { width, gutter } = useResponsive();

  const data = SERIES.map(({ name, field, color }) => ({
    name,
    color,
    total: dishes.reduce((sum, dish) => sum + dish[field], 0),
    legendFontColor: colors.text,
    legendFontFamily: 'sans-serif',
    legendFontSize: 14,
  }));

  return (
    <View style={styles.container}>
      <PieChart
        data={data}
        accessor="total"
        width={Math.min(width - gutter * 2, MAX_WIDTH)}
        height={200}
        chartConfig={{ color: () => colors.text }}
        backgroundColor="transparent"
        paddingLeft="0"
        absolute
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
});
