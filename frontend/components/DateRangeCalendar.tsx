import React, { useMemo } from 'react';
import { StyleSheet } from 'react-native';
import { Calendar } from 'react-native-calendars';
import { colors, fonts, radius } from '@/constants/theme';
import { DateRange, listDays } from '@/utils/statistics';

interface Props {
  value: DateRange | null;
  onChange: (range: DateRange) => void;
}

export default function DateRangeCalendar({ value, onChange }: Props) {
  const markedDates = useMemo(() => {
    if (!value) return {};
    const days = listDays(value.start, value.end ?? value.start);
    return Object.fromEntries(
      days.map((day, index) => [
        day,
        {
          color: colors.primary,
          textColor: colors.surface,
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
      firstDay={1}
      markingType="period"
      markedDates={markedDates}
      onDayPress={({ dateString }: { dateString: string }) =>
        handleDayPress(dateString)
      }
      theme={{
        calendarBackground: colors.surface,
        arrowColor: colors.text,
        monthTextColor: colors.text,
        dayTextColor: colors.text,
        todayTextColor: colors.primary,
        textMonthFontFamily: fonts.strong,
        textDayFontFamily: fonts.body,
        textDayHeaderFontFamily: fonts.body,
      }}
      style={styles.calendar}
    />
  );
}

const styles = StyleSheet.create({
  calendar: {
    width: '100%',
    maxWidth: 420,
    paddingBottom: 8,
    borderRadius: radius.photo,
    overflow: 'hidden',
  },
});
