import React from 'react';
import { StyleSheet, View } from 'react-native';
import { GRID_GAP } from '@/constants/layout';
import { ResponsiveValue, useResponsive } from '@/hooks/useResponsive';

interface Props {
  columns: ResponsiveValue<number>;
}

export default function Grid({
  columns,
  children,
}: React.PropsWithChildren<Props>) {
  const width = `${100 / useResponsive().select(columns)}%` as const;
  return (
    <View style={styles.grid}>
      {React.Children.map(children, child => (
        <View style={[styles.cell, { width }]}>{child}</View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    margin: -GRID_GAP / 2,
  },
  cell: {
    padding: GRID_GAP / 2,
  },
});
