import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import { useAuth } from '@/hooks/useAuth';
import { CartIngredients } from '@/interfaces/CartIngredients';
import { Ingredient } from '@/interfaces/Ingredient';
import { fetchData, getErrorMessage } from '@/utils/fetchData';

interface CartContextProps {
  items: CartIngredients[];
  loading: boolean;
  error: string | null;
  reload: () => Promise<void>;
  addIngredients: (ingredients: Ingredient[]) => Promise<void>;
  changeQuantity: (ingredientId: number, delta: number) => Promise<void>;
  clear: () => Promise<void>;
}

const CartContext = createContext<CartContextProps | undefined>(undefined);

export function CartProvider({ children }: React.PropsWithChildren) {
  const userId = useAuth().user?.id;
  const [items, setItems] = useState<CartIngredients[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(
    async () => setItems(await fetchData<CartIngredients[]>('cart/get')),
    [],
  );

  const run = useCallback(async (action: () => Promise<void>) => {
    setError(null);
    try {
      await action();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }, []);

  const reload = useCallback(async () => {
    if (!userId) {
      setItems([]);
      return;
    }
    setLoading(true);
    await run(load);
    setLoading(false);
  }, [userId, run, load]);

  useEffect(() => {
    reload();
  }, [reload]);

  const addIngredients = async (ingredients: Ingredient[]) => {
    for (const { id, quantity } of ingredients) {
      await fetchData('cart/add-ingredients', 'POST', {
        ingredient_id: id,
        quantity: Math.ceil(quantity) || 1,
      });
    }
    await load();
  };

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

  return (
    <CartContext.Provider
      value={{
        items,
        loading,
        error,
        reload,
        addIngredients,
        changeQuantity,
        clear,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};
