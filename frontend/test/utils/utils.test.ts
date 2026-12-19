import { API_URL } from '@/utils/fetchData';
import { getImageUri } from '@/utils/getImageUri';
import { sortDishes } from '@/utils/sortDishes';
import { Dish } from '@/interfaces/Dish';

describe('getImageUri', () => {
  it('resolves API paths against the server', () => {
    expect(getImageUri('/images/dish/7')).toBe(`${API_URL}/images/dish/7`);
  });

  it('treats JPEG base64 starting with a slash as image data', () => {
    expect(getImageUri('/9j/4AAQ')).toBe('data:image/jpeg;base64,/9j/4AAQ');
  });

  it('keeps ready URIs and skips empty values', () => {
    expect(getImageUri('data:image/png;base64,x')).toBe(
      'data:image/png;base64,x',
    );
    expect(getImageUri('')).toBeUndefined();
  });
});

describe('sortDishes', () => {
  const make = (
    id: number,
    calories: number,
    time: number,
    created: string,
  ) => ({
    dish: {
      id,
      calories,
      preparation_time: time,
      created_at: created,
    } as Dish,
  });
  const dishes = [
    make(1, 300, 10, '2025-01-02T00:00:00Z'),
    make(2, 100, 30, '2025-01-03T00:00:00Z'),
    make(3, 200, 20, '2025-01-01T00:00:00Z'),
  ];
  const ids = (option: Parameters<typeof sortDishes>[1]) =>
    sortDishes(dishes, option).map(({ dish }) => dish.id);

  it('sorts by every field in both directions without mutating input', () => {
    expect(ids('calories_asc')).toEqual([2, 3, 1]);
    expect(ids('calories_desc')).toEqual([1, 3, 2]);
    expect(ids('time_asc')).toEqual([1, 3, 2]);
    expect(ids('time_desc')).toEqual([2, 3, 1]);
    expect(ids('created_asc')).toEqual([3, 1, 2]);
    expect(ids('created_desc')).toEqual([2, 1, 3]);
    expect(dishes.map(({ dish }) => dish.id)).toEqual([1, 2, 3]);
  });
});
