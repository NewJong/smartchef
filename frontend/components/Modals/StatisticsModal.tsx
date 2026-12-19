import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import CategorySelectorButtons from '@/components/Buttons/CategorySelectorButtons';
import DateRangeCalendar from '@/components/DateRangeCalendar';
import DishGrid from '@/components/dishes/DishGrid';
import { CaloriesChart, MacrosChart } from '@/components/StatisticsChart';
import { ThemedText } from '@/components/ThemedText';
import Appear from '@/components/ui/Appear';
import Button from '@/components/ui/Button';
import Content from '@/components/ui/Content';
import EmptyState from '@/components/ui/EmptyState';
import IconButton from '@/components/ui/IconButton';
import ScreenModal from '@/components/ui/ScreenModal';
import Section from '@/components/ui/Section';
import Skeleton from '@/components/ui/Skeleton';
import StatusMessage from '@/components/ui/StatusMessage';
import { colors } from '@/constants/theme';
import { useDishModal } from '@/hooks/useDishModal';
import { useResponsive } from '@/hooks/useResponsive';
import { useStatistics } from '@/hooks/useStatistics';
import { ModalProps } from '@/interfaces/ModalProps';
import { filterDishes, getCategories } from '@/utils/dishes';
import { formatDay, formatMinutes, pluralize } from '@/utils/format';
import { DateRange, filterByRange, getCaloriesByDay } from '@/utils/statistics';

export default function StatisticsModal({ visible, onClose }: ModalProps) {
  const { isPhone } = useResponsive();
  const { entries, loading, error, reload, remove } = useStatistics(visible);
  const { openDish, dishModal } = useDishModal(reload);
  const [category, setCategory] = useState<string>();
  const [range, setRange] = useState<DateRange | null>(null);
  const [calendarVisible, setCalendarVisible] = useState(false);

  const visibleEntries = useMemo(
    () => filterByRange(filterDishes(entries, { category }), range),
    [entries, category, range],
  );
  const dishes = visibleEntries.map(({ dish }) => dish);
  const minutes = dishes.reduce((sum, dish) => sum + dish.preparation_time, 0);

  const handleRangeChange = (next: DateRange) => {
    setRange(next);
    if (next.end) setCalendarVisible(false);
  };

  const clearFilters = () => {
    setRange(null);
    setCategory(undefined);
  };

  const renderContent = () => {
    if (entries.length === 0) {
      if (loading) return <Skeleton style={styles.skeleton} />;
      return (
        !error && (
          <EmptyState
            title="Nothing cooked yet"
            hint="Open a dish and press “I cooked this”. Its calories and nutrients will add up here."
            suggestions="Cook one of these"
          />
        )
      );
    }
    if (visibleEntries.length === 0) {
      return (
        <EmptyState
          title="Nothing cooked in this period"
          hint="Pick other dates or another category."
        >
          <Button title="Clear filters" onPress={clearFilters} />
        </EmptyState>
      );
    }
    return (
      <>
        <ThemedText type="title" color={colors.primary}>
          You cooked {pluralize(dishes.length, 'dish', 'dishes')} in{' '}
          {formatMinutes(minutes)}
        </ThemedText>
        <View style={[styles.charts, !isPhone && styles.sideBySide]}>
          <View style={!isPhone && styles.chart}>
            <Section title="Calories by day">
              <CaloriesChart days={getCaloriesByDay(visibleEntries, range)} />
            </Section>
          </View>
          <View style={!isPhone && styles.chart}>
            <Section title="Protein, fat and carbs">
              <MacrosChart dishes={dishes} />
            </Section>
          </View>
        </View>
        <Section title="What you cooked">
          <ThemedText type="small" color={colors.textMuted}>
            Hold a dish to remove it from the statistics.
          </ThemedText>
          <DishGrid
            items={visibleEntries}
            getKey={entry => entry.id}
            onPress={openDish}
            onLongPress={entry => remove(entry.id)}
          />
        </Section>
      </>
    );
  };

  return (
    <ScreenModal
      visible={visible}
      onClose={onClose}
      title="Statistics"
      actions={
        entries.length > 0 && (
          <IconButton
            icon="calendar-outline"
            label="Filter by date"
            onPress={() => setCalendarVisible(prev => !prev)}
          />
        )
      }
    >
      <ScrollView>
        <Content style={styles.content}>
          {error && <StatusMessage text={error} />}
          {calendarVisible && (
            <Appear offset={-10}>
              <DateRangeCalendar value={range} onChange={handleRangeChange} />
            </Appear>
          )}
          {entries.length > 0 && (
            <CategorySelectorButtons
              categories={getCategories(entries)}
              selected={category}
              onSelect={setCategory}
            />
          )}
          {range?.end && (
            <Button
              title={`${formatDay(range.start)} – ${formatDay(range.end)}`}
              variant="soft"
              icon="close"
              onPress={() => setRange(null)}
              style={styles.range}
            />
          )}
          {renderContent()}
        </Content>
      </ScrollView>
      {dishModal}
    </ScreenModal>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: 24,
    paddingBottom: 32,
  },
  skeleton: {
    height: 320,
  },
  range: {
    alignSelf: 'flex-start',
  },
  charts: {
    gap: 32,
  },
  sideBySide: {
    flexDirection: 'row',
    gap: 48,
  },
  chart: {
    flex: 1,
  },
});
