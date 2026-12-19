import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import Grid from '@/components/ui/Grid';
import { useResponsive } from '@/hooks/useResponsive';

const PHONE_ITEMS = 6;
const MAX_PHONE_CARD = 0.8;

interface Props<T> {
  items: T[];
  columns: { tablet: number; desktop: number };
  rows?: number;
  phoneCardWidth: number;
  renderItem: (item: T) => React.ReactElement;
}

export default function Shelf<T>({
  items,
  columns,
  rows = 1,
  phoneCardWidth,
  renderItem,
}: Props<T>) {
  const { isPhone, width, gutter, select } = useResponsive();

  if (!isPhone) {
    const visible = select({ phone: 1, ...columns }) * rows;
    return (
      <Grid columns={{ phone: 1, ...columns }}>
        {items.slice(0, visible).map(renderItem)}
      </Grid>
    );
  }

  const cardWidth = Math.min(phoneCardWidth, width * MAX_PHONE_CARD);
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={{ marginHorizontal: -gutter }}
      contentContainerStyle={[styles.row, { paddingHorizontal: gutter }]}
    >
      {items.slice(0, PHONE_ITEMS).map((item, index) => (
        <View key={index} style={{ width: cardWidth }}>
          {renderItem(item)}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: {
    gap: 16,
    paddingVertical: 8,
  },
});
