import { filterByRange, getCaloriesByDay, niceCeil } from '@/utils/statistics';
import { makeDish } from '../makeDish';

const makeEntry = (id: number, created_at: string, calories: number) => ({
  ...makeDish({ calories }),
  id,
  created_at,
});

const entries = [
  makeEntry(1, '2026-12-18T09:00:00Z', 200),
  makeEntry(2, '2026-12-18T19:00:00Z', 300),
  makeEntry(3, '2026-12-15T12:00:00Z', 450),
];

describe('statistics utils', () => {
  it('shows the week that ends with the latest cooked dish', () => {
    const days = getCaloriesByDay(entries, null);
    expect(days).toHaveLength(7);
    expect(days[0]).toEqual({ day: '2026-12-12', calories: 0 });
    expect(days[3]).toEqual({ day: '2026-12-15', calories: 450 });
    expect(days[6]).toEqual({ day: '2026-12-18', calories: 500 });
  });

  it('stretches the period back to older dishes, up to two weeks', () => {
    const older = makeEntry(4, '2026-12-08T12:00:00Z', 100);
    const ancient = makeEntry(5, '2026-10-01T12:00:00Z', 100);
    const days = getCaloriesByDay([...entries, older, ancient], null);
    expect(days[0]).toEqual({ day: '2026-12-08', calories: 100 });
    expect(days).toHaveLength(11);
  });

  it('follows the chosen range', () => {
    const range = { start: '2026-12-15', end: '2026-12-16' };
    expect(getCaloriesByDay(entries, range)).toEqual([
      { day: '2026-12-15', calories: 450 },
      { day: '2026-12-16', calories: 0 },
    ]);
    expect(filterByRange(entries, range).map(({ id }) => id)).toEqual([3]);
  });

  it('ignores a range without an end', () => {
    expect(filterByRange(entries, { start: '2026-12-18' })).toEqual(entries);
  });

  it.each([
    [0, 100],
    [450, 500],
    [1180, 1500],
    [5200, 6000],
  ])('rounds %i up to %i', (value, expected) => {
    expect(niceCeil(value)).toBe(expected);
  });
});
