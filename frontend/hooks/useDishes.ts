import { useEffect, useState } from 'react';
import { DishWithIngredients } from '@/interfaces/DishWithIngredients';
import { fetchData, getErrorMessage } from '@/utils/fetchData';

let dishesRequest: Promise<DishWithIngredients[]> | null = null;

const loadDishes = () => {
  dishesRequest ??= fetchData<DishWithIngredients[]>('dishes').catch(error => {
    dishesRequest = null;
    throw error;
  });
  return dishesRequest;
};

export function useDishes() {
  const [dishes, setDishes] = useState<DishWithIngredients[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    loadDishes()
      .then(data => active && setDishes(data))
      .catch(err => active && setError(getErrorMessage(err)))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, []);

  return { dishes, loading, error };
}
