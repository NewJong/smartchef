import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { CartIngredients } from '@/interfaces/CartIngredients';
import { fetchData, getErrorMessage } from '@/utils/fetchData';

export function useCart(visible: boolean) {
  const userId = useAuth().user?.id;
  const [items, setItems] = useState<CartIngredients[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const run = async (action: () => Promise<void>) => {
    setError(null);
    try {
      await action();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  useEffect(() => {
    if (!userId) setItems([]);
    if (!userId || !visible) return;

    setLoading(true);
    run(async () =>
      setItems(await fetchData<CartIngredients[]>('cart/get')),
    ).finally(() => setLoading(false));
  }, [userId, visible]);

  const changeQuantity = (ingredientId: number, delta: number) =>
    run(async () => {
      await fetchData('cart/update-quantity', 'PUT', {
        ingredient_id: ingredientId,
        quantity: delta,
      });
      setItems(prev =>
        prev
          .map(item =>
            item.ingredient.id === ingredientId
              ? { ...item, quantity: item.quantity + delta }
              : item,
          )
          .filter(item => item.quantity > 0),
      );
    });

  const clear = () =>
    run(async () => {
      await fetchData('cart/remove-all-ingredients', 'DELETE');
      setItems([]);
    });

  return { items, loading, error, changeQuantity, clear };
}
