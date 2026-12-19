import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { DishWithIngredients } from '@/interfaces/DishWithIngredients';
import { StatisticsDish } from '@/interfaces/StatisticsDish';
import { fetchData, getErrorMessage } from '@/utils/fetchData';

interface StatisticsResponse {
  id: number;
  created_at: string;
  dish_ingredient: DishWithIngredients;
}

export function useStatistics(visible: boolean) {
  const userId = useAuth().user?.id;
  const [entries, setEntries] = useState<StatisticsDish[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    if (!userId) {
      setEntries([]);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const data = await fetchData<StatisticsResponse[]>(
        `statistics/get/${userId}`,
      );
      setEntries(
        data.map(({ id, created_at, dish_ingredient }) => ({
          id,
          created_at,
          ...dish_ingredient,
        })),
      );
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    if (visible) reload();
  }, [visible, reload]);

  const remove = async (id: number) => {
    try {
      await fetchData('statistics/remove', 'DELETE', { id });
      setEntries(prev => prev.filter(entry => entry.id !== id));
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  return { entries, loading, error, reload, remove };
}
