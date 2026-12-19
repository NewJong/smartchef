import { StatisticsDish } from '@/interfaces/StatisticsDish';

const DAY_MS = 86_400_000;
const MIN_DAYS = 7;
const MAX_DAYS = 14;
const NICE_STEPS = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10];

export interface DateRange {
  start: string;
  end?: string;
}

export interface DayTotal {
  day: string;
  calories: number;
}

const toDay = (date: Date) => date.toISOString().split('T')[0];

const addDays = (day: string, count: number) =>
  toDay(new Date(Date.parse(day) + count * DAY_MS));

export const getEntryDay = ({ created_at }: StatisticsDish) =>
  created_at.split('T')[0];

export const listDays = (start: string, end: string) => {
  const length = (Date.parse(end) - Date.parse(start)) / DAY_MS + 1;
  return Array.from({ length }, (_, index) => addDays(start, index));
};

export const filterByRange = (
  entries: StatisticsDish[],
  range: DateRange | null,
) => {
  const { start, end } = range ?? {};
  if (!start || !end) return entries;
  return entries.filter(entry => {
    const day = getEntryDay(entry);
    return day >= start && day <= end;
  });
};

const getRecentRange = (entries: StatisticsDish[]): Required<DateRange> => {
  const days = entries.map(getEntryDay).sort();
  const end = days.at(-1) ?? toDay(new Date());
  const first = days.find(day => day >= addDays(end, 1 - MAX_DAYS)) ?? end;
  const weekStart = addDays(end, 1 - MIN_DAYS);
  return { start: first < weekStart ? first : weekStart, end };
};

export const getCaloriesByDay = (
  entries: StatisticsDish[],
  range: DateRange | null,
): DayTotal[] => {
  const { start, end } = range?.end
    ? (range as Required<DateRange>)
    : getRecentRange(entries);
  return listDays(start, end).map(day => ({
    day,
    calories: entries
      .filter(entry => getEntryDay(entry) === day)
      .reduce((sum, { dish }) => sum + dish.calories, 0),
  }));
};

export const niceCeil = (value: number) => {
  if (value <= 0) return 100;
  const magnitude = 10 ** Math.floor(Math.log10(value));
  const step = NICE_STEPS.find(size => size * magnitude >= value) ?? 10;
  return step * magnitude;
};
