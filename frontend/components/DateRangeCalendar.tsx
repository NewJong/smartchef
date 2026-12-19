import React, { useMemo } from 'react';
import { StyleSheet } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { colors, shadow } from '@/constants/theme';

export interface DateRange {
  start: string;
  end?: string;
}

interface Props {
  value: DateRange | null;
  onChange: (range: DateRange) => void;
}

const getDays = (start: string, end: string) => {
  const days: string[] = [];
  const current = new Date(start);
  while (current <= new Date(end)) {
    days.push(current.toISOString().split('T')[0]);
    current.setUTCDate(current.getUTCDate() + 1);
  }
  return days;
};

export default function DateRangeCalendar({ value, onChange }: Props) {
  const markedDates = useMemo(() => {
    if (!value) return {};
    const days = getDays(value.start, value.end ?? value.start);
    return Object.fromEntries(
      days.map((day, index) => [
        day,
        {
          color: colors.primary,
          textColor: 'white',
          startingDay: index === 0,
          endingDay: !!value.end && index === days.length - 1,
        },
      ]),
    );
  }, [value]);

  const handleDayPress = (day: string) => {
    if (!value || value.end) onChange({ start: day });
    else if (day < value.start) onChange({ start: day, end: value.start });
    else onChange({ start: value.start, end: day });
  };

  return (
    <Calendar
      markingType="period"
      markedDates={markedDates}
      onDayPress={({ dateString }: { dateString: string }) =>
        handleDayPress(dateString)
      }
      theme={{ arrowColor: colors.text, todayTextColor: colors.primary }}
      style={styles.calendar}
    />
  );
}

const styles = StyleSheet.create({
  calendar: {
    width: '100%',
    maxWidth: 420,
    alignSelf: 'center',
    paddingBottom: 8,
    borderRadius: 16,
    ...shadow,
  },
});
