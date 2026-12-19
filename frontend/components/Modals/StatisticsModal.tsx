import React, { useMemo, useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import CategorySelectorButtons from '@/components/Buttons/CategorySelectorButtons';
import DateRangeCalendar, { DateRange } from '@/components/DateRangeCalendar';
import DishGrid from '@/components/dishes/DishGrid';
import StatisticsChart from '@/components/StatisticsChart';
import Content from '@/components/ui/Content';
import IconButton from '@/components/ui/IconButton';
import ScreenModal from '@/components/ui/ScreenModal';
import StatusMessage from '@/components/ui/StatusMessage';
import { colors } from '@/constants/theme';
import { useAuth } from '@/hooks/useAuth';
import { useCategoryFilter } from '@/hooks/useCategoryFilter';
import { useDishModal } from '@/hooks/useDishModal';
import { useStatistics } from '@/hooks/useStatistics';
import { ModalProps } from '@/interfaces/ModalProps';

const getEmptyText = (loggedIn: boolean, filtered: boolean) => {
  if (!loggedIn) return 'Log in on the Account tab to track your dishes.';
  if (filtered) return 'No dishes match the selected filters.';
  return 'No dishes yet. Open a dish and tap "Add to Statistics".';
};

export default function StatisticsModal({ visible, onClose }: ModalProps) {
  const { user } = useAuth();
  const { entries, loading, error, reload, remove } = useStatistics(visible);
  const { filtered, categoryProps } = useCategoryFilter(entries);
  const { openDish, dishModal } = useDishModal(reload);
  const [dateRange, setDateRange] = useState<DateRange | null>(null);
  const [calendarVisible, setCalendarVisible] = useState(false);

  const visibleEntries = useMemo(() => {
    const { start, end } = dateRange ?? {};
    if (!start || !end) return filtered;
    return filtered.filter(({ created_at }) => {
      const day = created_at.split('T')[0];
      return day >= start && day <= end;
    });
  }, [filtered, dateRange]);

  const handleRangeChange = (range: DateRange) => {
    setDateRange(range);
    if (range.end) setCalendarVisible(false);
  };

  const emptyText = getEmptyText(!!user, entries.length > 0);

  return (
    <ScreenModal
      visible={visible}
      onClose={onClose}
      title="Statistics"
      left={
        <IconButton
          icon="calendar-outline"
          label="Filter by date"
          onPress={() => setCalendarVisible(prev => !prev)}
        />
      }
    >
      <ScrollView>
        <Content style={styles.content}>
          {calendarVisible && (
            <DateRangeCalendar value={dateRange} onChange={handleRangeChange} />
          )}
          <CategorySelectorButtons {...categoryProps} />
          {dateRange?.end && (
            <TouchableOpacity
              style={styles.dateChip}
              onPress={() => setDateRange(null)}
            >
              <Text style={styles.dateText}>
                {dateRange.start} – {dateRange.end}
              </Text>
              <Ionicons name="close" size={14} color={colors.surface} />
            </TouchableOpacity>
          )}
          {error && <StatusMessage text={error} />}
          {visibleEntries.length > 0 ? (
            <>
              <StatisticsChart
                dishes={visibleEntries.map(({ dish }) => dish)}
              />
              <View style={styles.divider} />
              <DishGrid
                items={visibleEntries}
                getKey={entry => entry.id}
                onPress={openDish}
                onLongPress={entry => remove(entry.id)}
              />
            </>
          ) : (
            !error && <StatusMessage loading={loading} text={emptyText} />
          )}
        </Content>
      </ScrollView>
      {dishModal}
    </ScreenModal>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: 16,
    paddingBottom: 32,
  },
  dateChip: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: colors.primary,
  },
  dateText: {
    fontSize: 13,
    fontWeight: '600',
    color: colors.surface,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
  },
});
